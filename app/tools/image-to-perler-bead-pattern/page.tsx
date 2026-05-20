import type { Metadata } from "next";
import { ToolLanding } from "@/components/ToolLanding";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Image to Perler Bead Pattern — Pixel Art Beads Maker",
  description:
    "Free pixel art beads maker: turn any image or sprite into a Perler bead pixel art pattern with exact color codes and bead counts. Runs in your browser.",
  path: "/tools/image-to-perler-bead-pattern",
  keywords: [
    "image to perler bead pattern",
    "pixel art beads",
    "perler bead pixel art",
    "pixel art perler beads",
    "bead pixel art",
    "pixel bead art",
    "perler bead sprite art",
    "convert image to perler bead pattern",
  ],
});

export default function Page() {
  return (
    <ToolLanding
      h1="Image to Perler Bead Pattern — Pixel Art Beads"
      intro="Turn any image or sprite into perler bead pixel art — a clean bead grid with exact color codes. The fastest free pixel art beads maker, fully in your browser."
      body={[
        {
          h2: "Made for pixel art & sprites",
          p: "Pixel bead art and perler bead sprite art convert best with Dominant sampling and dithering off. Dominant sampling takes the strongest color in each cell instead of averaging, so hard edges stay sharp and small sprite details survive the down-grid.",
        },
        {
          h2: "Match the beads you already have",
          p: 'Open "Colors I own" and switch off any beads missing from your kit. The image is re-mapped to only the colors you can actually place, so the printed chart matches reality.',
        },
      ]}
      faq={[
        {
          q: "What image formats are supported?",
          a: "JPG, PNG and GIF. Transparent PNGs work well because the background can be dropped automatically.",
        },
        {
          q: "How do I keep pixel art beads crisp?",
          a: "For pixel art perler beads, use Dominant sampling with dithering off, and set the grid width to match the artwork's native pixel width so each source pixel becomes one bead.",
        },
        {
          q: "Does it work for Hama beads too?",
          a: "Perler and Hama midi beads are the same 5mm size, so the chart works for both; only the color codes differ.",
        },
      ]}
    />
  );
}
