import type { Metadata } from "next";
import { ToolLanding } from "@/components/ToolLanding";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Hama Bead Pattern Maker — Photo to Hama Pattern",
  description:
    "Free Hama bead pattern maker. Upload a photo and get a printable chart matched to real Hama color codes with a per-color bead count. Runs in your browser.",
  path: "/tools/hama-bead-pattern-maker",
  keywords: [
    "hama bead pattern maker",
    "hama bead pattern generator",
    "photo to hama bead pattern",
    "hama perler pattern maker",
    "hama bead color chart",
  ],
});

export default function Page() {
  return (
    <ToolLanding
      initialCraft="hama"
      h1="Hama Bead Pattern Maker"
      intro="Upload a photo and turn it into a printable Hama bead pattern, matched to real Hama color codes with a bead count. Free, private, no sign-up — the Color System is preset to Hama."
      body={[
        {
          h2: "Matched to real Hama colors",
          p: "Hama is the European fuse-bead standard (Hama midi is the same 5mm size as Perler). The generator maps every cell to the nearest real Hama color in perceptual Lab space, so the printed chart uses codes you can actually buy. Switch the Color System dropdown any time to compare against Perler or Artkal.",
        },
        {
          h2: "Shopping list included",
          p: "Each pattern comes with a per-color Hama bead count and a printable PDF (cover + shopping list + paginated chart), so you order the right colors once.",
        },
      ]}
      faq={[
        {
          q: "Are Hama and Perler beads the same size?",
          a: "Hama midi and Perler are both 5mm, so a chart works for either — only the color codes differ. This tool outputs real Hama codes.",
        },
        {
          q: "Is the Hama color chart accurate?",
          a: "Colors use community-measured RGB values for the standard Hama range. Confirm critical colors against a physical swatch, as screens vary.",
        },
        {
          q: "Is my photo uploaded?",
          a: "No. Everything runs locally in your browser; the image never leaves your device.",
        },
      ]}
    />
  );
}
