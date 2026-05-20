import { hexToRgb } from "./pattern-engine/color";

/**
 * Original, copyright-free motifs. They power the generator's "try an
 * example" button and the seeded /patterns library — no third-party IP
 * (Pokémon, Minecraft, etc.) is bundled, by design.
 *
 * Each motif is a pure function: normalized cell -> hex or null (background).
 */
export type MotifCategory = "love" | "sky" | "nature" | "food" | "fun";

export interface Motif {
  slug: string;
  name: string;
  category: MotifCategory;
  w: number;
  h: number;
  blurb: string;
  color: (cx: number, cy: number) => string | null;
}

export const CATEGORY_META: Record<
  MotifCategory,
  { label: string; blurb: string }
> = {
  love: {
    label: "Love & Hearts",
    blurb: "Hearts and sweet motifs — the most-pinned beginner Perler designs.",
  },
  sky: {
    label: "Sky & Space",
    blurb: "Stars, moons, suns and rainbows — bright, easy builds.",
  },
  nature: {
    label: "Nature & Plants",
    blurb: "Leaves, flowers and trees — calm, two-to-three-color patterns.",
  },
  food: {
    label: "Food & Fruit",
    blurb: "Cute fruit and food charms — perfect keychain-sized projects.",
  },
  fun: {
    label: "Fun & Icons",
    blurb: "Smileys, gems and simple icons kids love to make.",
  },
};

function heart(cx: number, cy: number): string | null {
  // x in [-1.3,1.3], y flipped so the lobes are on top
  const x = (cx - 0.5) * 2.7;
  const y = (0.5 - cy) * 2.7 + 0.35;
  const v = Math.pow(x * x + y * y - 1, 3) - x * x * y * y * y;
  if (v <= 0) {
    const edge = Math.pow(x * x + y * y - 1, 3) - x * x * y * y * y;
    return edge > -0.45 ? "#C42E84" : "#F26D9C";
  }
  return null;
}

function star(cx: number, cy: number): string | null {
  const dx = cx - 0.5;
  const dy = cy - 0.5;
  const ang = Math.atan2(dy, dx);
  const r = Math.hypot(dx, dy);
  const k = 5;
  const spike = 0.5 + 0.5 * Math.cos(k * (ang + Math.PI / 2));
  const radius = 0.16 + 0.32 * spike;
  if (r <= radius) return r > radius - 0.07 ? "#F0AE2E" : "#FBE122";
  return null;
}

function flower(cx: number, cy: number): string | null {
  const dx = cx - 0.5;
  const dy = cy - 0.5;
  const r = Math.hypot(dx, dy);
  if (r < 0.12) return "#F2A03D"; // center
  const ang = Math.atan2(dy, dx);
  const petal = 0.32 + 0.16 * Math.abs(Math.cos(3 * ang));
  if (r <= petal) return r > petal - 0.06 ? "#D5337E" : "#F39FB3";
  return null;
}

function leaf(cx: number, cy: number): string | null {
  const x = (cx - 0.5) * 2;
  const y = (cy - 0.5) * 2;
  const lens = x * x * 3 + y * y * 0.9;
  if (lens <= 1) {
    if (Math.abs(x) < 0.05) return "#1F6B3A"; // vein
    return lens > 0.78 ? "#1F6B3A" : "#3CA53C";
  }
  return null;
}

function rainbow(cx: number, cy: number): string | null {
  const x = (cx - 0.5) * 2;
  const y = (cy - 0.18) * 1.0;
  const r = Math.hypot(x, y);
  if (y < -0.02) return null; // only the arc, nothing above center
  const bands = [
    [0.92, "#E63B2E"],
    [0.78, "#F6883B"],
    [0.64, "#FBE122"],
    [0.5, "#3CA53C"],
    [0.36, "#2C5DAE"],
  ] as const;
  for (const [rad, hex] of bands) {
    if (r <= rad && r > rad - 0.14) return hex as string;
  }
  return null;
}

function cherry(cx: number, cy: number): string | null {
  // two berries
  const b1 = Math.hypot(cx - 0.36, cy - 0.7);
  const b2 = Math.hypot(cx - 0.66, cy - 0.74);
  if (b1 <= 0.16) return b1 > 0.12 ? "#A0492C" : "#E63B2E";
  if (b2 <= 0.16) return b2 > 0.12 ? "#A0492C" : "#E63B2E";
  // stems: two curves up to a leaf
  const s1 = Math.abs(cx - (0.36 + (0.55 - cy) * 0.5)) < 0.035 && cy < 0.56;
  const s2 = Math.abs(cx - (0.66 - (0.55 - cy) * 0.2)) < 0.035 && cy < 0.6;
  if ((s1 || s2) && cy > 0.2) return "#1F6B3A";
  // leaf
  const lx = (cx - 0.58) * 2.4;
  const ly = (cy - 0.2) * 2.4;
  if (lx * lx + ly * ly * 3 <= 1) return "#3CA53C";
  return null;
}

function moon(cx: number, cy: number): string | null {
  const r = Math.hypot(cx - 0.5, cy - 0.5);
  const cut = Math.hypot(cx - 0.66, cy - 0.42);
  if (r <= 0.42 && cut > 0.36) return r > 0.37 ? "#F0AE2E" : "#FBE122";
  return null;
}

function sun(cx: number, cy: number): string | null {
  const dx = cx - 0.5;
  const dy = cy - 0.5;
  const r = Math.hypot(dx, dy);
  if (r <= 0.24) return r > 0.2 ? "#F0AE2E" : "#FBE122";
  const a = Math.atan2(dy, dx);
  const ray = 0.28 + 0.16 * Math.pow(Math.max(0, Math.cos(10 * a)), 8);
  if (r > 0.27 && r <= ray) return "#F6883B";
  return null;
}

function tree(cx: number, cy: number): string | null {
  const dx = Math.abs(cx - 0.5);
  if (cy > 0.8 && cy < 0.94 && dx < 0.06) return "#6B4A2E"; // trunk
  const tiers: [number, number, number][] = [
    [0.16, 0.46, 0.3],
    [0.36, 0.66, 0.4],
    [0.54, 0.82, 0.48],
  ];
  for (const [ty, by, hw] of tiers) {
    if (cy >= ty && cy <= by) {
      const w = hw * ((cy - ty) / (by - ty));
      if (dx <= w) return cy > by - 0.04 ? "#1F6B3A" : "#3CA53C";
    }
  }
  return null;
}

function apple(cx: number, cy: number): string | null {
  if (Math.abs(cx - 0.5) < 0.022 && cy > 0.12 && cy < 0.26) return "#6B4A2E";
  const lx = (cx - 0.62) * 3.2;
  const ly = (cy - 0.2) * 3.2;
  if (lx * lx * 0.7 + ly * ly * 2 <= 1) return "#3CA53C"; // leaf
  const x = (cx - 0.5) * 2.15;
  const y = (cy - 0.55) * 2.15;
  const body = x * x + y * y * 0.82;
  if (body <= 1 && cy > 0.22)
    return body > 0.74 ? "#9A2B27" : x < -0.15 ? "#E1545A" : "#E63B2E";
  return null;
}

function smiley(cx: number, cy: number): string | null {
  const dx = cx - 0.5;
  const dy = cy - 0.5;
  const r = Math.hypot(dx, dy);
  if (r > 0.42) return null;
  if (
    Math.hypot(cx - 0.37, cy - 0.42) < 0.055 ||
    Math.hypot(cx - 0.63, cy - 0.42) < 0.055
  )
    return "#2B2118";
  const md = Math.hypot(dx, (cy - 0.44) * 1.05);
  if (cy > 0.52 && md > 0.17 && md < 0.23) return "#2B2118";
  return r > 0.38 ? "#F0AE2E" : "#FBE122";
}

function diamond(cx: number, cy: number): string | null {
  const x = Math.abs(cx - 0.5);
  const y = Math.abs(cy - 0.5);
  if (x / 0.34 + y / 0.44 <= 1) {
    if (y < 0.02) return "#BFE3F2";
    return cx - 0.5 + (cy - 0.5) < 0 ? "#6FB7E8" : "#2C5DAE";
  }
  return null;
}

export const MOTIFS: Motif[] = [
  {
    slug: "heart",
    name: "Heart",
    category: "love",
    w: 58,
    h: 58,
    blurb:
      "A classic two-tone heart — the friendliest first Perler project and a quick way to test the generator.",
    color: heart,
  },
  {
    slug: "star",
    name: "Star",
    category: "sky",
    w: 58,
    h: 58,
    blurb:
      "A five-point star in two yellows. Great for garlands and keychains.",
    color: star,
  },
  {
    slug: "flower",
    name: "Flower",
    category: "nature",
    w: 58,
    h: 58,
    blurb: "A simple three-petal flower with a warm center.",
    color: flower,
  },
  {
    slug: "leaf",
    name: "Leaf",
    category: "nature",
    w: 58,
    h: 58,
    blurb: "A single leaf with a center vein — easy two-green build.",
    color: leaf,
  },
  {
    slug: "rainbow",
    name: "Rainbow",
    category: "sky",
    w: 58,
    h: 58,
    blurb:
      "A five-band rainbow arc — a bright, beginner-friendly build that shows off the palette.",
    color: rainbow,
  },
  {
    slug: "cherries",
    name: "Cherries",
    category: "food",
    w: 58,
    h: 58,
    blurb:
      "Two cherries with stems and a leaf — a small, cheerful keychain-sized project.",
    color: cherry,
  },
  {
    slug: "moon",
    name: "Crescent Moon",
    category: "sky",
    w: 58,
    h: 58,
    blurb: "A simple crescent moon — a calm two-tone night-time motif.",
    color: moon,
  },
  {
    slug: "sun",
    name: "Sun",
    category: "sky",
    w: 58,
    h: 58,
    blurb: "A bright rayed sun — cheerful and quick to build.",
    color: sun,
  },
  {
    slug: "tree",
    name: "Pine Tree",
    category: "nature",
    w: 58,
    h: 58,
    blurb: "A three-tier pine tree with a trunk — great for holiday sets.",
    color: tree,
  },
  {
    slug: "apple",
    name: "Apple",
    category: "food",
    w: 58,
    h: 58,
    blurb: "A red apple with a leaf — a tidy classroom-friendly project.",
    color: apple,
  },
  {
    slug: "smiley",
    name: "Smiley",
    category: "fun",
    w: 58,
    h: 58,
    blurb: "A round smiley face — the classic kids' first bead design.",
    color: smiley,
  },
  {
    slug: "diamond",
    name: "Gem",
    category: "fun",
    w: 58,
    h: 58,
    blurb: "A faceted blue gem — a crisp two-tone geometric build.",
    color: diamond,
  },
];

export const CATEGORY_ORDER: MotifCategory[] = [
  "love",
  "sky",
  "nature",
  "food",
  "fun",
];

export function motifsByCategory(cat: MotifCategory): Motif[] {
  return MOTIFS.filter((m) => m.category === cat);
}

export function getMotif(slug: string): Motif | undefined {
  return MOTIFS.find((m) => m.slug === slug);
}

/** Rasterize a motif to ImageData so the engine can consume it like a photo. */
export function motifToImageData(m: Motif, scale = 6): ImageData {
  const W = m.w * scale;
  const H = m.h * scale;
  const img = new ImageData(W, H);
  for (let py = 0; py < H; py++) {
    for (let px = 0; px < W; px++) {
      const hex = m.color((px + 0.5) / W, (py + 0.5) / H);
      const o = (py * W + px) * 4;
      if (hex) {
        const [r, g, b] = hexToRgb(hex);
        img.data[o] = r;
        img.data[o + 1] = g;
        img.data[o + 2] = b;
        img.data[o + 3] = 255;
      } else {
        img.data[o] = 255;
        img.data[o + 1] = 255;
        img.data[o + 2] = 255;
        img.data[o + 3] = 255;
      }
    }
  }
  return img;
}
