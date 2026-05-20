import Link from "next/link";
import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Perler Bead Size & Pegboard Chart",
  description:
    "Perler bead size chart: 5mm vs 2.6mm mini beads, standard pegboard dimensions, and how your generator grid size maps to a finished piece.",
  path: "/guides/perler-bead-size-chart",
  keywords: [
    "perler bead size chart",
    "5mm vs 2.6mm perler beads",
    "perler pegboard size",
  ],
});

const ROWS = [
  ["Standard (Midi)", "5 mm", "29 × 29", "≈ 14.5 × 14.5 cm"],
  ["Mini", "2.6 mm", "Varies", "Fine detail, harder to fuse"],
  ["Large square board", "5 mm", "58 × 58", "≈ 29 × 29 cm (4 boards)"],
  ["Coaster board", "5 mm", "≈ 32 × 32", "drink coaster size"],
];

export default function Page() {
  return (
    <PageShell>
      <article className="container-x max-w-3xl py-12">
        <nav className="text-sm text-ink/50">
          <Link href="/guides" className="hover:text-coral">
            Guides
          </Link>{" "}
          / <span className="text-ink/70">Bead size chart</span>
        </nav>
        <h1 className="mt-5 font-display text-4xl font-bold">
          Perler bead size &amp; pegboard chart
        </h1>
        <p className="mt-4 text-lg text-ink/70">
          Pick a grid size in the generator and this is roughly what you will
          hold when it is finished.
        </p>

        <div className="mt-8 overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-ink/15 text-left">
                <th className="py-2 pr-4">Board</th>
                <th className="py-2 pr-4">Bead size</th>
                <th className="py-2 pr-4">Typical grid</th>
                <th className="py-2">Finished size</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r[0]} className="border-b border-ink/10">
                  {r.map((c, i) => (
                    <td key={i} className="py-2.5 pr-4">
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className="mt-12 font-display text-2xl font-semibold">
          5mm vs 2.6mm — which to use
        </h2>
        <p className="mt-3 text-ink/70">
          5mm (standard / Midi) beads are the default: easy to place, forgiving
          to iron, and what most patterns assume. 2.6mm mini beads pack far
          more detail into the same space but are fiddly and melt fast — only
          worth it for small, high-detail pieces.
        </p>

        <div className="mt-12 card bg-cream">
          <p className="text-sm text-ink/65">
            Set your board size in the{" "}
            <Link href="/generator" className="text-coral hover:underline">
              pattern generator
            </Link>{" "}
            — presets match the boards in this chart.
          </p>
        </div>
      </article>
    </PageShell>
  );
}
