import type { Pattern } from "./pattern-engine/types";

export interface DrawOptions {
  /** Pixel size of one cell. */
  cell: number;
  showCodes: boolean;
  showGrid: boolean;
  /** Bead (rounded + hole) vs flat square — flat is faster for huge grids. */
  bead: boolean;
}

/** Draw a pattern onto a canvas. Returns the pixel size it used. */
export function drawPattern(
  canvas: HTMLCanvasElement,
  pattern: Pattern,
  opts: DrawOptions,
): void {
  const cellW = opts.cell;
  const cellH = opts.cell * (1 / pattern.cellAspect);
  const W = Math.ceil(pattern.width * cellW);
  const H = Math.ceil(pattern.height * cellH);
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.fillStyle = "#FBF6EE";
  ctx.fillRect(0, 0, W, H);

  const drawBead = cellW >= 6 && opts.bead;
  for (let y = 0; y < pattern.height; y++) {
    for (let x = 0; x < pattern.width; x++) {
      const cell = pattern.cells[y * pattern.width + x];
      if (cell.colorIndex < 0) continue;
      const color = pattern.colors[cell.colorIndex];
      const px = x * cellW;
      const py = y * cellH;
      ctx.fillStyle = color.hex;
      if (drawBead) {
        roundRect(ctx, px + 1, py + 1, cellW - 2, cellH - 2, cellW * 0.28);
        ctx.fill();
        // bead hole
        ctx.fillStyle = "rgba(0,0,0,0.10)";
        ctx.beginPath();
        ctx.arc(
          px + cellW / 2,
          py + cellH / 2,
          Math.max(1, cellW * 0.13),
          0,
          Math.PI * 2,
        );
        ctx.fill();
      } else {
        ctx.fillRect(px, py, Math.ceil(cellW), Math.ceil(cellH));
      }

      if (opts.showCodes && cellW >= 16) {
        ctx.fillStyle = readableInk(color.hex);
        ctx.font = `${Math.floor(cellW * 0.34)}px ui-sans-serif, system-ui`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(
          color.code.replace(/^P/, ""),
          px + cellW / 2,
          py + cellH / 2,
        );
      }
    }
  }

  if (opts.showGrid && cellW >= 5) {
    ctx.strokeStyle = "rgba(43,33,24,0.12)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x <= pattern.width; x++) {
      const gx = Math.round(x * cellW) + 0.5;
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, H);
    }
    for (let y = 0; y <= pattern.height; y++) {
      const gy = Math.round(y * cellH) + 0.5;
      ctx.moveTo(0, gy);
      ctx.lineTo(W, gy);
    }
    ctx.stroke();
    // bold every 10 cells for counting
    ctx.strokeStyle = "rgba(43,33,24,0.35)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let x = 0; x <= pattern.width; x += 10) {
      const gx = Math.round(x * cellW) + 0.5;
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, H);
    }
    for (let y = 0; y <= pattern.height; y += 10) {
      const gy = Math.round(y * cellH) + 0.5;
      ctx.moveTo(0, gy);
      ctx.lineTo(W, gy);
    }
    ctx.stroke();
  }
}

/**
 * Paint a single cell directly onto an already-drawn canvas. Used for smooth
 * brush dragging without re-rendering the whole pattern each pointer move.
 * Geometry matches drawPattern exactly.
 */
export function paintCellRect(
  canvas: HTMLCanvasElement,
  x: number,
  y: number,
  hex: string | null,
  opts: { cell: number; cellAspect: number; bead: boolean },
): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const cellW = opts.cell;
  const cellH = opts.cell * (1 / opts.cellAspect);
  const px = x * cellW;
  const py = y * cellH;

  ctx.fillStyle = "#FBF6EE";
  ctx.fillRect(px, py, Math.ceil(cellW), Math.ceil(cellH));
  if (!hex) return;

  if (cellW >= 6 && opts.bead) {
    ctx.fillStyle = hex;
    roundRect(ctx, px + 1, py + 1, cellW - 2, cellH - 2, cellW * 0.28);
    ctx.fill();
    ctx.fillStyle = "rgba(0,0,0,0.10)";
    ctx.beginPath();
    ctx.arc(
      px + cellW / 2,
      py + cellH / 2,
      Math.max(1, cellW * 0.13),
      0,
      Math.PI * 2,
    );
    ctx.fill();
  } else {
    ctx.fillStyle = hex;
    ctx.fillRect(px, py, Math.ceil(cellW), Math.ceil(cellH));
  }
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

function readableInk(hex: string): string {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.6 ? "rgba(43,33,24,0.7)" : "rgba(255,255,255,0.85)";
}
