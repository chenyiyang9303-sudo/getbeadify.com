"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { generatePattern } from "@/lib/pattern-engine/engine";
import type { Pattern, PatternConfig } from "@/lib/pattern-engine/types";
import {
  type EditGrid,
  patternToGrid,
  gridToPattern,
  removeColorFromGrid,
} from "@/lib/pattern-engine/edit";
import { getCraft, CRAFTS, CRAFT_ORDER } from "@/lib/crafts";
import { drawPattern, paintCellRect } from "@/lib/render";
import { MOTIFS, motifToImageData, type Motif } from "@/lib/sample-motifs";
import { savePattern } from "@/components/SavedPatterns";
import { affiliateUrl } from "@/lib/site";

const MAX_SRC = 1100; // cap longest source edge for snappy reprocessing

type Source = { data: ImageData; label: string };

export function Generator({
  initialMotif,
  initialCraft,
}: {
  initialMotif?: string;
  initialCraft?: string;
}) {
  const [craftId, setCraftId] = useState(initialCraft ?? "perler");
  const craft = getCraft(craftId);
  const [source, setSource] = useState<Source | null>(null);
  const [pattern, setPattern] = useState<Pattern | null>(null);
  const [busy, setBusy] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [cellPx, setCellPx] = useState(10);
  const [showCodes, setShowCodes] = useState(false);
  const [showGrid, setShowGrid] = useState(true);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const [config, setConfig] = useState<PatternConfig>({
    gridWidth: 58,
    gridHeight: 58,
    sampling: "dominant",
    dithering: "none",
    removeBackground: true,
    excludedCodes: [],
  });

  const canvasRef = useRef<HTMLCanvasElement>(null);

  /* ---------- editor state ---------- */
  const [editing, setEditing] = useState(false);
  const [tool, setTool] = useState<"paint" | "erase" | "pick">("paint");
  const [paintIdx, setPaintIdx] = useState(0);
  const [editColorsOpen, setEditColorsOpen] = useState(false);
  const gridRef = useRef<EditGrid | null>(null);
  const undoRef = useRef<Int16Array[]>([]);
  const redoRef = useRef<Int16Array[]>([]);
  const strokeRef = useRef<{ cells: Int16Array; last: number } | null>(null);
  const [, setHistTick] = useState(0);
  const bump = () => setHistTick((n) => n + 1);

  const codeToIdx = useMemo(() => {
    const m = new Map<string, number>();
    craft.palette.forEach((c, i) => m.set(c.code, i));
    return m;
  }, [craft]);

  /* ---------- load a source image (file or motif) ---------- */

  const loadFromImageData = useCallback((data: ImageData, label: string) => {
    setSource({ data, label });
  }, []);

  const loadMotif = useCallback(
    (m: Motif) => {
      loadFromImageData(motifToImageData(m), m.name);
      setConfig((c) => ({ ...c, gridWidth: m.w, gridHeight: m.h }));
    },
    [loadFromImageData],
  );

  const loadFile = useCallback(
    async (file: File) => {
      if (!file.type.startsWith("image/")) return;
      setBusy(true);
      try {
        const bmp = await createImageBitmap(file);
        const scale = Math.min(1, MAX_SRC / Math.max(bmp.width, bmp.height));
        const w = Math.max(1, Math.round(bmp.width * scale));
        const h = Math.max(1, Math.round(bmp.height * scale));
        const c = document.createElement("canvas");
        c.width = w;
        c.height = h;
        const ctx = c.getContext("2d");
        if (!ctx) return;
        ctx.drawImage(bmp, 0, 0, w, h);
        bmp.close();
        const data = ctx.getImageData(0, 0, w, h);
        const ratio = w / h;
        setConfig((cfg) => ({
          ...cfg,
          gridHeight: Math.max(
            8,
            Math.round(cfg.gridWidth / (ratio || 1)),
          ),
        }));
        loadFromImageData(data, file.name);
      } finally {
        setBusy(false);
      }
    },
    [loadFromImageData],
  );

  useEffect(() => {
    if (initialMotif) {
      const m = MOTIFS.find((x) => x.slug === initialMotif);
      if (m) loadMotif(m);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialMotif]);

  /* ---------- recompute pattern when source / config change ---------- */

  useEffect(() => {
    if (!source) return;
    setBusy(true);
    const id = window.setTimeout(() => {
      try {
        const p = generatePattern(source.data, craft, config);
        setPattern(p);
        // Regenerating replaces any manual edits — rebuild the editable grid.
        gridRef.current = patternToGrid(p, craft);
        undoRef.current = [];
        redoRef.current = [];
        bump();
      } finally {
        setBusy(false);
      }
    }, 30);
    return () => window.clearTimeout(id);
  }, [source, config, craft]);

  /* ---------- draw ---------- */

  useEffect(() => {
    if (pattern && canvasRef.current) {
      drawPattern(canvasRef.current, pattern, {
        cell: cellPx,
        showCodes,
        showGrid,
        bead: true,
      });
    }
  }, [pattern, cellPx, showCodes, showGrid]);

  /* ---------- exports ---------- */

  const exportPng = useCallback(() => {
    if (!pattern) return;
    const c = document.createElement("canvas");
    drawPattern(c, pattern, {
      cell: 24,
      showCodes: true,
      showGrid: true,
      bead: true,
    });
    // Free export carries a footer watermark (removed for Pro / commercial).
    const band = 40;
    const out = document.createElement("canvas");
    out.width = c.width;
    out.height = c.height + band;
    const o = out.getContext("2d");
    if (o) {
      o.fillStyle = "#FBF6EE";
      o.fillRect(0, 0, out.width, out.height);
      o.drawImage(c, 0, 0);
      o.fillStyle = "rgba(43,33,24,0.55)";
      o.font = "16px ui-sans-serif, system-ui, sans-serif";
      o.textAlign = "center";
      o.textBaseline = "middle";
      o.fillText(
        "Made free with Beadify · getbeadify.com — free for personal & classroom use",
        out.width / 2,
        c.height + band / 2,
      );
    }
    const a = document.createElement("a");
    a.href = out.toDataURL("image/png");
    a.download = `${source?.label ?? "pattern"}-perler.png`;
    a.click();
  }, [pattern, source]);

  const [saved, setSaved] = useState(false);
  const [pdfBusy, setPdfBusy] = useState(false);
  const saveToDevice = useCallback(() => {
    if (!pattern) return;
    const c = document.createElement("canvas");
    drawPattern(c, pattern, {
      cell: 6,
      showCodes: false,
      showGrid: false,
      bead: true,
    });
    savePattern({
      id: `${Date.now()}`,
      label: source?.label ?? "Pattern",
      thumb: c.toDataURL("image/png"),
      width: pattern.width,
      height: pattern.height,
      beads: pattern.totalBeads,
      colors: pattern.colors.length,
      savedAt: Date.now(),
    });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2000);
  }, [pattern, source]);

  /* ---------- derived ---------- */

  const estMinutes = pattern
    ? Math.round((pattern.totalBeads / 110) * (pattern.colors.length / 6 + 1))
    : 0;

  const exportPdf = useCallback(async () => {
    if (!pattern) return;
    setPdfBusy(true);
    try {
      const { exportPatternPdf } = await import("@/lib/pdf");
      exportPatternPdf(pattern, {
        title: source?.label ?? "pattern",
        brand: craft.brand,
        estMinutes,
      });
    } finally {
      setPdfBusy(false);
    }
  }, [pattern, source, craft, estMinutes]);

  const setCfg = (patch: Partial<PatternConfig>) =>
    setConfig((c) => ({ ...c, ...patch }));

  const toggleExclude = (code: string) =>
    setConfig((c) => ({
      ...c,
      excludedCodes: c.excludedCodes.includes(code)
        ? c.excludedCodes.filter((x) => x !== code)
        : [...c.excludedCodes, code],
    }));

  /* ---------- editor: history + ops ---------- */

  const pushPattern = (g: EditGrid) => setPattern(gridToPattern(g, craft));

  const commitGrid = useCallback(
    (next: Int16Array) => {
      const g = gridRef.current;
      if (!g) return;
      undoRef.current.push(new Int16Array(g.cells));
      if (undoRef.current.length > 50) undoRef.current.shift();
      redoRef.current = [];
      gridRef.current = { cells: next, width: g.width, height: g.height };
      pushPattern(gridRef.current);
      bump();
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [craft],
  );

  const undoEdit = useCallback(() => {
    const g = gridRef.current;
    if (!g || undoRef.current.length === 0) return;
    redoRef.current.push(new Int16Array(g.cells));
    const prev = undoRef.current.pop() as Int16Array;
    gridRef.current = { cells: prev, width: g.width, height: g.height };
    pushPattern(gridRef.current);
    bump();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [craft]);

  const redoEdit = useCallback(() => {
    const g = gridRef.current;
    if (!g || redoRef.current.length === 0) return;
    undoRef.current.push(new Int16Array(g.cells));
    const nxt = redoRef.current.pop() as Int16Array;
    gridRef.current = { cells: nxt, width: g.width, height: g.height };
    pushPattern(gridRef.current);
    bump();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [craft]);

  const removeColor = useCallback(
    (code: string) => {
      const g = gridRef.current;
      const pi = codeToIdx.get(code);
      if (!g || pi === undefined) return;
      commitGrid(removeColorFromGrid(g, craft, pi).cells);
    },
    [craft, codeToIdx, commitGrid],
  );

  const resetEdits = useCallback(() => {
    if (!source) return;
    const p = generatePattern(source.data, craft, config);
    setPattern(p);
    gridRef.current = patternToGrid(p, craft);
    undoRef.current = [];
    redoRef.current = [];
    bump();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [source, craft, config]);

  /* ---------- editor: canvas painting ---------- */

  const cellFromEvent = (
    e: React.PointerEvent<HTMLCanvasElement>,
  ): { x: number; y: number; idx: number } | null => {
    const cv = canvasRef.current;
    const g = gridRef.current;
    if (!cv || !g) return null;
    const r = cv.getBoundingClientRect();
    if (!r.width || !r.height) return null;
    const px = ((e.clientX - r.left) * cv.width) / r.width;
    const py = ((e.clientY - r.top) * cv.height) / r.height;
    const cellW = cellPx;
    const cellH = cellPx * (1 / craft.cellAspect);
    const x = Math.floor(px / cellW);
    const y = Math.floor(py / cellH);
    if (x < 0 || y < 0 || x >= g.width || y >= g.height) return null;
    return { x, y, idx: y * g.width + x };
  };

  const applyStroke = (hit: { x: number; y: number; idx: number }) => {
    const s = strokeRef.current;
    if (!s) return;
    if (hit.idx === s.last) return;
    s.last = hit.idx;
    const val = tool === "erase" ? -1 : paintIdx;
    if (s.cells[hit.idx] === val) return;
    s.cells[hit.idx] = val;
    const cv = canvasRef.current;
    if (cv)
      paintCellRect(
        cv,
        hit.x,
        hit.y,
        tool === "erase" ? null : craft.palette[paintIdx].hex,
        { cell: cellPx, cellAspect: craft.cellAspect, bead: true },
      );
  };

  const onCanvasPointerDown = (
    e: React.PointerEvent<HTMLCanvasElement>,
  ) => {
    if (!editing || !gridRef.current) return;
    const hit = cellFromEvent(e);
    if (!hit) return;
    if (tool === "pick") {
      const v = gridRef.current.cells[hit.idx];
      if (v >= 0) setPaintIdx(v);
      return;
    }
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* synthetic events / unsupported — drag still works via move/up */
    }
    strokeRef.current = {
      cells: new Int16Array(gridRef.current.cells),
      last: -1,
    };
    applyStroke(hit);
  };

  const onCanvasPointerMove = (
    e: React.PointerEvent<HTMLCanvasElement>,
  ) => {
    if (!strokeRef.current) return;
    const hit = cellFromEvent(e);
    if (hit) applyStroke(hit);
  };

  const onCanvasPointerUp = () => {
    const s = strokeRef.current;
    strokeRef.current = null;
    if (s) commitGrid(s.cells);
  };

  useEffect(() => {
    if (!editing) return;
    const onKey = (e: KeyboardEvent) => {
      const mod = e.metaKey || e.ctrlKey;
      if (!mod) return;
      const k = e.key.toLowerCase();
      if (k === "z" && !e.shiftKey) {
        e.preventDefault();
        undoEdit();
      } else if ((k === "z" && e.shiftKey) || k === "y") {
        e.preventDefault();
        redoEdit();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [editing, undoEdit, redoEdit]);

  const canUndo = undoRef.current.length > 0;
  const canRedo = redoRef.current.length > 0;

  const sourceThumb = useMemo(() => {
    if (!source) return "";
    const c = document.createElement("canvas");
    c.width = source.data.width;
    c.height = source.data.height;
    c.getContext("2d")?.putImageData(source.data, 0, 0);
    return c.toDataURL("image/png");
  }, [source]);

  /* ---------- render ---------- */

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_340px] lg:h-[80vh] lg:max-h-[860px] lg:min-h-[580px]">
      {/* ---- stage ---- */}
      <div className="card min-h-[420px] min-w-0 p-4 lg:flex lg:h-full lg:flex-col lg:overflow-hidden">
        {!source ? (
          <label
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              const f = e.dataTransfer.files?.[0];
              if (f) loadFile(f);
            }}
            className={`flex h-full min-h-[380px] cursor-pointer flex-col items-center justify-center rounded-chunk border-2 border-dashed p-8 text-center transition-colors ${
              dragOver
                ? "border-coral bg-coral/5"
                : "border-ink/20 hover:border-ink/40"
            }`}
          >
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) loadFile(f);
              }}
            />
            <div className="mb-3 grid grid-cols-3 gap-1">
              {["#FF6B5B", "#FFC857", "#3CC9A7", "#6FB7E8", "#C42E84", "#FBE122", "#6E4B9E", "#2C5DAE", "#3CA53C"].map(
                (c, i) => (
                  <i
                    key={i}
                    className="block h-4 w-4 rounded-sm"
                    style={{ background: c }}
                  />
                ),
              )}
            </div>
            <p className="font-display text-xl font-semibold">
              Drop a photo here
            </p>
            <p className="mt-1 text-sm text-ink/60">
              or click to choose — JPG, PNG or GIF. Nothing is uploaded; it
              all happens in your browser.
            </p>
            <span className="btn-primary mt-5">Choose image</span>
            <div className="mt-7">
              <p className="text-xs font-medium uppercase tracking-wide text-ink/45">
                or try an example
              </p>
              <div className="mt-2 flex flex-wrap justify-center gap-2">
                {MOTIFS.map((m) => (
                  <button
                    key={m.slug}
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      loadMotif(m);
                    }}
                    className="chip hover:border-coral"
                  >
                    {m.name}
                  </button>
                ))}
              </div>
            </div>
          </label>
        ) : (
          <div className="lg:flex lg:h-full lg:flex-col lg:overflow-hidden">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <button
                className="btn-ghost px-3 py-2 text-sm"
                onClick={() => {
                  setSource(null);
                  setPattern(null);
                  setEditing(false);
                  gridRef.current = null;
                  undoRef.current = [];
                  redoRef.current = [];
                }}
              >
                ← New
              </button>
              <span className="chip max-w-[160px] truncate">
                {source.label}
              </span>
              {busy && (
                <span className="chip border-coral/40 text-coral">
                  Working…
                </span>
              )}
              {pattern && (
                <span className="hidden text-xs text-ink/45 sm:inline">
                  {pattern.width}×{pattern.height} · {pattern.colors.length}{" "}
                  colors
                </span>
              )}
              <button
                className={`ml-auto px-5 py-2 text-sm ${
                  editing ? "btn-primary" : "btn-ghost"
                }`}
                onClick={() => setEditing((v) => !v)}
              >
                {editing ? "✓ Done editing" : "✎ Edit pixels"}
              </button>
            </div>

            {editing && (
              <div className="mb-3 rounded-xl border-2 border-coral/30 bg-coral/5 p-3">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex overflow-hidden rounded-lg border-2 border-ink/15 bg-white">
                    {(
                      [
                        ["paint", "✏", "Paint"],
                        ["erase", "⌫", "Erase"],
                        ["pick", "💧", "Pick"],
                      ] as const
                    ).map(([t, icon, label]) => (
                      <button
                        key={t}
                        onClick={() => setTool(t)}
                        className={`px-3 py-1.5 text-xs font-semibold transition ${
                          tool === t
                            ? "bg-coral text-white"
                            : "text-ink/70 hover:bg-ink/5"
                        }`}
                      >
                        {icon} {label}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => setEditColorsOpen((o) => !o)}
                    className="flex items-center gap-2 rounded-lg border-2 border-ink/15 bg-white px-3 py-1.5 text-xs font-medium hover:border-coral"
                  >
                    <span
                      className="h-4 w-4 rounded border border-ink/20"
                      style={{ background: craft.palette[paintIdx]?.hex }}
                    />
                    {craft.palette[paintIdx]?.name}
                    <span className="text-ink/40">▾</span>
                  </button>
                  <span className="ml-auto text-[11px] text-ink/55">
                    Drag on the grid · ⌘/Ctrl+Z to undo
                  </span>
                </div>
                {editColorsOpen && (
                  <div className="mt-3 grid grid-cols-12 gap-1.5 sm:grid-cols-[repeat(16,minmax(0,1fr))]">
                    {craft.palette.map((c, i) => (
                      <button
                        key={c.code}
                        title={`${c.code} ${c.name}`}
                        onClick={() => {
                          setPaintIdx(i);
                          setTool("paint");
                        }}
                        className={`aspect-square rounded-md border-2 transition ${
                          i === paintIdx
                            ? "scale-110 border-coral ring-2 ring-coral/30"
                            : "border-ink/15 hover:scale-105"
                        }`}
                        style={{ background: c.hex }}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="flex gap-3 lg:min-h-0 lg:flex-1">
              {/* vertical tool rail */}
              <div className="flex w-12 shrink-0 flex-col gap-1.5">
                <RailBtn
                  label="Undo"
                  icon="↺"
                  onClick={undoEdit}
                  disabled={!editing || !canUndo}
                />
                <RailBtn
                  label="Redo"
                  icon="↻"
                  onClick={redoEdit}
                  disabled={!editing || !canRedo}
                />
                <div className="my-0.5 h-px bg-ink/10" />
                <RailBtn
                  label="In"
                  icon="＋"
                  onClick={() => setCellPx((z) => Math.min(26, z + 2))}
                />
                <RailBtn
                  label="Out"
                  icon="－"
                  onClick={() => setCellPx((z) => Math.max(3, z - 2))}
                />
                <RailBtn
                  label="Fit"
                  icon="⤢"
                  onClick={() => setCellPx(12)}
                />
                <div className="my-0.5 h-px bg-ink/10" />
                <RailBtn
                  label="Reset"
                  icon="⟲"
                  onClick={resetEdits}
                  disabled={!editing}
                />
              </div>

              <div className="max-h-[64vh] flex-1 overflow-auto rounded-xl bg-cream p-3 lg:h-full lg:max-h-none">
                <canvas
                  ref={canvasRef}
                  onPointerDown={onCanvasPointerDown}
                  onPointerMove={onCanvasPointerMove}
                  onPointerUp={onCanvasPointerUp}
                  onPointerLeave={onCanvasPointerUp}
                  className={`mx-auto block h-auto max-w-none ${
                    editing
                      ? "cursor-crosshair touch-none select-none"
                      : ""
                  }`}
                />
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-3 text-sm">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={showGrid}
                  onChange={(e) => setShowGrid(e.target.checked)}
                />
                Grid
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={showCodes}
                  onChange={(e) => setShowCodes(e.target.checked)}
                />
                Color codes
              </label>
            </div>
          </div>
        )}
      </div>

      {/* ---- side panel ---- */}
      <aside className="min-w-0 space-y-5 lg:h-full lg:overflow-y-auto lg:pr-1">
        {sourceThumb && (
          <div className="card">
            <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
              <span aria-hidden>🖼️</span> Original
            </h3>
            <div className="mt-3 flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={sourceThumb}
                alt="source"
                className="h-20 w-20 shrink-0 rounded-xl border-2 border-ink/10 object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">
                  {source?.label}
                </p>
                <label className="btn-ghost mt-2 cursor-pointer px-3 py-1.5 text-xs">
                  ⇄ Replace
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) loadFile(f);
                    }}
                  />
                </label>
              </div>
            </div>
          </div>
        )}

        <div className="card">
          <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
            <span aria-hidden>📐</span> Board size
          </h3>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {craft.presets.map((p) => {
              const active =
                config.gridWidth === p.width &&
                config.gridHeight === p.height;
              return (
                <button
                  key={p.label}
                  onClick={() =>
                    setCfg({ gridWidth: p.width, gridHeight: p.height })
                  }
                  className={`rounded-xl border-2 px-2 py-2 text-xs font-medium ${
                    active
                      ? "border-coral bg-coral/10 text-coral-dark"
                      : "border-ink/10 hover:border-ink/30"
                  }`}
                >
                  {p.label}
                </button>
              );
            })}
          </div>
          <div className="mt-3 flex items-center gap-2 text-sm">
            <label className="flex items-center gap-1">
              W
              <input
                type="number"
                min={8}
                max={200}
                value={config.gridWidth}
                onChange={(e) =>
                  setCfg({ gridWidth: Number(e.target.value) })
                }
                className="w-16 rounded-lg border-2 border-ink/15 px-2 py-1"
              />
            </label>
            <label className="flex items-center gap-1">
              H
              <input
                type="number"
                min={8}
                max={200}
                value={config.gridHeight}
                onChange={(e) =>
                  setCfg({ gridHeight: Number(e.target.value) })
                }
                className="w-16 rounded-lg border-2 border-ink/15 px-2 py-1"
              />
            </label>
          </div>
        </div>

        <div className="card space-y-3">
          <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
            <span aria-hidden>🎚️</span> Quality
          </h3>
          <label className="block text-sm">
            Color system
            <select
              value={craftId}
              onChange={(e) => {
                setCraftId(e.target.value);
                setConfig((c) => ({ ...c, excludedCodes: [] }));
              }}
              className="mt-1 w-full rounded-lg border-2 border-ink/15 px-2 py-1.5"
            >
              {CRAFT_ORDER.map((id) => (
                <option key={id} value={id}>
                  {CRAFTS[id].brand} — {CRAFTS[id].palette.length} colors
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm">
            Sampling
            <select
              value={config.sampling}
              onChange={(e) =>
                setCfg({ sampling: e.target.value as "dominant" | "average" })
              }
              className="mt-1 w-full rounded-lg border-2 border-ink/15 px-2 py-1.5"
            >
              <option value="dominant">Dominant — sharp edges (default)</option>
              <option value="average">Average — soft / photo</option>
            </select>
          </label>
          <label className="block text-sm">
            Dithering
            <select
              value={config.dithering}
              onChange={(e) =>
                setCfg({
                  dithering: e.target.value as "none" | "floyd-steinberg",
                })
              }
              className="mt-1 w-full rounded-lg border-2 border-ink/15 px-2 py-1.5"
            >
              <option value="none">None — flat color (pixel art)</option>
              <option value="floyd-steinberg">
                Floyd–Steinberg — smooth gradients
              </option>
            </select>
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={config.removeBackground}
              onChange={(e) => setCfg({ removeBackground: e.target.checked })}
            />
            Remove background
          </label>
        </div>

        <div className="card">
          <button
            className="flex w-full items-center justify-between"
            onClick={() => setPaletteOpen((o) => !o)}
          >
            <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
              <span aria-hidden>🎨</span> Colors I own
            </h3>
            <span className="text-sm text-ink/50">
              {craft.palette.length - config.excludedCodes.length}/
              {craft.palette.length}
            </span>
          </button>
          {paletteOpen && (
            <>
              <p className="mt-2 text-xs text-ink/55">
                Click to exclude colors you don&apos;t have. The pattern
                re-maps to your available beads.
              </p>
              <div className="mt-3 grid grid-cols-8 gap-1.5">
                {craft.palette.map((c) => {
                  const off = config.excludedCodes.includes(c.code);
                  return (
                    <button
                      key={c.code}
                      title={`${c.code} ${c.name}`}
                      onClick={() => toggleExclude(c.code)}
                      className={`aspect-square rounded-md border-2 transition ${
                        off
                          ? "scale-90 border-dashed border-ink/30 opacity-30"
                          : "border-ink/15"
                      }`}
                      style={{ background: c.hex }}
                    />
                  );
                })}
              </div>
              {config.excludedCodes.length > 0 && (
                <button
                  className="mt-3 text-xs font-medium text-coral"
                  onClick={() => setCfg({ excludedCodes: [] })}
                >
                  Reset — use all colors
                </button>
              )}
            </>
          )}
        </div>

        {pattern && (
          <>
            <div className="card">
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
                <span aria-hidden>📊</span> Summary
              </h3>
              <dl className="mt-3 grid grid-cols-3 gap-2 text-center">
                <Stat label="Beads" value={pattern.totalBeads} />
                <Stat label="Colors" value={pattern.colors.length} />
                <Stat label="~ min" value={estMinutes} />
              </dl>
              <button
                className="btn-primary mt-4 w-full px-2 py-2.5 text-sm"
                onClick={exportPdf}
                disabled={pdfBusy}
              >
                {pdfBusy ? "Building PDF…" : "⬇ Download pattern PDF"}
              </button>
              <p className="mt-1 text-center text-[11px] text-ink/45">
                Cover + shopping list + paginated chart with codes
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <button
                  className="btn-ghost px-2 py-2 text-xs"
                  onClick={exportPng}
                  title="Download a PNG image of the chart to share"
                >
                  ⬇ PNG image
                </button>
                <button
                  className="btn-ghost px-2 py-2 text-xs"
                  onClick={saveToDevice}
                >
                  {saved ? "✓ Saved" : "♥ Save"}
                </button>
              </div>
            </div>

            <div className="card">
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
                <span aria-hidden>🧹</span> Bead list &amp; cleanup
              </h3>
              <p className="mt-1 text-xs text-ink/55">
                Sorted by count. Hit ✕ to remove a stray color — it merges
                into the nearest used bead.{" "}
                <span className="text-ink/40">
                  “Buy” links are affiliate links.
                </span>
              </p>
              <ul className="mt-3 max-h-72 space-y-0.5 overflow-auto">
                {pattern.colors.map((c) => (
                  <li
                    key={c.code}
                    className="group flex items-center gap-2 rounded-lg px-1.5 py-1 text-sm hover:bg-cream"
                  >
                    <span
                      className="h-5 w-5 shrink-0 rounded border border-ink/20"
                      style={{ background: c.hex }}
                    />
                    <span className="font-mono text-[11px] text-ink/45">
                      {c.code}
                    </span>
                    <span className="truncate">{c.name}</span>
                    <span className="ml-auto tabular-nums font-semibold">
                      {c.count.toLocaleString()}
                    </span>
                    {craft.shopUrlBase && (
                      <a
                        href={affiliateUrl(craft.shopUrlBase, c.name)}
                        target="_blank"
                        rel="sponsored nofollow noopener"
                        className="text-[11px] text-coral opacity-0 hover:underline group-hover:opacity-100"
                      >
                        buy
                      </a>
                    )}
                    <button
                      onClick={() => removeColor(c.code)}
                      title="Remove this color — merge into the nearest used color"
                      className="flex h-5 w-5 shrink-0 items-center justify-center rounded text-xs text-ink/30 hover:bg-coral hover:text-white"
                    >
                      ✕
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

function RailBtn({
  label,
  icon,
  onClick,
  disabled,
}: {
  label: string;
  icon: string;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={label}
      className="flex flex-col items-center gap-0.5 rounded-lg border-2 border-ink/15 bg-white py-1.5 text-ink/70 transition hover:border-coral hover:text-coral disabled:cursor-not-allowed disabled:opacity-25 disabled:hover:border-ink/15 disabled:hover:text-ink/70"
    >
      <span className="text-base leading-none">{icon}</span>
      <span className="text-[9px] font-medium uppercase tracking-wide">
        {label}
      </span>
    </button>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl bg-cream py-2">
      <div className="font-display text-xl font-bold">
        {value.toLocaleString()}
      </div>
      <div className="text-[11px] uppercase tracking-wide text-ink/50">
        {label}
      </div>
    </div>
  );
}
