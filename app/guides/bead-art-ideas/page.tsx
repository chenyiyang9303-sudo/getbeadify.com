import Link from "next/link";
import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { MotifPreview } from "@/components/MotifPreview";
import {
  CATEGORY_ORDER,
  CATEGORY_META,
  motifsByCategory,
} from "@/lib/sample-motifs";
import { JsonLd, breadcrumbLd, faqLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "50+ Bead Art Ideas & Project Inspiration (Free Patterns)",
  description:
    "Easy, cute and themed bead art ideas — Perler bead art projects, designs and crafts with free printable patterns to start from, or turn your own photo into one.",
  path: "/guides/bead-art-ideas",
  keywords: [
    "bead art ideas",
    "perler bead art ideas",
    "bead art projects",
    "bead art designs",
    "bead art crafts",
    "easy bead art",
    "cute bead art",
  ],
});

const PROJECTS = [
  {
    h: "Keychains & zipper charms",
    p: "Small 16–29 wide designs (hearts, stars, fruit) fuse fast and clip onto bags — the most beginner-friendly bead art project.",
  },
  {
    h: "Coasters & trivets",
    p: "A 32×32 board makes a sturdy coaster. Geometric and gem designs look sharp and are easy two-to-three color builds.",
  },
  {
    h: "Fridge magnets",
    p: "Glue a magnet strip behind any small motif. Smileys, flowers and leaves make a quick cute bead art set.",
  },
  {
    h: "Holiday decorations",
    p: "Trees, suns and stars become ornaments and garlands — seasonal bead art crafts kids can follow square by square.",
  },
  {
    h: "Photo portraits",
    p: "Upload a pet or family photo and turn it into a large fuse-bead portrait — the most personal bead art project of all.",
  },
  {
    h: "Wall pixel scenes",
    p: "Tile several boards into one big pixel scene. Plan it at a larger grid in the generator first.",
  },
];

const FAQ = [
  {
    q: "What are easy bead art ideas for beginners?",
    a: "Start with small, low-color designs — hearts, stars, smileys and simple fruit. They fuse quickly, forgive mistakes, and only need two or three colors.",
  },
  {
    q: "What can I do with finished bead art?",
    a: "Common projects: keychains, fridge magnets, coasters, ornaments, bag charms and framed pixel scenes. Add a magnet, keyring or cord after ironing.",
  },
  {
    q: "How do I get cute bead art ideas from my own photos?",
    a: "Upload any photo in the generator — it turns it into a printable bead chart with real color codes, so you can bead a custom design instead of copying one.",
  },
  {
    q: "Are these bead art ideas free to use?",
    a: "Yes. Every linked pattern is an original, copyright-free design, free for personal and classroom use.",
  },
];

export default function BeadArtIdeasPage() {
  return (
    <PageShell>
      <article className="container-x py-12">
        <nav className="text-sm text-ink/50">
          <Link href="/guides" className="hover:text-coral">
            Guides
          </Link>{" "}
          / <span className="text-ink/70">Bead art ideas</span>
        </nav>
        <h1 className="mt-4 font-display text-4xl font-bold">
          Bead Art Ideas &amp; Project Inspiration
        </h1>
        <p className="mt-3 max-w-2xl text-ink/65">
          Stuck for a design? Here are easy, cute and themed Perler bead art
          ideas — every one links to a free printable pattern you can resize
          and recolor, or use the{" "}
          <Link href="/generator" className="text-coral hover:underline">
            generator
          </Link>{" "}
          to turn your own photo into a custom one.
        </p>

        {CATEGORY_ORDER.map((cat) => (
          <section key={cat} className="mt-12">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl font-semibold">
                  {CATEGORY_META[cat].label} ideas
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
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {motifsByCategory(cat).map((m) => (
                <Link
                  key={m.slug}
                  href={`/patterns/${m.slug}`}
                  className="card transition hover:border-coral"
                >
                  <div className="rounded-lg bg-cream p-3">
                    <MotifPreview slug={m.slug} cell={8} />
                  </div>
                  <p className="mt-3 font-semibold">{m.name}</p>
                  <p className="text-xs text-ink/50">Free pattern →</p>
                </Link>
              ))}
            </div>
          </section>
        ))}

        <section className="mt-16">
          <h2 className="font-display text-2xl font-semibold">
            Bead art project ideas
          </h2>
          <p className="mt-2 max-w-2xl text-ink/65">
            Already have a design? Here is what to actually make with it.
          </p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((p) => (
              <div key={p.h} className="card">
                <h3 className="font-display text-lg font-semibold">{p.h}</h3>
                <p className="mt-2 text-sm text-ink/65">{p.p}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 max-w-3xl">
          <h2 className="font-display text-2xl font-semibold">FAQ</h2>
          <div className="mt-4 space-y-3">
            {FAQ.map((f) => (
              <details key={f.q} className="card">
                <summary className="cursor-pointer font-semibold">
                  {f.q}
                </summary>
                <p className="mt-2 text-sm text-ink/65">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <div className="mt-14 card bg-cream">
          <h2 className="font-display text-xl font-semibold">
            Turn your own idea into a pattern
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-ink/65">
            Upload any photo and get a printable bead chart with real color
            codes — free, private, nothing uploaded.
          </p>
          <Link href="/generator" className="btn-primary mt-4">
            Open the generator
          </Link>
        </div>
      </article>

      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
          { name: "Bead art ideas", path: "/guides/bead-art-ideas" },
        ])}
      />
      <JsonLd data={faqLd(FAQ)} />
    </PageShell>
  );
}
