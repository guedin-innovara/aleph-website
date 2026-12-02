import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { layout, chev } from '../layout.js';

// Imported WordPress posts skip heading levels (an h4 straight after the h1). Remap the levels a
// post actually uses, in order, to h2, h3… so screen-reader outlines stay continuous.
const tidyHeadings = (html) => {
  const used = [...new Set([...html.matchAll(/<h([2-6])\b/g)].map((m) => Number(m[1])))].sort();
  const to = Object.fromEntries(used.map((l, i) => [l, Math.min(i + 2, 6)]));
  // The original level stays as a class, so each heading keeps the size it was written with
  return html.replace(/<(\/?)h([2-6])\b/g, (m, slash, l) => (slash ? `</h${to[l]}` : `<h${to[l]} data-level="${l}"`));
};

// Stories & News (template E): index + one page per article. Posts come from the old blog via
// scripts/import-news.mjs (src/site/content/news.json); read fresh on every build.
const POSTS = JSON.parse(readFileSync(new URL('../content/news.json', import.meta.url), 'utf8'));
export const latest = (n = 3) => POSTS.slice(0, n);

// Many imported photos are small (300–800px). Knowing each one's size lets the pages show small
// photos at their own size and shape instead of stretching them into a 900px frame.
const DIMS = Object.fromEntries(
  await Promise.all(
    POSTS.filter((p) => p.image).map(async (p) => {
      const m = await sharp(fileURLToPath(new URL(`../../../public${p.image}`, import.meta.url))).metadata();
      return [p.image, { w: m.width, h: m.height }];
    })
  )
);
const HERO_W = 900; // article hero frame width
const LEAD_MIN = 960; // the news-lead photo shows at up to 640px: 1.5x for sharp screens

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const fmtDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
};
const arrow = '<span class="news-row__go" aria-hidden="true"><svg><use href="#i-arrow"/></svg></span>';

export const newsRow = (p) => `
          <li class="news-row reveal">
            <a class="news-row__link" href="/news/${p.slug}/">
              <span class="news-row__date"><time datetime="${p.date}">${fmtDate(p.date)}</time></span>
              <h3 class="news-row__title">${p.title}</h3>
              <span class="news-row__media media">${p.image ? `<img src="${p.image}" alt="" loading="lazy" width="280" height="180" sizes="(max-width: 720px) 96px, 168px" />` : ''}</span>
              ${arrow}
            </a>
          </li>`;

const index = () => {
  // Lead with the newest story whose photo is sharp at lead size; every other story keeps date order
  const lead = POSTS.find((p) => p.image && DIMS[p.image].w >= LEAD_MIN) || POSTS[0];
  const rest = POSTS.filter((p) => p !== lead);
  const leadTag = lead === POSTS[0] ? 'Latest' : 'Featured';
  return layout({
    title: 'Stories & News — Aleph Institute',
    description: 'Stories from people in prison, their families, volunteers and the Aleph team.',
    bodyClass: 'page-news',
    label: 'Stories & News',
    current: '/news/',
    main: `
    <section class="page-head" aria-labelledby="news-title">
      <div class="container page-head__inner">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <ol><li><a href="/">Home</a></li><li aria-current="page">Stories &amp; News</li></ol>
        </nav>
        <h1 class="page-head__title" id="news-title">Stories &amp; News</h1>
        <p class="page-head__lede">Moments from inside prisons, at kitchen tables and on military bases: told by families, volunteers and the Aleph team.</p>
      </div>
    </section>

    <section class="contact-block" aria-label="Latest story">
      <div class="container">
        <a class="news-lead reveal" href="/news/${lead.slug}/">
          <span class="news-lead__media media">${lead.image ? `<img src="${lead.image}" alt="" width="1200" height="800" sizes="(max-width: 900px) 100vw, 640px" />` : ''}</span>
          <span class="news-lead__text">
            <span class="news-row__date"><time datetime="${lead.date}">${fmtDate(lead.date)}</time> · ${leadTag}</span>
            <span class="news-lead__title">${lead.title}</span>
            <span class="news-lead__excerpt">${lead.excerpt}</span>
            <span class="news-lead__more">Read the story ${chev}</span>
          </span>
        </a>
      </div>
    </section>

    <section class="contact-block news" aria-labelledby="all-title">
      <div class="container rail-layout">
        <div class="rail-layout__rail"><h2 class="rail-label reveal" id="all-title">All stories</h2></div>
        <div class="rail-layout__main">
          <ul class="news__list">${rest.map(newsRow).join('')}
          </ul>
        </div>
      </div>
    </section>
`,
  });
};

// Photos narrower than the frame keep their own size and shape (no upscaling, no 16:10 crop)
const heroFrame = (src) => {
  const { w, h } = DIMS[src];
  return w >= HERO_W
    ? `<div class="article-hero__frame media reveal reveal--curtain"><img src="${src}" alt="" width="${w}" height="${h}" sizes="(max-width: 900px) 100vw, 900px" /></div>`
    : `<div class="article-hero__frame article-hero__frame--natural media reveal reveal--curtain" style="--w: ${w}px; --ratio: ${w} / ${h}"><img src="${src}" alt="" width="${w}" height="${h}" sizes="(max-width: ${w}px) 100vw, ${w}px" /></div>`;
};

const article = (p) => {
  const more = POSTS.filter((x) => x.slug !== p.slug).slice(0, 3);
  return layout({
    // Long headlines drop the site suffix so search results show the headline itself
    title: ((t) => (t.length > 52 ? t : `${t} — Aleph Institute`))(p.title.replace(/<[^>]+>/g, '')),
    description: p.excerpt.slice(0, 160),
    bodyClass: 'page-news',
    label: 'Stories & News',
    current: '/news/',
    ogImage: p.image || undefined,
    main: `
    <article aria-labelledby="art-title">
      <header class="page-head article-head">
        <div class="container page-head__inner">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <ol><li><a href="/">Home</a></li><li><a href="/news/">Stories &amp; News</a></li><li aria-current="page">Story</li></ol>
          </nav>
          <p class="article-head__date"><time datetime="${p.date}">${fmtDate(p.date)}</time></p>
          <h1 class="article-head__title" id="art-title">${p.title}</h1>
        </div>
      </header>${
        p.image
          ? `
      <div class="container article-hero">
        ${heroFrame(p.image)}
      </div>`
          : ''
      }
      <div class="container">
        <div class="prose">${tidyHeadings(p.html)}</div>
      </div>
    </article>

    <section class="contact-block news" aria-labelledby="more-title">
      <div class="container rail-layout">
        <div class="rail-layout__rail"><h2 class="rail-label reveal" id="more-title">More stories</h2></div>
        <div class="rail-layout__main">
          <ul class="news__list">${more.map(newsRow).join('')}
          </ul>
          <a class="btn btn--secondary news__all reveal" href="/news/">All stories ${chev}</a>
        </div>
      </div>
    </section>
`,
  });
};

export const pages = () => [
  { route: 'news/index.html', html: index() },
  ...POSTS.map((p) => ({ route: `news/${p.slug}/index.html`, html: article(p) })),
];
