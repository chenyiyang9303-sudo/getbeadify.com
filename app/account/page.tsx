import Link from "next/link";
import { redirect } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { AuthDisabledNotice } from "@/components/AuthDisabledNotice";
import { SavedPatterns } from "@/components/SavedPatterns";
import { clerkEnabled } from "@/lib/auth";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "My patterns",
  description: "Your saved Perler bead patterns.",
  path: "/account",
  noindex: true,
});

export default async function AccountPage() {
  if (!clerkEnabled) {
    return (
      <PageShell>
        <section className="container-x py-16">
          <AuthDisabledNotice />
        </section>
      </PageShell>
    );
  }

  const { auth, currentUser } = await import("@clerk/nextjs/server");
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");
  const user = await currentUser();
  const name = user?.firstName ?? "there";

  return (
    <PageShell>
      <section className="container-x py-12">
        <h1 className="font-display text-4xl font-bold">Hi {name} 👋</h1>
        <p className="mt-2 max-w-2xl text-ink/65">
          Patterns you save are kept on this device. Cloud sync across devices
          is planned — for now use Save in the{" "}
          <Link href="/generator" className="text-coral hover:underline">
            generator
          </Link>{" "}
          to keep a copy here.
        </p>
        <div className="mt-10">
          <SavedPatterns />
        </div>
      </section>
    </PageShell>
  );
}
