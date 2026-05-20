export type RGB = [number, number, number];
export type LAB = [number, number, number];

export interface PaletteColor {
  /** Brand color code, e.g. "P01" */
  code: string;
  /** Human readable name, e.g. "White" */
  name: string;
  hex: string;
  rgb: RGB;
  /** Optional special finish: glow / glitter / clear / striped */
  finish?: string;
}

/**
 * A craft is anything that maps an image onto a colored grid: perler beads,
 * Hama beads, diamond painting, cross stitch, etc. The engine is craft
 * agnostic — a craft is just a palette + grid aspect ratio + output template.
 */
export interface Craft {
  id: string;
  /** e.g. "Perler" */
  brand: string;
  /** e.g. "perler-beads" */
  slug: string;
  /** width / height of a single cell. 1 = square (beads). Knitting ~0.78. */
  cellAspect: number;
  /** Rendering style for the output grid. */
  template: "beads" | "squares" | "symbols";
  palette: PaletteColor[];
  /** Common board / hoop presets users pick from. */
  presets: { label: string; width: number; height: number }[];
  /** Affiliate / shop base URL; color codes get appended at render time. */
  shopUrlBase?: string;
}

export type SamplingMode = "dominant" | "average";
export type Dithering = "none" | "floyd-steinberg";

export interface PatternConfig {
  gridWidth: number;
  gridHeight: number;
  sampling: SamplingMode;
  dithering: Dithering;
  /** Remove a uniform border background (flood fill from edges). */
  removeBackground: boolean;
  /** Color codes the user does NOT own / wants excluded from the result. */
  excludedCodes: string[];
}

export interface PatternCell {
  /** -1 means background / empty. Otherwise index into pattern.colors. */
  colorIndex: number;
}

export interface UsedColor extends PaletteColor {
  count: number;
}

export interface Pattern {
  width: number;
  height: number;
  cellAspect: number;
  template: Craft["template"];
  /** Row-major grid, length === width * height. */
  cells: PatternCell[];
  /** Distinct palette colors actually used, with bead counts, sorted desc. */
  colors: UsedColor[];
  totalBeads: number;
}
