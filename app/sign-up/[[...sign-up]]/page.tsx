import { SignUp } from "@clerk/nextjs";
import { PageShell } from "@/components/PageShell";
import { AuthDisabledNotice } from "@/components/AuthDisabledNotice";
import { clerkEnabled } from "@/lib/auth";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Create an account",
  description: "Create a free account to save your Perler bead patterns.",
  path: "/sign-up",
  noindex: true,
});

export default function SignUpPage() {
  return (
    <PageShell>
      <section className="container-x flex justify-center py-16">
        {clerkEnabled ? <SignUp /> : <AuthDisabledNotice />}
      </section>
    </PageShell>
  );
}
