/*
 * Builds the Hero "focus" images from hero-photographer.png. Run: node tools/hero-focus.mjs
 *   hero-blur.png   the whole photo, blurred and toned with the project palette
 *   hero-focus.png  the sharp full-colour crop
 *   grain.png       seamless film-grain tile
 * If FOCUS changes, copy it to --hero-focus-* in variables.css.
 */
import sharp from 'sharp';

const dir = 'src/assets/images/block1/';
const FOCUS = { left: 668, top: 490, width: 1064, height: 1302 }; // of 2400 × 1792, centred, down to the bottom edge
// Gradient map: luminance → palette (ink, graphite, brass, warm beige, cream)
const STOPS = [
  [0, '#0e0c0a'],
  [0.2, '#2b2520'],
  [0.55, '#b5874f'],
  [0.8, '#c9ae8c'],
  [1, '#ede3d4'],
].map(([at, hex]) => [at, [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))]);

const lut = Array.from({ length: 256 }, (_, v) => {
  const t = v / 255;
  const i = Math.max(1, STOPS.findIndex(([at]) => at >= t));
  const [[a, from], [b, to]] = [STOPS[i - 1], STOPS[i]];
  return from.map((c, k) => Math.round(c + ((to[k] - c) * (t - a)) / (b - a)));
});

const src = dir + 'hero-photographer.png';
await sharp(src).extract(FOCUS).png().toFile(dir + 'hero-focus.png');

const { data, info } = await sharp(src).resize(1600).removeAlpha().blur(9).greyscale().raw().toBuffer({ resolveWithObject: true });
const out = Buffer.alloc(info.width * info.height * 3);
for (let p = 0; p < info.width * info.height; p++) out.set(lut[data[p * info.channels]], p * 3);
await sharp(out, { raw: { width: info.width, height: info.height, channels: 3 } }).png().toFile(dir + 'hero-blur.png');

const size = 200;
const grain = Buffer.alloc(size * size);
let seed = 7;
for (let p = 0; p < grain.length; p++) {
  seed = (seed * 1103515245 + 12345) % 2147483648;
  grain[p] = 40 + Math.floor((seed / 2147483648) * 176);
}
await sharp(grain, { raw: { width: size, height: size, channels: 1 } }).png({ palette: true, colours: 16 }).toFile(dir + 'grain.png');
