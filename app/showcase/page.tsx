import Link from "next/link";
import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { MotifPreview } from "@/components/MotifPreview";
import { MOTIFS } from "@/lib/sample-motifs";
import { JsonLd, pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Perler Bead Pattern Showcase",
  description:
    "A gallery of Perler bead patterns made with the generator — original, copyright-free designs you can open, resize and print for free.",
  path: "/showcase",
  keywords: [
    "perler bead pattern showcase",
    "perler bead ideas",
    "perler bead designs",
    "bead art gallery",
  ],
});

const META: Record<string, { tag: string; tint: string }> = {
  heart: { tag: "Beginner · 2 colors", tint: "#F7CBD8" },
  star: { tag: "Beginner · 2 colors", tint: "#F5E37A" },
  flower: { tag: "Easy · 3 colors", tint: "#F39FB3" },
  leaf: { tag: "Easy · 2 colors", tint: "#B7DBA0" },
};

export default function ShowcasePage() {
  return (
    <PageShell>
      <section className="container-x py-14">
        <span className="chip border-mint/40 text-mint-dark">
          Gallery · all free
        </span>
        <h1 className="mt-4 font-display text-4xl font-bold sm:text-5xl">
          Made with Beadify
        </h1>
        <p className="mt-3 max-w-2xl text-ink/65">
          Every piece below was generated, sized and color-mapped by the tool —
          no third-party characters, just clean original designs you can build
          today. Tap any card for the full pattern, specs and color list.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MOTIFS.map((m) => {
            const meta = META[m.slug] ?? { tag: "Easy", tint: "#FBF6EE" };
            return (
              <Link
                key={m.slug}
                href={`/patterns/${m.slug}`}
                className="card group transition hover:border-coral"
              >
                <div
                  className="rounded-xl p-5"
                  style={{ background: meta.tint }}
                >
                  <MotifPreview slug={m.slug} cell={11} />
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <h2 className="font-display text-xl font-semibold">
                    {m.name}
                  </h2>
                  <span className="text-xs font-medium text-ink/45 group-hover:text-coral">
                    View pattern →
                  </span>
                </div>
                <p className="mt-1 text-sm text-ink/55">{meta.tag}</p>
              </Link>
            );
          })}
        </div>

        <div className="mt-16 card bg-white">
          <h2 className="font-display text-2xl font-semibold">
            Want your make featured?
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-ink/65">
            Build something from a generated pattern and share it — a public
            community gallery with uploads is on the roadmap. For now, start
            from a template or turn your own photo into a pattern.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/patterns" className="btn-ghost">
              Free templates
            </Link>
            <Link href="/generator" className="btn-primary">
              Make a pattern
            </Link>
          </div>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Perler Bead Pattern Showcase",
          url: `${SITE.url}/showcase`,
          isAccessibleForFree: true,
        }}
      />
    </PageShell>
  );
}
