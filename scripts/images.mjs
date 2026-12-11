/* Generates WebP versions of the site's raster images (run with `npm run images` after adding images).
   Portfolio screenshots: lossy WebP at q78. Logos and brand marks: lossless-ish WebP (alpha kept). */
import sharp from "sharp";
import { readdirSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const pub = join(dirname(fileURLToPath(import.meta.url)), "..", "public");
const jobs = [
  ["portfolio", /\.jpg$/i, { quality: 78 }],
  ["logos", /\.png$/i, { quality: 90, alphaQuality: 100 }],
  ["brand", /^qulift-(logo|logo-white|logo-tagline|logo-dark|logo-tagline-white|logo-tagline-dark|mark-128)\.png$/i, { quality: 92, alphaQuality: 100 }],
];
let before = 0, after = 0;
for (const [dir, re, opts] of jobs) {
  for (const f of readdirSync(join(pub, dir)).filter(f => re.test(f))) {
    const src = join(pub, dir, f), out = src.replace(/\.(jpg|png)$/i, ".webp");
    const info = await sharp(src).webp({ effort: 6, ...opts }).toFile(out);
    before += statSync(src).size; after += info.size;
  }
}
console.log(`WebP: ${(before / 1024).toFixed(0)} KB -> ${(after / 1024).toFixed(0)} KB`);
