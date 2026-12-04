import { layout, chev, PHONE, TEL } from '../layout.js';
import { HOURS } from '../content/need-help.js';
import { latest, fmtDate } from './news.js';
import { START, DEPTS, INITIATIVES, IMPACT } from './home.js';

/* ALTERNATIVE HOME (preview, /preview/home-alt/, Dec 4, 2026): "Gathering". The same content as
   the live home in a different layout, linked from nowhere. Where the live home is one photo and
   editorial ruled lists, this one is many people and typographic, centred compositions:
   1 Hero: the title centred on paper with eight real photos scattered round it; on wide screens it
     pins and the scroll gathers them into one mosaic as "No one alone." becomes "No one forgotten."
     (refs on Mobbin: Shopify "Meet the people", Oyster, Readymag collage, IFTTT and Retool face grids)
   2 Start: three tall photo panels side by side; the one under the pointer or focus widens (Eventbrite
     type over photo, Dropbox split)
   3 Mission: one centred sentence with small photos set inline between its words (Ada, Creative
     Intelligence Company)
   4 Impact: four giant figures in a row, each with a round portrait (Retool faces)
   5 Departments: three photos in an uneven collage, the other four as one serif sentence (TinyWins,
     Aino Agency, Readymag)
   6 Initiatives: three prints laid on the page, slightly turned (Airtable polaroids)
   7 Stories: a three-column magazine row
   Styles: src/styles/home-alt.css (scoped to .page-alt). Scroll logic: main.js, data-gather. */
export const route = 'preview/home-alt/index.html';

const arrow = '<svg class="icon" aria-hidden="true"><use href="#i-arrow-right"/></svg>';
const ext = '<svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg>';

/* Hero photos. They never cross the text: every position is inside a band below the title and
   buttons (--safe, measured by main.js), so the straight path between start and end stays there too.
   Start: two staggered rows across the width [left vw, top as a share of the band, width vw, height as
   a share of the band, turn deg]. End: a 4×2 mosaic in the same band. */
const GATHER = [
  ['impact/impact-1981.jpg', '62% 38%', 'An older rabbi resting a hand on a young man’s shoulder as they talk outdoors', [2, 0.04, 13, 0.5, -4]],
  ['need-help/reentry-1.jpg', '50% 40%', 'A father embracing his daughter', [17, 0.46, 11, 0.44, 3]],
  ['init-military.jpg', '50% 12%', 'A rabbi helps a young soldier wrap tefillin', [31, 0.08, 12, 0.46, -2]],
  ['need-help/loved-one-1.jpg', '50% 50%', 'Family members holding hands', [45, 0.5, 10, 0.4, 4]],
  ['impact/impact-staff.jpg', '62% 48%', 'An Aleph rabbi laughing with men in prison uniforms around a table', [57, 0.05, 13, 0.48, -3]],
  ['impact/impact-communities.jpg', '50% 55%', 'Volunteers unloading boxes of food and aid from a van', [71, 0.48, 12, 0.42, 2]],
  ['need-help/religious-advocacy-1.jpg', '60% 30%', 'A rabbi in conversation', [84, 0.07, 13, 0.5, -5]],
  ['need-help/family-explorer-angels.jpg', '62% 45%', 'Aleph volunteers sharing a meal with incarcerated men', [89, 0.5, 11, 0.42, 3]],
].map(([img, pos, alt, from], i) => ({ img, pos, alt, from, to: [16 + (i % 4) * 17.25, 0.04 + Math.floor(i / 4) * 0.5] }));

/* Departments: three featured, the rest as a line; a few words each (from each one's description) */
const D = Object.fromEntries(DEPTS.map((d) => [d.name, d]));
const FEATURED = ['Alternative Sentencing', 'Prison Programs', 'Family Services'];
const SHORT = { 'Alternative Sentencing': 'Alternatives to prison', 'Prison Programs': 'Study and holidays inside', 'Family Services': 'Help for the family' };

/* Mission: small photos set between the words */
const pill = (img, pos) => `<span class="alt-pill" aria-hidden="true"><img src="/img/${img}" alt="" loading="lazy" width="320" height="200" sizes="120px" style="--pos: ${pos}" /></span>`;

export const render = () =>
  layout({
    title: '[Preview] Aleph Institute — No one alone. No one forgotten.',
    description: 'Alternative homepage layout for review. Not linked from the site.',
    bodyClass: 'page-alt',
    label: 'Home',
    current: '/',
    main: `
    <!-- 1 HERO: gathering -->
    <section class="gather" data-progress="pin" data-gather aria-labelledby="hero-title">
      <div class="gather__stage">
        <div class="container gather__head">
          <p class="gather__eyebrow">Since 1981 · Free and confidential</p>
          <h1 class="gather__title" id="hero-title"><span class="gather__line gather__line--1">No one alone.</span> <span class="gather__line gather__line--2">No one forgotten.</span></h1>
          <div class="gather__ctas">
            <a class="btn btn--call" href="/i-need-help/">Get help now ${chev}</a>
            <a class="btn btn--secondary" href="/give/">I want to help ${chev}</a>
          </div>
        </div>
        <ul class="gather__photos">
          ${GATHER.map((p, i) => `<li class="gather__photo" style="--x0: ${p.from[0]}vw; --y0: ${p.from[1]}; --w0: ${p.from[2]}vw; --h0: ${p.from[3]}; --r0: ${p.from[4]}deg; --x1: ${p.to[0]}vw; --y1: ${p.to[1]}"><img src="/img/${p.img}" alt="${p.alt}" width="800" height="600" sizes="(max-width: 900px) 25vw, 18vw" fetchpriority="${i < 4 ? 'high' : 'low'}" style="--pos: ${p.pos}" /></li>`).join('\n          ')}
        </ul>
      </div>
      <!-- Crisis card (phones), as on the live home -->
      <div class="crisis-card on-dark" role="region" aria-labelledby="crisis-title">
        <h2 class="crisis-card__title" id="crisis-title">Someone was just arrested?</h2>
        <p class="crisis-card__text">Talk to a person at Aleph now. It is free and confidential.</p>
        <a class="btn btn--primary crisis-card__call" href="${TEL}"><svg class="icon" aria-hidden="true"><use href="#i-phone"/></svg> Call ${PHONE}</a>
        <a class="btn btn--secondary" href="/i-need-help/callback/">Request a callback</a>
        <a class="crisis-card__link" href="/i-need-help/just-arrested/">What to do in the first hours</a>
        <p class="crisis-card__hours">${HOURS}</p>
      </div>
    </section>

    <!-- 2 START: three tall panels -->
    <section class="alt-section alt-start" aria-labelledby="alt-start-title">
      <div class="container">
        <h2 class="alt-title alt-title--center" id="alt-start-title">Where would you like to start?</h2>
        <ul class="alt-panels">
          ${START.map((j) => `<li><a class="alt-panel" href="${j.href}">
            <img src="/img/${j.img}" alt="" loading="lazy" width="560" height="560" sizes="(max-width: 900px) 92vw, 40vw" style="--pos: ${j.pos}" />
            <span class="alt-panel__body"><span class="alt-panel__title">${j.title}</span><span class="alt-panel__desc">${j.desc}</span><span class="alt-panel__cta">${j.cta} ${arrow}</span></span>
          </a></li>`).join('\n          ')}
        </ul>
      </div>
    </section>

    <!-- 3 MISSION: one sentence with photos between the words -->
    <section class="alt-section alt-mission" aria-labelledby="alt-mission-title">
      <div class="container">
        <h2 class="alt-eyebrow" id="alt-mission-title">Our mission</h2>
        <p class="alt-mission__text">For over 40 years, Aleph has been a constant presence in courtrooms, ${pill('departments.jpg', '45% 40%')} prisons, military bases ${pill('init-military.jpg', '50% 20%')} and kitchen tables, walking with families ${pill('need-help/loved-one-2.jpg', '50% 40%')} in crisis with dignity and compassion.</p>
        <a class="btn btn--secondary alt-mission__link" href="/about/our-story/">Read our story ${chev}</a>
      </div>
    </section>

    <!-- 4 IMPACT: giant figures, each with a portrait -->
    <section class="alt-section alt-impact" aria-labelledby="alt-impact-title">
      <div class="container">
        <h2 class="alt-title alt-title--center" id="alt-impact-title">Every number is a person.</h2>
        <ul class="alt-stats">
          ${IMPACT.map((f) => `<li class="alt-stat">
            <img class="alt-stat__face" src="/img/${f.img}" alt="" loading="lazy" width="160" height="160" sizes="72px" style="--pos: ${f.pos}" />
            <p class="alt-stat__num">${f.dd}</p>
            <p class="alt-stat__label">${f.dt}</p>
          </li>`).join('\n          ')}
        </ul>
      </div>
    </section>

    <!-- 5 DEPARTMENTS: three photos in an uneven collage, one per moment (before trial, inside, the
         family), and the other four as one sentence of serif links. Chosen Dec 4 from option 3 on
         /preview/departments/ (refs: TinyWins, Aino Agency, Readymag). -->
    <section class="alt-section alt-depts" aria-labelledby="alt-dept-title">
      <div class="container trio">
        <h2 class="alt-title trio__title" id="alt-dept-title">Our departments</h2>
        <ul class="trio__photos">
          ${FEATURED.map((n, i) => `<li class="trio__item trio__item--${i + 1}"><a href="${D[n].href}">
            <span class="trio__photo"><img src="/img/${D[n].img}" alt="" loading="lazy" width="960" height="640" sizes="${i === 0 ? '(max-width: 720px) 92vw, 44vw' : '(max-width: 720px) 46vw, 30vw'}" style="--pos: ${D[n].pos}" /></span>
            <span class="trio__name">${n}</span><span class="trio__line">${SHORT[n]}</span>
          </a></li>`).join('\n          ')}
        </ul>
        <p class="trio__more">Also beside you: ${DEPTS.filter((d) => !FEATURED.includes(d.name)).map((d) => `<a href="${d.href}">${d.name}</a>`).join(', ')}, and <a href="/programs/">all of our work</a>.</p>
      </div>
    </section>

    <!-- 6 INITIATIVES: prints laid on the page -->
    <section class="alt-section alt-init" aria-labelledby="alt-init-title">
      <div class="container">
        <h2 class="alt-title alt-title--center" id="alt-init-title">Our initiatives</h2>
        <ul class="alt-prints">
          ${INITIATIVES.map((c, i) => `<li class="alt-print" style="--turn: ${[-3, 2, -1.5][i]}deg">
            <div class="alt-print__photo"><img src="/img/${c.img}" alt="${c.alt}" loading="lazy" width="1200" height="800" sizes="(max-width: 900px) 80vw, 30vw" style="--pos: ${c.pos}" /></div>
            <h3 class="alt-print__title">${c.title}</h3>
            <p class="alt-print__text">${c.lead} ${c.rest}</p>
            ${c.href ? `<a class="alt-link" href="${c.href}">${c.cta}<span class="visually-hidden"> about ${c.title} (external site)</span> ${ext}</a>` : '<p class="alt-print__soon">Launching soon</p>'}
          </li>`).join('\n          ')}
        </ul>
      </div>
    </section>

    <!-- 7 STORIES: magazine row -->
    <section class="alt-section alt-stories" aria-labelledby="alt-stories-title">
      <div class="container">
        <div class="alt-stories__head">
          <h2 class="alt-title" id="alt-stories-title">Stories &amp; News</h2>
          <a class="alt-link" href="/news/">All stories ${arrow}</a>
        </div>
        <ul class="alt-mag">
          ${latest(3).map((p) => `<li><a class="alt-story" href="/news/${p.slug}/">
            ${p.image ? `<span class="alt-story__thumb"><img src="${p.image}" alt="" loading="lazy" width="240" height="240" sizes="120px" /></span>` : ''}
            <time class="alt-story__date" datetime="${p.date}">${fmtDate(p.date)}</time>
            <span class="alt-story__title">${p.title}</span>
          </a></li>`).join('\n          ')}
        </ul>
      </div>
    </section>
`,
  });
