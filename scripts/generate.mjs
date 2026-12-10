// Renders every module in src/site/pages/ to a static HTML file at its `route`.
// Run automatically by `npm run dev` / `npm run build`; `--watch` re-renders on change.
import { readdir, mkdir, writeFile, rm, watch } from 'node:fs/promises';
import { readdirSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pagesDir = join(root, 'src/site/pages');
const optDir = join(root, 'public/img/_opt');
// Where every "Donate" button points: the Give hub (ways to give), unless DONATE_URL overrides it.
const DONATE_URL = process.env.DONATE_URL || '/give/';

// Wrap every <img src="/img/….jpg|png"> that has optimized variants in a <picture> with
// AVIF + WebP srcsets. `sizes` comes from the img's own attribute, else a sensible default.
const DEFAULT_SIZES = '(max-width: 720px) 100vw, 50vw';
function variantsFor(src) {
  const rel = src.replace(/^\/img\//, '').replace(/\.(jpe?g|png)$/i, '');
  const dir = join(optDir, dirname(rel));
  if (!existsSync(dir)) return null;
  const name = rel.split('/').pop();
  const widths = readdirSync(dir)
    .map((f) => f.match(new RegExp(`^${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}-(\\d+)\\.avif$`)))
    .filter(Boolean)
    .map((m) => Number(m[1]))
    .sort((a, b) => a - b);
  if (!widths.length) return null;
  const set = (fmt) => widths.map((w) => `/img/_opt/${rel}-${w}.${fmt} ${w}w`).join(', ');
  return { avif: set('avif'), webp: set('webp') };
}
function pictureize(html) {
  html = html.replace(/<link rel="preload" as="image" href="(\/img\/[^"]+\.(?:jpe?g|png))" fetchpriority="high" \/>/, (tag, src) => {
    const v = variantsFor(src);
    return v ? `<link rel="preload" as="image" type="image/avif" imagesrcset="${v.avif}" imagesizes="100vw" fetchpriority="high" />` : tag;
  });
  return html.replace(/<img\b([^>]*?)\ssrc="(\/img\/[^"]+\.(?:jpe?g|png))"([^>]*)>/gi, (tag, pre, src, post) => {
    if (/data-no-picture/.test(tag) || src.startsWith('/img/_opt/')) return tag;
    const v = variantsFor(src);
    if (!v) return tag;
    const sizes = (tag.match(/\ssizes="([^"]+)"/) || [])[1] || DEFAULT_SIZES;
    return `<picture><source type="image/avif" srcset="${v.avif}" sizes="${sizes}" /><source type="image/webp" srcset="${v.webp}" sizes="${sizes}" />${tag}</picture>`;
  });
}

// robots.txt + sitemap.xml in public/ (copied into the build). The sitemap needs absolute URLs,
// so it is only written when SITE_URL is set; preview builds (NOINDEX) disallow crawling instead.
// Drafts and design previews: built, but kept out of the sitemap and closed to crawlers
const HIDDEN = /^(borradores|opcion-\d|preview)\//;
async function writeSeoFiles(routes) {
  const site = (process.env.SITE_URL || '').replace(/\/$/, '');
  const pub = join(root, 'public');
  const sitemap = join(pub, 'sitemap.xml');
  if (process.env.NOINDEX) {
    await writeFile(join(pub, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
    await rm(sitemap, { force: true });
    return;
  }
  await writeFile(join(pub, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /borradores/\nDisallow: /opcion-2/\nDisallow: /opcion-3/\n${site ? `\nSitemap: ${site}/sitemap.xml\n` : ''}`);
  if (!site) return rm(sitemap, { force: true });
  const urls = routes
    .filter((r) => r.endsWith('index.html') && !HIDDEN.test(r))
    .map((r) => `  <url><loc>${site}/${r.replace(/index\.html$/, '')}</loc></url>`)
    .sort();
  await writeFile(sitemap, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
}

export async function generate() {
  const files = (await readdir(pagesDir)).filter((f) => f.endsWith('.js'));
  const bust = `?t=${Date.now()}`; // re-import fresh modules in watch mode
  let count = 0;
  const routes = [];
  for (const file of files) {
    const mod = await import(pathToFileURL(join(pagesDir, file)).href + bust);
    const pages = mod.pages ? mod.pages() : [{ route: mod.route, html: mod.render() }];
    for (const { route, html } of pages) {
      const out = join(root, route);
      routes.push(route);
      await mkdir(dirname(out), { recursive: true });
      await writeFile(out, pictureize(html).replaceAll('href="/donate"', `href="${DONATE_URL}"`));
      count++;
    }
  }
  await writeSeoFiles(routes);
  console.log(`[generate] ${count} pages`);
  return files;
}

const isCli = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isCli) await generate();

if (isCli && process.argv.includes('--watch')) {
  let timer;
  for await (const _ of watch(join(root, 'src/site'), { recursive: true })) {
    clearTimeout(timer);
    timer = setTimeout(() => generate().catch((e) => console.error('[generate]', e.message)), 80);
  }
}
