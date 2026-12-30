# Content Update Guide

Quick reference for adding certificates, research entries, or groundwork photos without touching layout, CSS, or animations.

## Key Paths

- `_inbox/` : Drop raw photos here (git-ignored; never committed).
- `public/images/groundwork/<event-slug>/` : Stripped `.webp` photos ready for the site.
- `src/data/certifications.ts` : Verified certifications (`Medical`, `Tech`, `Creative`).
- `src/data/research.ts` : Clinical AI studies and professional memberships.
- `src/data/conferences.ts` : Conferences and workshops.
- `src/data/groundwork.ts` : Blood donations, health camps, and fieldwork entries.
- `public/llms.txt` : Plain-text summary for AI crawlers.
- `public/sitemap.xml` : Update `<lastmod>` when routes change.
- `src/components/JsonLd.tsx` : Update only when adding schema-worthy credentials or studies.

## 1. Process a Groundwork Photo (EXIF-Safe)

Place the raw photo in `_inbox/`, then run:

```bash
npm run process-photo -- photo.jpg 2027-national-youth-day camp-main
```

This rotates the image to match its orientation, resizes to max `1400px` width, converts to `.webp` under `200 KB`, strips all EXIF/GPS/XMP metadata, and writes to:

`public/images/groundwork/2027-national-youth-day/camp-main.webp`

## 2. Validate Content & Metadata

Run before every commit:

```bash
npm run check-content && npm run build
```

This verifies zero forbidden terms, zero em dashes or italics, zero unapproved emails or phone numbers, valid `/images/...` paths, zero EXIF/GPS metadata on `public/images/`, and a clean static export in `out/`.

## 3. Branch Preview Workflow

1. Create a branch: `git checkout -b content/update-name`
2. Add data + processed photos, then run `npm run check-content && npm run build`.
3. Commit and push the branch to GitHub to inspect the Cloudflare Pages preview URL.
4. Merge to `main` when verified.
