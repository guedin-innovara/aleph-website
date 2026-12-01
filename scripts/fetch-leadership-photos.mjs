// One-off: downloads each leader's photo from aleph-institute.org into public/img/leadership/<slug>.jpg
// (square, 640px, JPEG). Re-run when the leadership list changes. Usage: node scripts/fetch-leadership-photos.mjs
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { PHOTO_SOURCES } from '../src/site/content/leadership.js';

await mkdir('public/img/leadership', { recursive: true });
for (const [slug, url] of Object.entries(PHOTO_SOURCES)) {
  const res = await fetch(url);
  if (!res.ok) { console.log(`skip ${slug}: HTTP ${res.status}`); continue; }
  const buf = Buffer.from(await res.arrayBuffer());
  await sharp(buf).flatten({ background: '#ffffff' }).resize(640, 640, { fit: 'cover', position: 'attention' }).jpeg({ quality: 84, mozjpeg: true }).toFile(`public/img/leadership/${slug}.jpg`);
  console.log(`ok ${slug}`);
}
