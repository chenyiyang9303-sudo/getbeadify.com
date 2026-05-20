import Link from "next/link";
import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Perler Bead Guides",
  description:
    "Practical Perler bead guides: how to iron beads without burning them, pegboard and bead size charts, and tips for turning photos into patterns.",
  path: "/guides",
  keywords: ["perler bead guides", "how to iron perler beads", "perler bead size chart"],
});

const GUIDES = [
  {
    href: "/guides/bead-art-ideas",
    title: "50+ bead art ideas & project inspiration",
    blurb:
      "Easy, cute and themed Perler bead art ideas — with free patterns to start from.",
  },
  {
    href: "/guides/how-to-iron-perler-beads",
    title: "How to iron Perler beads",
    blurb:
      "Heat, paper, timing and how to avoid flat or melted-through results.",
  },
  {
    href: "/guides/perler-bead-size-chart",
    title: "Perler bead size & pegboard chart",
    blurb:
      "5mm vs 2.6mm, board dimensions, and how grid size maps to finished size.",
  },
];

export default function GuidesPage() {
  return (
    <PageShell>
      <section className="container-x py-12">
        <h1 className="font-display text-4xl font-bold">Perler Bead Guides</h1>
        <p className="mt-3 max-w-2xl text-ink/65">
          Short, practical answers to the questions that come up between a
          generated pattern and a finished, fused piece.
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {GUIDES.map((g) => (
            <Link
              key={g.href}
              href={g.href}
              className="card transition hover:border-coral"
            >
              <h2 className="font-display text-xl font-semibold">
                {g.title}
              </h2>
              <p className="mt-2 text-sm text-ink/65">{g.blurb}</p>
              <span className="mt-4 inline-block text-sm font-medium text-coral">
                Read →
              </span>
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
