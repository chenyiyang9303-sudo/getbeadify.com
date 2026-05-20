import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Terms of Service",
  description: `The terms for using ${SITE.name}, including the trademark and affiliate disclaimer.`,
  path: "/legal/terms",
});

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" updated="May 16, 2026">
      <p>
        By using {SITE.name} you agree to these terms. If you do not agree,
        please do not use the site.
      </p>

      <h2>The service</h2>
      <p>
        {SITE.name} is a free tool that converts images into bead patterns and
        provides related guides and templates. It is provided “as is” without
        warranties of any kind. Generated patterns and bead counts are estimates
        to help you plan.
      </p>

      <h2>Your content</h2>
      <p>
        You are responsible for the images you process and must have the right
        to use them. You keep all rights to your own images and to patterns you
        generate from them. Built-in template designs are original works
        provided free for personal and classroom use.
      </p>

      <h2>Free tier &amp; watermark</h2>
      <p>
        You always keep full rights to your own source images and to the
        patterns you generate. Free PDF and PNG exports include a small footer
        watermark. Removing the watermark and the Pro extras (batch export,
        cloud sync, extra-large boards) are part of the paid Pro plan, which is
        not on sale yet — nothing that is free today will be locked behind it.
      </p>

      <h2>Trademark disclaimer</h2>
      <p>
        “Perler”, “Hama”, “Artkal” and other bead brand names are trademarks of
        their respective owners. {SITE.name} is independent and not affiliated
        with, endorsed by, or sponsored by any bead manufacturer. Brand names
        are used only descriptively to identify color systems for matching.
      </p>

      <h2>Affiliate disclosure</h2>
      <p>
        Some outbound shopping links may earn us a commission at no extra cost
        to you. This does not influence the colors a pattern recommends — bead
        choice is determined purely by the color-matching algorithm.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the maximum extent permitted by law, {SITE.name} is not liable for
        any damages arising from use of the site, including wasted materials
        from following a generated pattern.
      </p>

      <h2>Changes</h2>
      <p>
        These terms may change; continued use after an update constitutes
        acceptance. See also our{" "}
        <Link href="/legal/privacy">Privacy Policy</Link> and{" "}
        <Link href="/legal/cookies">Cookie Policy</Link>.
      </p>
    </LegalPage>
  );
}
