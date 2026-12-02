import { layout, chev } from '../layout.js';
import { hero, sections, categories, needs, cart, volunteer } from '../content/want-to-help.js';
import { accordion, collage } from '../parts.js';

import { icon } from '../parts.js';
const money = (n) => `$${n}`;

const sectionNav = (current) => {
  const cur = sections.find((s) => s.slug === current);
  return `
    <nav class="section-band" aria-label="Ways to help">
      <div class="container rail-layout">
        <div class="rail-layout__rail"><p class="rail-label reveal">Ways to help</p></div>
        <div class="rail-layout__main section-band__main reveal">
          <h2 class="section-band__title">${cur.label}</h2>
          <ul class="section-band__links">
${sections
  .filter((s) => s.slug !== current)
  .map((s) => `            <li><a href="${s.href}">${s.label} <svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg></a></li>`)
  .join('\n')}
          </ul>
        </div>
      </div>
    </nav>`;
};

// Hero shared by Sponsor and Volunteer. Its action is the page's own (header Donate already covers giving)
const hero_ = (crumb, cta) => `
    <section class="nh-hero wh-hero" data-progress="leave" aria-labelledby="wh-title">
      <div class="nh-hero__media media"><img src="${hero.image}" alt="Hands holding a donation box filled with food and a knitted scarf" width="1440" height="690" fetchpriority="high" sizes="100vw" /></div>
      <div class="container nh-hero__content">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <ol><li><a href="/">Home</a></li>${crumb}</ol>
        </nav>
        <h1 class="nh-hero__title wh-hero__title" id="wh-title">${hero.title}</h1>
        <p class="wh-hero__lede">${hero.lede}</p>
        <a class="btn btn--primary" href="${cta.href}">${cta.label} ${chev}</a>
      </div>
    </section>`;

// Sponsor hero, "the needs gather": the six things people can sponsor float around the headline
// at different depths and, as the page scrolls, drift together and pour down into the list of
// needs below. x/y/w: centre and width in % of the stage (desktop) · k: how fast it gathers ·
// mx/my/mw: the same on phones, where they form a small cluster above the headline and stay put.
const FLOAT = [
  { id: 'tefillin', x: 60, y: 28, w: 22, k: 1.08, mx: 20, my: 34, mw: 36 },
  { id: 'other-ways', x: 86, y: 24, w: 17, k: 1, mx: 52, my: 24, mw: 28 },
  { id: 'camp', x: 77, y: 54, w: 27, k: 1.02, mx: 80, my: 42, mw: 38 },
  { id: 'education', x: 57, y: 74, w: 18, k: 1.14, mx: 30, my: 78, mw: 30 },
  { id: 'family-aid', x: 93, y: 70, w: 15, k: 1.05, mx: 60, my: 74, mw: 24 },
  { id: 'reentry-support', x: 74, y: 89, w: 17, k: 1.1, mx: 88, my: 84, mw: 24 },
];
const gatherHero = (crumb, cta) => `
    <section class="wh-gather" data-progress="pin" aria-labelledby="wh-title">
      <div class="wh-gather__stage">
        <div class="wh-cloud" aria-hidden="true">
${FLOAT.map(
  (f, i) => `          <div class="wh-item" style="--x: ${f.x}; --y: ${f.y}; --w: ${f.w}; --k: ${f.k}; --mx: ${f.mx}; --my: ${f.my}; --mw: ${f.mw}; --i: ${i}"><div class="wh-item__pop"><img src="/img/_opt/want-to-help/${f.id}-cut.webp" alt="" width="640" height="427" /></div></div>`
).join('\n')}
        </div>
        <div class="container wh-gather__content">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <ol><li><a href="/">Home</a></li>${crumb}</ol>
          </nav>
          <h1 class="wh-gather__title" id="wh-title">${hero.title}</h1>
          <p class="wh-gather__lede">${hero.lede}</p>
          <a class="btn btn--primary" href="${cta.href}">${cta.label} ${chev}</a>
        </div>
      </div>
    </section>`;

const card = (n) => `
            <li class="need-card reveal" data-need="${n.id}" data-cat="${n.cat}" data-title="${n.title}" data-price="${n.price}" data-image="${n.image}">
              <div class="need-card__media media"><img src="${n.image}" alt="" loading="lazy" width="420" height="260" sizes="(max-width: 720px) 50vw, 300px" /></div>
              <h3 class="need-card__title">${n.title}</h3>
              <p class="need-card__body">${n.body}</p>
              <p class="need-card__price">${money(n.price)}</p>
              <button type="button" class="btn btn--secondary btn--sm btn--card" data-add="${n.id}" aria-label="Add ${n.title} to your gift">
                <span class="btn--card__label">Add to Giving</span>
                <span class="btn--card__done" aria-hidden="true">Added ${icon('check')}</span>
              </button>
            </li>`;

const cartPanel = () => `
        <aside class="gift" id="cart" aria-labelledby="gift-title" data-gift tabindex="-1">
          <div class="gift__panel">
            <div class="gift__head">
              <h2 class="gift__title" id="gift-title">${cart.title}</h2>
              <button type="button" class="gift__close" data-gift-close aria-label="Close your gift">${icon('close')}</button>
            </div>
            <p class="gift__empty" data-gift-empty>${cart.empty}</p>
            <ul class="gift__list" data-gift-list></ul>
            <div class="gift__total"><span>${cart.total}</span><output data-gift-total>$0.00</output></div>
            <a class="btn btn--donate gift__checkout" href="/donate/checkout/" data-checkout>${cart.checkout}</a>
            <p class="gift__note" data-checkout-note role="status"></p>
          </div>
${cart.campaign.active ? `
          <a class="campaign-card" href="${cart.campaign.href}">
            <span class="campaign-card__icon">${icon('gift')}</span>
            <span class="campaign-card__text">
              <strong>${cart.campaign.title}</strong>
              <span>${cart.campaign.body}</span>
              <span class="link">${cart.campaign.cta} ${chev}</span>
            </span>
          </a>` : ''}
        </aside>
        <button type="button" class="gift-bar" data-gift-open aria-controls="cart" hidden>
          <span>${icon('cart')} <span data-gift-bar-count>0 items</span></span>
          <span><span data-gift-bar-total>$0</span> ${chev}</span>
        </button>
        <div class="gift-scrim" data-gift-close></div>`;

const sponsor = () =>
  layout({
    title: 'Sponsor a specific Need — I Want to Help — Aleph Institute',
    description: hero.lede,
    bodyClass: 'page-want-help',
    label: 'I Want to Help',
    current: '/i-want-to-help/',
    cart: true,
    main: `${gatherHero('<li><a href="/give/">Give</a></li><li aria-current="page">Sponsor a need</li>', { label: 'See all needs', href: '#needs' })}
${sectionNav('sponsor')}

    <section class="directory" id="needs" aria-label="Sponsor a specific need" data-directory>
      <div class="container">
        <nav class="filters" aria-label="Filter needs">
          <ul data-scroll-fade data-ink>
${categories
  .map(
    (c, i) =>
      `            <li><button type="button" data-filter="${c.id}" aria-pressed="${i === 0}">${c.label}</button></li>`
  )
  .join('\n')}
          </ul>
        </nav>
        <p class="visually-hidden" role="status" data-filter-status></p>
        <div class="directory__split" data-split>
          <ul class="needs-grid" data-needs>
${needs.map(card).join('\n')}
          </ul>
${cartPanel()}
        </div>
      </div>
    </section>
`,
  });

const volunteerPage = () =>
  layout({
    title: 'Volunteer Opportunities — I Want to Help — Aleph Institute',
    description: volunteer.intro,
    bodyClass: 'page-want-help',
    label: 'I Want to Help',
    current: '/i-want-to-help/',
    cart: true,
    preload: hero.image,
    main: `${hero_('<li><a href="/give/">Give</a></li><li aria-current="page">Volunteer</li>', { label: 'Apply to volunteer', href: volunteer.applyUrl })}
${sectionNav('volunteer')}

    <section class="container volunteer" aria-labelledby="vol-title">
      <article class="situation situation--split">
        <header class="situation__head">
          <h2 class="situation__title" id="vol-title">${volunteer.title}</h2>
          <p class="situation__intro">${volunteer.intro}</p>
        </header>
        <div class="situation__body">${collage(volunteer.images, volunteer.alts)}
          <div class="situation__support">${accordion('volunteer', volunteer.items)}
            <a class="btn btn--primary" href="${volunteer.applyUrl}">Apply to volunteer ${chev}</a>
          </div>
        </div>
      </article>
    </section>
`,
  });

export const pages = () => [
  { route: 'i-want-to-help/index.html', html: sponsor() },
  { route: 'i-want-to-help/volunteer/index.html', html: volunteerPage() },
];

