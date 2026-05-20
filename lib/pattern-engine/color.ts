import type { RGB, LAB } from "./types";

export function hexToRgb(hex: string): RGB {
  const h = hex.replace("#", "");
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
  ];
}

export function rgbToHex([r, g, b]: RGB): string {
  const c = (n: number) =>
    Math.max(0, Math.min(255, Math.round(n)))
      .toString(16)
      .padStart(2, "0");
  return `#${c(r)}${c(g)}${c(b)}`.toUpperCase();
}

/**
 * sRGB -> linear RGB -> XYZ (D65) -> CIE Lab.
 * Lab is perceptually closer to human vision than RGB, so nearest-color
 * matching in Lab produces far better bead palettes than raw RGB distance.
 */
export function rgbToLab([r, g, b]: RGB): LAB {
  let sr = r / 255;
  let sg = g / 255;
  let sb = b / 255;

  const lin = (c: number) =>
    c > 0.04045 ? Math.pow((c + 0.055) / 1.055, 2.4) : c / 12.92;
  sr = lin(sr);
  sg = lin(sg);
  sb = lin(sb);

  // sRGB D65 matrix
  let x = sr * 0.4124 + sg * 0.3576 + sb * 0.1805;
  let y = sr * 0.2126 + sg * 0.7152 + sb * 0.0722;
  let z = sr * 0.0193 + sg * 0.1192 + sb * 0.9505;

  // Normalize to D65 white point
  x /= 0.95047;
  y /= 1.0;
  z /= 1.08883;

  const f = (t: number) =>
    t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116;
  const fx = f(x);
  const fy = f(y);
  const fz = f(z);

  return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
}

/** CIE76 Delta-E: Euclidean distance in Lab. Fast and good enough for beads. */
export function deltaE76(a: LAB, b: LAB): number {
  const dl = a[0] - b[0];
  const da = a[1] - b[1];
  const db = a[2] - b[2];
  return Math.sqrt(dl * dl + da * da + db * db);
}
