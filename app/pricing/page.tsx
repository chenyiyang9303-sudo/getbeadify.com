import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { Pricing } from "@/components/Pricing";
import { JsonLd, faqLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Pricing — Free Perler Bead Pattern Maker",
  description:
    "The whole bead pattern maker is free: all color systems, the editor, library and printable PDF/PNG. Pro removes the export watermark and adds batch export & cloud sync.",
  path: "/pricing",
  keywords: [
    "free perler bead pattern maker",
    "free bead pattern generator",
    "perler bead pattern maker no watermark",
  ],
});

const FAQ = [
  {
    q: "Is it really free?",
    a: "Yes. The generator, all color systems, the pixel editor, the pattern library, printing and PDF/PNG export are free with no account and no usage limit. Free exports carry a small footer watermark.",
  },
  {
    q: "What does the watermark look like?",
    a: "A single thin footer line at the very bottom of the page. It never covers the chart or color codes, so you can build the pattern from it perfectly — it only looks unprofessional if you resell the file.",
  },
  {
    q: "What exactly does Pro unlock?",
    a: "Concrete extras: export without the watermark, batch-export many patterns at once, cloud sync with up to 500 saved projects, and extra-large boards beyond 200×200.",
  },
  {
    q: "When does Pro launch and what will it cost?",
    a: "Launch pricing is shown above as a preview: Pro is $29/year (or $3.99/month) and Lifetime is a one-time $49. It is not billable yet — join the waitlist to lock in this founding price when it opens.",
  },
  {
    q: "Will free features move behind Pro later?",
    a: "No. Everything free today — making, editing, printing, the 200×200 boards — stays free. Pro only adds the watermark removal and the power-user extras on top.",
  },
];

export default function PricingPage() {
  return (
    <PageShell>
      <section className="container-x py-14">
        <div className="text-center">
          <span className="chip border-mint/40 text-mint-dark">
            Free to use
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold sm:text-5xl">
            The whole tool is free
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-ink/65">
            Every feature for making, editing and printing patterns is free,
            no account, no limit. The only difference: free exports have a
            small footer watermark. Pro removes it and adds batch export &amp;
            cloud sync — launch pricing is previewed below (not billable yet),
            and we will not lock anything that is free today.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-6xl">
          <Pricing />
        </div>

        <div className="mx-auto mt-16 max-w-3xl">
          <h2 className="h-section text-center">Pricing questions</h2>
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
    </PageShell>
  );
}
