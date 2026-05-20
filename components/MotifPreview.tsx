"use client";

import { useEffect, useRef } from "react";
import { generatePattern } from "@/lib/pattern-engine/engine";
import { getCraft } from "@/lib/crafts";
import { drawPattern } from "@/lib/render";
import { getMotif, motifToImageData } from "@/lib/sample-motifs";

export function MotifPreview({
  slug,
  cell = 14,
  showCodes = false,
}: {
  slug: string;
  cell?: number;
  showCodes?: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const m = getMotif(slug);
    if (!m || !ref.current) return;
    const pattern = generatePattern(
      motifToImageData(m),
      getCraft("perler"),
      {
        gridWidth: m.w,
        gridHeight: m.h,
        sampling: "dominant",
        dithering: "none",
        removeBackground: true,
        excludedCodes: [],
      },
    );
    drawPattern(ref.current, pattern, {
      cell,
      showCodes,
      showGrid: true,
      bead: true,
    });
  }, [slug, cell, showCodes]);

  return (
    <canvas
      ref={ref}
      className="mx-auto block h-auto max-w-full rounded-lg"
      aria-label={`${slug} Perler bead pattern preview`}
    />
  );
}
