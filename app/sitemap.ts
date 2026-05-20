import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { MOTIFS, CATEGORY_ORDER } from "@/lib/sample-motifs";
import { CRAFT_ORDER } from "@/lib/crafts";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPaths = [
    "/",
    "/generator",
    "/tools/photo-to-perler-bead-pattern",
    "/tools/image-to-perler-bead-pattern",
    "/tools/hama-bead-pattern-maker",
    "/tools/artkal-bead-pattern-maker",
    "/patterns",
    ...CATEGORY_ORDER.map((c) => `/patterns/category/${c}`),
    "/showcase",
    "/pricing",
    "/guides",
    "/guides/bead-art-ideas",
    "/guides/how-to-iron-perler-beads",
    "/guides/perler-bead-size-chart",
    ...CRAFT_ORDER.map((id) => `/brands/${id}/color-chart`),
    "/legal/privacy",
    "/legal/terms",
    "/legal/cookies",
  ];

  return [
    ...staticPaths.map((p) => ({
      url: `${SITE.url}${p}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: p === "/" ? 1 : 0.7,
    })),
    ...MOTIFS.map((m) => ({
      url: `${SITE.url}/patterns/${m.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
