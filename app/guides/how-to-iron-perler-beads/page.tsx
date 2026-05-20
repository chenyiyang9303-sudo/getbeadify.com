import Link from "next/link";
import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { JsonLd, howToLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "How to Iron Perler Beads & Fuse Bead Art (Without Wrecking It)",
  description:
    "Step-by-step: how to iron perler beads and fuse / melty bead art — the right heat, ironing paper, timing per side, and how to fix flat or melted-through results.",
  path: "/guides/how-to-iron-perler-beads",
  keywords: [
    "how to iron perler beads",
    "how to iron bead art",
    "how to do bead art",
    "ironing perler beads",
    "iron bead art",
    "perler bead ironing paper",
  ],
});

const STEPS = [
  {
    name: "Set up a stable surface",
    text: "Keep beads on the pegboard. Work on a hard, heat-safe surface so the layout does not shift.",
  },
  {
    name: "Cover with ironing paper",
    text: "Lay parchment or the paper from the bead kit over the design. Never touch the iron directly to beads.",
  },
  {
    name: "Use medium heat, no steam",
    text: "Set the iron to medium (no steam). Move it in slow circles for 10–20 seconds, checking often.",
  },
  {
    name: "Check, then flip",
    text: "Lift the paper to check the rings have just fused. Let it cool, pop it off the board, then lightly iron the back.",
  },
  {
    name: "Flatten while warm",
    text: "Press the still-warm piece under a flat heavy object so it cools dead flat instead of curling.",
  },
];

export default function Page() {
  return (
    <PageShell>
      <article className="container-x max-w-3xl py-12">
        <nav className="text-sm text-ink/50">
          <Link href="/guides" className="hover:text-coral">
            Guides
          </Link>{" "}
          / <span className="text-ink/70">How to iron Perler beads</span>
        </nav>
        <h1 className="mt-5 font-display text-4xl font-bold">
          How to iron Perler beads
        </h1>
        <p className="mt-4 text-lg text-ink/70">
          Fusing is where good bead art gets ruined. The same steps work for
          Perler, Hama and Artkal — “fuse”, “melty” and “iron beads” are all
          the same craft. The goal is rings that just melt together — not
          flattened blobs and not loose beads.
        </p>

        <ol className="mt-8 space-y-5">
          {STEPS.map((s, i) => (
            <li key={s.name} className="card">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-coral font-bold text-white">
                  {i + 1}
                </span>
                <h2 className="font-display text-xl font-semibold">
                  {s.name}
                </h2>
              </div>
              <p className="mt-2 text-ink/70">{s.text}</p>
            </li>
          ))}
        </ol>

        <h2 className="mt-12 font-display text-2xl font-semibold">
          Fixing common mistakes
        </h2>
        <ul className="mt-4 space-y-2 text-ink/70">
          <li>
            <strong>Holes fully closed:</strong> too much heat or time — shorten
            passes and check every 8–10 seconds.
          </li>
          <li>
            <strong>Beads still loose:</strong> not enough heat — go back in
            short bursts rather than one long press.
          </li>
          <li>
            <strong>Warped piece:</strong> it cooled unevenly — always flatten
            under weight while warm.
          </li>
        </ul>

        <div className="mt-12 card bg-cream">
          <p className="font-semibold">Ready to make something?</p>
          <p className="mt-1 text-sm text-ink/65">
            Turn a photo into a pattern in the{" "}
            <Link href="/generator" className="text-coral hover:underline">
              generator
            </Link>{" "}
            or start from a{" "}
            <Link href="/patterns" className="text-coral hover:underline">
              free template
            </Link>
            .
          </p>
        </div>
      </article>
      <JsonLd data={howToLd("How to iron Perler beads", STEPS)} />
    </PageShell>
  );
}
