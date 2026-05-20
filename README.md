# Beadify — Perler Bead Pattern Generator

A working Next.js MVP built from the strategy/architecture conversation. It is
the **Perler vertical of a craft-agnostic engine** — not a throwaway
single-craft site. Palette, grid aspect ratio and output template are all data,
so Hama / Artkal / diamond painting / cross stitch are drop-in additions.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

## What is actually built (real, verified)

| Area | Status |
|---|---|
| Image → pattern engine (sampling, Lab/ΔE quantize, FS dithering, flood-fill background removal) | ✅ original code, no AGPL reuse |
| Working generator UI: upload / drag-drop / example motifs, board presets, custom W×H, "colors I own" remap, zoom, grid & code overlays | ✅ tested in browser |
| Outputs: PNG export, print-to-PDF sheet, CSV bead list, per-color counts, time estimate, shopping links | ✅ |
| Landing page + `/generator` + `/tools/photo-to-perler-bead-pattern` + `/tools/image-to-perler-bead-pattern` | ✅ |
| `/patterns` library + 4 original copyright-free designs at `/patterns/[slug]` (SSG) | ✅ |
| `/guides` (how-to-iron, size-chart) + `/brands/perler/color-chart` | ✅ |
| `/showcase` gallery (original, copyright-free, opens in generator) | ✅ |
| Auth via Clerk — conditional: off with no keys, on when keys set. `/sign-in`, `/sign-up`, protected `/account`, nav user button, "Save to My patterns" (localStorage) | ✅ |
| Legal: `/legal/privacy`, `/legal/terms` (incl. trademark + affiliate disclosure), `/legal/cookies` | ✅ |
| SEO infra: per-page metadata + canonical, dynamic OG image (`next/og`), favicon, `manifest.webmanifest`, JSON-LD (WebApplication / WebSite / Organization / HowTo / FAQ / CreativeWork / BreadcrumbList), `sitemap.xml`, `robots.txt`, auth pages `noindex` | ✅ |
| Mobile: responsive nav with hamburger menu; all pages verified at 375px with zero horizontal overflow | ✅ |
| Privacy: 100% client-side image processing, nothing uploaded | ✅ |

`npm run build` is clean — 26 routes, no TypeScript or lint errors. Verified in
a real browser on desktop and a true 375px mobile viewport: generator renders
(heart → 428 beads), mobile menu toggles, no page overflow, all 25 nav/footer
links return 200 (no dead links).

## Auth & environment

Auth is **opt-in infrastructure**. With no keys the entire site works
unauthenticated and builds with zero secrets. Copy `.env.example` to `.env` and
add Clerk keys to switch on `/sign-in`, `/sign-up`, `/account` and the nav user
menu — `lib/auth.ts` flips automatically, `middleware.ts` is a pass-through
until keys exist. Set `NEXT_PUBLIC_SITE_URL` for correct canonical/sitemap/OG.

Stripe is intentionally **not** wired (per request). "Save to My patterns" uses
device localStorage; cross-device cloud sync needs a DB and is deferred.

## Engine (`lib/pattern-engine/`)

`engine.ts` — five stages, written from scratch (algorithms are not
copyrightable; **no `Zippland/perler-beads` AGPL code was reused**):

1. **Cell sampling** — `dominant` (modal coarse-histogram bucket, then average
   the true pixels in it → crisp edges) or `average` (box mean → soft/photo).
2. **Dithering** — optional Floyd–Steinberg error diffusion against the palette.
3. **Quantization** — nearest palette color in **CIE Lab** via **Delta-E 76**,
   respecting excluded colors, with a memo cache.
4. **Background removal** — BFS flood fill from the border ring; only a
   connected edge-touching backdrop is stripped.
5. **Aggregation** — bead counts, sorted color list, remapped grid.

These are exactly the four differentiators flagged in the planning chat
(dominant vs mean, Lab/ΔE, FS dithering, flood-fill background).

## "One engine, many crafts"

`lib/crafts/` is the registry. `perler.ts` is the only entry today. Adding a
craft = a new `Craft` object (palette + `cellAspect` + `template` + presets).
This is Plan A (comprehensive multi-craft site) from the conversation, with the
foundation laid but only Perler shipped.

## SEO layout & keyword coverage

URL architecture mirrors the topic-cluster plan:

- `/` → "perler bead pattern maker", "bead art"
- `/generator` → "perler bead pattern generator", "bead pattern generator"
- `/tools/photo-to-perler-bead-pattern` → "photo/convert photo to perler bead pattern"
- `/tools/image-to-perler-bead-pattern` → "image to perler bead pattern", "perler bead pixel art"
- `/patterns`, `/patterns/[slug]` → "free perler bead patterns", "<motif> perler bead pattern"
- `/guides/how-to-iron-perler-beads` → "how to iron perler beads" (HowTo schema)
- `/guides/perler-bead-size-chart` → "perler bead size chart", "5mm vs 2.6mm"
- `/brands/perler/color-chart` → "perler bead color chart"

Internal linking: every tool/pattern/guide links back to `/generator`; pattern
pages cross-link related patterns; footer is a sitewide hub. JSON-LD on the
relevant pages. This is the Tier 1–5 keyword map from the chat, implemented as
real pages instead of hundreds of thin IP pages.

## Intentionally deferred (NOT done — would be fake if one-shot)

These are real next steps, deliberately left out so nothing is half-built:

- **IP landing pages** (Pokémon/Minecraft/Mario). Skipped on purpose —
  copyright risk was flagged in the chat; needs a licensed/parody strategy.
- **Stripe / Pro billing** — explicitly out of scope per request. Auth (Clerk)
  is wired and ready for it.
- **Cloud pattern sync & community UGC** — needs a database. "Save to My
  patterns" works today via device localStorage as the honest interim.
- **AI text-to-pattern mode** — needs a model API key + cost controls.
- **Web Worker offloading** — current engine runs on the main thread; fine for
  ≤200×200 grids, but huge boards should move to a worker.
- **Other crafts** — engine is ready; palettes/templates not authored.

## Important caveats

1. **Palette accuracy is a moat, and these hex values are approximations.**
   `lib/crafts/perler.ts` uses community-referenced colors. Re-measure from
   official swatches / real beads before launch — the chat itself called the
   color DB the real competitive asset.
2. **Strategic note (raised, not ignored):** the source conversation's expert
   conclusion was *not* to build a standalone Perler site (red ocean, swept by
   indie teams in the last 6–12 months, no differentiation vs ~10 new sites).
   This is built as the extensible engine's first vertical specifically so the
   work compounds into the multi-craft Plan A rather than being a dead end.
3. Brand names (Perler/Hama) are used descriptively for color-matching only;
   a disclaimer is in the footer.
4. Set the real domain in `lib/site.ts` (`SITE.url`) before deploying — it
   feeds canonical URLs, sitemap and JSON-LD.
