import { layout, chev, PHONE, TEL } from '../layout.js';
import { HOURS, picker } from '../content/need-help.js';
import { latest, newsRow } from './news.js';

/* HOMEPAGE — direction A "Una puerta" with direction B's impact band, chosen Dec 4, 2026.
   Help first: hero with the navy crisis card → What is happening? → impact (four still photo
   cards) → departments grid → two initiatives → stories → Donate band. Styles: src/styles/front.css,
   scoped to .page-front (not .page-home, whose header rules are for the old dark photo hero). */
export const route = 'index.html';

const arrow = '<svg class="icon" aria-hidden="true"><use href="#i-arrow-right"/></svg>';

/* What is happening? The six situations, arrest first, with the picker's own words (content/need-help.js) */
const SITUATIONS = [
  { slug: 'just-arrested', title: picker.arrest.title, line: 'The first hours and days, before trial', img: 'need-help/just-arrested-2.jpg', pos: '50% 45%' },
  ...picker.rows.map((r) => ({ ...r, ...{
    'loved-one': { img: 'need-help/loved-one-1.jpg', pos: '50% 50%' },
    'family-support': { img: 'need-help/family-explorer-angels.jpg', pos: '62% 45%' },
    reentry: { img: 'need-help/reentry-1.jpg', pos: '50% 40%' },
    'religious-advocacy': { img: 'need-help/religious-advocacy-1.jpg', pos: '60% 30%' },
    international: { img: 'need-help/international-1.jpg', pos: '50% 40%' },
  }[r.slug] })),
];

/* Impact: the four figures the live home already shows, each over a real photo (ref. Hims) */
const IMPACT = [
  { dd: '30,000+', dt: 'people served since 1981', img: 'impact/impact-1981.jpg', pos: '62% 38%', alt: 'An older rabbi resting a hand on a young man’s shoulder as they talk outdoors' },
  { dd: '75+', dt: 'staff members', img: 'impact/impact-staff.jpg', pos: '62% 48%', alt: 'An Aleph rabbi laughing with men in prison uniforms around a table' },
  { dd: '500+', dt: 'volunteers', img: 'impact/impact-communities.jpg', pos: '50% 55%', alt: 'Volunteers unloading boxes of food and aid from a van' },
  { dd: '40+', dt: 'countries reached through international advocacy', img: 'impact/impact-countries.jpg', pos: '56% 40%', alt: 'A man with a backpack looking out of an airport window' },
];

/* Departments: same names, links and placeholder lines as the live home, plus a link to all of them */
const DEPTS = [
  ['Alternative Sentencing', '/programs/alternative-sentencing/', 'Proposing meaningful alternatives to incarceration with families, attorneys and courts.'],
  ['Advocacy Services', '/programs/advocacy/', 'Standing up for the rights, dignity and religious needs of people in the justice system.'],
  ['Prison Programs', '/programs/prison-programs/', 'Study, holiday observance and spiritual support brought directly inside prisons.'],
  ['Reentry Services', '/programs/reentry-services/', 'Preparing for release and walking alongside people as they rebuild life at home.'],
  ['Family Services', '/programs/family-services/', 'Guidance and practical help for spouses, parents and children of the incarcerated.'],
  ['International Advocacy', '/programs/international-advocacy/', 'Supporting people held abroad and their families, across borders and systems.'],
  ['The Angel Program', '/programs/emotional-support-programs/', 'Volunteers who keep in touch and offer a steady, caring presence over time.'],
];

const INITIATIVES = [
  { title: 'Aleph Military', text: 'Religious and educational support for Jewish service members and their families, from recruitment through life as a veteran.', href: 'https://alephmilitary.org/', cta: 'Visit Aleph Military', img: 'init-military.jpg', pos: '50% 12%', alt: 'A rabbi in a prayer shawl helps a young soldier wrap tefillin at the Aleph Military Symposium' },
  { title: 'Project 432', text: 'Guidance for students, young professionals and businesses facing financial and legal challenges, with timeless Jewish values.', href: 'https://www.p432.org/', cta: 'Visit Project 432', img: 'init-432.jpg', pos: '50% 50%', alt: 'Students at their desks in a wood-panelled study hall listening to a workshop' },
];

/* What a gift does: Aleph has not confirmed these amounts, so each line ships in brackets */
const GIFTS = [
  ['[$36]', '[sponsors one need on the Sponsor a Need list: Aleph to confirm]'],
  ['[$180]', '[covers a holiday package for one person in prison: Aleph to confirm]'],
  ['[Monthly]', '[keeps a rabbi visiting every month: Aleph to confirm]'],
];

export const render = () =>
  layout({
    title: 'Aleph Institute — No one alone. No one forgotten.',
    description:
      'Since 1981, Aleph has provided free support to people in prison, in the military, in crisis, and to their families, regardless of background or faith.',
    bodyClass: 'page-front',
    label: 'Home',
    current: '/',
    preload: '/img/hero.jpg',
    main: `
    <!-- HERO: still. Title and the navy crisis card on the left, the photo on the right (ref. Hers).
         On phones the card comes straight after the title so Call is on the first screen. -->
    <section class="fp-hero" aria-labelledby="fp-hero-title">
      <div class="container fp-hero__grid">
        <div class="fp-hero__text">
          <p class="fp-eyebrow">Since 1981 · Free and confidential</p>
          <h1 class="fp-hero__title" id="fp-hero-title">No one alone.<br />No one forgotten.</h1>
          <p class="fp-hero__lede">Aleph supports people in prison, in the military and in crisis, and their families, whatever their background or faith.</p>
        </div>
        <div class="fp-crisis on-dark" role="region" aria-labelledby="fp-crisis-title">
          <h2 class="fp-crisis__title" id="fp-crisis-title">Someone was just arrested?</h2>
          <p class="fp-crisis__text">Talk to a person at Aleph now. It is free and confidential.</p>
          <div class="fp-crisis__actions">
            <a class="btn fp-crisis__call" href="${TEL}"><svg class="icon" aria-hidden="true"><use href="#i-phone"/></svg> Call ${PHONE}</a>
            <a class="btn btn--secondary" href="/i-need-help/callback/">Request a callback</a>
          </div>
          <p class="fp-crisis__foot"><a href="/i-need-help/just-arrested/">What to do in the first hours</a><span>${HOURS}</span></p>
        </div>
        <figure class="fp-hero__media media">
          <img src="/img/hero.jpg" alt="A father kneels to hold his young son close in a stone courtyard at golden hour, both wearing kippot" width="2880" height="1920" fetchpriority="high" sizes="(max-width: 900px) 100vw, 46vw" />
        </figure>
        <a class="fp-hero__give" href="/give/">I want to help ${chev}</a>
      </div>
    </section>

    <!-- WHAT IS HAPPENING? The six situations as photo cards (ref. Hims category cards, Contra picker) -->
    <section class="fp-section fp-situations" aria-labelledby="fp-sit-title">
      <div class="container">
        <header class="fp-head">
          <h2 class="fp-title" id="fp-sit-title">What is happening?</h2>
          <p class="fp-caption">Choose the closest one. Each page tells you who to talk to and what to do now.</p>
        </header>
        <ul class="fp-sit-grid">
          ${SITUATIONS.map((s) => `<li><a class="fp-sit" href="/i-need-help/${s.slug}/">
            <span class="fp-sit__media media"><img src="/img/${s.img}" alt="" loading="lazy" width="960" height="640" sizes="(max-width: 720px) 88px, 400px" style="--pos: ${s.pos}" /></span>
            <span class="fp-sit__body"><span class="fp-sit__title">${s.title}</span><span class="fp-sit__line">${s.line}</span></span>
            ${arrow}
          </a></li>`).join('\n          ')}
        </ul>
        <p class="fp-sit-more">
          <a href="${picker.pro.href}">${picker.pro.title} ${chev}</a>
          <span>Not sure? Call <a href="${TEL}">${PHONE}</a> and we will find the right person with you.</span>
        </p>
      </div>
    </section>

    <!-- IMPACT: four still photo cards, one figure each (ref. Hims serif figure over a photo) -->
    <section class="fp-section fp-impact" aria-labelledby="fp-impact-title">
      <div class="container">
        <header class="fp-head">
          <h2 class="fp-title" id="fp-impact-title">Our impact</h2>
          <p class="fp-caption">Behind every number is a person and a family who did not face it alone.</p>
        </header>
        <ul class="fp-impact__grid">
          ${IMPACT.map((f) => `<li class="fp-stat">
            <img src="/img/${f.img}" alt="${f.alt}" loading="lazy" width="1600" height="1600" sizes="(max-width: 720px) 50vw, 25vw" style="--pos: ${f.pos}" />
            <p class="fp-stat__num">${f.dd}</p>
            <p class="fp-stat__label">${f.dt}</p>
          </li>`).join('\n          ')}
        </ul>
      </div>
    </section>

    <!-- DEPARTMENTS: a grid of links (ref. Manus help-center grid), seven departments + all programs -->
    <section class="fp-section fp-depts" aria-labelledby="fp-dept-title">
      <div class="container">
        <header class="fp-head">
          <h2 class="fp-title" id="fp-dept-title">Our departments</h2>
          <p class="fp-caption">Support for every step of the journey.</p>
        </header>
        <ul class="fp-dept-grid">
          ${DEPTS.map(([name, href, desc]) => `<li><a class="fp-dept" href="${href}"><span class="fp-dept__name">${name}</span><span class="fp-dept__desc">${desc}</span>${arrow}</a></li>`).join('\n          ')}
          <li><a class="fp-dept fp-dept--all" href="/programs/"><span class="fp-dept__name">All of our work</span><span class="fp-dept__desc">Every program, in one place.</span>${arrow}</a></li>
        </ul>
      </div>
    </section>

    <!-- INITIATIVES: two cards. AIW joins once it has a page and approved copy. -->
    <section class="fp-section fp-init" aria-labelledby="fp-init-title">
      <div class="container">
        <header class="fp-head">
          <h2 class="fp-title" id="fp-init-title">Our initiatives</h2>
          <p class="fp-caption">Focused care. Shared purpose.</p>
        </header>
        <div class="fp-init__grid">
          ${INITIATIVES.map((c) => `<article class="fp-init-card">
            <div class="fp-init-card__media media"><img src="/img/${c.img}" alt="${c.alt}" loading="lazy" width="1200" height="800" sizes="(max-width: 900px) 92vw, 620px" style="--pos: ${c.pos}" /></div>
            <h3 class="fp-init-card__title">${c.title}</h3>
            <p class="fp-init-card__text">${c.text}</p>
            <a class="fp-link" href="${c.href}">${c.cta} <svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg><span class="visually-hidden"> (external site)</span></a>
          </article>`).join('\n          ')}
        </div>
      </div>
    </section>

    <!-- STORIES: the live home's news rows, unchanged -->
    <section class="news" aria-labelledby="news-title">
      <div class="container">
        <header class="news__head reveal">
          <h2 class="section-title" id="news-title">Stories &amp; News</h2>
          <p class="section-caption">From the Aleph community.</p>
        </header>
        <ul class="news__list">${latest(3).map(newsRow).join('')}
        </ul>
        <a class="btn btn--secondary news__all reveal" href="/news/">All stories ${chev}</a>
      </div>
    </section>

    <!-- DONATE BAND: photo beside a sober ask, one coral button (ref. GoFundMe split card, Literal) -->
    <section class="fp-section fp-give" aria-labelledby="fp-give-title">
      <div class="container">
        <div class="fp-give__card">
          <div class="fp-give__media media"><img src="/img/start-give.jpg" alt="" loading="lazy" width="1200" height="800" sizes="(max-width: 900px) 92vw, 560px" /></div>
          <div class="fp-give__body">
            <h2 class="fp-title" id="fp-give-title">Help us keep the phone answered.</h2>
            <p class="fp-give__lede">Aleph's help is free for every family who calls. Gifts from people like you keep it that way.</p>
            <ul class="fp-give__list">
              ${GIFTS.map(([amount, what]) => `<li><span class="fp-give__amount">${amount}</span><span>${what}</span></li>`).join('\n              ')}
            </ul>
            <div class="fp-give__actions">
              <a class="btn btn--donate" href="/donate"><svg class="icon" aria-hidden="true"><use href="#i-heart"/></svg>Donate</a>
              <a class="fp-link" href="/i-want-to-help/">Sponsor a specific need ${chev}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
`,
  });
