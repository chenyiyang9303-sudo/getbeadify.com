import type { Craft } from "../pattern-engine/types";
import { perler } from "./perler";
import { hama } from "./hama";
import { artkal } from "./artkal";

/**
 * Craft registry. The engine and UI are craft-agnostic: a craft is just a
 * palette + cellAspect + template, so brands are drop-in. Palettes are real,
 * MIT-sourced data (see each file's header).
 */
export const CRAFTS: Record<string, Craft> = {
  perler,
  hama,
  artkal,
};

/** Display order for the Color System selector. */
export const CRAFT_ORDER = ["perler", "hama", "artkal"] as const;

export const DEFAULT_CRAFT = "perler";

export function getCraft(id: string): Craft {
  return CRAFTS[id] ?? perler;
}
