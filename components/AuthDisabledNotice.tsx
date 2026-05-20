import Link from "next/link";

export function AuthDisabledNotice() {
  return (
    <div className="card mx-auto max-w-md text-center">
      <h1 className="font-display text-2xl font-semibold">
        Accounts aren&apos;t switched on yet
      </h1>
      <p className="mt-3 text-sm text-ink/65">
        The generator, pattern library and all tools work without an account.
        Sign-in unlocks once Clerk keys are configured.
      </p>
      <Link href="/generator" className="btn-primary mt-6">
        Go to the generator
      </Link>
    </div>
  );
}
