// Generates responsive AVIF + WebP variants for every JPG/PNG in public/img/ into public/img/_opt/.
// Widths: 480, 960, 1600 (capped at the source width). Skips files whose variants are newer than the source.
// Variants that no longer match a source (a replaced image with a different width, or a deleted
// image) are removed, so srcsets never point at an old picture.
// Usage: `npm run images` (also runs before `npm run build`).
import sharp from 'sharp';
import { readdir, stat, mkdir, rm } from 'node:fs/promises';
import { dirname, join, relative, resolve, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const imgDir = join(root, 'public/img');
const outDir = join(imgDir, '_opt');
export const WIDTHS = [480, 960, 1600];
const SKIP = [/^_opt\//, /^og-/]; // share images must stay JPEG for scrapers

async function walk(dir, match = /\.(jpe?g|png)$/i) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true }).catch(() => [])) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full, match)));
    else if (match.test(entry.name)) out.push(full);
  }
  return out;
}

const mtime = (p) => stat(p).then((s) => s.mtimeMs).catch(() => 0);

let made = 0;
const expected = new Set();
let before = 0;
let after = 0;
for (const file of await walk(imgDir)) {
  const rel = relative(imgDir, file);
  if (SKIP.some((re) => re.test(rel))) continue;
  const base = rel.slice(0, -extname(rel).length);
  const { width } = await sharp(file).metadata();
  // News thumbnails show at 96–168px, so they also get a 320px variant (sharp on 2x screens)
  const sizesFor = rel.startsWith('news/') ? [320, ...WIDTHS] : WIDTHS;
  const widths = [...new Set(sizesFor.map((w) => Math.min(w, width)))];
  const srcTime = await mtime(file);
  before += (await stat(file)).size;
  let smallestWebp = 0;
  for (const w of widths) {
    for (const [fmt, opts] of [
      ['avif', { quality: 55, effort: 4 }],
      ['webp', { quality: 78, effort: 5 }],
    ]) {
      const out = join(outDir, `${base}-${w}.${fmt}`);
      expected.add(out);
      if ((await mtime(out)) < srcTime) {
        await mkdir(dirname(out), { recursive: true });
        await sharp(file).resize({ width: w, withoutEnlargement: true })[fmt](opts).toFile(out);
        made++;
      }
      if (fmt === 'avif' && w === widths[widths.length - 1]) after += (await stat(out)).size;
      if (fmt === 'webp' && !smallestWebp) smallestWebp = (await stat(out)).size;
    }
  }
}
// Pre-blurred copies for scroll scenes that dissolve a photo out of focus (the home hero).
// Two strengths (Dec 4, 2026): a soft one and a deep one, crossfaded in turn as the camera flies
// in, so the defocus grows with the zoom instead of mixing one blur with the sharp photo.
// Crossfading to a small, already-blurred image looks like a live blur at a fraction of the
// cost of animating `filter: blur()` on a full-screen layer.
const BLURS = [['hero.jpg', 'hero-blur-soft.jpg', 5], ['hero.jpg', 'hero-blur.jpg', 28]];
for (const [src, name, sigma] of BLURS) {
  const file = join(imgDir, src);
  const out = join(outDir, name);
  if ((await mtime(out)) < (await mtime(file))) {
    await mkdir(outDir, { recursive: true });
    await sharp(file).resize({ width: 640 }).blur(sigma).jpeg({ quality: 70, mozjpeg: true }).toFile(out);
    made++;
  }
}

// Cut-outs of the product illustrations for the I Want to Help hero, where they float over the
// cream page: their white ground becomes transparency ("colour to alpha" against white, so the
// soft watercolour edges fade out instead of leaving a halo). 640px stays sharp at the ≤ 19vw they show at.
const CUTOUTS = ['tefillin', 'camp', 'family-aid', 'education', 'reentry-support', 'other-ways'];
for (const name of CUTOUTS) {
  const file = join(imgDir, 'want-to-help', `${name}.jpg`);
  const out = join(outDir, 'want-to-help', `${name}-cut.webp`);
  expected.add(out); // keep it through the stale-variant sweep below
  if ((await mtime(out)) >= (await mtime(file))) continue;
  const { data, info } = await sharp(file).resize({ width: 640 }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const rgba = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0, j = 0; i < data.length; i += 3, j += 4) {
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
    const a = 255 - Math.min(r, g, b); // how far the pixel is from white
    const un = (c) => (a ? Math.round(Math.min(255, Math.max(0, (c - (255 - a)) * 255 / a))) : 0);
    rgba[j] = un(r); rgba[j + 1] = un(g); rgba[j + 2] = un(b); rgba[j + 3] = a < 6 ? 0 : a;
  }
  await mkdir(dirname(out), { recursive: true });
  await sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } }).webp({ quality: 76, alphaQuality: 80 }).toFile(out);
  made++;
}

let removed = 0;
for (const f of await walk(outDir, /\.(avif|webp)$/i)) {
  if (!expected.has(f)) { await rm(f); removed++; }
}
const kb = (n) => `${Math.round(n / 1024)} KB`;
console.log(`[images] ${made} variants written · ${removed} stale removed · originals ${kb(before)} → largest AVIF set ${kb(after)}`);
