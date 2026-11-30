// Full-page screenshots of the built site for the design-review page (review/).
// Needs `npx vite preview --port 4173` running and Google Chrome installed.
// Usage: node scripts/capture-review.mjs
import puppeteer from 'puppeteer-core';
import { mkdir } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'review/shots');
const BASE = 'http://localhost:4173';
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const PAGES = [
  ['home', '/'],
  ['need-help', '/i-need-help/'],
  ['family-support', '/i-need-help/family-support/'],
  ['reentry', '/i-need-help/reentry/'],
  ['want-to-help', '/i-want-to-help/', { cart: true }],
  ['volunteer', '/i-want-to-help/volunteer/'],
];
const SIZES = [
  ['desktop', { width: 1440, height: 900, deviceScaleFactor: 1 }],
  ['mobile', { width: 375, height: 812, deviceScaleFactor: 2, isMobile: true, hasTouch: true }],
];

await mkdir(out, { recursive: true });
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true });
for (const [name, path, opts = {}] of PAGES) {
  for (const [size, viewport] of SIZES) {
    const page = await browser.newPage();
    await page.setViewport(viewport);
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]); // settled states, no mid-animation frames
    if (opts.cart) {
      await page.evaluateOnNewDocument(() => {
        localStorage.setItem('aleph-cart', JSON.stringify([{ id: 'tefillin', qty: 1 }, { id: 'camp', qty: 2 }]));
      });
    }
    await page.goto(BASE + path, { waitUntil: 'networkidle0' });
    await page.evaluate(async () => {
      document.querySelectorAll('.reveal').forEach((e) => e.classList.add('is-in'));
      document.querySelectorAll('[data-count]').forEach((e) => (e.textContent = e.dataset.count + (e.dataset.suffix || '')));
      document.querySelectorAll('img[loading="lazy"]').forEach((i) => (i.loading = 'eager'));
      await document.fonts.ready;
      await Promise.all([...document.images].map((i) => (i.complete ? 0 : new Promise((r) => (i.onload = i.onerror = r)))));
      window.scrollTo(0, 0);
    });
    await new Promise((r) => setTimeout(r, 600));
    const file = join(out, `${name}-${size}.jpg`);
    await page.screenshot({ path: file, fullPage: true, type: 'jpeg', quality: 72, captureBeyondViewport: true });
    console.log('shot', file.replace(root + '/', ''));
    await page.close();
  }
}
await browser.close();
