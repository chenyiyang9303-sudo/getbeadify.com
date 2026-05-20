import type { Craft, Pattern, UsedColor } from "./types";
import { deltaE76, rgbToLab } from "./color";

/**
 * Editable representation: a flat grid of palette indices (index into
 * craft.palette), with -1 meaning background / empty.
 *
 * The generator keeps this grid as the source of truth once a pattern exists.
 * Every edit mutates the grid, then a Pattern is re-derived for rendering,
 * bead counts, export and save — so the rest of the UI needs no changes.
 */
export interface EditGrid {
  cells: Int16Array;
  width: number;
  height: number;
}

function paletteIndexByCode(craft: Craft): Map<string, number> {
  const m = new Map<string, number>();
  craft.palette.forEach((c, i) => m.set(c.code, i));
  return m;
}

/** Build an editable grid from a freshly generated pattern. */
export function patternToGrid(pattern: Pattern, craft: Craft): EditGrid {
  const byCode = paletteIndexByCode(craft);
  const cells = new Int16Array(pattern.width * pattern.height);
  for (let i = 0; i < pattern.cells.length; i++) {
    const ci = pattern.cells[i].colorIndex;
    if (ci < 0) {
      cells[i] = -1;
    } else {
      const code = pattern.colors[ci]?.code;
      cells[i] = code !== undefined ? (byCode.get(code) ?? -1) : -1;
    }
  }
  return { cells, width: pattern.width, height: pattern.height };
}

/** Re-derive a Pattern (sorted colors + counts) from the editable grid. */
export function gridToPattern(grid: EditGrid, craft: Craft): Pattern {
  const counts = new Map<number, number>();
  for (let i = 0; i < grid.cells.length; i++) {
    const p = grid.cells[i];
    if (p < 0) continue;
    counts.set(p, (counts.get(p) ?? 0) + 1);
  }

  const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]);
  const remap = new Map<number, number>();
  const colors: UsedColor[] = sorted.map(([pi, count], newIdx) => {
    remap.set(pi, newIdx);
    return { ...craft.palette[pi], count };
  });

  const cells = new Array(grid.cells.length);
  let totalBeads = 0;
  for (let i = 0; i < grid.cells.length; i++) {
    const p = grid.cells[i];
    if (p < 0) {
      cells[i] = { colorIndex: -1 };
    } else {
      cells[i] = { colorIndex: remap.get(p) ?? 0 };
      totalBeads++;
    }
  }

  return {
    width: grid.width,
    height: grid.height,
    cellAspect: craft.cellAspect,
    template: craft.template,
    cells,
    colors,
    totalBeads,
  };
}

export function cloneGrid(grid: EditGrid): EditGrid {
  return {
    cells: new Int16Array(grid.cells),
    width: grid.width,
    height: grid.height,
  };
}

export function cellAt(grid: EditGrid, x: number, y: number): number {
  if (x < 0 || y < 0 || x >= grid.width || y >= grid.height) return -2;
  return grid.cells[y * grid.width + x];
}

/**
 * Remove one palette color from the grid ("click to remove noise"): every
 * cell using it is remapped to the nearest *other color already in use*
 * (perceptual Lab distance). If it was the only color, those cells become
 * background.
 */
export function removeColorFromGrid(
  grid: EditGrid,
  craft: Craft,
  removeIdx: number,
): EditGrid {
  const present = new Set<number>();
  for (let i = 0; i < grid.cells.length; i++) {
    const p = grid.cells[i];
    if (p >= 0 && p !== removeIdx) present.add(p);
  }

  const out = cloneGrid(grid);
  if (present.size === 0) {
    for (let i = 0; i < out.cells.length; i++) {
      if (out.cells[i] === removeIdx) out.cells[i] = -1;
    }
    return out;
  }

  const targetLab = rgbToLab(craft.palette[removeIdx].rgb);
  let best = -1;
  let bestD = Infinity;
  for (const idx of present) {
    const d = deltaE76(targetLab, rgbToLab(craft.palette[idx].rgb));
    if (d < bestD) {
      bestD = d;
      best = idx;
    }
  }
  for (let i = 0; i < out.cells.length; i++) {
    if (out.cells[i] === removeIdx) out.cells[i] = best;
  }
  return out;
}
