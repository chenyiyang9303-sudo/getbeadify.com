import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

export const alt = `${SITE.name} — ${SITE.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const BEADS = [
  "#FF6B5B",
  "#FFC857",
  "#3CC9A7",
  "#6FB7E8",
  "#C42E84",
  "#FBE122",
  "#6E4B9E",
  "#2C5DAE",
];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#FBF6EE",
          color: "#2B2118",
          padding: 80,
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", gap: 10, marginBottom: 36 }}>
          {BEADS.map((c) => (
            <div
              key={c}
              style={{
                width: 56,
                height: 56,
                borderRadius: 14,
                background: c,
              }}
            />
          ))}
        </div>
        <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05 }}>
          Turn any photo into a
        </div>
        <div style={{ fontSize: 76, fontWeight: 700, color: "#FF6B5B" }}>
          Perler bead pattern
        </div>
        <div style={{ fontSize: 30, marginTop: 28, color: "#2B2118AA" }}>
          {`${SITE.name} · free · runs in your browser · nothing uploaded`}
        </div>
      </div>
    ),
    { ...size },
  );
}
