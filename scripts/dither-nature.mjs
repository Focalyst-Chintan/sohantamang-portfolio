/**
 * Monochrome 1-bit Dither Converter for Nature Motifs
 *
 * Reads raw images from `_raw_nature/`, applies 1-bit Atkinson (default) or
 * Floyd-Steinberg dithering, maps white pixels to alpha transparency, trims
 * transparent margins, optimizes to < 80 KB WebP, and writes to
 * `public/images/nature/<name>-dither.webp`.
 *
 * Usage:
 *   npm run dither
 *   node scripts/dither-nature.mjs [--algo=atkinson|floyd-steinberg] [--max-width=1000]
 */

import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const RAW_DIR = path.join(ROOT, "_raw_nature");
const OUT_DIR = path.join(ROOT, "public", "images", "nature");
const MAX_BYTES = 80 * 1024; // 80 KB
const SUPPORTED_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".tiff"]);

const args = Object.fromEntries(
  process.argv.slice(2).map((arg) => {
    const [k, v] = arg.replace(/^--/, "").split("=");
    return [k, v ?? true];
  })
);

const ALGO = args.algo === "floyd-steinberg" ? "floyd-steinberg" : "atkinson";
const INITIAL_MAX_WIDTH = Number(args["max-width"]) || 1000;

/**
 * Apply in-place 1-bit monochrome dithering to a grayscale float buffer.
 * @param {Float32Array} buf
 * @param {number} width
 * @param {number} height
 * @param {"atkinson"|"floyd-steinberg"} algo
 */
function ditherGrayscale(buf, width, height, algo) {
  const distribute = (x, y, err) => {
    if (x >= 0 && x < width && y >= 0 && y < height) {
      buf[y * width + x] += err;
    }
  };

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = y * width + x;
      const oldVal = buf[idx];
      const newVal = oldVal < 128 ? 0 : 255;
      buf[idx] = newVal;
      const err = oldVal - newVal;

      if (algo === "atkinson") {
        const share = err / 8;
        distribute(x + 1, y, share);
        distribute(x + 2, y, share);
        distribute(x - 1, y + 1, share);
        distribute(x, y + 1, share);
        distribute(x + 1, y + 1, share);
        distribute(x, y + 2, share);
      } else {
        distribute(x + 1, y, (err * 7) / 16);
        distribute(x - 1, y + 1, (err * 3) / 16);
        distribute(x, y + 1, (err * 5) / 16);
        distribute(x + 1, y + 1, (err * 1) / 16);
      }
    }
  }
}

/**
 * Convert a single raw image into a trimmed, transparent monochrome dithered WebP < 80 KB.
 * @param {string} inputPath
 * @param {string} outputPath
 */
async function processImage(inputPath, outputPath) {
  let targetWidth = INITIAL_MAX_WIDTH;
  let webpBuffer = null;

  for (let attempt = 0; attempt < 5; attempt++) {
    const { data, info } = await sharp(inputPath)
      .rotate()
      .resize({ width: targetWidth, withoutEnlargement: true })
      .grayscale()
      .normalize()
      .raw()
      .toBuffer({ resolveWithObject: true });

    const { width, height } = info;
    const floatBuf = Float32Array.from(data);
    ditherGrayscale(floatBuf, width, height, ALGO);

    // Map black (0) -> opaque #000000, white (255) -> transparent
    const rgba = Buffer.alloc(width * height * 4);
    for (let i = 0; i < width * height; i++) {
      const isBlack = floatBuf[i] === 0;
      const offset = i * 4;
      rgba[offset] = 0;
      rgba[offset + 1] = 0;
      rgba[offset + 2] = 0;
      rgba[offset + 3] = isBlack ? 255 : 0;
    }

    const trimmed = sharp(rgba, {
      raw: { width, height, channels: 4 },
    }).trim({ threshold: 0 });

    // Try lossless first, then high-quality near-lossless/lossy to stay under 80 KB
    for (const opts of [
      { lossless: true, effort: 6 },
      { nearLossless: true, quality: 80, effort: 6 },
      { quality: 80, alphaQuality: 100, effort: 6 },
      { quality: 65, alphaQuality: 90, effort: 6 },
    ]) {
      const candidate = await trimmed.clone().webp(opts).toBuffer();
      if (candidate.length <= MAX_BYTES) {
        webpBuffer = candidate;
        break;
      }
      webpBuffer = candidate;
    }

    if (webpBuffer.length <= MAX_BYTES) {
      break;
    }

    // Downscale if still above 80 KB
    targetWidth = Math.round(targetWidth * 0.75);
  }

  await fs.writeFile(outputPath, webpBuffer);
  const kb = (webpBuffer.length / 1024).toFixed(1);
  console.log(`✓ ${path.basename(inputPath)} -> ${path.relative(ROOT, outputPath)} (${kb} KB, ${ALGO})`);
}

async function main() {
  await fs.mkdir(RAW_DIR, { recursive: true });
  await fs.mkdir(OUT_DIR, { recursive: true });

  const entries = await fs.readdir(RAW_DIR, { withFileTypes: true });
  const images = entries.filter(
    (entry) => entry.isFile() && SUPPORTED_EXTS.has(path.extname(entry.name).toLowerCase())
  );

  if (images.length === 0) {
    console.log("No images found in _raw_nature/. Drop raw nature photos there and re-run `npm run dither`.");
    return;
  }

  for (const img of images) {
    const inputPath = path.join(RAW_DIR, img.name);
    const baseName = path.basename(img.name, path.extname(img.name));
    const outName = baseName.endsWith("-dither") ? `${baseName}.webp` : `${baseName}-dither.webp`;
    const outputPath = path.join(OUT_DIR, outName);
    await processImage(inputPath, outputPath);
  }
}

main().catch((err) => {
  console.error("Dither failed:", err);
  process.exit(1);
});
