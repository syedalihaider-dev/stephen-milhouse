/**
 * Derives every cover-based web asset from the official, client-supplied
 * wraparound cover (public/images/stephen-milhouse-book-cover-updated.jpg).
 * Nothing here is generated artwork: each output is a crop or resize of the
 * supplied file.
 *
 *   node scripts/prepare-assets.mjs
 *
 * The wraparound is 6400 × 4267. The spine's gilt borders were measured at
 * x ≈ 3006 and x ≈ 3391: back cover 0–3005, spine 3006–3391, front cover
 * 3392–6399. Crops are written at a 1532px height (front 1080 × 1532); the
 * sizes in src/data/books.ts (volumeOneAssets) must match.
 */
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const SRC = path.join(root, "public/images/stephen-milhouse-book-cover-updated.jpg");
const OUT = path.join(root, "public/images/books/volume-1");
const NOTEBOOK = path.join(root, "public/images/notebook");
const OUT_H = 1532;
/** File-name version: bump when the cover changes, so no cached copy of an old cover is served. */
const V = "-v2";

const CROPS = {
  front: { left: 3392, top: 0, width: 3008, height: 4267 },
  spine: { left: 3006, top: 0, width: 386, height: 4267 },
  back: { left: 0, top: 0, width: 3006, height: 4267 },
};

await mkdir(OUT, { recursive: true });
await mkdir(NOTEBOOK, { recursive: true });

for (const [name, region] of Object.entries(CROPS)) {
  const base = sharp(SRC).extract(region).resize({ height: OUT_H });
  await base.clone().webp({ quality: 86 }).toFile(path.join(OUT, `${name}${V}.webp`));
  if (name === "front") {
    await base.clone().avif({ quality: 60 }).toFile(path.join(OUT, `front${V}.avif`));
    await base.clone().resize({ width: 420 }).webp({ quality: 82 }).toFile(path.join(OUT, `front-420${V}.webp`));
    // JPEG copy for WebGL texture loading and for structured data.
    await base.clone().jpeg({ quality: 88, mozjpeg: true }).toFile(path.join(OUT, `front${V}.jpg`));
  }
}

// The notebook's channel pictures: a detail of the front (gilt title over the
// Earth held in two hands), the front with its spine, and the back cover.
const NOTEBOOK_CROPS = {
  "cover-detail": { region: { left: 3746, top: 1300, width: 2333, height: 2917 }, width: 720 },
  "cover-front-spine": { region: { left: 3006, top: 0, width: 3394, height: 4242 }, width: 800 },
  "cover-back": { region: CROPS.back, width: 720 },
};
for (const [name, { region, width }] of Object.entries(NOTEBOOK_CROPS)) {
  await sharp(SRC).extract(region).resize({ width }).webp({ quality: 82 }).toFile(path.join(NOTEBOOK, `${name}${V}.webp`));
}

// Icons (src/app/icon.png, apple-icon.png) are the wordmark's Cinzel "M" in
// gilt on the cover's plum, rendered once from the live font; they are not
// regenerated here.

// Open Graph: the real front cover on a midnight field, with the wordmark set
// as text (rendered here, at build time, into a static image).
const W = 1200;
const H = 630;
const coverH = 540;
const coverW = Math.round((CROPS.front.width / CROPS.front.height) * coverH);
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
