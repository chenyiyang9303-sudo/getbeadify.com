import Link from "next/link";
import { NAV, SITE } from "@/lib/site";
import { clerkEnabled } from "@/lib/auth";
import { AuthButtons } from "./AuthButtons";
import { MobileMenu } from "./MobileMenu";

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink/10 bg-cream/85 backdrop-blur">
      <nav className="container-x flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span
            aria-hidden
            className="grid h-7 w-7 grid-cols-2 gap-0.5 rounded-md"
          >
            <i className="block rounded-sm bg-coral" />
            <i className="block rounded-sm bg-candy" />
            <i className="block rounded-sm bg-mint" />
            <i className="block rounded-sm bg-sky" />
          </span>
          <span className="font-display text-xl font-bold">{SITE.name}</span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="text-sm font-medium text-ink/70 hover:text-ink"
            >
              {n.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-4 md:flex">
            {clerkEnabled && <AuthButtons />}
            <Link href="/generator" className="btn-primary px-5 py-2 text-sm">
              Make a pattern
            </Link>
          </div>
          <MobileMenu clerkEnabled={clerkEnabled} />
        </div>
      </nav>
    </header>
  );
}
