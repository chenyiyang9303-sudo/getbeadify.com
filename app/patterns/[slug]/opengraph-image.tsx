import { ImageResponse } from "next/og";
import { MOTIFS, getMotif } from "@/lib/sample-motifs";
import { SITE } from "@/lib/site";

export const alt = "Free Perler bead pattern";
export const size = { width: 1000, height: 1500 }; // Pinterest 2:3
export const contentType = "image/png";

export function generateStaticParams() {
  return MOTIFS.map((m) => ({ slug: m.slug }));
}

/** Build a compact SVG of the motif grid (background cells skipped). */
function motifSvg(slug: string): { svg: string; name: string } | null {
  const m = getMotif(slug);
  if (!m) return null;
  const W = m.w;
  const H = m.h;
  let rects = "";
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const hex = m.color((x + 0.5) / W, (y + 0.5) / H);
      if (!hex) continue;
      rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${hex}"/>`;
    }
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="860" height="860" viewBox="0 0 ${W} ${H}" shape-rendering="crispEdges">${rects}</svg>`;
  return { svg, name: m.name };
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = motifSvg(slug);
  const name = data?.name ?? "Perler";
  const imgSrc = data
    ? `data:image/svg+xml;utf8,${encodeURIComponent(data.svg)}`
    : null;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#FBF6EE",
          padding: 60,
          fontFamily: "Georgia, serif",
          color: "#2B2118",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ display: "flex", gap: 6 }}>
            {["#FF6B5B", "#FFC857", "#3CC9A7", "#6FB7E8"].map((c) => (
              <div
                key={c}
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 7,
                  background: c,
                }}
              />
            ))}
          </div>
          <div style={{ fontSize: 40, fontWeight: 700 }}>{SITE.name}</div>
        </div>

        <div
          style={{
            display: "flex",
            flex: 1,
            alignItems: "center",
            justifyContent: "center",
            marginTop: 40,
            marginBottom: 40,
          }}
        >
          <div
            style={{
              display: "flex",
              padding: 36,
              background: "#FFFFFF",
              borderRadius: 32,
              border: "3px solid rgba(43,33,24,0.10)",
            }}
          >
            {imgSrc ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={imgSrc} width={760} height={760} alt={name} />
            ) : (
              <div style={{ width: 760, height: 760, display: "flex" }} />
            )}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1 }}>
            {`${name} Perler Bead Pattern`}
          </div>
          <div style={{ fontSize: 32, marginTop: 14, color: "#FF6B5B" }}>
            {`Free printable chart · ${SITE.url.replace("https://", "")}`}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
