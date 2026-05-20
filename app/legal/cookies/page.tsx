import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Cookie Policy",
  description: `Which cookies and local storage ${SITE.name} uses. The site uses no advertising trackers.`,
  path: "/legal/cookies",
});

export default function CookiePage() {
  return (
    <LegalPage title="Cookie Policy" updated="May 16, 2026">
      <p>
        {SITE.name} keeps cookies to a minimum. There are no advertising or
        cross-site tracking cookies.
      </p>

      <h2>Essential</h2>
      <ul>
        <li>
          <strong>Authentication</strong> — if you sign in, the auth provider
          (Clerk) sets a session cookie so you stay logged in. These are only
          set after you choose to sign in.
        </li>
      </ul>

      <h2>Local storage (not cookies)</h2>
      <ul>
        <li>
          <strong>Saved patterns</strong> — “Save to My patterns” stores
          thumbnails and stats in your browser&apos;s local storage on this
          device. It is never transmitted to a server.
        </li>
      </ul>

      <h2>No advertising or analytics trackers</h2>
      <p>
        The site ships without Google Analytics, ad pixels or fingerprinting.
        If privacy-friendly analytics are added later, this page will be
        updated first.
      </p>

      <h2>Managing data</h2>
      <p>
        You can clear cookies and local storage any time from your browser
        settings. See the{" "}
        <Link href="/legal/privacy">Privacy Policy</Link> for the full picture.
      </p>
    </LegalPage>
  );
}
