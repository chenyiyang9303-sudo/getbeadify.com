import Link from "next/link";
import { PageShell } from "@/components/PageShell";

export default function NotFound() {
  return (
    <PageShell>
      <section className="container-x flex min-h-[50vh] flex-col items-center justify-center py-20 text-center">
        <div className="grid grid-cols-3 gap-1">
          {["#FF6B5B", "#FFC857", "#3CC9A7", "#6FB7E8", "#C42E84", "#FBE122"].map(
            (c, i) => (
              <i
                key={i}
                className="block h-5 w-5 rounded-sm"
                style={{ background: c }}
              />
            ),
          )}
        </div>
        <h1 className="mt-6 font-display text-4xl font-bold">
          That bead fell off the board
        </h1>
        <p className="mt-2 text-ink/60">
          The page you wanted doesn&apos;t exist.
        </p>
        <Link href="/generator" className="btn-primary mt-7">
          Make a pattern instead
        </Link>
      </section>
    </PageShell>
  );
}
