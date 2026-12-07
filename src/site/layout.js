// Shared page shell: icon sprite, header, menu panel, footer.
// Pages are rendered to static HTML by scripts/generate.mjs (run before `vite` and `vite build`).

const arrow = '<svg class="icon"><use href="#i-arrow"/></svg>';
export const chev = '<svg class="chev"><use href="#i-chev"/></svg>';
// Aleph's help line, used by every Call button (I Need Help brief, Dec 3 2026)
export const PHONE = '305-864-5553';
export const TEL = 'tel:+13058645553';

// Full-screen menu, grouped by what the visitor came to do (UX review, Dec 2026): get help, give,
// professional referrals, and about. [href, label, preview image, external?] — the image shows
// beside the list on wide screens.
const NAV = [
  ['Start', [
    ['/', 'Home', 'hero.jpg'],
  ]],
  ['Get help', [
    ['/i-need-help/', 'I Need Help', 'start-help.jpg'],
    ['https://alephmilitary.org/', 'Military members &amp; families', 'init-military.jpg', true],
  ]],
  ['Give', [
    ['/give/', 'Donate', 'start-give.jpg'],
    ['/i-want-to-help/', 'Sponsor a need', 'want-to-help/hero-photo.jpg'],
    ['/i-want-to-help/volunteer/', 'Volunteer', 'want-to-help/volunteer-1.jpg'],
  ]],
  ['For professionals', [
    ['/resources/', 'Chaplains, attorneys &amp; officials', 'start-resources.jpg'],
  ]],
  ['About', [
    ['/programs/', 'Our work', 'departments.jpg'],
    ['/about/our-story/', 'Our story', 'our-story.jpg'],
    ['/news/', 'Stories &amp; News', 'news/military-chaplaincy-training-program-and-shabbaton.jpg'], // 1600px: the preview zooms 1.5x
    ['/contact/', 'Contact', 'mission.jpg'],
  ]],
];

/* Icon system: one outline style for every icon. 24px grid with a 2px margin, 1.5px line that
   stays 1.5px at any size (non-scaling stroke, see base.css), round caps and joins, no fills.
   The quote mark is typography, not an icon, so it stays solid. */
const ICONS = {
  heart: '<path d="M12 19.5S3.5 14.8 3.5 9.2A4.7 4.7 0 0 1 12 6.4a4.7 4.7 0 0 1 8.5 2.8c0 5.6-8.5 10.3-8.5 10.3Z"/>',
  chev: '<path d="m9.5 6 6 6-6 6"/>',
  'chev-left': '<path d="m14.5 6-6 6 6 6"/>',
  'chev-down': '<path d="m6 9.5 6 6 6-6"/>',
  arrow: '<path d="M7 17 17 7M8 7h9v9"/>',
  'arrow-right': '<path d="M4.5 12h15m-6-6 6 6-6 6"/>',
  people: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15.5 4.6a3.5 3.5 0 0 1 0 6.8M17.5 14.3c2 .7 3.5 2.9 3.5 5.7"/>',
  play: '<path d="M8 5.6v12.8a.8.8 0 0 0 1.2.7l10.2-6.4a.8.8 0 0 0 0-1.4L9.2 4.9a.8.8 0 0 0-1.2.7Z"/>',
  cart: '<path d="M3 4h2l2.4 10.4a1.5 1.5 0 0 0 1.5 1.1h8.4a1.5 1.5 0 0 0 1.5-1.1L20.5 8H6"/><circle cx="9.5" cy="19.5" r="1.25"/><circle cx="17.5" cy="19.5" r="1.25"/>',
  chat: '<path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9l-5 4V6Z"/>',
  group: '<circle cx="12" cy="8" r="3"/><circle cx="5.5" cy="10" r="2.2"/><circle cx="18.5" cy="10" r="2.2"/><path d="M6.5 20c0-3 2.5-5.5 5.5-5.5s5.5 2.5 5.5 5.5M2 19c0-2.2 1.4-4 3.5-4.4M22 19c0-2.2-1.4-4-3.5-4.4"/>',
  book: '<path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5m0-13C14 5 17 4.5 20.5 5v13c-3.5-.5-6.5 0-8.5 1.5m0-13v13"/>',
  leaf: '<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14Zm0 0 7-7"/>',
  hand: '<path d="M12 10s-3.5-2-3.5-4.5A2 2 0 0 1 12 4.3a2 2 0 0 1 3.5 1.2C15.5 8 12 10 12 10ZM3 13.5h2.5l4 1.5H13a1.5 1.5 0 0 1 0 3h-3m3 0 5.2-2.3a1.5 1.5 0 0 1 1.3 2.7L13 21H6l-3-1.5"/>',
  spark: '<path d="M12 3v4m0 10v4M3 12h4m10 0h4M5.6 5.6l2.8 2.8m7.2 7.2 2.8 2.8m0-12.8-2.8 2.8m-7.2 7.2-2.8 2.8"/>',
  home: '<path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4v-5h-6v5H5a1 1 0 0 1-1-1v-8.5Z"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.5 3.5 5.3 3.5 8.5s-1.1 6-3.5 8.5c-2.4-2.5-3.5-5.3-3.5-8.5s1.1-6 3.5-8.5Z"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5v-3a4 4 0 0 1 8 0v3"/>',
  gift: '<path d="M4.5 11h15v9h-15v-9ZM3 7h18v4H3V7Zm9 0v13M12 7c-1.5-3-5-3.5-5-1.2C7 7 9.5 7 12 7Zm0 0c1.5-3 5-3.5 5-1.2C17 7 14.5 7 12 7Z"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  phone: '<path d="M5.5 4h3l1.5 4-2 1.5a11 11 0 0 0 5 5l1.5-2 4 1.5v3a2 2 0 0 1-2 2A15.5 15.5 0 0 1 3.5 6a2 2 0 0 1 2-2Z"/>',
  minus: '<path d="M6 12h12"/>',
  plus: '<path d="M12 6v12M6 12h12"/>',
  box: '<path d="M12 3 20 7.5v9L12 21l-8-4.5v-9L12 3ZM4 7.5l8 4.5 8-4.5M12 12v9"/>',
};

const sprite = `
  <svg width="0" height="0" style="position:absolute" aria-hidden="true">
${Object.entries(ICONS)
  .map(([id, body]) => `    <symbol id="i-${id}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${body}</symbol>`)
  .join('\n')}
    <symbol id="i-quote" viewBox="0 0 32 24"><path fill="currentColor" d="M0 24V13.7C0 6.4 3.9 1.8 11.6 0l1.5 2.8C8.9 4.3 6.8 7 6.5 10.9H12V24H0Zm19 0V13.7C19 6.4 22.9 1.8 30.6 0l1.4 2.8c-4.1 1.5-6.2 4.2-6.5 8.1H31V24H19Z"/></symbol>
  </svg>`;

const logo = () => `
      <a class="logo" href="/" aria-label="Aleph Institute — home" data-logo>
        <img src="/img/logo.svg" alt="" width="139" height="50" />
        <span class="logo__fallback" aria-hidden="true">aleph<small>Institute</small></span>
      </a>`;

// Same header on every page: Get help, Donate, giving cart and menu. Get help (navy) sits left of
// Donate (coral) everywhere, the home hero included; it is filled on the I Need Help pages and adds
// the number from 1100px. On phones it is a phone icon with "Get help" as its name. The cart folds
// in after the home hero, and on phones shows only once it has items (components.css).
const header = (current = '') => `
  <header class="site-header" data-header>
    <div class="container site-header__bar">${logo()}
      <div class="site-header__actions">
        <a class="btn btn--sm header-help${current.startsWith('/i-need-help') ? ' is-current' : ''}" href="/i-need-help/"><svg class="icon" aria-hidden="true"><use href="#i-phone"/></svg><span class="header-help__label">Get help</span><span class="header-help__num" aria-hidden="true"> · ${PHONE}</span></a>
        <a class="btn btn--donate btn--sm header-donate" href="/donate"><svg class="icon header-donate__heart" aria-hidden="true"><use href="#i-heart"/></svg>Donate</a>
        <a class="cart-pill" href="/i-want-to-help/#cart" aria-label="Giving cart, 0 items" data-cart-pill>
          <svg class="icon"><use href="#i-cart"/></svg><span class="cart-pill__count" data-cart-count>0</span>
        </a>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="nav-panel" data-menu-toggle>
          <span class="visually-hidden">Open menu</span>
          <span class="menu-toggle__lines" aria-hidden="true"><span></span><span></span><span></span></span>
        </button>
      </div>
    </div>
  </header>`;

const navPanel = (current) => {
  let i = 0;
  const links = NAV.flatMap(([, items]) => items);
  return `
  <nav class="nav-panel" id="nav-panel" aria-label="Main" data-nav-panel>
    <div class="container nav-panel__inner">
      <div class="nav-panel__groups">
${NAV.map(
  ([label, items]) => `        <div class="nav-panel__group">
          <p class="nav-panel__label">${label}</p>
          <ul>
${items
  .map(
    ([href, text, , external]) =>
      `            <li><a href="${href}" data-nav-i="${i}" style="--i:${i++}"${current === href ? ' aria-current="page"' : ''}><span>${text}${
        external ? ' <svg class="icon nav-panel__ext" aria-hidden="true"><use href="#i-arrow"/></svg><span class="visually-hidden"> (external site)</span>' : ''
      }</span></a></li>`
  )
  .join('\n')}
          </ul>
        </div>`
).join('\n')}
      </div>
      <div class="nav-panel__preview" aria-hidden="true">
${links.map(([, , img], k) => `        <img src="/img/${img}" alt="" loading="lazy" decoding="async" width="560" height="700"${k === 0 ? ' class="is-active"' : ''} />`).join('\n')}
      </div>
    </div>
    <div class="container nav-panel__foot">
      <p class="nav-panel__help">Need help now?
        <a class="nav-panel__contact" href="tel:+13058645553">305-864-5553</a>
        <a class="nav-panel__contact" href="/i-need-help/callback/">Request a callback ${arrow}</a>
      </p>
      <p>Since 1981 · Free support, regardless of background</p>
    </div>
  </nav>`;
};

// Stay Connected: national headquarters and general contact, from aleph-institute.org/contact-us
const footer = () => `
  <footer class="site-footer" data-progress="end">
    <div class="container site-footer__grid">
      <div class="site-footer__brand reveal">${logo()}
        <p>One mission. Many paths to make a difference.</p>
      </div>
      <nav aria-label="About Aleph" class="site-footer__col reveal">
        <h2>About Aleph</h2>
        <ul>
          <li><a href="/about/our-story/">Our Story &amp; Legacy</a></li>
          <li><a href="/about/leadership/">Leadership &amp; Board</a></li>
          <li><a href="/about/careers/">Careers</a></li>
          <li><a href="/about/financials/">Financial Transparency</a></li>
        </ul>
      </nav>
      <nav aria-label="Get involved" class="site-footer__col reveal">
        <h2>Get Involved</h2>
        <ul>
          <li><a href="/i-need-help/">I Need Help</a></li>
          <li><a href="/give/">I Want to Help</a></li>
          <li><a href="/resources/">Resources</a></li>
          <li><a href="/i-want-to-help/volunteer/">Volunteer</a></li>
        </ul>
      </nav>
      <div class="site-footer__col reveal">
        <h2>Stay Connected</h2>
        <address class="site-footer__contact">
          <p>9540 Collins Avenue<br />Surfside, FL 33154</p>
          <a href="tel:+13058645553">305-864-5553</a>
          <a href="mailto:info@aleph-institute.org">info@aleph-institute.org</a>
        </address>
        <ul class="site-footer__social" aria-label="Aleph on social media">
          <li><a href="https://www.facebook.com/alephinstitute">Facebook</a></li>
          <li><a href="https://www.instagram.com/alephinstitute">Instagram</a></li>
          <li><a href="https://www.linkedin.com/company/alephinstitute">LinkedIn</a></li>
        </ul>
      </div>
    </div>
    <div class="container site-footer__legal">
      <p>© 2026 The Aleph Institute · A 501(c)(3) Nonprofit Organization</p>
      <ul>
        <!-- Privacy Policy and Terms of Use go here once Aleph supplies the approved text -->
        <li><a href="/contact/">Contact</a></li>
      </ul>
      <a class="btn btn--secondary btn--sm site-footer__top" href="#main" data-to-top>Back to top <svg aria-hidden="true"><use href="#i-arrow-right"/></svg></a>
    </div>
    <!-- Monumental sign-off (ref. Flim): the name set in the display serif across the full width,
         its lower edge cut by the page. textLength fits any name to the width. It rises into place
         and its letter spacing settles as the page reaches its end (--p from the "end" progress mode). -->
    <div class="container site-footer__sign" aria-hidden="true">
      <svg viewBox="0 0 1000 100" preserveAspectRatio="xMidYMin meet"><text x="0" y="122" textLength="1000" lengthAdjust="spacing">Aleph Institute</text></svg>
    </div>
  </footer>`;

// Share image per section. Set SITE_URL when building for production so og:image is absolute
// (e.g. `SITE_URL=https://example.org npm run build`); scrapers ignore relative image URLs.
const SITE_URL = (process.env.SITE_URL || '').replace(/\/$/, '');
// Preview builds (GitHub Pages) ask search engines not to index them, so they never compete
// with aleph-institute.org in results.
const NOINDEX = Boolean(process.env.NOINDEX);
const ogImageFor = (current) =>
  current?.startsWith('/i-need-help') ? '/img/og-need-help.jpg' : current?.startsWith('/i-want-to-help') ? '/img/og-want-to-help.jpg' : '/img/og-home.jpg';

export function layout({ title, description, bodyClass = '', label, current, cart = false, preload, main, ogImage, head = '' }) {
  const og = SITE_URL + (ogImage || ogImageFor(current));
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${title}</title>
  <meta name="description" content="${description}" />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <meta name="theme-color" content="#375b83" />${NOINDEX ? '\n  <meta name="robots" content="noindex, nofollow" />' : ''}
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Aleph Institute" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${description}" />
  <meta property="og:image" content="${og}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
${
    preload ? `\n  <link rel="preload" as="image" href="${preload}" fetchpriority="high" />` : ''
  }
  <script type="module" src="/src/main.js"></script>${head}
</head>
<body class="${bodyClass}">
<!-- Generated by scripts/generate.mjs from src/site/ — edit the source, not this file. -->
${sprite}

  <a class="skip-link" href="#main">Skip to content</a>
${header(current)}
${navPanel(current)}

  <main id="main" tabindex="-1">${main}
  </main>
${footer()}
</body>
</html>
`;
}
