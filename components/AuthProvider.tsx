import { ClerkProvider } from "@clerk/nextjs";
import { clerkEnabled } from "@/lib/auth";

/** Wraps the app in ClerkProvider only when keys exist, so builds and local
 *  dev work with no secrets configured. */
export function AuthProvider({ children }: { children: React.ReactNode }) {
  if (!clerkEnabled) return <>{children}</>;
  return (
    <ClerkProvider
      appearance={{
        variables: {
          colorPrimary: "#FF6B5B",
          colorBackground: "#FBF6EE",
          borderRadius: "0.9rem",
        },
      }}
    >
      {children}
    </ClerkProvider>
  );
}
