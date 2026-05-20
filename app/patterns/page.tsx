import Link from "next/link";
import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { MotifPreview } from "@/components/MotifPreview";
import {
  MOTIFS,
  CATEGORY_ORDER,
  CATEGORY_META,
  motifsByCategory,
} from "@/lib/sample-motifs";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Free Perler Bead Patterns & Bead Art Designs",
  description:
    "Browse free, printable bead art patterns and Perler bead art designs. Open any design in the generator to resize it, swap colors and print a chart with a bead count.",
  path: "/patterns",
  keywords: [
    "free perler bead patterns",
    "bead art patterns",
    "bead art designs",
    "perler bead art patterns",
    "perler bead patterns",
    "printable bead patterns",
  ],
});

export default function PatternsPage() {
  return (
    <PageShell>
      <section className="container-x py-12">
        <h1 className="font-display text-4xl font-bold">
          Free Perler Bead Patterns &amp; Bead Art Designs
        </h1>
        <p className="mt-3 max-w-2xl text-ink/65">
          Original, copyright-free bead art designs you can print and build
          today. Need inspiration first? See{" "}
          <Link
            href="/guides/bead-art-ideas"
            className="text-coral hover:underline"
          >
            bead art ideas
          </Link>
          . Open any pattern in the generator to change the size, recolor it
          for the beads you own, or print a gridded chart with a bead count.
        </p>

        <p className="mt-4 text-sm text-ink/45">
          {MOTIFS.length} free patterns across {CATEGORY_ORDER.length}{" "}
          categories
        </p>

        {CATEGORY_ORDER.map((cat) => (
          <div key={cat} className="mt-12">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl font-semibold">
                  {CATEGORY_META[cat].label}
                </h2>
                <p className="mt-1 text-sm text-ink/55">
                  {CATEGORY_META[cat].blurb}
                </p>
              </div>
              <Link
                href={`/patterns/category/${cat}`}
                className="text-sm font-medium text-coral hover:underline"
              >
                All {CATEGORY_META[cat].label} →
              </Link>
            </div>
            <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {motifsByCategory(cat).map((m) => (
                <Link
                  key={m.slug}
                  href={`/patterns/${m.slug}`}
                  className="card transition hover:border-coral"
                >
                  <div className="rounded-lg bg-cream p-3">
                    <MotifPreview slug={m.slug} cell={9} />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold">
                    {m.name} Perler Pattern
                  </h3>
                  <p className="mt-1 text-sm text-ink/55">
                    {m.w}×{m.h} grid · free printable
                  </p>
                </Link>
              ))}
            </div>
          </div>
        ))}

        <p className="mt-14 max-w-2xl text-sm text-ink/60">
          Want something specific? Use the{" "}
          <Link href="/generator" className="text-coral hover:underline">
            pattern generator
          </Link>{" "}
          to turn any photo of your own into a bead chart.
        </p>
      </section>
    </PageShell>
  );
}
