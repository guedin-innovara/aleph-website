import { layout, chev, PHONE, TEL } from '../layout.js';
import { latest, fmtDate } from './news.js';
import { DEPTS, IMPACT } from './home.js';

/* ALTERNATIVE HOME "Option 4" (/opcion-4/, Dec 2026): "Documentary stage". Same brand tokens; a
   different register from Options 1–3 (paper, cards, rules): the brand's dark navy is the stage,
   photographs run edge to edge and carry the colour, the serif is set very large, mono labels stay
   small, and there are no cards, boxes or bento tiles.
   Rhythm: navy (hero + programs) → paper (family path + figures) → navy (stories + close).
   1 Hero: a centred promise on navy with a thin help strip, then a full-bleed documentary photo.
   2 Programs: ONE program per view (UX: at most 7 elements on screen). Pinned on wide screens, the
     scroll moves through the seven; phones get a swipe strip, one program per view (main.js,
     data-programs).
   3 One family's path as reportage: a sticky stage and five photographic chapters that open as they
     arrive (main.js, data-journey).
   4 The figures inside one large sentence, numbers in coral, counting up.
   5 Stories as portrait photographs, then the closing actions.
   Refs: Refero styles Airbnb.org (promise then full-bleed documentary photo, people-first stories),
   Josephmark and Numbered (dark stage, images as the colour); Mobbin A24 and metic. (typographic
   index). Styles: src/styles/home-v4.css (.page-v4). */
export const route = 'opcion-4/index.html';

const arrow = '<svg class="icon" aria-hidden="true"><use href="#i-arrow-right"/></svg>';
const D = Object.fromEntries(DEPTS.map((d) => [d.name, d]));
const n2 = (i) => String(i + 1).padStart(2, '0');
const fig = (k) => {
  const r = IMPACT[k];
  return `<span class="v4-fig" ${r.attrs}>${r.dd}</span>`;
};

const WAYS_IN = [
  { label: 'Someone was just arrested', href: '/i-need-help/just-arrested/' },
  { label: 'A loved one is in prison', href: '/i-need-help/loved-one/' },
  { label: 'Coming home', href: '/i-need-help/reentry/' },
];

/* One family's path (copy from the program descriptions; the first step is written for this page) */
const PATH = [
  { stage: 'The arrest', text: 'The first hours are the hardest. A person at Aleph listens, explains what happens next and finds the right help, free and confidential.', program: 'I Need Help', href: '/i-need-help/just-arrested/', img: 'need-help/just-arrested-1.jpg', pos: '50% 50%' },
  { stage: 'In court', text: D['Alternative Sentencing'].desc, program: 'Alternative Sentencing', href: D['Alternative Sentencing'].href, img: D['Alternative Sentencing'].img, pos: D['Alternative Sentencing'].pos },
  { stage: 'Inside', text: D['Prison Programs'].desc, program: 'Prison Programs', href: D['Prison Programs'].href, img: 'impact/impact-staff.jpg', pos: '62% 48%' },
  { stage: 'At home', text: D['Family Services'].desc, program: 'Family Services', href: D['Family Services'].href, img: D['Family Services'].img, pos: D['Family Services'].pos },
  { stage: 'Coming home', text: D['Reentry Services'].desc, program: 'Reentry Services', href: D['Reentry Services'].href, img: D['Reentry Services'].img, pos: D['Reentry Services'].pos },
];

/* Stories: the news photos where there is one, a library photo otherwise */
const STORY_FALLBACK = ['impact/impact-1981.jpg', 'need-help/reentry-1.jpg', 'init-military.jpg', 'impact/impact-communities.jpg'];

export const render = () =>
  layout({
    title: '[Preview] Aleph Institute — No one alone. No one forgotten.',
    description: 'Alternative homepage layout for review. Not linked from the site.',
    bodyClass: 'page-v4',
    label: 'Home',
    current: '/',
    preload: '/img/hero.jpg',
    main: `
    <!-- 1 HERO: promise on navy, help strip, then a full-bleed documentary photo -->
    <section class="v4-hero v4-dark" data-progress="through" aria-labelledby="hero-title">
      <div class="container v4-hero__text">
        <p class="v4-label">Aleph Institute · Since 1981</p>
        <h1 class="v4-hero__title" id="hero-title">No one alone.<br />No one forgotten.</h1>
        <p class="v4-hero__lede">Free support for people in prison, in the military, in crisis, and for their families, regardless of background or faith.</p>
        <nav class="v4-help" aria-label="Get help now">
          <a class="v4-help__phone" href="${TEL}"><svg class="icon" aria-hidden="true"><use href="#i-phone"/></svg> ${PHONE}</a>
          <ul class="v4-help__ways" role="list">
            ${WAYS_IN.map((w) => `<li><a href="${w.href}">${w.label}</a></li>`).join('')}
          </ul>
        </nav>
      </div>
      <figure class="v4-hero__photo">
        <img src="/img/hero.jpg" alt="A father kneels to hold his young son close in a stone courtyard at golden hour, both wearing kippot" width="2880" height="1920" fetchpriority="high" sizes="100vw" />
      </figure>
    </section>

    <!-- 2 PROGRAMS: one at a time (pinned on wide screens, a swipe strip on phones) -->
    <section class="v4-progs v4-dark" data-programs aria-labelledby="progs-title" style="--count: ${DEPTS.length}">
      <div class="v4-progs__sticky">
        <div class="container v4-progs__head">
          <h2 class="v4-label" id="progs-title">What we do · ${DEPTS.length} programs</h2>
        </div>
        <ol class="v4-progs__list" role="list">
          ${DEPTS.map((d, i) => `<li class="v4-prog${i === 0 ? ' is-active' : ''}" data-prog="${i}">
            <div class="v4-prog__text">
              <p class="v4-prog__count" aria-hidden="true">${n2(i)} <span>/ ${String(DEPTS.length).padStart(2, '0')}</span></p>
              <h3 class="v4-prog__name">${d.name}</h3>
              <p class="v4-prog__desc">${d.desc}</p>
              <a class="v4-link" href="${d.href}">Explore the program<span class="visually-hidden">: ${d.name}</span> ${arrow}</a>
            </div>
            <figure class="v4-prog__photo"><img src="/img/${d.img}" alt="${d.alt}" loading="lazy" width="1200" height="1500" sizes="(max-width: 900px) 86vw, 50vw" style="--pos: ${d.pos}" /></figure>
          </li>`).join('\n          ')}
        </ol>
        <div class="v4-progs__bar" aria-hidden="true"><span></span></div>
      </div>
    </section>

    <!-- 3 ONE FAMILY'S PATH: reportage chapters on paper -->
    <section class="v4-path" data-journey aria-labelledby="path-title">
      <div class="container v4-path__grid">
        <div class="v4-path__stage">
          <p class="v4-label">One family’s path</p>
          <h2 class="v4-path__title" id="path-title">From the first phone call to coming home.</h2>
          <p class="v4-path__now" aria-hidden="true"><span data-journey-n>01</span> <span class="v4-path__name" data-journey-name>${PATH[0].stage}</span></p>
          <ol class="v4-path__bar" data-journey-bar role="list" aria-hidden="true">${PATH.map((_, i) => `<li${i === 0 ? ' class="is-active"' : ''}></li>`).join('')}</ol>
        </div>
        <ol class="v4-path__steps" role="list">
          ${PATH.map((s, i) => `<li class="v4-step${i === 0 ? ' is-active' : ''}" data-step="${i}" data-stage="${s.stage}">
            <figure class="v4-step__photo reveal reveal--curtain"><img src="/img/${s.img}" alt="" loading="lazy" width="1200" height="900" sizes="(max-width: 900px) 100vw, 58vw" style="--pos: ${s.pos}" /></figure>
            <div class="v4-step__body">
              <p class="v4-label">${n2(i)} · ${s.stage}</p>
              <p class="v4-step__text">${s.text}</p>
              <a class="v4-link v4-link--ink" href="${s.href}">How Aleph helps: ${s.program} ${arrow}</a>
            </div>
          </li>`).join('\n          ')}
        </ol>
      </div>
    </section>

    <!-- 4 FIGURES: one sentence -->
    <section class="v4-figures" aria-labelledby="fig-title">
      <div class="container">
        <h2 class="v4-label" id="fig-title">Since 1981</h2>
        <p class="v4-figures__sentence reveal">Aleph has stood beside ${fig(0)} people, with ${fig(1)} staff and ${fig(2)} volunteers, and its advocacy reaches ${fig(3)} countries.</p>
        <a class="v4-link v4-link--ink" href="/about/our-story/">Read our story ${arrow}</a>
      </div>
    </section>

    <!-- 5 STORIES as portraits, then the close -->
    <section class="v4-stories v4-dark" aria-labelledby="stories-title">
      <div class="container">
        <header class="v4-stories__head">
          <h2 class="v4-stories__title" id="stories-title">Stories from Aleph</h2>
          <a class="v4-link" href="/news/">All stories ${arrow}</a>
        </header>
        <ul class="v4-stories__list" role="list">
          ${latest(4).map((p, i) => `<li><a class="v4-story" href="/news/${p.slug}/">
            <img src="${p.image || `/img/${STORY_FALLBACK[i]}`}" alt="" loading="lazy" width="600" height="800" sizes="(max-width: 900px) 70vw, 24vw" />
            <span class="v4-story__cap"><time datetime="${p.date}">${fmtDate(p.date)}</time><span class="v4-story__title">${p.title}</span></span>
          </a></li>`).join('\n          ')}
        </ul>
        <div class="v4-close">
          <div class="v4-close__col">
            <p class="v4-label">Need help?</p>
            <p class="v4-close__title">Talk to a person at Aleph. It is free and confidential.</p>
            <a class="btn btn--primary" href="/i-need-help/">Get help ${chev}</a>
          </div>
          <div class="v4-close__col">
            <p class="v4-label">Want to help?</p>
            <p class="v4-close__title">Give, volunteer, or support a program.</p>
            <a class="btn btn--primary" href="/give/">Give ${chev}</a>
          </div>
        </div>
      </div>
    </section>
`,
  });
