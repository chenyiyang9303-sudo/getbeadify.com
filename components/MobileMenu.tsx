"use client";

import { useState } from "react";
import Link from "next/link";
import { NAV } from "@/lib/site";
import { AuthButtons } from "./AuthButtons";

export function MobileMenu({ clerkEnabled }: { clerkEnabled: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-ink/15"
      >
        <div className="space-y-1.5">
          <span
            className={`block h-0.5 w-5 bg-ink transition ${
              open ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-5 bg-ink transition ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-5 bg-ink transition ${
              open ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </div>
      </button>

      {open && (
        <div
          className="fixed inset-x-0 top-16 z-50 border-b-2 border-ink/10 bg-cream px-5 py-6 shadow-soft"
          onClick={() => setOpen(false)}
        >
          <div className="flex flex-col gap-4">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="text-lg font-medium text-ink/80"
              >
                {n.label}
              </Link>
            ))}
            <Link
              href="/brands/perler/color-chart"
              className="text-lg font-medium text-ink/80"
            >
              Color Chart
            </Link>
            <hr className="border-ink/10" />
            <div className="flex items-center gap-4">
              {clerkEnabled && <AuthButtons />}
              <Link href="/generator" className="btn-primary flex-1">
                Make a pattern
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
