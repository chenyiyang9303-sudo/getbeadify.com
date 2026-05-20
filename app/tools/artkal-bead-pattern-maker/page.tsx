import type { Metadata } from "next";
import { ToolLanding } from "@/components/ToolLanding";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Artkal Bead Pattern Maker — Photo to Artkal Pattern",
  description:
    "Free Artkal bead pattern maker. Upload a photo and get a printable chart matched to real Artkal color codes with a per-color bead count. In-browser, private.",
  path: "/tools/artkal-bead-pattern-maker",
  keywords: [
    "artkal bead pattern maker",
    "artkal bead pattern generator",
    "photo to artkal bead pattern",
    "artkal color chart",
    "artkal mini bead pattern",
  ],
});

export default function Page() {
  return (
    <ToolLanding
      initialCraft="artkal"
      h1="Artkal Bead Pattern Maker"
      intro="Upload a photo and turn it into a printable Artkal bead pattern, matched to real Artkal color codes with a bead count. Free, private — the Color System is preset to Artkal's large palette."
      body={[
        {
          h2: "Artkal's bigger palette = more detail",
          p: "Artkal's standard (S-series) range is one of the largest in fuse beads, so photos map with more color fidelity than a 60-color set. The generator matches each cell to the nearest real Artkal color in perceptual Lab space. Use the Color System dropdown to compare against Perler or Hama.",
        },
        {
          h2: "Print-ready output",
          p: "Every pattern includes a per-color Artkal bead count and a printable PDF (cover + shopping list + paginated chart with codes) so a build is buy-once, follow-once.",
        },
      ]}
      faq={[
        {
          q: "Which Artkal size does this use?",
          a: "The standard 5mm S-series palette, which is compatible in size with Perler and Hama midi — only the codes differ.",
        },
        {
          q: "Why use Artkal over Perler?",
          a: "Artkal's larger color range reproduces photos and gradients with less color loss. For pixel art with few colors, any brand works.",
        },
        {
          q: "Is my image private?",
          a: "Yes. Processing is 100% in your browser; nothing is uploaded.",
        },
      ]}
    />
  );
}
