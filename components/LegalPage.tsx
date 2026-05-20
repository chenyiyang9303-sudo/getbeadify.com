import Link from "next/link";
import { PageShell } from "@/components/PageShell";

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <PageShell>
      <article className="container-x max-w-3xl py-14">
        <nav className="text-sm text-ink/50">
          <Link href="/" className="hover:text-coral">
            Home
          </Link>{" "}
          / <span className="text-ink/70">{title}</span>
        </nav>
        <h1 className="mt-4 font-display text-4xl font-bold">{title}</h1>
        <p className="mt-2 text-sm text-ink/50">Last updated: {updated}</p>
        <div className="legal mt-8 space-y-5 text-ink/75 [&_h2]:mt-8 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-ink [&_a]:text-coral [&_a:hover]:underline [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
          {children}
        </div>
      </article>
    </PageShell>
  );
}
