/**
 * EXIF-Safe Groundwork Photo Processor
 *
 * Reads a raw image from `_inbox/` (or an explicit path), bakes EXIF orientation
 * into pixels via `.rotate()`, resizes to max width 1400px, converts to WebP
 * (quality 82, stepping down if needed to stay under 200 KB), and strips all
 * EXIF, GPS, IPTC, and XMP metadata.
 *
 * Usage:
 *   npm run process-photo -- <source-file> <event-slug> <output-name>
 *   node scripts/process-photo.mjs <source-file> <event-slug> <output-name>
 */

import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const INBOX_DIR = path.join(ROOT, "_inbox");
const OUT_BASE = path.join(ROOT, "public", "images", "groundwork");
const MAX_WIDTH = 1400;
const TARGET_MAX_BYTES = 200 * 1024; // 200 KB

async function resolveSource(inputPath) {
  const candidates = [
    path.isAbsolute(inputPath) ? inputPath : path.resolve(ROOT, inputPath),
    path.join(INBOX_DIR, inputPath),
  ];

  for (const candidate of candidates) {
    try {
      const stat = await fs.stat(candidate);
      if (stat.isFile()) return candidate;
    } catch {
      // try next candidate
    }
  }

  throw new Error(
    `Source file not found: "${inputPath}". Place it in _inbox/ or pass a valid path.`
  );
}

async function main() {
  const [sourceArg, eventSlug, outputName] = process.argv.slice(2);

  if (!sourceArg || !eventSlug || !outputName) {
    console.error(
      "Usage: node scripts/process-photo.mjs <source-file> <event-slug> <output-name>"
    );
    process.exit(1);
  }

  const safeSlug = eventSlug.replace(/[^a-zA-Z0-9_-]/g, "");
  const safeName = outputName.replace(/\.webp$/i, "").replace(/[^a-zA-Z0-9_-]/g, "");
  if (!safeSlug || !safeName) {
    console.error("Invalid event-slug or output-name.");
    process.exit(1);
  }

  const sourcePath = await resolveSource(sourceArg);
  const outDir = path.join(OUT_BASE, safeSlug);
  const outPath = path.join(outDir, `${safeName}.webp`);

  await fs.mkdir(outDir, { recursive: true });

  const qualities = [82, 76, 70, 64];
  let buffer = null;
  let usedQuality = 82;

  for (const q of qualities) {
    buffer = await sharp(sourcePath)
      .rotate() // Bake EXIF orientation into pixels before stripping metadata
      .resize({ width: MAX_WIDTH, withoutEnlargement: true })
      .webp({ quality: q, effort: 6 })
      .toBuffer();

    usedQuality = q;
    if (buffer.length <= TARGET_MAX_BYTES) break;
  }

  await fs.writeFile(outPath, buffer);

  const outMeta = await sharp(outPath).metadata();
  const exifBytes = outMeta.exif ? outMeta.exif.length : 0;
  const iptcBytes = outMeta.iptc ? outMeta.iptc.length : 0;
  const xmpBytes = outMeta.xmp ? outMeta.xmp.length : 0;

  if (exifBytes > 0 || iptcBytes > 0 || xmpBytes > 0) {
    console.error(
      `ERROR: Metadata still present on ${outPath} (exif=${exifBytes}, iptc=${iptcBytes}, xmp=${xmpBytes})`
    );
    process.exit(1);
  }

  const relOut = path.relative(ROOT, outPath);
  const sizeKB = (buffer.length / 1024).toFixed(1);
  console.log(
    `OK: ${relOut} | ${outMeta.width}x${outMeta.height} | ${sizeKB} KB (q=${usedQuality}) | EXIF: 0 bytes | IPTC: 0 bytes | XMP: 0 bytes`
  );
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
