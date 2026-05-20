import Link from "next/link";
import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { JsonLd, faqLd, pageMetadata } from "@/lib/seo";
import { MOTIFS } from "@/lib/sample-motifs";
import { MotifPreview } from "@/components/MotifPreview";
import { SocialProof } from "@/components/SocialProof";
import { Pricing } from "@/components/Pricing";
import { Generator } from "@/components/generator/Generator";
import { perler } from "@/lib/crafts/perler";

export const metadata: Metadata = pageMetadata({
  title: "Perler Bead Art & Pattern Maker — Photo to Bead Pattern | Beadify",
  description:
    "Free Perler bead art & pattern maker. Turn any photo into printable perler bead art with exact color codes, a bead count and a shopping list. 100% in your browser.",
  path: "/",
  keywords: [
    "perler bead pattern maker",
    "perler bead art",
    "bead art",
    "perler bead pattern generator",
    "fuse bead art",
    "photo to perler bead pattern",
    "image to perler bead pattern",
    "hama bead pattern maker",
  ],
});

const FAQ = [
  {
    q: "Is the Perler bead pattern maker free?",
    a: "Yes. Uploading a photo, generating the pattern, viewing the color list and printing are all free with no account.",
  },
  {
    q: "Do you upload my photos?",
    a: "No. All image processing runs locally in your browser using the Canvas API. Your photo never leaves your device.",
  },
  {
    q: "Which beads are supported?",
    a: "The launch palette is the standard Perler 5mm range. The engine is brand-agnostic, so Hama, Artkal and other palettes can be added as drop-in color sets.",
  },
  {
    q: "Can I use only the bead colors I already own?",
    a: 'Yes. Open "Colors I own" and switch off any colors you do not have. The pattern is re-mapped to your available beads.',
  },
];

export default function Home() {
  return (
    <PageShell>
      {/* hero */}
      <section className="relative overflow-hidden">
        <div className="container-x grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <span className="chip border-coral/30 text-coral-dark">
              Free · No sign-up · Private
            </span>
            <h1 className="mt-4 font-display text-4xl font-bold leading-tight sm:text-6xl">
              Turn any photo into a{" "}
              <span className="text-coral">Perler bead pattern</span>
            </h1>
            <p className="mt-5 max-w-md text-lg text-ink/70">
              Upload an image and get a printable bead chart with exact color
              codes, a bead count and a shopping list — in seconds, right in
              your browser.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="#tool" className="btn-primary text-lg">
                Make my pattern →
              </Link>
              <Link href="/patterns" className="btn-ghost text-lg">
                Browse patterns
              </Link>
            </div>
            <p className="mt-4 text-sm text-ink/50">
              Works with Perler, Hama &amp; Artkal sizes · Photos never
              uploaded
            </p>
          </div>

          <div className="relative">
            <div className="card grid grid-cols-2 gap-3 p-5 shadow-soft">
              {MOTIFS.slice(0, 4).map((m) => (
                <Link
                  key={m.slug}
                  href={`/patterns/${m.slug}`}
                  className="rounded-xl border-2 border-ink/10 p-3 transition hover:border-coral"
                >
                  <div className="rounded-lg bg-cream p-2">
                    <MotifPreview slug={m.slug} cell={8} />
                  </div>
                  <p className="mt-2 text-sm font-semibold">{m.name}</p>
                  <p className="text-xs text-ink/50">
                    {m.w}×{m.h} · free template
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* live tool — usable immediately, no navigation */}
      <section id="tool" className="container-x scroll-mt-20 pb-4 pt-6">
        <div className="mb-6 text-center">
          <h2 className="h-section">Make a pattern right here</h2>
          <p className="mx-auto mt-2 max-w-xl text-ink/60">
            Drop a photo or tweak the example below — then hit{" "}
            <span className="font-semibold text-coral">✎ Edit</span> to fix
            pixels by hand. Nothing is uploaded.
          </p>
        </div>
        <Generator initialMotif="heart" />
      </section>

      {/* how it works */}
      <section className="container-x py-14">
        <h2 className="h-section text-center">Three steps to a finished kit</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {[
            {
              n: "1",
              t: "Upload a photo",
              d: "Any JPG, PNG or GIF. Or start from a built-in template.",
            },
            {
              n: "2",
              t: "Tune the board",
              d: "Pick a pegboard size, sampling quality and the colors you own.",
            },
            {
              n: "3",
              t: "Print & build",
              d: "Get a gridded chart, exact color codes and a per-color bead count.",
            },
          ].map((s) => (
            <div key={s.n} className="card">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-coral font-display text-lg font-bold text-white">
                {s.n}
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold">
                {s.t}
              </h3>
              <p className="mt-2 text-sm text-ink/65">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* features / differentiators */}
      <section className="bg-white py-16">
        <div className="container-x">
          <h2 className="h-section text-center">
            Built sharper than the old tools
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-ink/60">
            Most bead generators just average pixels and snap to RGB. The
            details below are why patterns here look clean.
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              [
                "Dominant-color sampling",
                "Each cell takes its strongest color, not a muddy average — edges stay crisp on logos and pixel art.",
              ],
              [
                "True-to-eye color match",
                "Colors are matched in CIE Lab space with Delta-E, so the bead chosen is the one your eye would pick.",
              ],
              [
                "Floyd–Steinberg dithering",
                "Optional error diffusion turns photo gradients (skies, skin) into smooth bead blends.",
              ],
              [
                "Smart background removal",
                "A flood fill strips a connected backdrop while keeping same-colored detail inside the subject.",
              ],
              [
                "Use only beads you own",
                "Switch off missing colors and the whole pattern re-maps to what is actually in your tub.",
              ],
              [
                "Bead count + shopping list",
                "Per-color counts and quick buy links so you order the right beads once.",
              ],
            ].map(([t, d]) => (
              <div key={t} className="card">
                <h3 className="font-display text-lg font-semibold text-coral-dark">
                  {t}
                </h3>
                <p className="mt-2 text-sm text-ink/65">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* who it's for — honest, no fake reviews */}
      <SocialProof />

      {/* showcase — real engine output, not stock photos */}
      <section className="bg-white py-16">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="h-section">See what it makes</h2>
              <p className="mt-2 max-w-md text-ink/60">
                Real patterns straight from the generator — original,
                copyright-free designs. Open any to resize and recolor.
              </p>
            </div>
            <Link href="/showcase" className="btn-ghost">
              Full showcase →
            </Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MOTIFS.slice(0, 4).map((m) => (
              <Link
                key={m.slug}
                href={`/patterns/${m.slug}`}
                className="card transition hover:border-coral"
              >
                <div className="rounded-lg bg-cream p-3">
                  <MotifPreview slug={m.slug} cell={8} />
                </div>
                <p className="mt-3 font-semibold">{m.name}</p>
                <p className="text-xs text-ink/50">
                  {m.w}×{m.h} · free template
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* pricing */}
      <section className="container-x py-16">
        <div className="text-center">
          <h2 className="h-section">The whole tool is free</h2>
          <p className="mx-auto mt-3 max-w-xl text-ink/60">
            Every make/edit/print feature is free. Free exports have a small
            footer watermark; Pro removes it and adds batch export &amp; cloud
            sync — launch price previewed below, not billable yet.
          </p>
        </div>
        <div className="mx-auto mt-10 max-w-6xl">
          <Pricing compact />
        </div>
        <p className="mt-6 text-center">
          <Link
            href="/pricing"
            className="text-sm font-medium text-coral hover:underline"
          >
            See full pricing &amp; FAQ →
          </Link>
        </p>
      </section>

      {/* faq */}
      <section className="bg-white py-16">
        <div className="container-x max-w-3xl">
          <h2 className="h-section text-center">Questions</h2>
          <div className="mt-8 space-y-4">
            {FAQ.map((f) => (
              <details key={f.q} className="card">
                <summary className="cursor-pointer font-semibold">
                  {f.q}
                </summary>
                <p className="mt-2 text-sm text-ink/65">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <JsonLd data={faqLd(FAQ)} />
      <span className="hidden">{perler.palette.length} colors</span>
    </PageShell>
  );
}
