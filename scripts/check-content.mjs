/**
 * Content, Privacy, Style & Asset Gatekeeper
 *
 * Scans `src/data/`, `src/components/JsonLd.tsx`, `public/llms.txt`, and
 * `public/images/` for rule violations before committing or deploying.
 *
 * Usage:
 *   npm run check-content
 *   node scripts/check-content.mjs
 */

import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ALLOWED_EMAIL = "contact.sohantamang@gmail.com";

const FORBIDDEN_TERMS = [
  /\bUSMLE\b/gi,
  /\bERAS\b/gi,
  /\bICMR\b/gi,
  /\b2nd\s+year\b/gi,
  /\bsecond\s+year\b/gi,
  /\bMS2\b/gi,
  /2025[-–]2030/gi,
  /\bDownload\s+CV\b/gi,
  /\bCV\.pdf\b/gi,
  /\bpart-time\b/gi,
  /\bopen\s+to\s+work\b/gi,
  /\bTry\s+it\s+out\b/gi,
];

const STYLE_VIOLATIONS = [
  { name: "em dash (\\u2014)", re: /\u2014/g },
  { name: "italic", re: /\bitalic\b/gi },
  { name: "animate-pulse", re: /\banimate-pulse\b/g },
];

const EMAIL_RE = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
const PHONE_RE =
  /(\+91[\s-]?\d{5}[\s-]?\d{5}|\+91[\s-]?\d{10}|(?<![\d.])([6-9]\d{9})(?![\d.]))/g;
const IMAGE_REF_RE = /["'](\/images\/[^"'`\s]+)["']/g;

async function walk(dir, exts) {
  const results = [];
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...(await walk(full, exts)));
    } else if (!exts || exts.some((ext) => entry.name.endsWith(ext))) {
      results.push(full);
    }
  }
  return results;
}

async function main() {
  const errors = [];

  const dataFiles = await walk(path.join(ROOT, "src", "data"), [".ts", ".tsx"]);
  const textTargets = [
    ...dataFiles,
    path.join(ROOT, "src", "components", "JsonLd.tsx"),
    path.join(ROOT, "public", "llms.txt"),
  ];

  for (const filePath of textTargets) {
    const rel = path.relative(ROOT, filePath);
    const content = await fs.readFile(filePath, "utf8");

    for (const re of FORBIDDEN_TERMS) {
      for (const m of content.matchAll(re)) {
        errors.push(`[FORBIDDEN TERM] ${rel}: "${m[0]}"`);
      }
    }

    for (const rule of STYLE_VIOLATIONS) {
      for (const m of content.matchAll(rule.re)) {
        errors.push(`[STYLE VIOLATION: ${rule.name}] ${rel}: "${m[0]}"`);
      }
    }

    for (const m of content.matchAll(EMAIL_RE)) {
      const email = m[0];
      if (email !== ALLOWED_EMAIL) {
        errors.push(`[PRIVACY: OTHER EMAIL] ${rel}: "${email}"`);
      }
    }

    for (const m of content.matchAll(PHONE_RE)) {
      errors.push(`[PRIVACY: PHONE NUMBER] ${rel}: "${m[0]}"`);
    }
  }

  // Check local /images/... asset references in src/data/*.ts
  for (const filePath of dataFiles) {
    const rel = path.relative(ROOT, filePath);
    const content = await fs.readFile(filePath, "utf8");
    for (const m of content.matchAll(IMAGE_REF_RE)) {
      const assetPath = m[1];
      const diskPath = path.join(ROOT, "public", assetPath);
      try {
        await fs.access(diskPath);
      } catch {
        errors.push(`[MISSING ASSET] ${rel}: "${assetPath}" not found in public/`);
      }
    }
  }

  // Check EXIF / IPTC / XMP metadata on all images in public/images/
  const imageFiles = await walk(path.join(ROOT, "public", "images"), [
    ".png",
    ".jpg",
    ".jpeg",
    ".webp",
    ".avif",
  ]);

  for (const imgPath of imageFiles) {
    const rel = path.relative(ROOT, imgPath);
    const meta = await sharp(imgPath).metadata();
    if (meta.exif || meta.iptc || meta.xmp) {
      errors.push(
        `[IMAGE METADATA] ${rel}: contains exif=${meta.exif?.length ?? 0}B, iptc=${meta.iptc?.length ?? 0}B, xmp=${meta.xmp?.length ?? 0}B`
      );
    }
  }

  if (errors.length > 0) {
    console.error("Content check FAILED with the following issues:\n");
    for (const err of errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  console.log(
    `Content check PASSED (${textTargets.length} text files, ${imageFiles.length} images verified clean).`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
