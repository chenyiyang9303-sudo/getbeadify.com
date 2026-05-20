"use client";

import Link from "next/link";
import { SignInButton, UserButton, useUser } from "@clerk/nextjs";

/** Rendered only when Clerk is enabled (Nav checks the flag server-side). */
export function AuthButtons() {
  const { isLoaded, isSignedIn } = useUser();
  if (!isLoaded) return null;

  if (isSignedIn) {
    return (
      <>
        <Link
          href="/account"
          className="text-sm font-medium text-ink/70 hover:text-ink"
        >
          My patterns
        </Link>
        <UserButton />
      </>
    );
  }

  return (
    <SignInButton mode="modal">
      <button className="text-sm font-medium text-ink/70 hover:text-ink">
        Sign in
      </button>
    </SignInButton>
  );
}
