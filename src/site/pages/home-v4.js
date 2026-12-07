import { layout, PHONE, TEL } from '../layout.js';
import { latest, fmtDate } from './news.js';
import { DEPTS, IMPACT, INITIATIVES } from './home.js';
import { HOURS } from '../content/need-help.js';

/* ALTERNATIVE HOME "Option 4" (/opcion-4/, Dec 2026): "Film". Built from the reference the client
   shared (a dark, cinematic mobile home). Same brand tokens on a near-black stage.
   1 Hero: four scenes ("Courtrooms. Prison cells. Military bases. Kitchen tables.") cross-fade every
     6 seconds; the phrase of the current scene lights up; a progress bar and a Pause button
     (main.js, data-film). Then the call button, "Find help" and the phone hours.
   2 Get help: "What is happening?" as six rows with a photo, the same situations as /i-need-help/.
   3 Our mission: one sentence on a dark sage gradient, with three links.
   4 Impact on paper: "Every number is a person." and the four figures, counting up.
   5 Initiatives & stories: "From the field." as a swipe strip (five cards at most).
   6 Closing call over a photo: Donate, Sponsor a need, Volunteer.
   7 Our departments: the seven programs as a plain list. The footer turns dark on this page.
   Every section keeps to seven elements or fewer per view. Styles: src/styles/home-v4.css.
   Scroll choreography (src/v4-motion.js): data-in="up|rise|words|row|stat|card" entries, staggered
   inside data-in-group="<ms>"; data-par / data-par-rot / data-par-scale scroll-linked depth;
   data-read lights the mission sentence word by word; the hero drifts away as it scrolls out. */
export const route = 'opcion-4/index.html';

const arrow = '<svg class="icon" aria-hidden="true"><use href="#i-arrow-right"/></svg>';

const SCENES = [
  { word: 'Courtrooms.', img: 'need-help/just-arrested-2.jpg', pos: '50% 40%' },
  { word: 'Prison cells.', img: 'impact/impact-staff.jpg', pos: '62% 45%' },
  { word: 'Military bases.', img: 'init-military.jpg', pos: '50% 20%' },
  { word: 'Kitchen tables.', img: 'story-2.jpg', pos: '50% 35%' },
];

const SITUATIONS = [
  { title: 'Someone was just arrested', slug: 'just-arrested', img: 'need-help/just-arrested-2.jpg', pos: '50% 35%' },
  { title: 'Someone I love is in prison', slug: 'loved-one', img: 'need-help/loved-one-2.jpg', pos: '50% 50%' },
  { title: 'My family is struggling', slug: 'family-support', img: 'need-help/loved-one-1.jpg', pos: '50% 50%' },
  { title: 'Someone is coming home', slug: 'reentry', img: 'need-help/reentry-1.jpg', pos: '50% 40%' },
  { title: 'Their religious or medical needs are ignored', slug: 'religious-advocacy', img: 'need-help/religious-advocacy-1.jpg', pos: '60% 30%' },
  { title: 'Someone is held in another country', slug: 'international', img: 'impact/impact-countries.jpg', pos: '56% 40%' },
];

/* From the field: the two live initiatives, then the latest stories (five cards in all) */
const FIELD = [
  ...INITIATIVES.filter((i) => i.href).map((i) => ({ kind: 'Initiative', title: i.title, href: i.href, img: `/img/${i.img}`, pos: i.pos, ext: true })),
  ...latest(3).map((p, k) => ({ kind: fmtDate(p.date), title: p.title, href: `/news/${p.slug}/`, img: p.image || `/img/${['impact/impact-1981.jpg', 'need-help/reentry-1.jpg', 'impact/impact-communities.jpg'][k]}`, pos: '50% 40%' })),
];

export const render = () =>
  layout({
    title: '[Preview] Aleph Institute — No one alone. No one forgotten.',
    description: 'Alternative homepage layout for review. Not linked from the site.',
    bodyClass: 'page-v4',
    label: 'Home',
    current: '/',
    preload: `/img/${SCENES[0].img}`,
    // Hide the entry states before the first paint (so the hero's intro plays); if the motion
    // module has not started within 4 s, show everything as it is.
    head: `
  <script>if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('v4-motion');setTimeout(function(){if(!window.__v4)document.documentElement.classList.remove('v4-motion')},4000)}</script>`,
    main: `
    <!-- 1 HERO: four scenes, one every 6 seconds -->
    <section class="v4-hero" data-film aria-labelledby="hero-title">
      <div class="v4-hero__scenes" aria-hidden="true" data-hero-scenes>
        ${SCENES.map((s, i) => `<img class="v4-hero__scene${i === 0 ? ' is-active' : ''}" src="/img/${s.img}" alt="" width="1600" height="1067" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} sizes="100vw" style="--pos: ${s.pos}" />`).join('\n        ')}
      </div>
      <div class="container v4-hero__inner" data-hero-inner data-in-group="110">
        <p class="v4-label" data-in="up">Aleph Institute · Since 1981</p>
        <h1 class="v4-hero__title" id="hero-title">${SCENES.map((s, i) => `<span class="v4-hero__word${i === 0 ? ' is-active' : ''}" data-in="rise">${s.word}</span>`).join(' ')}</h1>
        <p class="v4-hero__lede" data-in="up">No one alone. No one forgotten. Free and confidential, whatever your background.</p>
        <div class="v4-hero__actions">
          <a class="v4-btn v4-btn--light" href="${TEL}" data-in="up">Call ${PHONE} ${arrow}</a>
          <a class="v4-btn v4-btn--ghost" href="/i-need-help/" data-in="up">Find help for your situation</a>
        </div>
        <p class="v4-hero__hours" data-in="up">${HOURS}</p>
        <div class="v4-film" data-in="up">
          <ol class="v4-film__bar" role="list" aria-hidden="true">${SCENES.map((_, i) => `<li${i === 0 ? ' class="is-active"' : ''}><span></span></li>`).join('')}</ol>
          <button class="v4-film__toggle" type="button" data-film-toggle aria-pressed="false">Pause</button>
        </div>
      </div>
    </section>

    <!-- 2 GET HELP: six situations -->
    <section class="v4-help" aria-labelledby="help-title">
      <div class="container v4-split">
        <header class="v4-split__head">
          <p class="v4-label" data-in="up">Get help</p>
          <h2 class="v4-h2" id="help-title" data-in="words">What is happening?</h2>
        </header>
        <ul class="v4-rows" role="list" data-in-group="70">
          ${SITUATIONS.map((s) => `<li data-in="row"><a class="v4-row" href="/i-need-help/${s.slug}/">
            <img class="v4-row__thumb" src="/img/${s.img}" alt="" loading="lazy" width="160" height="160" style="--pos: ${s.pos}" />
            <span class="v4-row__title">${s.title}</span>
            <span class="v4-row__go">${arrow}</span>
          </a></li>`).join('\n          ')}
        </ul>
      </div>
    </section>

    <!-- 3 OUR MISSION -->
    <section class="v4-mission" aria-labelledby="mission-title">
      <div class="v4-mission__glow" aria-hidden="true" data-par="-14" data-par-rot="18"></div>
      <div class="container v4-split">
        <header class="v4-split__head">
          <h2 class="v4-label" id="mission-title" data-in="up">Our mission</h2>
        </header>
        <div>
          <p class="v4-mission__text" data-read>For over 40 years, Aleph has been a constant presence in courtrooms, prisons, military bases and kitchen tables, walking with families in crisis with dignity and compassion.</p>
          <ul class="v4-rows v4-rows--plain" role="list" data-in-group="80">
            <li><a class="v4-row" href="/about/our-story/"><span class="v4-row__title">Our story</span><span class="v4-row__go">${arrow}</span></a></li>
            <li><a class="v4-row" href="/programs/"><span class="v4-row__title">Our work</span><span class="v4-row__go">${arrow}</span></a></li>
            <li><a class="v4-row" href="/about/leadership/"><span class="v4-row__title">Leadership</span><span class="v4-row__go">${arrow}</span></a></li>
          </ul>
        </div>
      </div>
    </section>

    <!-- 4 IMPACT on paper -->
    <section class="v4-impact" aria-labelledby="impact-title">
      <div class="container v4-split">
        <header class="v4-split__head">
          <p class="v4-label" data-in="up">Impact</p>
          <h2 class="v4-h2" id="impact-title" data-in="words">Every number<br />is a person.</h2>
        </header>
        <dl class="v4-stats reveal" data-in-group="90">
          ${IMPACT.map((r) => `<div class="v4-stat" data-in="stat"><dd class="v4-stat__num" ${r.attrs}>${r.dd}</dd><dt class="v4-stat__label">${r.dt}</dt></div>`).join('\n          ')}
        </dl>
      </div>
    </section>

    <!-- 5 INITIATIVES & STORIES -->
    <section class="v4-field" aria-labelledby="field-title">
      <div class="container">
        <header class="v4-field__head">
          <div>
            <p class="v4-label" data-in="up">Initiatives &amp; stories</p>
            <h2 class="v4-h2" id="field-title" data-in="words">From the field.</h2>
          </div>
          <a class="v4-link" href="/news/" data-in="up">All stories ${arrow}</a>
        </header>
      </div>
      <ul class="v4-field__list" role="list" data-in-group="110">
        ${FIELD.map((f) => `<li data-in="card"><a class="v4-card" href="${f.href}"${f.ext ? ' target="_blank" rel="noopener"' : ''}>
          <span class="v4-card__media"><span class="v4-cur"><span class="v4-cur__in"><img src="${f.img}" alt="" loading="lazy" width="800" height="600" style="--pos: ${f.pos}" data-par="5" data-par-scale="1.14" /></span></span></span>
          <span class="v4-card__kind">${f.kind}</span>
          <span class="v4-card__title">${f.title}${f.ext ? '<span class="visually-hidden"> (opens in a new tab)</span>' : ''}</span>
        </a></li>`).join('\n        ')}
      </ul>
    </section>

    <!-- 6 CLOSING CALL over a photo -->
    <section class="v4-cta" aria-labelledby="cta-title">
      <img class="v4-cta__bg" data-par="9" src="/img/hero.jpg" alt="" loading="lazy" width="2880" height="1920" sizes="100vw" />
      <div class="container v4-cta__inner" data-in-group="90">
        <h2 class="v4-cta__title" id="cta-title" data-in="words">Help someone not be forgotten.</h2>
        <div class="v4-cta__actions">
          <a class="v4-btn v4-btn--coral" href="/give/" data-in="up">Donate ${arrow}</a>
          <a class="v4-btn v4-btn--ghost" href="/i-want-to-help/" data-in="up">Sponsor a need</a>
          <a class="v4-btn v4-btn--ghost" href="/i-want-to-help/volunteer/" data-in="up">Volunteer</a>
        </div>
      </div>
    </section>

    <!-- 7 OUR DEPARTMENTS -->
    <section class="v4-depts" aria-labelledby="depts-title">
      <div class="container">
        <h2 class="v4-label" id="depts-title" data-in="up">Our departments</h2>
        <ul class="v4-depts__list" role="list" data-in-group="50">
          ${DEPTS.map((d) => `<li data-in="up"><a href="${d.href}">${d.name}</a></li>`).join('\n          ')}
        </ul>
      </div>
    </section>
`,
  });
