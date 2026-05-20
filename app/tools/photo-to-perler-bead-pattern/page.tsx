import type { Metadata } from "next";
import { ToolLanding } from "@/components/ToolLanding";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Photo to Perler Bead Pattern Converter",
  description:
    "Convert a photo into a Perler bead pattern free. Get a printable chart, exact bead color codes and a per-color bead count. Nothing is uploaded.",
  path: "/tools/photo-to-perler-bead-pattern",
  keywords: [
    "photo to perler bead pattern",
    "convert photo to perler bead pattern",
    "picture to perler bead pattern",
    "perler bead pattern from photo",
  ],
});

export default function Page() {
  return (
    <ToolLanding
      h1="Photo to Perler Bead Pattern"
      intro="Drop in a photo and turn it into a printable Perler bead pattern with exact color codes and a bead count. Free, private, no sign-up."
      body={[
        {
          h2: "Turn a photo into beads",
          p: "Photos are tricky because they contain thousands of colors and soft gradients. The converter samples each pegboard cell, reduces it to one color, and matches it to a real Perler bead in perceptual color space. For portraits and landscapes, switch sampling to Average and turn on Floyd–Steinberg dithering for smooth blends.",
        },
        {
          h2: "Get the exact beads to buy",
          p: "Every generated pattern includes a per-color bead count and quick buy links, so you order the right colors and the right quantity in one go instead of guessing.",
        },
      ]}
      faq={[
        {
          q: "What photo works best?",
          a: "Clear, well-lit photos with a simple background convert best. Higher pegboard sizes (58×58) keep more detail from complex photos.",
        },
        {
          q: "Can I convert a picture to a Perler pattern on mobile?",
          a: "Yes. The tool runs in the browser, so it works on phones and tablets — just pick a photo from your camera roll.",
        },
        {
          q: "Is my photo private?",
          a: "Completely. Conversion happens locally in your browser; the image is never sent to a server.",
        },
      ]}
    />
  );
}
