# Project Rules — sohantamang.com

Non-negotiable design, copy, and engineering rules for all phases. If any external skill's default aesthetic conflicts with these rules, **this file takes strict precedence**.

## 1. Visual Palette (~98% Pure White & Pure Black)

- **Primary Canvas (`--bg`):** `#FFFFFF` (Pure White)
- **Subtle Surface (`--surface`):** `#F7F7F7` (solely for recessed bento cards and drawer panels)
- **Primary Ink (`--ink`):** `#000000` (Pure Black)
- **Structural Grey (`--grey`):** `#B3B3B3` (1px hairlines, muted dot-matrix inactive states, subtle metadata, timeline rails)
- **Accent (`--crimson`):** `#E61E32` (Crimson Red — strictly `<= 2%` of screen area; reserved for active tab indicators, single active dot in dot-grids, small static status tags, and primary accent highlights inside key buttons)

## 2. Typography (`next/font/google`)

- **Display Headings, Section Numbers, Micro-Labels & Badges:** `Doto` (Variable, Google Fonts)
- **Body Copy, Subtitles & Long-Form Narrative:** `EB Garamond` (Variable, Google Fonts)

## 3. Assets & Portrait

- **Portrait Path:** `/images/portrait.png` (ALWAYS use `/images/portrait.png`, never `.jpg`, rendered in crisp high-contrast black and white).
- **Nature Motifs:** Monochrome dithered/halftone WebP assets in `public/images/nature/` generated via `npm run dither` (`scripts/dither-nature.mjs`).

## 4. Hero Bio & Copy Rules

- **Hero Bio Rule:** Display ONLY `"Sohan Tamang"` with `"The Medical Techie"` directly underneath. No long bio paragraph in the hero.
- **Button Copy Rule:** Every venture, project, and groundwork card CTA button MUST read `"Know More"` (never `"Try it out"`).

## 5. Motion Rules

- **ZERO pulsing animations anywhere** (no `animate-pulse`, no throbbing dots, no glowing rings, no infinite bounce).
- Permitted motion: crisp scroll-triggered reveals, subtle scroll-linked parallax drift on nature motifs, smooth tab layout transitions, and spring-free `200ms` drawer transitions, with full `prefers-reduced-motion` support.

## 6. Strict Content Exclusions

NEVER mention any of the following anywhere on the site:
- USMLE
- ERAS
- ICMR
- MBBS year of study (e.g., "2nd year", "MS2")
- MBBS graduation dates or timeline (e.g., "2025–2030", "2025–2031")
- Downloadable CV / resume buttons
- Availability for part-time MedTech roles / "open to work" banners

## 7. Architecture & Hosting

- **100% Static Export:** `next.config.ts` uses `output: 'export'` and `images: { unoptimized: true }` exporting to `out/` for Cloudflare Pages.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
