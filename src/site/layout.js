// Shared page shell: icon sprite, header, menu panel, footer.
// Pages are rendered to static HTML by scripts/generate.mjs (run before `vite` and `vite build`).

const arrow = '<svg class="icon"><use href="#i-arrow"/></svg>';
export const chev = '<svg class="chev"><use href="#i-chev"/></svg>';

// [href, label, short description (from approved Figma copy; omitted where none exists)]
// Full-screen menu, grouped by intent. img: preview shown beside the list on wide screens
const NAV = [
  ['Get help', [
    ['/i-need-help/', 'I Need Help', 'start-help.jpg'],
    ['/resources/', 'Resources for Chaplains &amp; Officials', 'start-resources.jpg'],
  ]],
  ['Give', [
    ['/i-want-to-help/', 'I Want to Help', 'start-give.jpg'],
    ['/i-want-to-help/volunteer/', 'Volunteer', 'want-to-help/volunteer-1.jpg'],
  ]],
  ['About', [
    ['/about/our-story/', 'Our Story', 'our-story.jpg'],
    ['/news/', 'In the News', 'news-1.jpg'],
  ]],
];

const sprite = `
  <svg width="0" height="0" style="position:absolute" aria-hidden="true">
    <symbol id="i-heart" viewBox="0 0 24 24"><path fill="currentColor" d="M12 20.3c-.3 0-.6-.1-.8-.3C6.4 15.9 3 12.9 3 9.1 3 6.3 5.2 4 8 4c1.6 0 3.1.8 4 2.1C12.9 4.8 14.4 4 16 4c2.8 0 5 2.3 5 5.1 0 3.8-3.4 6.8-8.2 10.9-.2.2-.5.3-.8.3Z"/></symbol>
    <symbol id="i-chev" viewBox="0 0 16 16"><path d="M6 3.5 10.5 8 6 12.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="i-chev-left" viewBox="0 0 16 16"><path d="M10 3.5 5.5 8 10 12.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="i-people" viewBox="0 0 24 24"><path fill="currentColor" d="M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm7.5-.5a2.75 2.75 0 1 0 0-5.5 2.75 2.75 0 0 0 0 5.5ZM2 18.6C2 15.5 5.1 13 9 13s7 2.5 7 5.6V20H2v-1.4Zm15.6 1.4v-1.4c0-1.6-.6-3.1-1.7-4.2.3 0 .6-.1.9-.1 3 0 5.2 1.9 5.2 4.3V20h-4.4Z"/></symbol>
    <symbol id="i-play" viewBox="0 0 24 24"><path fill="currentColor" d="M9 7.2v9.6a.6.6 0 0 0 .9.5l7.6-4.8a.6.6 0 0 0 0-1L9.9 6.7a.6.6 0 0 0-.9.5Z"/></symbol>
    <symbol id="i-quote" viewBox="0 0 32 24"><path fill="currentColor" d="M0 24V13.7C0 6.4 3.9 1.8 11.6 0l1.5 2.8C8.9 4.3 6.8 7 6.5 10.9H12V24H0Zm19 0V13.7C19 6.4 22.9 1.8 30.6 0l1.4 2.8c-4.1 1.5-6.2 4.2-6.5 8.1H31V24H19Z"/></symbol>
    <symbol id="i-cart" viewBox="0 0 24 24"><path d="M3 4h2l2.2 10.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L20.5 8H6.2M9.5 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm8 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="i-chat" viewBox="0 0 24 24"><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v9a1.5 1.5 0 0 1-1.5 1.5H9l-5 4V5.5Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></symbol>
    <symbol id="i-group" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="8" r="2.6"/><circle cx="5.5" cy="10" r="2"/><circle cx="18.5" cy="10" r="2"/><path d="M7 19c0-2.8 2.2-5 5-5s5 2.2 5 5M2.5 18c0-2 1.3-3.6 3-4M21.5 18c0-2-1.3-3.6-3-4" stroke-linecap="round"/></g></symbol>
    <symbol id="i-book" viewBox="0 0 24 24"><path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5m0-13C14 5 17 4.5 20.5 5v13c-3.5-.5-6.5 0-8.5 1.5m0-13v13" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></symbol>
    <symbol id="i-leaf" viewBox="0 0 24 24"><path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14Zm0 0 7-7" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="i-hand" viewBox="0 0 24 24"><path d="M3 13h3l4 1.5h3.5a1.5 1.5 0 0 1 0 3H10m3.5 0 5-2.2a1.6 1.6 0 0 1 1.3 2.9L13 21H6l-3-1.5M8 9.5V6.8a1.8 1.8 0 0 1 3.5-.6 1.8 1.8 0 0 1 3.5.6v2.7" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="i-spark" viewBox="0 0 24 24"><path d="M12 3v4m0 10v4M3 12h4m10 0h4M5.6 5.6l2.8 2.8m7.2 7.2 2.8 2.8m0-12.8-2.8 2.8m-7.2 7.2-2.8 2.8" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></symbol>
    <symbol id="i-home" viewBox="0 0 24 24"><path d="M4 10.5 12 4l8 6.5V20H4v-9.5Zm6 9.5v-5h4v5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></symbol>
    <symbol id="i-globe" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.5 3.5 5.3 3.5 8.5s-1.1 6-3.5 8.5c-2.4-2.5-3.5-5.3-3.5-8.5s1.1-6 3.5-8.5Z"/></g></symbol>
    <symbol id="i-close" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></symbol>
    <symbol id="i-chev-down" viewBox="0 0 16 16"><path d="M3.5 6 8 10.5 12.5 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="i-arrow-right" viewBox="0 0 24 24"><path d="M4 12h15m-5-5 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="i-lock" viewBox="0 0 24 24"><path fill="currentColor" d="M7 10V7.5a5 5 0 0 1 10 0V10h.5A1.5 1.5 0 0 1 19 11.5v8a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19.5v-8A1.5 1.5 0 0 1 6.5 10H7Zm2 0h6V7.5a3 3 0 0 0-6 0V10Z"/></symbol>
    <symbol id="i-gift" viewBox="0 0 24 24"><path d="M4 11h16v9H4v-9Zm-1-4h18v4H3V7Zm9 0v13M12 7c-1.5-3-5-3.5-5-1.2C7 7 9.5 7 12 7Zm0 0c1.5-3 5-3.5 5-1.2C17 7 14.5 7 12 7Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></symbol>
    <symbol id="i-check" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="i-minus" viewBox="0 0 24 24"><path d="M6 12h12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></symbol>
    <symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 6v12M6 12h12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></symbol>
    <symbol id="i-box" viewBox="0 0 24 24"><path d="M12 3 20 7.5v9L12 21l-8-4.5v-9L12 3Zm0 0v0M4 7.5l8 4.5 8-4.5M12 12v9" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></symbol>
  </svg>`;

const logo = () => `
      <a class="logo" href="/" aria-label="Aleph Institute — home" data-logo>
        <img src="/img/logo.svg" alt="" width="139" height="50" />
        <span class="logo__fallback" aria-hidden="true">aleph<small>Institute</small></span>
      </a>`;

const journey = (href, text, current) =>
  `<a href="${href}"${current?.startsWith(href) ? ' aria-current="page"' : ''}>${text}</a>`;

const header = ({ label, cart, current }) => `
  <header class="site-header" data-header>
    <div class="container site-header__bar">${logo()}
      <div class="site-header__actions">
        <nav class="header-journeys" aria-label="Journeys">${journey('/i-need-help/', 'I Need Help', current)}${journey('/i-want-to-help/', 'I Want to Help', current)}</nav>
        <a class="btn btn--donate btn--sm header-donate" href="/donate"><svg class="icon header-donate__heart" aria-hidden="true"><use href="#i-heart"/></svg>Donate</a>${
          cart
            ? `
        <a class="cart-pill" href="/i-want-to-help/#cart" aria-label="Giving cart, 0 items" data-cart-pill>
          <svg class="icon"><use href="#i-cart"/></svg><span class="cart-pill__count" data-cart-count>0</span>
        </a>`
            : ''
        }
        <span class="page-label" aria-hidden="true">${label}</span>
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
    ([href, text]) =>
      `            <li><a href="${href}" data-nav-i="${i}" style="--i:${i++}"${current === href ? ' aria-current="page"' : ''}><span>${text}</span></a></li>`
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
      <a class="nav-panel__contact" href="/contact">Contact us ${arrow}</a>
      <p>Since 1981 · Free support, regardless of background</p>
    </div>
  </nav>`;
};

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
          <li><a href="/i-want-to-help/">I Want to Help</a></li>
          <li><a href="/resources/">Resources</a></li>
          <li><a href="/i-want-to-help/volunteer/">Volunteer</a></li>
        </ul>
      </nav>
      <div class="site-footer__col reveal">
        <h2>Stay Connected</h2>
        <p>Contact details pending verification. Address, phone and email pending.</p>
        <p>Newsletter signup and social destinations pending approved URLs.</p>
      </div>
    </div>
    <div class="container site-footer__legal">
      <p>© 2026 The Aleph Institute · A 501(c)(3) Nonprofit Organization</p>
      <ul>
        <li><a href="/privacy">Privacy Policy</a></li>
        <li><a href="/terms">Terms of Use</a></li>
        <li><a href="/contact">Contact</a></li>
      </ul>
      <a class="site-footer__top" href="#main" data-to-top>Back to top <svg aria-hidden="true"><use href="#i-arrow-right"/></svg></a>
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
const ogImageFor = (current) =>
  current?.startsWith('/i-need-help') ? '/img/og-need-help.jpg' : current?.startsWith('/i-want-to-help') ? '/img/og-want-to-help.jpg' : '/img/og-home.jpg';

export function layout({ title, description, bodyClass = '', label, current, cart = false, preload, main, ogImage }) {
  const og = SITE_URL + (ogImage || ogImageFor(current));
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${title}</title>
  <meta name="description" content="${description}" />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <meta name="theme-color" content="#375b83" />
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
  <script type="module" src="/src/main.js"></script>
</head>
<body class="${bodyClass}">
<!-- Generated by scripts/generate.mjs from src/site/ — edit the source, not this file. -->
${sprite}

  <a class="skip-link" href="#main">Skip to content</a>
${header({ label, cart, current })}
${navPanel(current)}

  <main id="main" tabindex="-1">${main}
  </main>
${footer()}
</body>
</html>
`;
}
