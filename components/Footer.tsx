import Link from "next/link";
import { SITE } from "@/lib/site";

const COLS: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Tools",
    links: [
      { href: "/generator", label: "Pattern Generator" },
      {
        href: "/tools/photo-to-perler-bead-pattern",
        label: "Photo to Perler Pattern",
      },
      {
        href: "/tools/image-to-perler-bead-pattern",
        label: "Image to Perler Pattern",
      },
      {
        href: "/tools/hama-bead-pattern-maker",
        label: "Hama Pattern Maker",
      },
      {
        href: "/tools/artkal-bead-pattern-maker",
        label: "Artkal Pattern Maker",
      },
      { href: "/pricing", label: "Pricing" },
    ],
  },
  {
    title: "Patterns",
    links: [
      { href: "/patterns", label: "All patterns" },
      { href: "/showcase", label: "Showcase" },
      { href: "/patterns/category/love", label: "Heart patterns" },
      { href: "/patterns/category/nature", label: "Nature patterns" },
    ],
  },
  {
    title: "Learn",
    links: [
      { href: "/guides", label: "All guides" },
      { href: "/guides/bead-art-ideas", label: "Bead art ideas" },
      { href: "/guides/how-to-iron-perler-beads", label: "How to iron beads" },
      { href: "/guides/perler-bead-size-chart", label: "Bead size chart" },
      { href: "/brands/perler/color-chart", label: "Perler color chart" },
      { href: "/brands/hama/color-chart", label: "Hama color chart" },
      { href: "/brands/artkal/color-chart", label: "Artkal color chart" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/legal/privacy", label: "Privacy Policy" },
      { href: "/legal/terms", label: "Terms of Service" },
      { href: "/legal/cookies", label: "Cookie Policy" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t-2 border-ink/10 bg-white">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-1">
          <span className="font-display text-lg font-bold">{SITE.name}</span>
          <p className="mt-3 max-w-xs text-sm text-ink/60">
            A free, private bead-pattern maker. Photos are processed in your
            browser and never uploaded.
          </p>
        </div>
        {COLS.map((col) => (
          <div key={col.title}>
            <h3 className="text-sm font-bold uppercase tracking-wide text-ink/50">
              {col.title}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-ink/70 hover:text-coral"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-ink/10 py-6">
        <p className="container-x text-xs text-ink/50">
          © {new Date().getFullYear()} {SITE.name}. Not affiliated with Perler,
          Hama or any bead manufacturer. Brand names are used descriptively for
          color-matching only.
        </p>
      </div>
    </footer>
  );
}
