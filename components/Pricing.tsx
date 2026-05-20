"use client";

import { useState } from "react";
import Link from "next/link";

const FREE_CORE = [
  "Unlimited photo → pattern conversions",
  "All color systems: Perler · Hama · Artkal",
  "Custom palette & “colors I own”",
  "Pixel editor, dithering, background removal",
  "Boards up to 200×200",
  "PNG & printable PDF + free pattern library",
];

const FREE_LIMITS = [
  "Exports carry a small footer watermark",
  "Save to this device only (no cloud)",
];

const PRO_UNLOCKS = [
  "Export without watermark",
  "Batch export many patterns at once",
  "Cloud sync + 500 saved projects",
  "Extra-large boards (beyond 200×200)",
  "Priority on new color systems & crafts",
];

function List({
  title,
  items,
  mark,
  muted,
}: {
  title: string;
  items: string[];
  mark: string;
  muted?: boolean;
}) {
  return (
    <>
      <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-ink/40">
        {title}
      </p>
      <ul className="mt-2 space-y-2 text-sm">
        {items.map((f) => (
          <li key={f} className={`flex gap-2 ${muted ? "text-ink/55" : ""}`}>
            <span className={muted ? "text-ink/30" : "text-mint-dark"}>
              {mark}
            </span>
            <span>{f}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

function Card({
  name,
  badge,
  price,
  unit,
  was,
  sub,
  highlight,
  children,
}: {
  name: string;
  badge?: string;
  price: string;
  unit: string;
  was?: string;
  sub?: string;
  highlight?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`card flex flex-col ${
        highlight ? "border-coral/50 bg-coral/5" : ""
      }`}
    >
      <div className="flex items-center gap-2">
        <h3 className="font-display text-2xl font-semibold">{name}</h3>
        {badge && (
          <span className="chip border-coral/40 text-coral-dark">{badge}</span>
        )}
      </div>
      <p className="mt-1">
        {was && (
          <span className="mr-2 text-lg text-ink/35 line-through">{was}</span>
        )}
        <span className="text-4xl font-bold">{price}</span>
        <span className="text-base font-normal text-ink/50"> {unit}</span>
      </p>
      <p className="mt-0.5 h-4 text-xs text-coral-dark">{sub ?? ""}</p>
      <div className="mt-4 flex-1">{children}</div>
      <Link href="/sign-up" className="btn-ghost mt-6">
        Join the waitlist
      </Link>
    </div>
  );
}

export function Pricing({ compact = false }: { compact?: boolean }) {
  const [yearly, setYearly] = useState(true);

  return (
    <div className={compact ? "" : "mt-10"}>
      <div className="flex justify-center">
        <div className="inline-flex rounded-full border-2 border-ink/15 bg-white p-1 text-sm">
          {(
            [
              ["monthly", "Monthly"],
              ["yearly", "Yearly · save 50%"],
            ] as const
          ).map(([v, label]) => (
            <button
              key={v}
              onClick={() => setYearly(v === "yearly")}
              className={`rounded-full px-4 py-1.5 font-medium transition ${
                (v === "yearly") === yearly
                  ? "bg-coral text-white"
                  : "text-ink/60 hover:text-ink"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card name="Free" price="$0" unit="forever">
          <List title="Core features" items={FREE_CORE} mark="✓" />
          <List title="Free limits" items={FREE_LIMITS} mark="•" muted />
        </Card>

        <Card
          name="Pro"
          badge="Launch price"
          was={yearly ? "$59/yr" : "$4.99"}
          price={yearly ? "$29" : "$3.99"}
          unit={yearly ? "/yr" : "/mo"}
          sub={
            yearly ? "≈ $2.42/mo · billed yearly" : "founding monthly rate"
          }
          highlight
        >
          <List title="Everything in Free, plus" items={PRO_UNLOCKS} mark="★" />
        </Card>

        <Card
          name="Lifetime"
          badge="Best value"
          was="$79"
          price="$49"
          unit="once"
          sub="one-time — pay once, keep forever"
        >
          <List
            title="All Pro features, paid once"
            items={PRO_UNLOCKS}
            mark="★"
            muted
          />
        </Card>
      </div>

      <p className="mt-5 text-center text-xs text-ink/45">
        Launch pricing shown as a preview — Pro is not billable yet. Join the
        waitlist to lock in the founding price when it opens.
      </p>
    </div>
  );
}
