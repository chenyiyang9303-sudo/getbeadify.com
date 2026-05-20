import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { Generator } from "@/components/generator/Generator";
import { JsonLd, howToLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Perler Bead Pattern Generator — Fuse / Melty Bead Art",
  description:
    "Upload a photo and instantly generate a printable fuse bead pattern with color codes and counts. Works for Perler, Hama & Artkal melty / iron bead art. Free and private.",
  path: "/generator",
  keywords: [
    "perler bead pattern generator",
    "bead pattern generator",
    "fuse bead art",
    "melted bead art",
    "iron bead art",
    "melty bead art",
    "perler bead pattern maker",
    "free perler bead patterns",
  ],
});

export default async function GeneratorPage({
  searchParams,
}: {
  searchParams: Promise<{ m?: string }>;
}) {
  const { m } = await searchParams;
  return (
    <PageShell>
      <section className="container-x py-10">
        <h1 className="font-display text-3xl font-bold sm:text-4xl">
          Perler Bead Pattern Generator
        </h1>
        <p className="mt-2 max-w-2xl text-ink/65">
          Drop in a photo, choose your pegboard size, and get a clean,
          printable bead chart with exact color codes and counts. Everything
          runs in your browser — your image is never uploaded.
        </p>
        <div className="mt-8">
          <Generator initialMotif={m} />
        </div>

        <div className="mt-14 max-w-3xl space-y-4 text-ink/70">
          <h2 className="font-display text-2xl font-semibold">
            How the generator works
          </h2>
          <p>
            The image is divided into a grid the size of your pegboard. Each
            cell is reduced to a single representative color, then matched to
            the closest real Perler bead using a perceptual color model so the
            result looks right to the eye — not just numerically close.
          </p>
          <p>
            Turn on dithering for photos with gradients, or keep it off for
            crisp pixel-art. Background removal strips a plain backdrop so your
            subject stands out on the board.
          </p>
          <p>
            “Perler”, “fuse”, “melty” and “iron beads” are the same craft —
            this generator works for all of them. Switch the Color System to
            match Perler, Hama or Artkal codes, then iron your finished bead
            art with parchment on medium heat.
          </p>
        </div>
      </section>
      <JsonLd
        data={howToLd("How to make a Perler bead pattern from a photo", [
          {
            name: "Upload a photo",
            text: "Drag a JPG or PNG into the generator, or pick a built-in template.",
          },
          {
            name: "Choose a pegboard size",
            text: "Select a preset like 29×29 or set a custom width and height.",
          },
          {
            name: "Tune quality",
            text: "Pick dominant or average sampling and toggle dithering and background removal.",
          },
          {
            name: "Print or export",
            text: "Download a PNG, print the chart, or export the color list as CSV.",
          },
        ])}
      />
    </PageShell>
  );
}
