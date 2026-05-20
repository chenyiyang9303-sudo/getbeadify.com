import type {
  Craft,
  LAB,
  Pattern,
  PatternConfig,
  RGB,
  UsedColor,
} from "./types";
import { deltaE76, rgbToLab } from "./color";

/**
 * Image -> grid pattern pipeline.
 *
 * The five stages mirror how every grid-craft tool works (beads, diamond
 * painting, cross stitch). This implementation is written from scratch; only
 * the algorithm class (area sampling / Lab quantization / FS dithering /
 * flood-fill background removal) is shared, and algorithms are not
 * copyrightable. No third-party (AGPL) code is reused.
 *
 *   1. Cell sampling   (dominant bucket OR area average)
 *   2. Optional dithering (Floyd–Steinberg, against the palette)
 *   3. Quantization    (nearest palette color in CIE Lab / Delta-E)
 *   4. Background removal (flood fill from the border ring)
 *   5. Aggregation     (bead counts, sorted color list)
 */
export function generatePattern(
  image: ImageData,
  craft: Craft,
  config: PatternConfig,
): Pattern {
  const W = clampInt(config.gridWidth, 8, 200);
  const H = clampInt(config.gridHeight, 8, 200);

  // --- Build the working palette (respect "colors I don't own"). ---
  let palette = craft.palette.filter(
    (c) => !config.excludedCodes.includes(c.code),
  );
  if (palette.length === 0) palette = craft.palette;
  const paletteLab: LAB[] = palette.map((c) => rgbToLab(c.rgb));

  // --- Stage 1: sample each grid cell to a representative RGB. ---
  const sampled: RGB[] =
    config.sampling === "average"
      ? sampleAverage(image, W, H)
      : sampleDominant(image, W, H);

  // Memoize nearest-palette lookups; many cells share a color.
  const matchCache = new Map<number, number>();
  const nearest = (rgb: RGB): number => {
    const key = (rgb[0] << 16) | (rgb[1] << 8) | rgb[2];
    const hit = matchCache.get(key);
    if (hit !== undefined) return hit;
    const lab = rgbToLab(rgb);
    let best = 0;
    let bestD = Infinity;
    for (let i = 0; i < paletteLab.length; i++) {
      const d = deltaE76(lab, paletteLab[i]);
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    }
    matchCache.set(key, best);
    return best;
  };

  // --- Stage 2 + 3: quantize, optionally with error diffusion. ---
  const paletteIndex = new Int32Array(W * H);
  if (config.dithering === "floyd-steinberg") {
    const buf: RGB[] = sampled.map((p) => [p[0], p[1], p[2]]);
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const idx = y * W + x;
        const old = buf[idx];
        const pi = nearest([
          clampByte(old[0]),
          clampByte(old[1]),
          clampByte(old[2]),
        ]);
        paletteIndex[idx] = pi;
        const chosen = palette[pi].rgb;
        const er = old[0] - chosen[0];
        const eg = old[1] - chosen[1];
        const eb = old[2] - chosen[2];
        diffuse(buf, x + 1, y, W, H, er, eg, eb, 7 / 16);
        diffuse(buf, x - 1, y + 1, W, H, er, eg, eb, 3 / 16);
        diffuse(buf, x, y + 1, W, H, er, eg, eb, 5 / 16);
        diffuse(buf, x + 1, y + 1, W, H, er, eg, eb, 1 / 16);
      }
    }
  } else {
    for (let i = 0; i < sampled.length; i++) {
      paletteIndex[i] = nearest(sampled[i]);
    }
  }

  // --- Stage 4: optional background removal via border flood fill. ---
  const isBackground = new Uint8Array(W * H);
  if (config.removeBackground) {
    floodFillBackground(paletteIndex, W, H, isBackground);
  }

  // --- Stage 5: aggregate used colors and remap. ---
  const counts = new Map<number, number>();
  for (let i = 0; i < paletteIndex.length; i++) {
    if (isBackground[i]) continue;
    counts.set(paletteIndex[i], (counts.get(paletteIndex[i]) ?? 0) + 1);
  }

  const usedSorted = [...counts.entries()].sort((a, b) => b[1] - a[1]);
  const remap = new Map<number, number>();
  const colors: UsedColor[] = usedSorted.map(([pi, count], newIdx) => {
    remap.set(pi, newIdx);
    return { ...palette[pi], count };
  });

  const cells = new Array(W * H);
  let totalBeads = 0;
  for (let i = 0; i < paletteIndex.length; i++) {
    if (isBackground[i]) {
      cells[i] = { colorIndex: -1 };
    } else {
      cells[i] = { colorIndex: remap.get(paletteIndex[i]) ?? 0 };
      totalBeads++;
    }
  }

  return {
    width: W,
    height: H,
    cellAspect: craft.cellAspect,
    template: craft.template,
    cells,
    colors,
    totalBeads,
  };
}

/* ----------------------------- sampling --------------------------------- */

function sampleAverage(image: ImageData, W: number, H: number): RGB[] {
  const { data, width, height } = image;
  const out: RGB[] = new Array(W * H);
  for (let gy = 0; gy < H; gy++) {
    for (let gx = 0; gx < W; gx++) {
      const x0 = Math.floor((gx * width) / W);
      const x1 = Math.max(x0 + 1, Math.floor(((gx + 1) * width) / W));
      const y0 = Math.floor((gy * height) / H);
      const y1 = Math.max(y0 + 1, Math.floor(((gy + 1) * height) / H));
      let r = 0;
      let g = 0;
      let b = 0;
      let n = 0;
      for (let y = y0; y < y1; y++) {
        for (let x = x0; x < x1; x++) {
          const p = (y * width + x) * 4;
          const a = data[p + 3] / 255;
          r += data[p] * a;
          g += data[p + 1] * a;
          b += data[p + 2] * a;
          n += a;
        }
      }
      n = n || 1;
      out[gy * W + gx] = [r / n, g / n, b / n];
    }
  }
  return out;
}

/**
 * Dominant-color sampling: histogram the cell's pixels into coarse RGB
 * buckets, take the modal bucket, then average the real pixels inside it.
 * This keeps crisp edges instead of the muddy gray fringes that plain
 * averaging produces on pixel-art and logos.
 */
function sampleDominant(image: ImageData, W: number, H: number): RGB[] {
  const { data, width, height } = image;
  const out: RGB[] = new Array(W * H);
  const SHIFT = 4; // 16 levels / channel -> 4096 buckets
  for (let gy = 0; gy < H; gy++) {
    for (let gx = 0; gx < W; gx++) {
      const x0 = Math.floor((gx * width) / W);
      const x1 = Math.max(x0 + 1, Math.floor(((gx + 1) * width) / W));
      const y0 = Math.floor((gy * height) / H);
      const y1 = Math.max(y0 + 1, Math.floor(((gy + 1) * height) / H));

      const hist = new Map<number, number>();
      let bestKey = -1;
      let bestCount = 0;
      for (let y = y0; y < y1; y++) {
        for (let x = x0; x < x1; x++) {
          const p = (y * width + x) * 4;
          if (data[p + 3] < 16) continue; // ignore transparent
          const key =
            ((data[p] >> SHIFT) << 8) |
            ((data[p + 1] >> SHIFT) << 4) |
            (data[p + 2] >> SHIFT);
          const c = (hist.get(key) ?? 0) + 1;
          hist.set(key, c);
          if (c > bestCount) {
            bestCount = c;
            bestKey = key;
          }
        }
      }

      if (bestKey === -1) {
        out[gy * W + gx] = [255, 255, 255];
        continue;
      }
      // Average the true colors that fell in the winning bucket.
      let r = 0;
      let g = 0;
      let b = 0;
      let n = 0;
      for (let y = y0; y < y1; y++) {
        for (let x = x0; x < x1; x++) {
          const p = (y * width + x) * 4;
          if (data[p + 3] < 16) continue;
          const key =
            ((data[p] >> SHIFT) << 8) |
            ((data[p + 1] >> SHIFT) << 4) |
            (data[p + 2] >> SHIFT);
          if (key !== bestKey) continue;
          r += data[p];
          g += data[p + 1];
          b += data[p + 2];
          n++;
        }
      }
      n = n || 1;
      out[gy * W + gx] = [r / n, g / n, b / n];
    }
  }
  return out;
}

/* --------------------------- dithering ---------------------------------- */

function diffuse(
  buf: RGB[],
  x: number,
  y: number,
  W: number,
  H: number,
  er: number,
  eg: number,
  eb: number,
  f: number,
): void {
  if (x < 0 || x >= W || y < 0 || y >= H) return;
  const c = buf[y * W + x];
  c[0] += er * f;
  c[1] += eg * f;
  c[2] += eb * f;
}

/* ----------------------- background removal ----------------------------- */

/**
 * Flood fill inward from every border cell. Cells reachable from the edge
 * that share the dominant border color are treated as background. This only
 * strips a connected, edge-touching backdrop — interior regions of the same
 * color are kept.
 */
function floodFillBackground(
  paletteIndex: Int32Array,
  W: number,
  H: number,
  out: Uint8Array,
): void {
  const borderCount = new Map<number, number>();
  for (let x = 0; x < W; x++) {
    bump(borderCount, paletteIndex[x]);
    bump(borderCount, paletteIndex[(H - 1) * W + x]);
  }
  for (let y = 0; y < H; y++) {
    bump(borderCount, paletteIndex[y * W]);
    bump(borderCount, paletteIndex[y * W + (W - 1)]);
  }
  let bgColor = -1;
  let bgMax = 0;
  for (const [k, v] of borderCount) {
    if (v > bgMax) {
      bgMax = v;
      bgColor = k;
    }
  }
  if (bgColor === -1) return;

  const queue: number[] = [];
  const push = (i: number) => {
    if (out[i] || paletteIndex[i] !== bgColor) return;
    out[i] = 1;
    queue.push(i);
  };
  for (let x = 0; x < W; x++) {
    push(x);
    push((H - 1) * W + x);
  }
  for (let y = 0; y < H; y++) {
    push(y * W);
    push(y * W + (W - 1));
  }
  while (queue.length) {
    const i = queue.pop() as number;
    const x = i % W;
    const y = (i / W) | 0;
    if (x > 0) push(i - 1);
    if (x < W - 1) push(i + 1);
    if (y > 0) push(i - W);
    if (y < H - 1) push(i + W);
  }
}

/* ----------------------------- helpers ---------------------------------- */

function bump(m: Map<number, number>, k: number): void {
  m.set(k, (m.get(k) ?? 0) + 1);
}

function clampInt(n: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, Math.round(n || lo)));
}

function clampByte(n: number): number {
  return n < 0 ? 0 : n > 255 ? 255 : n;
}
