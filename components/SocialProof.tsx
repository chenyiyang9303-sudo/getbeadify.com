/**
 * HONEST social proof. This product has no real users yet, so there are NO
 * fabricated reviews and NO stock/AI faces posing as customers (that would be
 * deceptive and, for a US audience, an FTC problem).
 *
 * Instead: who it is built for + the concrete benefit, with initial-letter
 * avatars (not real people). When real, consented testimonials exist, use the
 * <Testimonial> component and replace this section.
 */
const PERSONAS = [
  {
    initial: "P",
    color: "#FF6B5B",
    role: "Parents & teachers",
    line: "Print a clean numbered grid a child can follow square by square — no guesswork, no wasted beads.",
  },
  {
    initial: "C",
    color: "#3CC9A7",
    role: "Crafters & hobbyists",
    line: "Turn a real photo into accurate Perler colors with a bead count, so one trip to the craft store is enough.",
  },
  {
    initial: "S",
    color: "#6E4B9E",
    role: "Etsy sellers",
    line: "Generate printable PDF charts and bead lists to package and sell, or to prototype products fast.",
  },
];

export function SocialProof() {
  return (
    <section className="container-x py-16">
      <h2 className="h-section text-center">Built for real projects</h2>
      <p className="mx-auto mt-3 max-w-xl text-center text-ink/60">
        Who reaches for this tool, and what it actually saves them.
      </p>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {PERSONAS.map((p) => (
          <div key={p.role} className="card">
            <div className="flex items-center gap-3">
              <span
                className="flex h-11 w-11 items-center justify-center rounded-full font-display text-lg font-bold text-white"
                style={{ background: p.color }}
                aria-hidden
              >
                {p.initial}
              </span>
              <h3 className="font-display text-lg font-semibold">
                {p.role}
              </h3>
            </div>
            <p className="mt-3 text-sm text-ink/70">{p.line}</p>
          </div>
        ))}
      </div>
      <p className="mt-6 text-center text-xs text-ink/45">
        Real maker reviews will appear here as the community shares their work.
      </p>
    </section>
  );
}
