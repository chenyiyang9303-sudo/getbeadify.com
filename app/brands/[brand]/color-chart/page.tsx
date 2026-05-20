import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { CRAFTS, CRAFT_ORDER, getCraft } from "@/lib/crafts";
import { JsonLd, breadcrumbLd, pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return CRAFT_ORDER.map((id) => ({ brand: id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ brand: string }>;
}): Promise<Metadata> {
  const { brand } = await params;
  const craft = CRAFTS[brand];
  if (!craft) return {};
  return pageMetadata({
    title: `${craft.brand} Bead Color Chart (${craft.palette.length} Colors)`,
    description: `Full ${craft.brand} bead color chart — every color code, name and hex value. The exact palette the free generator matches your photos against.`,
    path: `/brands/${brand}/color-chart`,
    keywords: [
      `${craft.brand.toLowerCase()} bead color chart`,
      `${craft.brand.toLowerCase()} bead colors`,
      `${craft.brand.toLowerCase()} color codes`,
      `${craft.brand.toLowerCase()} bead color list`,
    ],
  });
}

export default async function ColorChartPage({
  params,
}: {
  params: Promise<{ brand: string }>;
}) {
  const { brand } = await params;
  if (!CRAFTS[brand]) notFound();
  const craft = getCraft(brand);
  const others = CRAFT_ORDER.filter((id) => id !== brand);

  return (
    <PageShell>
      <section className="container-x py-12">
        <nav className="text-sm text-ink/50">
          <Link href="/" className="hover:text-coral">
            Home
          </Link>{" "}
          / <span className="text-ink/70">{craft.brand} color chart</span>
        </nav>
        <h1 className="mt-4 font-display text-4xl font-bold">
          {craft.brand} Bead Color Chart
        </h1>
        <p className="mt-3 max-w-2xl text-ink/65">
          All {craft.palette.length} {craft.brand} colors with their official
          codes and hex values — the exact palette the{" "}
          <Link href="/generator" className="text-coral hover:underline">
            free generator
          </Link>{" "}
          matches your photos against. Codes are for shopping; hex values are
          community-measured and screens vary, so confirm against a physical
          swatch for critical work.
        </p>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {craft.palette.map((c) => (
            <div
              key={c.code}
              className="flex items-center gap-3 rounded-xl border-2 border-ink/10 bg-white p-3"
            >
              <span
                className="h-10 w-10 shrink-0 rounded-lg border border-ink/15"
                style={{ background: c.hex }}
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{c.name}</p>
                <p className="font-mono text-xs text-ink/55">
                  {c.code} · {c.hex}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          {others.map((id) => (
            <Link
              key={id}
              href={`/brands/${id}/color-chart`}
              className="btn-ghost text-sm"
            >
              {CRAFTS[id].brand} color chart →
            </Link>
          ))}
          <Link href="/generator" className="btn-primary text-sm">
            Make a pattern
          </Link>
        </div>
      </section>

      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: `${craft.brand} color chart`, path: `/brands/${brand}/color-chart` },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Dataset",
          name: `${craft.brand} bead color chart`,
          description: `${craft.palette.length} ${craft.brand} bead colors with codes and hex values.`,
          url: `${SITE.url}/brands/${brand}/color-chart`,
          isAccessibleForFree: true,
        }}
      />
    </PageShell>
  );
}
