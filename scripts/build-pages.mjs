// Build for GitHub Pages, where the site lives under /<repo>/ instead of the domain root.
// Vite rewrites asset URLs for the base path; this script then prefixes the site's own
// root-relative links and data attributes ("/i-need-help/", data-url, data-image, srcset…).
// Usage: node scripts/build-pages.mjs  (PAGES_BASE=/other-repo/ to change the prefix)
import { execFileSync } from 'node:child_process';
import { readFile, writeFile, readdir } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'dist-pages');
const BASE = process.env.PAGES_BASE || '/aleph-website/';

// The preview stays out of search results (NOINDEX) and gets absolute share-image URLs (SITE_URL),
// so links pasted into chat or email show the right preview card.
const SITE_URL = process.env.SITE_URL || `https://guedin-innovara.github.io${BASE.replace(/\/$/, '')}`;
execFileSync('npx', ['vite', 'build', '--base', BASE, '--outDir', 'dist-pages', '--emptyOutDir'], {
  cwd: root,
  stdio: 'inherit',
  env: { ...process.env, NOINDEX: '1', SITE_URL },
});

async function walk(dir) {
  const files = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const f = join(dir, e.name);
    if (e.isDirectory()) files.push(...(await walk(f)));
    else files.push(f);
  }
  return files;
}

// "/x" -> BASE + "x" for every URL in an attribute value (srcset lists included); leaves
// protocol-relative "//", absolute http(s) and already-prefixed URLs alone
const prefix = (value) =>
  value.replace(/(^|,\s*)\/(?!\/)/g, (m, lead, offset, whole) =>
    whole.startsWith(BASE.slice(1), offset + m.length) ? m : `${lead}${BASE}`);

let changed = 0;
for (const file of (await walk(out)).filter((f) => f.endsWith('.html'))) {
  const html = await readFile(file, 'utf8');
  const next = html.replace(
    /\b(href|src|srcset|imagesrcset|poster|data-url|data-image)="([^"]*)"/g,
    (m, attr, value) => `${attr}="${prefix(value)}"`
  );
  if (next !== html) { await writeFile(file, next); changed++; }
}
console.log(`[pages] base ${BASE} · links prefixed in ${changed} pages`);
