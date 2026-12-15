/**
 * Derives every web asset from the official, client-supplied wraparound cover
 * (public/images/stephen-milhouse-book-cover.jpg). Nothing here is generated
 * artwork: each output is a crop or resize of the supplied file, plus the
 * original brand mark for icons.
 *
 *   node scripts/prepare-assets.mjs
 *
 * The wraparound is 1536 × 1024. Fold lines were measured at x = 722 and
 * x = 812: back cover 0–721, spine 723–811, front cover 813–1535.
 */
import sharp from "sharp";
import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const SRC = path.join(root, "public/images/stephen-milhouse-book-cover.jpg");
const OUT = path.join(root, "public/images/books/volume-1");

const CROPS = {
  front: { left: 813, top: 0, width: 723, height: 1024 },
  spine: { left: 723, top: 0, width: 89, height: 1024 },
  back: { left: 0, top: 0, width: 722, height: 1024 },
};

await mkdir(OUT, { recursive: true });

for (const [name, region] of Object.entries(CROPS)) {
  const base = sharp(SRC).extract(region);
  await base.clone().webp({ quality: 86 }).toFile(path.join(OUT, `${name}.webp`));
  if (name === "front") {
    await base.clone().avif({ quality: 60 }).toFile(path.join(OUT, "front.avif"));
    await base.clone().resize({ width: 420 }).webp({ quality: 82 }).toFile(path.join(OUT, "front-420.webp"));
    // JPEG copy for WebGL texture loading and for structured data.
    await base.clone().jpeg({ quality: 88, mozjpeg: true }).toFile(path.join(OUT, "front.jpg"));
  }
}

// Icons from the brand mark.
const mark = await readFile(path.join(root, "src/app/icon.svg"));
await sharp(mark, { density: 600 }).resize(180, 180).png().toFile(path.join(root, "src/app/apple-icon.png"));

// Open Graph: the real front cover on a midnight field, with the wordmark set
// as text (rendered here, at build time, into a static image).
const W = 1200;
const H = 630;
const coverH = 540;
const coverW = Math.round((723 / 1024) * coverH);
const cover = await sharp(SRC).extract(CROPS.front).resize(coverW, coverH).toBuffer();
const text = Buffer.from(`
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="g" cx="78%" cy="50%" r="60%">
      <stop offset="0" stop-color="#1c2a4a"/>
      <stop offset="1" stop-color="#070a12"/>
    </radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <line x1="80" y1="330" x2="640" y2="330" stroke="#c9a45c" stroke-opacity=".55" stroke-width="1"/>
  <text x="80" y="150" fill="#c9a45c" font-family="Georgia, serif" font-size="22" letter-spacing="8">STEPHEN W. MILHOUSE</text>
  <text x="76" y="232" fill="#f4eee2" font-family="Georgia, serif" font-size="64" letter-spacing="2">I KNOW WHERE</text>
  <text x="76" y="306" fill="#f4eee2" font-family="Georgia, serif" font-size="64" letter-spacing="2">GOD LIVES</text>
  <text x="80" y="384" fill="#d9cfbd" font-family="Georgia, serif" font-style="italic" font-size="30">And it’s not where you think.</text>
  <text x="80" y="540" fill="#8f9bb5" font-family="Arial, sans-serif" font-size="17" letter-spacing="4">A TEN-VOLUME LITERARY PROJECT</text>
</svg>`);
await sharp(text)
  .composite([{ input: cover, left: W - coverW - 110, top: Math.round((H - coverH) / 2) }])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(path.join(root, "src/app/opengraph-image.jpg"));

console.log("Assets written to", path.relative(root, OUT), "and src/app");
