import { SignIn } from "@clerk/nextjs";
import { PageShell } from "@/components/PageShell";
import { AuthDisabledNotice } from "@/components/AuthDisabledNotice";
import { clerkEnabled } from "@/lib/auth";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Sign in",
  description: "Sign in to save and sync your Perler bead patterns.",
  path: "/sign-in",
  noindex: true,
});

export default function SignInPage() {
  return (
    <PageShell>
      <section className="container-x flex justify-center py-16">
        {clerkEnabled ? <SignIn /> : <AuthDisabledNotice />}
      </section>
    </PageShell>
  );
}
