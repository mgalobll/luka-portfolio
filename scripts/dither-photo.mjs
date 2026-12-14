// One-off: turn the source headshot into a small, pre-dithered wide crop.
// Usage: node scripts/dither-photo.mjs <source.png> [out=public/photo-dither.png]
import sharp from "sharp";

const [src, out = "public/photo-dither.png"] = process.argv.slice(2);
if (!src) throw new Error("usage: dither-photo.mjs <source> [out]");

const W = 360, H = 180;          // dither grid (each cell becomes 2x2 px on output)
const CROP = { top: 0.17, height: 0.42 }; // fraction of source height: brow-to-chin band

// Palette ramp from site tokens: bg -> line -> dim -> text
const ramp = ["#0E0F0C", "#3A3D35", "#8A8A80", "#D8D6CC"].map((h) =>
  [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)),
);
const bayer = [
  [0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5],
].map((r) => r.map((v) => (v + 0.5) / 16));

const meta = await sharp(src).metadata();
const top = Math.round(meta.height * CROP.top);
const height = Math.round(meta.height * CROP.height);
const width = Math.min(meta.width, height * (W / H));
const left = Math.round((meta.width - width) / 2);

const { data } = await sharp(src)
  .extract({ left, top, width: Math.round(width), height })
  .resize(W, H)
  .grayscale()
  .normalise()
  .linear(1.05, -45) // contrast up, highlights pulled down so the backdrop sits near `dim`
  .raw()
  .toBuffer({ resolveWithObject: true });

const levels = ramp.length - 1;
const outBuf = Buffer.alloc(W * 2 * H * 2 * 3);
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const v = (data[y * W + x] / 255) * levels;
    const base = Math.floor(v);
    const idx = Math.min(levels, base + (v - base > bayer[y % 4][x % 4] ? 1 : 0));
    const c = ramp[idx];
    for (let dy = 0; dy < 2; dy++) for (let dx = 0; dx < 2; dx++) {
      const o = ((y * 2 + dy) * W * 2 + (x * 2 + dx)) * 3;
      outBuf[o] = c[0]; outBuf[o + 1] = c[1]; outBuf[o + 2] = c[2];
    }
  }
}
await sharp(outBuf, { raw: { width: W * 2, height: H * 2, channels: 3 } })
  .png({ palette: true, colours: 4, compressionLevel: 9 })
  .toFile(out);
console.log("wrote", out);
