/*
 * Builds the Hero "focus" images from the hero photo chosen in the admin (content/hero.json → image,
 * a file in public/images). Runs on every `astro dev` / `astro build` (integration in
 * astro.config.mjs), and by hand: node tools/hero-focus.mjs
 *   hero-blur.png   the whole photo, blurred and toned with the project palette
 *   hero-focus.png  the sharp full-colour crop
 * Both go to src/assets/images/block1/generated/ (not in git: rebuilt from the photo).
 * Any photo is first cropped to 2400 × 1792 (centre), so the focus window stays where the layout
 * expects it. If FOCUS changes, copy it to --hero-focus-* in variables.css.
 * grain.png (seamless film-grain tile) is static: node tools/hero-focus.mjs --grain
 */
import sharp from 'sharp';
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const outDir = root + 'src/assets/images/block1/generated/';
const SIZE = { width: 2400, height: 1792 };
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

const mtime = (path) => stat(path).then((s) => s.mtimeMs, () => 0);

export async function buildHeroFocus() {
  const { image } = JSON.parse(await readFile(root + 'content/hero.json', 'utf8'));
  const src = root + 'public' + image;
  const stamp = outDir + 'source.txt';
  // Up to date: same photo, not changed since the last run
  const previous = await readFile(stamp, 'utf8').catch(() => '');
  if (previous === image && (await mtime(outDir + 'hero-blur.png')) > (await mtime(src))) return;

  await mkdir(outDir, { recursive: true });
  const photo = await sharp(src).resize({ ...SIZE, fit: 'cover' }).removeAlpha().toBuffer();
  await sharp(photo).extract(FOCUS).png().toFile(outDir + 'hero-focus.png');

  const { data, info } = await sharp(photo).resize(1600).blur(9).greyscale().raw().toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(info.width * info.height * 3);
  for (let p = 0; p < info.width * info.height; p++) out.set(lut[data[p * info.channels]], p * 3);
  await sharp(out, { raw: { width: info.width, height: info.height, channels: 3 } }).png().toFile(outDir + 'hero-blur.png');
  await writeFile(stamp, image);
}

async function buildGrain() {
  const size = 200;
  const grain = Buffer.alloc(size * size);
  let seed = 7;
  for (let p = 0; p < grain.length; p++) {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    grain[p] = 40 + Math.floor((seed / 2147483648) * 176);
  }
  await sharp(grain, { raw: { width: size, height: size, channels: 1 } })
    .png({ palette: true, colours: 16 })
    .toFile(root + 'src/assets/images/block1/grain.png');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.argv.includes('--grain')) await buildGrain();
  else await buildHeroFocus();
}
