export const SITE = {
  name: "Beadify",
  /** Set NEXT_PUBLIC_SITE_URL in the environment for the real domain. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://getbeadify.com").replace(
    /\/$/,
    "",
  ),
  tagline: "Turn any photo into a printable Perler bead pattern",
  description:
    "Free Perler bead pattern maker. Upload a photo and instantly get a printable bead chart with exact color codes, a bead count and a shopping list. Runs 100% in your browser — your images are never uploaded.",
  twitter: "@beadify",
  /** Your Amazon Associates tag. Set NEXT_PUBLIC_AMAZON_AFFILIATE_TAG in env
   *  to your real tag before launch (this placeholder earns nothing). */
  amazonTag: process.env.NEXT_PUBLIC_AMAZON_AFFILIATE_TAG ?? "beadifyapp-20",
} as const;

/** Append the Amazon Associates tag to a shop search URL (affiliate link). */
export function affiliateUrl(base: string, query: string): string {
  const sep = base.includes("?") ? "&" : "?";
  return `${base}${encodeURIComponent(query)}${sep}tag=${SITE.amazonTag}`;
}

export const NAV = [
  { href: "/generator", label: "Generator" },
  { href: "/patterns", label: "Patterns" },
  { href: "/showcase", label: "Showcase" },
  { href: "/guides", label: "Guides" },
  { href: "/pricing", label: "Pricing" },
] as const;
