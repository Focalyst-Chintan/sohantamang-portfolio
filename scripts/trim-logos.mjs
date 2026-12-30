import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const LOGOS_DIR = path.resolve("public/images/logos");
const FILES = ["focalyst.png", "chintan.png", "mindit.png", "pitch-please.png"];

async function main() {
  for (const file of FILES) {
    const fullPath = path.join(LOGOS_DIR, file);
    const beforeMeta = await sharp(fullPath).metadata();
    const trimmedBuffer = await sharp(fullPath)
      .trim({ threshold: 20 })
      .png()
      .toBuffer();
    const afterMeta = await sharp(trimmedBuffer).metadata();

    await fs.writeFile(fullPath, trimmedBuffer);
    console.log(
      `${file}: ${beforeMeta.width}x${beforeMeta.height} (ch:${beforeMeta.channels}) -> ${afterMeta.width}x${afterMeta.height}`
    );
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
