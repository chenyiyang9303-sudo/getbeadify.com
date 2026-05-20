import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { Generator } from "@/components/generator/Generator";
import { JsonLd, faqLd } from "@/lib/seo";

export interface ToolLandingProps {
  h1: string;
  intro: string;
  body: { h2: string; p: string }[];
  faq: { q: string; a: string }[];
  initialCraft?: string;
}

export function ToolLanding({
  h1,
  intro,
  body,
  faq,
  initialCraft,
}: ToolLandingProps) {
  return (
    <PageShell>
      <section className="container-x py-10">
        <h1 className="font-display text-3xl font-bold sm:text-4xl">{h1}</h1>
        <p className="mt-2 max-w-2xl text-ink/65">{intro}</p>
        <div className="mt-8">
          <Generator initialCraft={initialCraft} />
        </div>

        <div className="mt-14 max-w-3xl space-y-6 text-ink/70">
          {body.map((b) => (
            <div key={b.h2}>
              <h2 className="font-display text-2xl font-semibold text-ink">
                {b.h2}
              </h2>
              <p className="mt-2">{b.p}</p>
            </div>
          ))}

          <div>
            <h2 className="font-display text-2xl font-semibold text-ink">
              FAQ
            </h2>
            <div className="mt-3 space-y-3">
              {faq.map((f) => (
                <details key={f.q} className="card">
                  <summary className="cursor-pointer font-semibold">
                    {f.q}
                  </summary>
                  <p className="mt-2 text-sm">{f.a}</p>
                </details>
              ))}
            </div>
          </div>

          <p className="text-sm">
            Looking for ready-made designs? Browse the{" "}
            <Link href="/patterns" className="text-coral hover:underline">
              free pattern library
            </Link>{" "}
            or learn{" "}
            <Link
              href="/guides/how-to-iron-perler-beads"
              className="text-coral hover:underline"
            >
              how to iron your finished beads
            </Link>
            .
          </p>
        </div>
      </section>
      <JsonLd data={faqLd(faq)} />
    </PageShell>
  );
}
