import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { MotifPreview } from "@/components/MotifPreview";
import {
  CATEGORY_ORDER,
  CATEGORY_META,
  motifsByCategory,
  type MotifCategory,
} from "@/lib/sample-motifs";
import { JsonLd, breadcrumbLd, pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

function isCategory(v: string): v is MotifCategory {
  return (CATEGORY_ORDER as string[]).includes(v);
}

export function generateStaticParams() {
  return CATEGORY_ORDER.map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  if (!isCategory(category)) return {};
  const meta = CATEGORY_META[category];
  return pageMetadata({
    title: `${meta.label} Perler Bead Patterns — Free & Printable`,
    description: `${meta.blurb} Free printable ${meta.label.toLowerCase()} Perler bead patterns — open any in the generator to resize and recolor.`,
    path: `/patterns/category/${category}`,
    keywords: [
      `${category} perler bead patterns`,
      `${meta.label.toLowerCase()} perler patterns`,
      `free ${category} bead patterns`,
      `easy ${category} perler patterns`,
    ],
  });
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  if (!isCategory(category)) notFound();
  const meta = CATEGORY_META[category];
  const motifs = motifsByCategory(category);
  const others = CATEGORY_ORDER.filter((c) => c !== category);

  return (
    <PageShell>
      <section className="container-x py-12">
        <nav className="text-sm text-ink/50">
          <Link href="/patterns" className="hover:text-coral">
            Patterns
          </Link>{" "}
          / <span className="text-ink/70">{meta.label}</span>
        </nav>
        <h1 className="mt-4 font-display text-4xl font-bold">
          {meta.label} Perler Bead Patterns
        </h1>
        <p className="mt-3 max-w-2xl text-ink/65">
          {meta.blurb} Every design is original and free — open it in the{" "}
          <Link href="/generator" className="text-coral hover:underline">
            generator
          </Link>{" "}
          to resize, recolor for the beads you own, and print a chart with a
          bead count.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {motifs.map((m) => (
            <Link
              key={m.slug}
              href={`/patterns/${m.slug}`}
              className="card transition hover:border-coral"
            >
              <div className="rounded-lg bg-cream p-3">
                <MotifPreview slug={m.slug} cell={9} />
              </div>
              <h2 className="mt-4 font-display text-xl font-semibold">
                {m.name} Perler Pattern
              </h2>
              <p className="mt-1 text-sm text-ink/55">
                {m.w}×{m.h} grid · free printable
              </p>
            </Link>
          ))}
        </div>

        <div className="mt-14">
          <h2 className="font-display text-2xl font-semibold">
            Other categories
          </h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {others.map((c) => (
              <Link
                key={c}
                href={`/patterns/category/${c}`}
                className="btn-ghost text-sm"
              >
                {CATEGORY_META[c].label} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Patterns", path: "/patterns" },
          { name: meta.label, path: `/patterns/category/${category}` },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `${meta.label} Perler Bead Patterns`,
          url: `${SITE.url}/patterns/category/${category}`,
          isAccessibleForFree: true,
        }}
      />
    </PageShell>
  );
}
