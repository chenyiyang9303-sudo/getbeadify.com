import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: `How ${SITE.name} handles your data. Short version: images are processed in your browser and never uploaded.`,
  path: "/legal/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="May 16, 2026">
      <p>
        {SITE.name} is built privacy-first. The short version: the images you
        turn into patterns are processed entirely in your browser and are never
        uploaded to any server.
      </p>

      <h2>Images you process</h2>
      <p>
        All image analysis (sampling, color matching, background removal) runs
        locally using your browser&apos;s Canvas API. Your photos never leave
        your device and are not stored by us.
      </p>

      <h2>Patterns you save</h2>
      <p>
        When you use “Save to My patterns”, the pattern thumbnail and stats are
        stored in your browser&apos;s local storage on that device only. Clearing
        site data removes them. We do not receive a copy.
      </p>

      <h2>Accounts</h2>
      <p>
        If accounts are enabled, sign-in is handled by Clerk. Clerk processes
        your email and authentication data under its own privacy policy. We do
        not sell or share account data.
      </p>

      <h2>Analytics & cookies</h2>
      <p>
        The site ships without third-party advertising trackers. Essential
        cookies may be set by the authentication provider when you sign in. See
        the <Link href="/legal/cookies">Cookie Policy</Link> for details.
      </p>

      <h2>Affiliate links</h2>
      <p>
        Bead shopping links may be affiliate links. Following them does not
        share any personal data with us beyond what the destination retailer
        collects under its own policy.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about privacy can be sent to the address listed on your
        deployment. See also our{" "}
        <Link href="/legal/terms">Terms of Service</Link>.
      </p>
    </LegalPage>
  );
}
