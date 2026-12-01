// Imports the blog of aleph-institute.org (WordPress REST API) into src/site/content/news.json and
// downloads each post's featured image to public/img/news/<slug>.jpg and every photo inside an
// article to public/img/news/<slug>-<n>.jpg (aleph-institute.org blocks hotlinking). Article HTML is
// cleaned down to a small set of tags so it inherits the site's own typography.
// Re-run to pick up new posts: node scripts/import-news.mjs
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';

const API = 'https://aleph-institute.org/wp-json/wp/v2';
const OUT = 'src/site/content/news.json';
const IMG_DIR = 'public/img/news';
const MIN_LENGTH = 500; // skip placeholder and donation-form posts

const posts = await (await fetch(`${API}/posts?per_page=100&_fields=id,date,slug,title,excerpt,featured_media,content`)).json();

const ALLOWED = new Set(['p', 'h2', 'h3', 'h4', 'ul', 'ol', 'li', 'blockquote', 'a', 'strong', 'b', 'em', 'i', 'br', 'img', 'figure', 'figcaption', 'iframe']);
const KEEP_ATTR = { a: ['href'], img: ['src', 'alt'], iframe: ['src', 'title'] };

// Largest candidate in an img's srcset (WordPress lists every generated size there)
function largest(attrs) {
  const set = attrs.match(/\ssrcset=("([^"]*)"|'([^']*)')/i);
  if (!set) return '';
  return (set[2] ?? set[3]).split(',').map((c) => c.trim().split(/\s+/)).map(([u, w]) => [u, parseInt(w) || 0]).sort((a, b) => b[1] - a[1])[0]?.[0] || '';
}

function clean(html) {
  let s = html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style|noscript|form|svg)\b[\s\S]*?<\/\1>/gi, '')
    .replace(/<h1\b/gi, '<h2').replace(/<\/h1>/gi, '</h2>')
    .replace(/<h[56]\b/gi, '<h4').replace(/<\/h[56]>/gi, '</h4>');
  s = s.replace(/<(\/?)([a-z0-9]+)\b([^>]*)>/gi, (m, close, tag, attrs) => {
    tag = tag.toLowerCase();
    if (!ALLOWED.has(tag)) return '';
    if (close) return `</${tag}>`;
    if (tag === 'iframe' && !/youtube|vimeo/.test(attrs)) return '';
    const kept = (KEEP_ATTR[tag] || [])
      .map((name) => {
        const v = attrs.match(new RegExp(`\\s${name}=("([^"]*)"|'([^']*)')`, 'i'));
        let val = (v ? v[2] ?? v[3] : '').replace(/"/g, '&quot;');
        if (tag === 'img' && name === 'src') val = largest(attrs) || val; // biggest real size WordPress offers
        return v ? ` ${name}="${val}"` : '';
      })
      .join('');
    const extra = tag === 'img' ? ' loading="lazy" data-no-picture' : tag === 'iframe' ? ' loading="lazy" allowfullscreen' : '';
    return `<${tag}${kept}${extra}>`;
  });
  return s
    .replace(/<p>\s*(&nbsp;|\s)*<\/p>/gi, '')
    .replace(/(<br>\s*){2,}/gi, '</p><p>')
    .replace(/\s+\n/g, '\n')
    .trim();
}
const text = (html) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').replace(/\s*\[&hellip;\]|\s*\[…\]/g, '…').trim();

await mkdir(IMG_DIR, { recursive: true });
const out = [];
for (const p of posts) {
  if (p.content.rendered.length < MIN_LENGTH) continue;
  let image = '';
  let html = clean(p.content.rendered);
  // Card image: the featured image, else the first photo in the article
  const firstImg = html.match(/<img src="([^"]+)"/)?.[1];
  if (p.featured_media || firstImg) {
    const file = `${IMG_DIR}/${p.slug}.jpg`;
    if (!existsSync(file)) {
      const media = p.featured_media ? await (await fetch(`${API}/media/${p.featured_media}?_fields=source_url`)).json() : {};
      const src = media.source_url || firstImg;
      if (src) {
        const buf = Buffer.from(await (await fetch(src)).arrayBuffer());
        await sharp(buf).flatten({ background: '#ffffff' }).resize({ width: 1600, withoutEnlargement: true }).jpeg({ quality: 82, mozjpeg: true }).toFile(file);
      }
    }
    if (existsSync(file)) image = `/img/news/${p.slug}.jpg`;
    // The first photo became the card and header image: don't show it twice
    if (!p.featured_media && image) html = html.replace(/<img [^>]*>/, '').replace(/<p>\s*<\/p>/, '');
  }
  // Photos inside the article: saved locally (the source site refuses requests from other domains)
  let n = 0;
  for (const src of [...new Set([...html.matchAll(/<img src="([^"]+)"/g)].map((m) => m[1]))]) {
    const local = `${IMG_DIR}/${p.slug}-${++n}.jpg`;
    if (!existsSync(local)) {
      const res = await fetch(src);
      if (!res.ok) { html = html.replace(new RegExp(`<img src="${src.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[^>]*>`, 'g'), ''); continue; }
      await sharp(Buffer.from(await res.arrayBuffer())).flatten({ background: '#ffffff' }).resize({ width: 1400, withoutEnlargement: true }).jpeg({ quality: 82, mozjpeg: true }).toFile(local);
    }
    html = html.replaceAll(`src="${src}"`, `src="/${local.replace(/^public\//, '')}"`);
  }
  out.push({ slug: p.slug, date: p.date.slice(0, 10), title: p.title.rendered, excerpt: text(p.excerpt.rendered), image, html });
}
out.sort((a, b) => b.date.localeCompare(a.date));
await writeFile(OUT, JSON.stringify(out, null, 2) + '\n');
console.log(`[news] ${out.length} posts · ${out.filter((p) => p.image).length} with images`);
