/**
 * Auth is optional infrastructure. The whole site works fully unauthenticated;
 * login turns on automatically when Clerk keys are present in the environment.
 * This keeps the project building and running with zero secrets, and lets the
 * owner flip auth on by just pasting keys into .env (see .env.example).
 */
export const clerkEnabled =
  !!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY &&
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY.length > 0;
