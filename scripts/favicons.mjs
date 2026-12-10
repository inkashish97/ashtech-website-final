/* Builds every favicon/app icon from public/brand/qulift-mark.png on a white background, so the mark stays
   visible on dark browser tab bars. Run with `npm run favicons` after changing the logo mark.
   - favicon.ico (16/32/48), favicon-16x16.png, favicon-32x32.png: white rounded tile, transparent corners
   - apple-touch-icon.png (180) and icon-192/512.png: solid white square (iOS and Android round them themselves) */
import sharp from "sharp";
import { writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const pub = join(dirname(fileURLToPath(import.meta.url)), "..", "public");
const MARK = join(pub, "brand", "qulift-mark.png");

async function icon(size, { scale, radius }) {
  const inner = Math.round(size * scale);
  const mark = await sharp(MARK).resize(inner, inner, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  const r = Math.round(size * radius);
  const tile = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${r}" ry="${r}" fill="#FFFFFF"/></svg>`);
  const off = Math.round((size - inner) / 2);
  return sharp(tile).composite([{ input: mark, left: off, top: off }]).png({ compressionLevel: 9 }).toBuffer();
}

// ICO file holding PNG images (supported by every current browser and Windows Vista+).
function ico(pngs) {
  const head = Buffer.alloc(6 + 16 * pngs.length);
  head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(pngs.length, 4);
  let offset = head.length;
  pngs.forEach(({ size, buf }, i) => {
    const e = 6 + 16 * i;
    head.writeUInt8(size >= 256 ? 0 : size, e); head.writeUInt8(size >= 256 ? 0 : size, e + 1);
    head.writeUInt8(0, e + 2); head.writeUInt8(0, e + 3);
    head.writeUInt16LE(1, e + 4); head.writeUInt16LE(32, e + 6);
    head.writeUInt32LE(buf.length, e + 8); head.writeUInt32LE(offset, e + 12);
    offset += buf.length;
  });
  return Buffer.concat([head, ...pngs.map(p => p.buf)]);
}

// Small sizes get a bigger mark so it stays readable at 16px.
const fav = (s) => icon(s, { scale: s <= 16 ? 0.86 : 0.8, radius: 0.22 });
const full = (s) => icon(s, { scale: 0.74, radius: 0 });

const [f16, f32, f48] = await Promise.all([fav(16), fav(32), fav(48)]);
writeFileSync(join(pub, "favicon-16x16.png"), f16);
writeFileSync(join(pub, "favicon-32x32.png"), f32);
writeFileSync(join(pub, "favicon.ico"), ico([{ size: 16, buf: f16 }, { size: 32, buf: f32 }, { size: 48, buf: f48 }]));
writeFileSync(join(pub, "apple-touch-icon.png"), await full(180));
writeFileSync(join(pub, "icon-192.png"), await full(192));
writeFileSync(join(pub, "icon-512.png"), await full(512));
console.log("Favicons written: favicon.ico, favicon-16x16.png, favicon-32x32.png, apple-touch-icon.png, icon-192.png, icon-512.png");
