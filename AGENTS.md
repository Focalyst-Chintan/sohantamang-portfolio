# Project Rules — sohantamang.com

Non-negotiable design, copy, and engineering rules for all phases. If any external skill's default aesthetic conflicts with these rules, **this file takes strict precedence**.

## 1. Visual Palette (Swiss Monochrome + Confident Crimson Accents)

- **Primary Canvas (`--bg`):** `#FFFFFF` (Pure White)
- **Subtle Surface (`--surface`):** `#F7F7F7` (solely for recessed bento cards and drawer panels)
- **Primary Ink (`--ink`):** `#000000` (Pure Black)
- **Structural Grey (`--grey`):** `#B3B3B3` (1px hairlines, muted dot-matrix inactive states, subtle metadata, timeline rails)
- **Accent (`--crimson`):** `#E61E32` (Crimson Red — confident Swiss-editorial typographic accent, ~5–10% visual presence: hero display anchor, split dark-band headings, active chapter rails, traveling scroll indicators, `///` geometric accents, ratings, static status tags, and primary button arrow badges)

## 2. Typography (`next/font/google` & Google Fonts)

- **Display Headings, Micro-Labels & Badges:** `Doto` (Google Fonts) with `ROND` variable axis fixed at `100` (`font-variation-settings: "ROND" 100;`) so every dot renders as a crisp Nothing OS-style circle, never a square.
- **Body Copy, Subtitles & Long-Form Narrative:** `EB Garamond` (Variable, Google Fonts, `normal` style only)
- **ZERO Italics:** `font-style: normal` everywhere across the entire site. Never use `italic`, `<em>`, or `<i>` italic styling on headings, subtitles, role labels, or book titles.
- **ZERO Section Numbers or Nav Shortcut Numbers:** Never prefix nav links (`HOME`, `ABOUT`, `WORK`, `RESEARCH`, `GROUNDWORK`, `BOOKS`) or section headers with `01`, `02`, `03`, etc.

## 3. Assets & Portrait

- **Portrait Path:** `/images/portrait.png` (ALWAYS use `/images/portrait.png`, never `.jpg`, rendered in crisp high-contrast black and white).
- **Nature Motifs:** Monochrome dithered/halftone WebP assets in `public/images/nature/` generated via `npm run dither` (`scripts/dither-nature.mjs`).

## 4. Hero Bio, Interactions & Copy Rules

- **Hero Bio Rule:** Display ONLY `"Sohan Tamang"` with `"The Medical Techie"` directly underneath. No long bio paragraph in the hero.
- **Button Copy Rule:** Every venture, project, and groundwork card CTA button MUST read `"Know More"` (never `"Try it out"`).
- **Direct Venture Links:** ZERO redundant modals when clicking `"Know More"` on a venture card that already shows its description. `"Know More"` must link directly to the venture's live URL.

## 5. Anti-AI Slop Writing Rules (See `_specs/anti-ai-slop.md`)

- **Plain Human Voice & Concrete Facts:** Write directly in ordinary language. State what exists, what was built, and what happened.
- **ZERO Em Dashes (`—`):** Never use em dashes (`—`) anywhere on the site (including titles, metadata, UI copy, and data files).
- **ZERO AI Buzzwords:** Never use words like *delve, tapestry, landscape, showcase, pivotal, crucial, intersection, transformative, foster, seamless, meticulous, vibrant, realm, underscore, testament, boast, align with, elevate, empower, holistic, synergy, cutting-edge, game-changer*.
- **ZERO Brochure Fluff or Formulaic Contrasts:** Cut "In today's...", "It is not just X; it is Y", "Not only X, but also Y", "From X to Y", and empty praise without evidence. Remove any sentence that does not state a fact, example, reason, or limitation.

## 6. Motion Rules

- **ZERO pulsing animations anywhere** (no `animate-pulse`, no throbbing dots, no glowing rings, no infinite bounce).
- Permitted motion: crisp scroll-triggered reveals, subtle scroll-linked parallax drift on nature motifs, smooth tab layout transitions, and spring-free `200ms` drawer transitions, with full `prefers-reduced-motion` support.

## 7. Strict Content Exclusions

NEVER mention any of the following anywhere on the site:
- USMLE
- ERAS
- ICMR
- MBBS year of study (e.g., "2nd year", "MS2")
- MBBS graduation dates or timeline (e.g., "2025–2030", "2025–2031")
- Downloadable CV / resume buttons
- Availability for part-time MedTech roles / "open to work" banners

## 8. Architecture & Hosting

- **100% Static Export:** `next.config.ts` uses `output: 'export'` and `images: { unoptimized: true }` exporting to `out/` for Cloudflare Pages.

## 9. DATA-ONLY UPDATE MODE

- When asked to add a certificate, research study, conference, or groundwork entry, ONLY edit files under `src/data/`, `public/images/groundwork/`, `public/llms.txt`, `public/sitemap.xml` (`lastmod`), and `src/components/JsonLd.tsx` (only when a credential or study is schema-worthy).
- Do NOT edit `src/app/`, CSS, fonts, color tokens, spacing, component layouts, or animations unless explicitly requested.
- Always run `npm run check-content && npm run build` before committing or pushing.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
