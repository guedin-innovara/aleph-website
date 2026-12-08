import { MOTION_HEAD } from '../motion-head.js';
import { layout } from '../layout.js';
import { INITIATIVES } from './home.js';

/* REVIEW PAGE (/opcion-3/iniciativas/, Dec 8, 2026): three ways to set the initiatives section of
   Option 3 "Trazo", side by side, for the team to pick one. Not linked from the site. Each option is
   drawn from a section saved in the Mobbin collection "Aleph Help":
   A "Titular" (Coda "What's your goal"): the initiative's name set huge and centred, the next one
     peeking in at the edge; three numbered colour cards below. Pinned: the scroll moves from one to
     the next (src/trace.js, initsA).
   B "Carpetas" (Humble's folder cards): a sticky index on the left; on the right three folders with a
     tab, each with "Who it is for" and "How Aleph helps" set apart by a coral rule. They stack as
     the page scrolls (CSS sticky), the index follows (src/trace.js, initsB).
   C "Cuadrícula" (Daylight's lined grid): a full-width grid of thin lines, each initiative's text in
     a wide cell, its real photo (in colour, not drawn) in a corner cell; the lines draw in and the
     photos rise from the bottom as they come into view.
   Copy: the site's own (INITIATIVES in home.js); the labels "Who it is for" and "How Aleph helps" are
   mine, for Aleph to review. Styles: src/styles/home-trace.css (".t3-ia", ".t3-ib", ".t3-ic"). */
export const route = 'opcion-3/iniciativas/index.html';

const arrow = '<svg class="icon" aria-hidden="true"><use href="#i-arrow-right"/></svg>';
const pill = (text, cls = '') => `<p class="t3-pill ${cls}"><span>${text}</span></p>`;
const pad = (i) => String(i + 1).padStart(2, '0');
const go = (c, cls) => c.href
  ? `<a class="${cls}" href="${c.href}" target="_blank" rel="noopener">${c.cta} ${arrow}<span class="visually-hidden"> about ${c.title} (opens in a new tab)</span></a>`
  : `<p class="${cls} is-soon">Launching soon</p>`;

/* The band that names each option on this review page */
const label = (k, name, ref) => `
    <div class="t3-opt" role="note"><span class="t3-opt__k">Opción ${k}</span><span>${name}</span><span class="t3-opt__ref">ref. ${ref}</span></div>`;

const head = (id) => `
        <div class="t3-head" data-in-group="90">
          ${pill('Our initiatives')}
          <h2 class="t3-h2" id="${id}" data-in="up">Focused care. <span class="t3-soft">Shared purpose.</span></h2>
        </div>`;

export const render = () =>
  layout({
    title: '[Preview] Aleph Institute — Initiatives, three options',
    description: 'Three layouts for the initiatives section, for review. Not linked from the site.',
    bodyClass: 'page-t3 page-t3-inits',
    label: 'Home',
    current: '/',
    head: MOTION_HEAD,
    main: `
    <section class="t3-inits-intro">
      <div class="container">
        ${pill('Review')}
        <h1 class="t3-h2">Our initiatives: <span class="t3-soft">three options</span></h1>
        <p>Three ways to set the initiatives section of Option 3. Scroll through each one.</p>
      </div>
    </section>

    ${label('A', 'Titular', 'Coda, “What’s your goal”')}
    <!-- A: the name set huge, one at a time (Coda) -->
    <section class="t3-ia" data-t3-ia style="--n: ${INITIATIVES.length}" aria-labelledby="t3-ia-title">
      <div class="t3-ia__stage">
        ${pill('Our initiatives')}
        <h2 class="visually-hidden" id="t3-ia-title">Our initiatives</h2>
        <div class="t3-ia__marquee" aria-hidden="true">
          <div class="t3-ia__track" data-ia-track>
            ${INITIATIVES.map((c, i) => `<p class="t3-ia__word${i === 0 ? ' is-on' : ''}"><span>${c.title}</span><small>${c.cells[0]}</small></p>`).join('\n            ')}
          </div>
        </div>
        <ul class="t3-ia__cards" role="list">
          ${INITIATIVES.map((c, i) => `<li class="t3-ia__card t3-ia__card--${i + 1}${i === 0 ? ' is-on' : ''}">
            <span class="t3-ia__no" aria-hidden="true">${pad(i)}</span>
            <h3 class="t3-ia__name">${c.title}</h3>
            <p class="t3-ia__lead">${c.lead}</p>
            <p class="t3-ia__rest">${c.rest}</p>
            ${go(c, 't3-ia__go')}
          </li>`).join('\n          ')}
        </ul>
      </div>
    </section>

    ${label('B', 'Carpetas', 'Humble, folder cards')}
    <!-- B: folders that stack (Humble) -->
    <section class="t3-ib" data-t3-ib style="--n: ${INITIATIVES.length}" aria-labelledby="t3-ib-title">
      <div class="container t3-ib__grid">
        <div class="t3-ib__side">
          ${pill('Our initiatives')}
          <h2 class="t3-ib__title" id="t3-ib-title">Focused care. <span class="t3-soft">Shared purpose.</span></h2>
          <ol class="t3-ib__index" role="list">
            ${INITIATIVES.map((c, i) => `<li${i === 0 ? ' class="is-on"' : ''}><a href="#t3-ib-${i + 1}"><span>${pad(i)}</span> ${c.title}</a></li>`).join('\n            ')}
          </ol>
        </div>
        <div class="t3-ib__stack">
          ${INITIATIVES.map((c, i) => `<article class="t3-ib__folder" id="t3-ib-${i + 1}" style="--i: ${i}" aria-labelledby="t3-ib-n${i + 1}">
            <h3 class="t3-ib__tab" id="t3-ib-n${i + 1}">${c.title}</h3>
            <div class="t3-ib__sheet">
              <div class="t3-ib__block">
                <p class="t3-ib__k">Who it is for</p>
                <p class="t3-ib__v">${c.cells[0]}<span> · ${c.cells[1]}</span></p>
              </div>
              <div class="t3-ib__block t3-ib__block--mark">
                <p class="t3-ib__k">How Aleph helps</p>
                <p class="t3-ib__v">${c.lead} ${c.rest}</p>
              </div>
              ${go(c, 't3-ib__go')}
            </div>
          </article>`).join('\n          ')}
        </div>
      </div>
    </section>

    ${label('C', 'Cuadrícula', 'Daylight, lined grid')}
    <!-- C: a lined grid, real photos in the corners (Daylight) -->
    <section class="t3-ic" aria-labelledby="t3-ic-title">
      <div class="container">${head('t3-ic-title')}</div>
      <div class="t3-ic__grid">
        ${INITIATIVES.map((c, i) => `<article class="t3-ic__row${i % 2 ? ' t3-ic__row--flip' : ''}" data-ic aria-labelledby="t3-ic-n${i + 1}">
          <span class="t3-ic__line t3-ic__line--h" aria-hidden="true"></span>
          <span class="t3-ic__cell t3-ic__cell--no" aria-hidden="true">No. ${pad(i)}</span>
          <div class="t3-ic__cell t3-ic__cell--text">
            <p class="t3-ic__k">${c.cells[0]}</p>
            <h3 class="t3-ic__name" id="t3-ic-n${i + 1}">${c.title}</h3>
            <p class="t3-ic__v">${c.lead} ${c.rest}</p>
            ${go(c, 't3-ic__go')}
          </div>
          <figure class="t3-ic__cell t3-ic__cell--ph"><img src="/img/${c.img}" alt="${c.alt}" loading="lazy" width="1200" height="900" sizes="(max-width: 900px) 100vw, 25vw" style="--pos: ${c.pos}" /></figure>
        </article>`).join('\n        ')}
        <span class="t3-ic__line t3-ic__line--h t3-ic__line--end" aria-hidden="true"></span>
      </div>
    </section>
`,
  });
