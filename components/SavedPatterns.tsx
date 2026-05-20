"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export interface SavedPattern {
  id: string;
  label: string;
  thumb: string;
  width: number;
  height: number;
  beads: number;
  colors: number;
  savedAt: number;
}

const KEY = "beadify.savedPatterns";

export function loadSaved(): SavedPattern[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]");
  } catch {
    return [];
  }
}

export function savePattern(p: SavedPattern): void {
  const list = loadSaved();
  list.unshift(p);
  localStorage.setItem(KEY, JSON.stringify(list.slice(0, 30)));
}

export function SavedPatterns() {
  const [list, setList] = useState<SavedPattern[]>([]);

  useEffect(() => setList(loadSaved()), []);

  const remove = (id: string) => {
    const next = loadSaved().filter((p) => p.id !== id);
    localStorage.setItem(KEY, JSON.stringify(next));
    setList(next);
  };

  if (list.length === 0) {
    return (
      <div className="card text-center">
        <p className="text-ink/65">No saved patterns yet.</p>
        <Link href="/generator" className="btn-primary mt-4">
          Make your first pattern
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((p) => (
        <div key={p.id} className="card">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={p.thumb}
            alt={p.label}
            className="w-full rounded-lg bg-cream"
            style={{ imageRendering: "pixelated" }}
          />
          <p className="mt-3 truncate font-semibold">{p.label}</p>
          <p className="text-xs text-ink/55">
            {p.width}×{p.height} · {p.beads} beads · {p.colors} colors
          </p>
          <button
            onClick={() => remove(p.id)}
            className="mt-3 text-xs font-medium text-coral hover:underline"
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}
