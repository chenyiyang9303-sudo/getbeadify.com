import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { MotifPreview } from "@/components/MotifPreview";
import {
  MOTIFS,
  getMotif,
  motifsByCategory,
  CATEGORY_META,
} from "@/lib/sample-motifs";
import { getCraft } from "@/lib/crafts";
import { computeMotifStats } from "@/lib/motif-stats";
import {
  JsonLd,
  breadcrumbLd,
  faqLd,
  howToLd,
  pageMetadata,
} from "@/lib/seo";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return MOTIFS.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const m = getMotif(slug);
  if (!m) return {};
  const s = computeMotifStats(m, getCraft("perler"));
  return pageMetadata({
    title: `${m.name} Perler Bead Pattern — Free Printable Chart`,
    description: `Free ${m.name.toLowerCase()} Perler bead pattern: ${m.w}×${m.h} grid, ${s.colorCount} colors, ~${s.totalBeads} beads. Printable chart with codes — open in the generator to resize or recolor for Hama & Artkal.`,
    path: `/patterns/${m.slug}`,
    keywords: [
      `${m.slug} perler bead pattern`,
      `${m.slug} bead pattern`,
      `${m.slug} hama bead pattern`,
      `free ${m.slug} perler pattern`,
      `easy ${m.slug} bead pattern`,
    ],
  });
}

const HOW_TO = [
  {
    name: "Print or open the chart",
    text: "Open this design in the generator and print the gridded chart, or follow it on screen. Each cell is one bead.",
  },
  {
    name: "Sort your beads first",
    text: "Pre-sort the colors in the palette breakdown before you start so you do not break flow mid-build.",
  },
  {
    name: "Build the outline, then fill",
    text: "Place the main silhouette first, then fill large color blocks, then the small accent details last.",
  },
  {
    name: "Check, then fuse",
    text: "Compare against the preview before ironing — especially edges and high-contrast areas — then fuse with parchment on medium heat.",
  },
];

export default async function PatternPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const m = getMotif(slug);
  if (!m) notFound();

  const craft = getCraft("perler");
  const stats = computeMotifStats(m, craft);
  const catMeta = CATEGORY_META[m.category];

  const sameCat = motifsByCategory(m.category).filter(
    (x) => x.slug !== m.slug,
  );
  const related = [
    ...sameCat,
    ...MOTIFS.filter(
      (x) => x.category !== m.category && x.slug !== m.slug,
    ),
  ].slice(0, 6);

  const faq = [
    {
      q: `What is the ${m.name.toLowerCase()} Perler bead pattern?`,
      a: `It is an original, copyright-free ${m.name.toLowerCase()} design turned into a bead chart with a clear pixel grid and a full color breakdown. It works as both a visual preview and a real build reference — not a thin image post.`,
    },
    {
      q: `Is the ${m.name.toLowerCase()} pattern beginner-friendly?`,
      a: `This build is rated ${stats.difficulty.toLowerCase()} — about ${stats.colorCount} colors and ${stats.totalBeads} beads on a ${m.w}×${m.h} grid. Pre-sorting the palette first keeps it manageable.`,
    },
    {
      q: "How many beads and colors does it use?",
      a: `Roughly ${stats.totalBeads} beads across ${stats.colorCount} colors in the Perler system. The exact counts update if you resize or recolor it in the generator.`,
    },
    {
      q: "Can I make this with Hama or Artkal beads?",
      a: "Yes. Open it in the generator and switch the Color System to Hama or Artkal — the chart re-maps to that brand's real color codes and counts.",
    },
    {
      q: "Can I resize it?",
      a: `The default is ${m.w}×${m.h}, but you can set any size up to 200×200 in the generator. Larger grids keep more detail; smaller ones are faster to build.`,
    },
    {
      q: "Is it free to use?",
      a: "Yes — this is an original design, free for personal and classroom use. No account or sign-up needed to print it.",
    },
  ];

  const tags = [
    m.slug,
    m.name.toLowerCase(),
    catMeta.label.toLowerCase(),
    "free perler pattern",
    "printable bead chart",
    "pixel craft",
  ];

  return (
    <PageShell>
      <article className="container-x py-10">
        <nav className="text-sm text-ink/50">
          <Link href="/patterns" className="hover:text-coral">
            Patterns
          </Link>{" "}
          /{" "}
          <Link
            href={`/patterns/category/${m.category}`}
            className="hover:text-coral"
          >
            {catMeta.label}
          </Link>{" "}
          / <span className="text-ink/70">{m.name}</span>
        </nav>

        <div className="mt-6 grid gap-10 lg:grid-cols-2">
          <div className="card bg-cream">
            <MotifPreview slug={m.slug} cell={14} showCodes />
          </div>
          <div>
            <span className="chip border-mint/40 text-mint-dark">
              Free original pattern
            </span>
            <h1 className="mt-3 font-display text-4xl font-bold">
              {m.name} Perler Bead Pattern
            </h1>
            <p className="mt-3 text-ink/70">{m.blurb}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {[
                `${m.w}×${m.h} grid`,
                `${stats.colorCount} colors`,
                `${stats.totalBeads.toLocaleString()} beads`,
                stats.difficulty,
                `~${stats.estMinutes} min`,
              ].map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link href={`/generator?m=${m.slug}`} className="btn-primary">
                Open in generator →
              </Link>
              <Link
                href={`/patterns/category/${m.category}`}
                className="btn-ghost"
              >
                More {catMeta.label}
              </Link>
            </div>
            <p className="mt-4 text-xs text-ink/50">
              In the generator you can resize this design, recolor it to the
              beads you own, switch to Hama/Artkal, and print a chart with a
              bead count.
            </p>
          </div>
        </div>

        {/* about */}
        <div className="mt-14 grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="font-display text-2xl font-semibold">
              About this pattern
            </h2>
            <p className="mt-3 text-ink/70">
              This {m.name.toLowerCase()} bead chart keeps the main silhouette
              and color blocking intact so it works as both a preview and a
              real build reference. It uses a {m.w}×{m.h} grid,{" "}
              {stats.colorCount} colors and about {stats.totalBeads} beads in
              the Perler system, which keeps the page useful for crafters and
              for searchers looking for a free {m.name.toLowerCase()} Perler
              bead pattern.
            </p>
            <p className="mt-3 text-ink/70">
              It is an original design (no third-party characters), so it is
              free for personal and classroom use. Resize it, recolor it to
              the beads you own, or switch to Hama or Artkal codes in the
              generator.
            </p>

            <h2 className="mt-10 font-display text-2xl font-semibold">
              How to make it
            </h2>
            <ol className="mt-4 space-y-3">
              {HOW_TO.map((step, i) => (
                <li key={step.name} className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-coral text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="text-ink/70">
                    <strong>{step.name}.</strong> {step.text}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* specs + palette */}
          <div className="space-y-5">
            <div className="card">
              <h2 className="font-display text-lg font-semibold">
                Pattern specs
              </h2>
              <dl className="mt-3 space-y-2 text-sm">
                {[
                  ["Grid size", `${m.w} × ${m.h}`],
                  ["Difficulty", stats.difficulty],
                  ["Color system", "Perler"],
                  ["Colors", String(stats.colorCount)],
                  ["Beads", stats.totalBeads.toLocaleString()],
                  ["Est. time", `~${stats.estMinutes} min`],
                  ["License", "Original · free"],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-3">
                    <dt className="text-ink/50">{k}</dt>
                    <dd className="font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="card">
              <h2 className="font-display text-lg font-semibold">
                Palette breakdown
              </h2>
              <ul className="mt-3 space-y-1.5">
                {stats.colors.slice(0, 12).map((c) => (
                  <li
                    key={c.code}
                    className="flex items-center gap-2 text-sm"
                  >
                    <span
                      className="h-4 w-4 shrink-0 rounded border border-ink/15"
                      style={{ background: c.hex }}
                    />
                    <span className="font-mono text-[11px] text-ink/45">
                      {c.code}
                    </span>
                    <span className="truncate">{c.name}</span>
                    <span className="ml-auto tabular-nums text-ink/60">
                      {c.count.toLocaleString()}
                    </span>
                  </li>
                ))}
              </ul>
              {stats.colorCount > 12 && (
                <p className="mt-2 text-xs text-ink/45">
                  + {stats.colorCount - 12} more colors — full list in the
                  generator
                </p>
              )}
            </div>
          </div>
        </div>

        {/* faq */}
        <div className="mt-14 max-w-3xl">
          <h2 className="font-display text-2xl font-semibold">FAQ</h2>
          <div className="mt-4 space-y-3">
            {faq.map((f) => (
              <details key={f.q} className="card">
                <summary className="cursor-pointer font-semibold">
                  {f.q}
                </summary>
                <p className="mt-2 text-sm text-ink/65">{f.a}</p>
              </details>
            ))}
          </div>
        </div>

        {/* tags */}
        <div className="mt-10 flex flex-wrap items-center gap-2">
          <span className="text-sm text-ink/45">Tags:</span>
          {tags.map((t) => (
            <span key={t} className="chip text-xs">
              {t}
            </span>
          ))}
        </div>

        {/* related */}
        <div className="mt-14">
          <h2 className="font-display text-2xl font-semibold">
            Related patterns
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/patterns/${r.slug}`}
                className="card transition hover:border-coral"
              >
                <div className="rounded-lg bg-cream p-3">
                  <MotifPreview slug={r.slug} cell={8} />
                </div>
                <p className="mt-3 font-semibold">{r.name} Pattern</p>
                <p className="text-xs text-ink/50">
                  {CATEGORY_META[r.category].label}
                </p>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-14 card bg-cream">
          <h2 className="font-display text-xl font-semibold">
            Make your own pattern
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-ink/65">
            Upload any photo of your own and turn it into a printable bead
            chart with real color codes — free, private, nothing uploaded.
          </p>
          <Link href="/generator" className="btn-primary mt-4">
            Open the generator
          </Link>
        </div>
      </article>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: `${m.name} Perler Bead Pattern`,
          description: m.blurb,
          isAccessibleForFree: true,
          creator: { "@type": "Organization", name: SITE.name },
          url: `${SITE.url}/patterns/${m.slug}`,
          keywords: tags.join(", "),
        }}
      />
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Patterns", path: "/patterns" },
          { name: catMeta.label, path: `/patterns/category/${m.category}` },
          { name: m.name, path: `/patterns/${m.slug}` },
        ])}
      />
      <JsonLd
        data={howToLd(`How to make the ${m.name} Perler bead pattern`, HOW_TO)}
      />
      <JsonLd data={faqLd(faq)} />
    </PageShell>
  );
}
