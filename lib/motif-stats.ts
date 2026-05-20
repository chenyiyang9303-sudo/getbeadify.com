import type { Craft } from "./pattern-engine/types";
import { hexToRgb, rgbToLab, deltaE76 } from "./pattern-engine/color";
import type { Motif } from "./sample-motifs";

export interface MotifStats {
  totalBeads: number;
  colorCount: number;
  colors: { code: string; name: string; hex: string; count: number }[];
  difficulty: "Beginner" | "Easy" | "Intermediate";
  estMinutes: number;
}

/**
 * Server-safe (no canvas/DOM): sample the motif's pure color function across
 * its grid, map each cell to the nearest real palette bead in Lab space, and
 * aggregate accurate specs. Gives the pattern detail page genuine,
 * non-fabricated numbers — the same engine logic, runnable at build time.
 */
export function computeMotifStats(m: Motif, craft: Craft): MotifStats {
  const palLab = craft.palette.map((c) => rgbToLab(c.rgb));
  const cache = new Map<string, number>();
  const counts = new Map<number, number>();
  let total = 0;

  for (let y = 0; y < m.h; y++) {
    for (let x = 0; x < m.w; x++) {
      const hex = m.color((x + 0.5) / m.w, (y + 0.5) / m.h);
      if (!hex) continue;
      total++;
      let pi = cache.get(hex);
      if (pi === undefined) {
        const lab = rgbToLab(hexToRgb(hex));
        let best = 0;
        let bd = Infinity;
        for (let i = 0; i < palLab.length; i++) {
          const d = deltaE76(lab, palLab[i]);
          if (d < bd) {
            bd = d;
            best = i;
          }
        }
        pi = best;
        cache.set(hex, pi);
      }
      counts.set(pi, (counts.get(pi) ?? 0) + 1);
    }
  }

  const colors = [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([pi, count]) => ({
      code: craft.palette[pi].code,
      name: craft.palette[pi].name,
      hex: craft.palette[pi].hex,
      count,
    }));

  const colorCount = colors.length;
  const estMinutes = Math.max(
    1,
    Math.round((total / 110) * (colorCount / 6 + 1)),
  );
  const difficulty =
    colorCount <= 3 ? "Beginner" : colorCount <= 6 ? "Easy" : "Intermediate";

  return { totalBeads: total, colorCount, colors, difficulty, estMinutes };
}
