import { layout } from '../layout.js';
import { DEPTS } from './home.js';

/* COMPARISON PAGE (preview, /preview/departments/, Dec 4, 2026): four ways to lay out "Our departments"
   for the alternative home (/preview/home-alt/). Option 0 is home-alt's bento as it stands; 1–3 change
   the structure, not just the styling. Linked from nowhere. Styles: src/styles/departments-options.css
   (scoped to .page-depts; option 0 reuses home-alt.css). Behaviour: main.js (data-dept-cover, data-dept-solo).
   Round 2 (Dec 4): options 1–3 replaced after feedback that the first set looked generic and wordy
   and that option 0 shows too many cards at once. */
export const route = 'preview/departments/index.html';

const arrow = '<svg class="icon" aria-hidden="true"><use href="#i-arrow-right"/></svg>';
const icon = (id) => `<svg class="icon" aria-hidden="true"><use href="#i-${id}"/></svg>`;
const D = Object.fromEntries(DEPTS.map((d) => [d.name, d]));
const ALL = { name: 'All of our work', href: '/programs/', desc: 'Every program, in one place.' };

const label = (n, name, why, refs) => `
      <header class="opt-label">
        <p class="opt-label__n">Option ${n}</p>
        <h2 class="opt-label__name">${name}</h2>
        <p class="opt-label__why">${why}</p>
        <p class="opt-label__refs">Refs: ${refs}</p>
      </header>`;

/* 0 — bento (current home-alt) */
const opt0 = () => `
    <section class="opt" aria-label="Option 0: bento grid">${label(0, 'Bento grid (current)', 'One large tile and six small ones, all photos, plus a link to every program. Quick to scan by picture; the names carry little explanation.', 'TinyWins, Epidemic Sound')}
      <div class="container">
        <h3 class="alt-title">Our departments</h3>
        <ul class="alt-bento">
          ${DEPTS.map((d, i) => `<li class="alt-tile${i === 0 ? ' alt-tile--lead' : ''}"><a href="${d.href}">
            <img src="/img/${d.img}" alt="" loading="lazy" width="960" height="640" sizes="(max-width: 720px) 46vw, ${i === 0 ? '46vw' : '23vw'}" style="--pos: ${d.pos}" />
            <span class="alt-tile__name">${d.name}</span>
            ${i === 0 ? `<span class="alt-tile__desc">${d.desc}</span>` : ''}
          </a></li>`).join('')}
          <li class="alt-tile alt-tile--all"><a href="${ALL.href}"><span class="alt-tile__name">${ALL.name}</span>${arrow}</a></li>
        </ul>
      </div>
    </section>`;

/* Few words per department (from each one's description); the full line lives on its own page */
const SHORT = {
  'Alternative Sentencing': 'Alternatives to prison',
  'Advocacy Services': 'Rights and dignity',
  'Prison Programs': 'Study and holidays inside',
  'Reentry Services': 'Coming home',
  'Family Services': 'Help for the family',
  'International Advocacy': 'Held abroad',
  'The Angel Program': 'A steady presence',
};
const img = (d, sizes, eager = false) => `<img src="/img/${d.img}" alt="" ${eager ? '' : 'loading="lazy" '}width="960" height="640" sizes="${sizes}" style="--pos: ${d.pos}" />`;

/* 1 — the cover: one large photo, the seven names as a quiet index beside it */
const opt1 = () => `
    <section class="opt" aria-label="Option 1: the cover">${label(1, 'The cover', 'One large photo at a time, like a magazine cover, with its name set big across it. The seven names sit beside it as a quiet index; pointing at one turns the cover. Two things on screen: the photo and the list.', 'Freshman (centred names with photos beside them), Anima (services as a type list), Aino Agency (one large photo, editorial)')}
      <div class="container cover" data-dept-cover>
        <div class="cover__side">
          <h3 class="alt-title">Our departments</h3>
          <ul class="cover__index">
            ${DEPTS.map((d, i) => `<li><a class="cover__link${i === 0 ? ' is-active' : ''}" href="${d.href}" data-i="${i}">${d.name}</a></li>`).join('')}
          </ul>
          <a class="alt-link" href="${ALL.href}">${ALL.name} ${arrow}</a>
        </div>
        <div class="cover__stage" aria-hidden="true">
          ${DEPTS.map((d, i) => `<figure class="cover__shot${i === 0 ? ' is-active' : ''}">${img(d, '(max-width: 900px) 92vw, 56vw')}<figcaption><span class="cover__name">${d.name}</span><span class="cover__line">${SHORT[d.name]}</span></figcaption></figure>`).join('')}
        </div>
      </div>
    </section>`;

/* 2 — one at a time: a single department fills the section; arrows move along, the next one waits small */
const opt2 = () => `
    <section class="opt" aria-label="Option 2: one at a time">${label(2, 'One at a time', 'A single department fills the section: its name huge, a few words, one large photo set off-centre. The next one waits as a small photo. Arrows (or a swipe) move along the seven.', 'Aino Agency (one large photo off-centre), Creative Intelligence Company (giant type beside a photo), Podia (arrows)')}
      <div class="container solo" data-dept-solo>
        <h3 class="alt-title solo__title">Our departments</h3>
        ${DEPTS.map((d, i) => `<article class="solo__slide" aria-label="${d.name}, ${i + 1} of ${DEPTS.length}">
          <div class="solo__text">
            <p class="solo__count">${String(i + 1).padStart(2, '0')} / ${String(DEPTS.length).padStart(2, '0')}</p>
            <h4 class="solo__name"><a href="${d.href}">${d.name}</a></h4>
            <p class="solo__line">${SHORT[d.name]}</p>
          </div>
          <div class="solo__photo">${img(d, '(max-width: 900px) 92vw, 58vw')}</div>
          <div class="solo__next" aria-hidden="true">${img(DEPTS[(i + 1) % DEPTS.length], '160px')}<span>Next: ${DEPTS[(i + 1) % DEPTS.length].name}</span></div>
        </article>`).join('')}
        <div class="solo__nav">
          <button class="rail-btn" type="button" data-solo-prev aria-label="Previous department"><svg class="icon" aria-hidden="true"><use href="#i-chev-left"/></svg></button>
          <button class="rail-btn" type="button" data-solo-next aria-label="Next department"><svg class="icon" aria-hidden="true"><use href="#i-chev"/></svg></button>
          <a class="alt-link" href="${ALL.href}">${ALL.name} ${arrow}</a>
        </div>
      </div>
    </section>`;

/* 3 — a staggered collage of three, the other four as one line of text */
const FEATURED = ['Alternative Sentencing', 'Prison Programs', 'Family Services'];
const opt3 = () => `
    <section class="opt" aria-label="Option 3: three photos and a line">${label(3, 'Three photos and a line', 'Option 0 with four fewer cards: three photos in an uneven, overlapping collage, one for each moment (before trial, inside, the family). The other four departments follow as one sentence of serif links.', 'TinyWins (uneven collage with captions), Aino Agency, Readymag (overlapping real photos)')}
      <div class="container trio">
        <h3 class="alt-title trio__title">Our departments</h3>
        <ul class="trio__photos">
          ${FEATURED.map((n, i) => `<li class="trio__item trio__item--${i + 1}"><a href="${D[n].href}">
            <span class="trio__photo">${img(D[n], i === 0 ? '(max-width: 720px) 92vw, 44vw' : '(max-width: 720px) 46vw, 30vw')}</span>
            <span class="trio__name">${n}</span><span class="trio__line">${SHORT[n]}</span>
          </a></li>`).join('')}
        </ul>
        <p class="trio__more">Also beside you: ${DEPTS.filter((d) => !FEATURED.includes(d.name)).map((d) => `<a href="${d.href}">${d.name}</a>`).join(', ')}, and <a href="${ALL.href}">all of our work</a>.</p>
      </div>
    </section>`;

export const render = () =>
  layout({
    title: '[Preview] Our departments — four options',
    description: 'Comparison of layouts for the departments section of the alternative home. Not linked from the site.',
    bodyClass: 'page-alt page-depts',
    label: 'Departments',
    current: '/',
    main: `
    <div class="container opt-intro">
      <p class="alt-eyebrow">Preview · Alternative home "Gathering"</p>
      <h1 class="opt-intro__title">Our departments: four ways to lay it out</h1>
      <p class="opt-intro__lede">Same seven departments, same photos and copy. Option 0 is the section as it is on /preview/home-alt/; options 1 to 3 keep its boldness with far fewer things on screen at once.</p>
    </div>
${opt0()}
${opt1()}
${opt2()}
${opt3()}
`,
  });
