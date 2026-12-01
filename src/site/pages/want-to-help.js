import { layout, chev } from '../layout.js';
import { hero, sections, categories, needs, cart, donateBand, volunteer } from '../content/want-to-help.js';
import { accordion, collage, requestBtn, requestDrawer } from '../parts.js';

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

const hero_ = (crumb) => `
    <section class="nh-hero wh-hero" data-progress="leave" aria-labelledby="wh-title">
      <div class="nh-hero__media media"><img src="${hero.image}" alt="Hands holding a donation box filled with food and a knitted scarf" width="1440" height="690" fetchpriority="high" sizes="100vw" /></div>
      <div class="container nh-hero__content">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <ol><li><a href="/">Home</a></li>${crumb}</ol>
        </nav>
        <h1 class="nh-hero__title wh-hero__title" id="wh-title">${hero.title}</h1>
        <p class="wh-hero__lede">${hero.lede}</p>
        <a class="btn btn--donate" href="/donate">${hero.cta} ${chev}</a>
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

const donate = () => `
    <section class="container donate-wrap" aria-labelledby="donate-title">
      <div class="donate-band on-dark">
        <div class="donate-band__intro reveal">
          <p class="donate-band__eyebrow">${donateBand.eyebrow}</p>
          <h2 class="donate-band__title" id="donate-title">${donateBand.title}</h2>
          <p class="donate-band__body">${donateBand.body}</p>
          <a class="btn btn--donate" href="/donate">${donateBand.cta} ${chev}</a>
        </div>
        <div class="donate-band__list" data-accordion>
${donateBand.items
  .map(
    (it, n) => `          <div class="acc-item reveal">
            <h3><button type="button" class="acc-item__trigger" aria-expanded="false" aria-controls="donate-${n}" id="donate-${n}-btn"><span class="donate-band__num" aria-hidden="true">0${n + 1}</span><span>${it.title}</span><span class="acc-item__sign" aria-hidden="true"></span></button></h3>
            <div class="acc-item__panel" id="donate-${n}" role="region" aria-labelledby="donate-${n}-btn">
              <div class="acc-item__inner"><p>${it.body} <a class="donate-band__go" href="${it.href}">Explore ${chev}</a></p></div>
            </div>
          </div>`
  )
  .join('\n')}
        </div>
      </div>
    </section>`;

const sponsor = () =>
  layout({
    title: 'Sponsor a specific Need — I Want to Help — Aleph Institute',
    description: hero.lede,
    bodyClass: 'page-want-help',
    label: 'I Want to Help',
    current: '/i-want-to-help/',
    cart: true,
    preload: hero.image,
    main: `${hero_('<li aria-current="page">I Want to Help</li>')}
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
${donate()}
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
    main: `${hero_('<li><a href="/i-want-to-help/">I Want to Help</a></li><li aria-current="page">Volunteer</li>')}
${sectionNav('volunteer')}

    <section class="container volunteer" aria-labelledby="vol-title">
      <article class="situation situation--split">
        <header class="situation__head">
          <h2 class="situation__title" id="vol-title">${volunteer.title}</h2>
          <p class="situation__intro">${volunteer.intro}</p>
        </header>
        <div class="situation__body">${collage(volunteer.images, volunteer.alts)}
          <div class="situation__support">${accordion('volunteer', volunteer.items)}
            ${requestBtn('pen-pal', volunteer.cta, 'volunteer-drawer')}
          </div>
        </div>
      </article>
    </section>
${donate()}
${requestDrawer({
  id: 'volunteer-drawer',
  title: volunteer.form.title,
  intro: volunteer.form.intro,
  select: { label: volunteer.form.selectLabel, name: 'interest', options: volunteer.items.map((i) => ({ value: i.value, label: i.title })) },
  selectFirst: true,
  submit: volunteer.form.submit,
  privacy: volunteer.form.privacy,
})}
`,
  });

export const pages = () => [
  { route: 'i-want-to-help/index.html', html: sponsor() },
  { route: 'i-want-to-help/volunteer/index.html', html: volunteerPage() },
];

