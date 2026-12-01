// De-branded, self-contained build for sharing as a design prototype ("Nonprofit Demo").
// Removes every "Aleph" mention, swaps the logo and favicon for a generic mark, adds a
// "design prototype" banner, and makes every link and asset path relative.
// The real site (dist/) is untouched. Usage: node scripts/build-demo.mjs
import { execFileSync } from 'node:child_process';
import { readFile, writeFile, readdir, mkdir, rm, rename } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join, relative, resolve, posix } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'dist-demo');
const NAME = 'Nonprofit Demo';

execFileSync('npx', ['vite', 'build', '--base', './', '--outDir', 'dist-demo', '--emptyOutDir'], { cwd: root, stdio: 'inherit' });
// Pages built from Aleph's real contact details stay out of the de-branded demo (links to them become "#")
await rm(join(root, 'dist-demo', 'contact'), { recursive: true, force: true });
await rm(join(root, 'dist-demo', 'about'), { recursive: true, force: true }); // real names, bios and policies
await rm(join(root, 'dist-demo', 'programs'), { recursive: true, force: true }); // real teams, phones and leaders
await rm(join(root, 'dist-demo', 'news'), { recursive: true, force: true }); // real stories and photos of people

async function walk(dir) {
  const files = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const f = join(dir, e.name);
    if (e.isDirectory()) files.push(...(await walk(f)));
    else files.push(f);
  }
  return files;
}

// Order matters: longest phrases first
const debrand = (t) =>
  t
    .replaceAll('The Aleph Institute', NAME)
    .replaceAll('Aleph Institute', NAME)
    .replaceAll('Aleph’s', `${NAME}’s`)
    .replaceAll("Aleph's", `${NAME}'s`)
    .replaceAll('Aleph Angels', 'Angels')
    .replaceAll('Aleph Military', 'Military Program')
    .replaceAll('Aleph', NAME)
    .replaceAll('aleph-cart', 'demo-cart')
    .replaceAll('aleph<small>Institute</small>', 'Nonprofit<small>Demo</small>');

// Generic mark: rounded square with an abstract open-hands shape (no brand reference)
const LOGO = `<svg xmlns="http://www.w3.org/2000/svg" width="168" height="50" viewBox="0 0 168 50" role="img" aria-label="${NAME}"><rect width="168" height="50" rx="10" fill="#fff"/><rect x="5" y="5" width="40" height="40" rx="9" fill="#375B83"/><path d="M14.5 28.5c3.5 5 7 7 10.5 7s7-2 10.5-7M25 13v11M19.5 18.5l5.5 5.5 5.5-5.5" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><text x="55" y="23" font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="700" fill="#2A2B2E">Nonprofit</text><text x="55" y="40" font-family="Arial, Helvetica, sans-serif" font-size="15" fill="#2A2B2E">Demo</text></svg>`;
const FAVICON = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50"><rect width="50" height="50" rx="12" fill="#375B83"/><path d="M13 30c4 6 9 9 12 9s8-3 12-9M25 11v14M18 18l7 7 7-7" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const BANNER = `
<style>
  .demo-banner { position: fixed; inset: 0 0 auto 0; z-index: 200; height: 28px; display: flex; align-items: center; justify-content: center; background: #2a2b2e; color: #fff; font: 600 11px/1 Arial, Helvetica, sans-serif; letter-spacing: 0.12em; }
  body { padding-top: 28px; }
  .site-header { top: 28px !important; }
  .nav-panel { top: 28px !important; }
  .logo img { width: auto; }
</style>
<div class="demo-banner" role="note">PROTOTIPO DE DISEÑO - SOLO PARA REVISIÓN</div>`;

// Inside the artifact the entry page has no stable "index.html" path, so Home also lives at home/index.html
await mkdir(join(out, 'home'), { recursive: true });
const rawHome = await readFile(join(out, 'index.html'), 'utf8');
const up1 = (u) => (/^(#|https?:|data:|mailto:|tel:|\/|\.\.\/)/.test(u) ? u : '../' + u.replace(/^\.\//, ''));
await writeFile(
  join(out, 'home/index.html'),
  rawHome
    .replace(/\b(src|href)="([^"]*)"/g, (m, attr, u) => `${attr}="${up1(u)}"`)
    .replace(/\b(srcset|imagesrcset)="([^"]*)"/g, (m, attr, list) =>
      `${attr}="${list.split(',').map((part) => part.trim().replace(/^(\S+)/, (u) => up1(u))).join(', ')}"`)
);
const htmlFiles = (await walk(out)).filter((f) => f.endsWith('.html'));
const exists = (abs) => existsSync(abs) && true;

for (const file of htmlFiles) {
  const depth = relative(out, dirname(file)).split('/').filter(Boolean).length;
  const up = depth ? '../'.repeat(depth) : './';
  let html = debrand(await readFile(file, 'utf8'));

  // Page links: "/x/" -> relative "…/x/index.html"; links to pages that don't exist in the prototype become "#"
  html = html.replace(/href="\/([^"#]*)(#[^"]*)?"/g, (m, path, hash = '') => {
    let target = path === '' ? 'home/index.html' : path.endsWith('/') ? `${path}index.html` : path;
    if (!exists(join(out, target))) return hash ? `href="${hash}"` : 'href="#"';
    return `href="${up}${target}${hash}"`;
  });
  html = html.replace(/ data-url="[^"]*"/g, ''); // no pushState paths inside the artifact frame
  // The demo is de-branded: links to Aleph's own sites and socials go nowhere, and the real
  // contact details in the footer become neutral placeholders
  html = html.replace(/href="(?:https?:\/\/|mailto:)[^"]*(?:aleph|p432|paypal|ojc|donorsfund)[^"]*"/gi, 'href="#"');
  html = html
    .replace(/href="tel:[^"]*"/g, 'href="#"')
    .replace('9540 Collins Avenue<br />Surfside, FL 33154', '100 Example Street<br />Anytown, USA')
    .replaceAll('9540 Collins Ave, Surfside, FL 33154', '100 Example Street, Anytown, USA')
    .replaceAll('59-2291627', '00-0000000')
    .replaceAll('305-864-5553', '(555) 010-0100')
    .replace(/info@aleph-institute\.org/g, 'hello@example.org');
  html = html.replace(/<form([^>]*?) method="post"/g, '<form$1'); // forms never submit anywhere
  html = html.replace(/<meta property="og:[^>]*>\n?|<meta name="twitter:[^>]*>\n?/g, '');
  html = html.replace(/(<body[^>]*>)/, `$1${BANNER}`);
  await writeFile(file, html);
}
for (const file of (await walk(join(out, 'assets'))).filter((f) => f.endsWith('.js'))) {
  await writeFile(file, debrand(await readFile(file, 'utf8')));
}
// Public sharing of the artifact only accepts JPEG/PNG/GIF/WebP images, so drop every AVIF
// source (the WebP and JPEG fallbacks already cover every image) and delete the .avif files
for (const file of (await walk(out)).filter((f) => /\.(html|css)$/.test(f))) {
  const t = await readFile(file, 'utf8');
  const next = t
    .replace(/<source type="image\/avif"[^>]*>\s*/g, '')
    .replace(/<link rel="preload" as="image" type="image\/avif"[^>]*>\s*/g, '')
    .replace(/url\([^)]*\.avif\) type\(["']image\/avif["']\),\s*/g, '');
  if (next !== t) await writeFile(file, next);
}
for (const f of (await walk(out)).filter((f) => f.endsWith('.avif'))) await rm(f);
// File names can carry the brand too (story slugs): rename them and every reference to them
for (const f of (await walk(join(out, 'img'))).filter((f) => /aleph/i.test(relative(out, f)))) {
  const from = relative(out, f);
  const to = from.replace(/aleph/gi, 'org');
  await rename(f, join(out, to));
  for (const page of (await walk(out)).filter((p) => /\.(html|css)$/.test(p))) {
    const t = await readFile(page, 'utf8');
    if (t.includes(from)) await writeFile(page, t.replaceAll(from, to));
  }
}
await writeFile(join(out, 'img/logo.svg'), LOGO);
await writeFile(join(out, 'favicon.svg'), FAVICON);

// Artifact entry page: the host wraps the page in its own document, so strip the skeleton
// and re-apply the body class from a script
const home = await readFile(join(out, 'index.html'), 'utf8');
const bodyClass = home.match(/<body[^>]*class="([^"]*)"/)?.[1] || '';
await writeFile(
  join(out, '_main.html'),
  home
    .replace(/<!doctype html>\s*/i, '')
    .replace(/<\/?html[^>]*>\s*/gi, '')
    .replace(/<\/?head>\s*/gi, '')
    .replace(/<body[^>]*>/i, `<script>document.body.classList.add(${JSON.stringify(bodyClass)})</script>`)
    .replace(/<\/body>\s*/i, '')
    .replace(/<title>[^<]*<\/title>/, `<title>${NAME} Prototype</title>`)
);

// Report anything brand-related that survived
const leftovers = [];
for (const f of await walk(out)) {
  if (!/\.(html|js|css|svg)$/.test(f)) continue;
  const t = await readFile(f, 'utf8');
  const m = t.match(/aleph/gi);
  if (m) leftovers.push(`${relative(out, f)}: ${m.length}`);
}
console.log(leftovers.length ? `[demo] brand mentions left:\n${leftovers.join('\n')}` : '[demo] no brand mentions left');
