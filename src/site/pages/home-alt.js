import { MOTION_HEAD } from '../motion-head.js';
import { layout, chev, PHONE, TEL } from '../layout.js';
import { HOURS } from '../content/need-help.js';
import { latest, fmtDate } from './news.js';
import { START, DEPTS, INITIATIVES, IMPACT } from './home.js';

/* ALTERNATIVE HOME "Option 2" (/opcion-2/, was /preview/home-alt/, Dec 4, 2026): "Gathering". The same content as
   the live home in a different layout, linked from nowhere. Where the live home is one photo and
   editorial ruled lists, this one is many people and typographic, centred compositions:
   1 Hero: the title centred on paper with eight real photos scattered round it; on wide screens it
     pins and the scroll gathers them into one mosaic as "No one alone." becomes "No one forgotten."
     (refs on Mobbin: Shopify "Meet the people", Oyster, Readymag collage, IFTTT and Retool face grids)
   2 Start: three tall photo panels side by side; the one under the pointer or focus widens (Eventbrite
     type over photo, Dropbox split)
   3 Mission, "Four places": the sentence as the layout, its four places as stepped photo columns,
     the principle in a navy panel (Raw Materials, Savor, sweetgreen)
   4 Impact: four giant figures in a row, each with a round portrait (Retool faces)
   5 Departments: three photos in an uneven collage, the other four as one serif sentence (TinyWins,
     Aino Agency, Readymag)
   6 Initiatives: three prints laid on the page, slightly turned (Airtable polaroids)
   7 Stories: a three-column magazine row
   Styles: src/styles/home-alt.css (scoped to .page-alt), mission in mission-places.css. Scroll logic: main.js, data-gather.
   Scroll choreography below the hero: src/motion.js (data-in entries, data-par depth, data-read on the
   mission's closing line); shared styles in src/styles/motion.css, page touches in home-alt.css. */
export const route = 'opcion-2/anterior/index.html'; // kept for comparison when the new Option 2 "Escena" (home-scene.js) took /opcion-2/

const arrow = '<svg class="icon" aria-hidden="true"><use href="#i-arrow-right"/></svg>';
const ext = '<svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg>';

/* Hero photos: eight real photos, first around the title and buttons, then gathered into a 4×2
   mosaic below them. main.js lays them out from the text's measured box (three in a column on each
   side, two below) and moves each one down first and across second, so no photo crosses the text
   at any point. Each entry: image, crop, alt, turn in degrees. */
const GATHER = [
  ['impact/impact-1981.jpg', '62% 38%', 'An older rabbi resting a hand on a young man’s shoulder as they talk outdoors', -4],
  ['need-help/reentry-1.jpg', '50% 40%', 'A father embracing his daughter', 3],
  ['init-military.jpg', '50% 12%', 'A rabbi helps a young soldier wrap tefillin', -2],
  ['impact/impact-staff.jpg', '62% 48%', 'An Aleph rabbi laughing with men in prison uniforms around a table', 4],
  ['need-help/loved-one-1.jpg', '50% 50%', 'Family members holding hands', -3],
  ['impact/impact-communities.jpg', '50% 55%', 'Volunteers unloading boxes of food and aid from a van', 2],
  ['need-help/religious-advocacy-1.jpg', '60% 30%', 'A rabbi in conversation', -5],
  ['need-help/family-explorer-angels.jpg', '62% 45%', 'Aleph volunteers sharing a meal with incarcerated men', 3],
].map(([img, pos, alt, turn]) => ({ img, pos, alt, turn }));

/* Start doors: colour, photo and a plain-language line per path (titles, links and actions from START) */
const DOORS = [
  { tone: 'navy', tilt: '-2deg', img: 'need-help/loved-one-1.jpg', pos: '50% 50%', desc: 'Someone arrested, a loved one inside, coming home. Tell us what is happening and a person will help.' },
  { tone: 'coral', tilt: '1.6deg', img: 'impact/impact-communities.jpg', pos: '50% 55%', desc: 'Give, volunteer or support a program. Every gift reaches someone who is waiting.' },
  { tone: 'sage', tilt: '-1.2deg', img: 'need-help/religious-advocacy-1.jpg', pos: '60% 30%', desc: 'Guidance and materials for chaplains, attorneys and officials who work with Jewish individuals.' },
];

/* Departments: three featured, the rest as a line; a few words each (from each one's description) */
const D = Object.fromEntries(DEPTS.map((d) => [d.name, d]));
const FEATURED = ['Alternative Sentencing', 'Prison Programs', 'Family Services'];
/* Collage photos chosen so none repeats another section's (the departments' own photos are used
   elsewhere on this page, and Prison Programs' has a painted edge) */
const TRIO_IMG = {
  'Alternative Sentencing': { img: 'news/project-tikvah-general-info.jpg', pos: '62% 60%' },
  'Prison Programs': { img: 'impact/impact-staff.jpg', pos: '62% 48%' },
  'Family Services': { img: 'need-help/reentry-1.jpg', pos: '50% 62%' },
};
const SHORT = { 'Alternative Sentencing': 'Alternatives to prison', 'Prison Programs': 'Study and holidays inside', 'Family Services': 'Help for the family' };

/* Mission, "Four places" (Dec 2026). The statement names
   the four places Aleph shows up; here each one gets a photo, so the sentence becomes the layout.
   Refs (Mobbin): Raw Materials (label column beside a large ruled statement), Savor (large serif
   heading with photos below), sweetgreen (a coloured panel beside a photo for the principle).
   Photos: Aleph's own where the library has a sharp one (the military chaplaincy training), stand-ins
   otherwise, until Aleph supplies one per place. No photo repeats one further down the page. The
   Georgetown alternative sentencing summit photo would suit Courtrooms but is only 800px wide. */
const PLACES = [
  { name: 'Courtrooms', line: 'Alternative sentencing and advocacy, beside families and attorneys.', img: 'need-help/just-arrested-2.jpg', pos: '50% 40%', href: '/programs/alternative-sentencing/' },
  { name: 'Prisons', line: 'Study, holidays and spiritual support, brought inside.', img: 'news/handcuffs-behind-my-fathers-back.jpg', pos: '34% 50%', href: '/programs/prison-programs/' },
  { name: 'Military bases', line: 'Service members and their families, from deployment to veteran life.', img: 'news/military-chaplaincy-training-program-and-shabbaton.jpg', pos: '50% 55%', href: 'https://alephmilitary.org/' },
  { name: 'Kitchen tables', line: 'Families in crisis, at home, when the call comes.', img: 'story-2.jpg', pos: '50% 35%', href: '/programs/family-services/' },
];

export const render = () =>
  layout({
    title: '[Preview] Aleph Institute — No one alone. No one forgotten.',
    description: 'Alternative homepage layout for review. Not linked from the site.',
    bodyClass: 'page-alt',
    head: MOTION_HEAD,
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
          ${GATHER.map((p, i) => `<li class="gather__photo" style="--r0: ${p.turn}deg"><img src="/img/${p.img}" alt="${p.alt}" width="800" height="600" sizes="(max-width: 900px) 25vw, 18vw" fetchpriority="${i < 4 ? 'high' : 'low'}" style="--pos: ${p.pos}" /></li>`).join('\n          ')}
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

    <!-- 2 START: "Three doors". Each path is a solid coloured door; its photo sits on top like a print
         (rounded, with a paper ring, slightly turned, breaking out of the card's top and one side, as in
         the departments collage), so the words sit on flat colour, not on a washed photo.
         Refs (Mobbin): Udemy (three solid colour cards), Kajabi (coloured panels with one action),
         Patreon "Choose your adventure" (one photo per path). -->
    <section class="alt-section alt-start" aria-labelledby="alt-start-title">
      <div class="container">
        <div class="doors-head">
          <h2 class="alt-title" id="alt-start-title" data-in="words">Where would you like to start?</h2>
          <p class="doors-head__note" data-in="up">Every request is free and confidential. Prefer to talk? Call <a href="${TEL}">${PHONE}</a>.</p>
        </div>
        <ul class="doors" role="list" data-in-group="120">
          ${START.map((j, i) => `<li class="door door--${DOORS[i].tone}" data-in="card">
            <a class="door__link" href="${j.href}">
              <span class="door__photo" style="--tilt: ${DOORS[i].tilt}"><span class="m-cur"><span class="m-cur__in"><img src="/img/${DOORS[i].img}" alt="" loading="lazy" width="720" height="900" sizes="(max-width: 900px) 80vw, 28vw" style="--pos: ${DOORS[i].pos}" data-par="4" data-par-scale="1.1" /></span></span></span>
              <span class="door__num" aria-hidden="true">0${i + 1}</span>
              <span class="door__title">${j.title}</span>
              <span class="door__desc">${DOORS[i].desc}</span>
              <span class="door__cta">${j.cta} ${arrow}</span>
            </a>
          </li>`).join('\n          ')}
        </ul>
      </div>
    </section>

    <!-- 3 MISSION: "Four places", the sentence as the layout -->
    <section class="alt-section mission--places" aria-labelledby="alt-mission-title">
      <div class="container">
        <div class="mp-head">
          <div class="mp-head__label" data-in="up">
            <h2 class="mp-eyebrow" id="alt-mission-title">Our mission</h2>
            <p class="mp-since">Since 1981</p>
          </div>
          <p class="mp-lead" data-in="words">For over 40 years, Aleph has been a constant presence in</p>
        </div>
        <ol class="mp-places" role="list" data-in-group="110">
          ${PLACES.map((pl, i) => `<li class="mp-place" data-in="card">
            <a class="mp-place__link" href="${pl.href}">
              <span class="mp-place__media media"><span class="m-cur"><span class="m-cur__in"><img src="/img/${pl.img}" alt="" loading="lazy" width="720" height="960" sizes="(max-width: 700px) 90vw, (max-width: 1100px) 45vw, 22vw" style="--pos: ${pl.pos}" data-par="5" data-par-scale="1.14" /></span></span></span>
              <span class="mp-place__num" aria-hidden="true">0${i + 1}</span>
              <span class="mp-place__name">${pl.name}${i < PLACES.length - 1 ? '<span class="mp-place__comma" aria-hidden="true">,</span>' : ''}</span>
              <span class="mp-place__line">${pl.line}</span>
            </a>
          </li>`).join('\n          ')}
        </ol>
        <p class="mp-rest" data-read>— walking with individuals and families in crisis with dignity, compassion, and unwavering commitment.</p>
        <div class="mp-panel on-dark" data-in="panel">
          <p class="mp-panel__kicker">One principle, every chapter</p>
          <p class="mp-panel__quote">No Jew should have to face a difficult moment alone.</p>
          <a class="btn btn--primary mp-panel__cta" href="/about/our-story/">Read our story ${chev}</a>
        </div>
      </div>
    </section>

    <!-- 4 IMPACT: giant figures, each with a portrait -->
    <section class="alt-section alt-impact" aria-labelledby="alt-impact-title">
      <div class="container">
        <h2 class="alt-title alt-title--center" id="alt-impact-title" data-in="words">Every number is a person.</h2>
        <ul class="alt-stats" data-in-group="90">
          ${IMPACT.map((f) => `<li class="alt-stat" data-in="stat">
            <img class="alt-stat__face" src="/img/${f.img}" alt="" loading="lazy" width="160" height="160" sizes="72px" style="--pos: ${f.pos}" />
            <p class="alt-stat__num" ${f.attrs}>${f.dd}</p>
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
        <h2 class="alt-title trio__title" id="alt-dept-title" data-in="words">Our departments</h2>
        <ul class="trio__photos" data-in-group="130">
          ${FEATURED.map((n, i) => `<li class="trio__item trio__item--${i + 1}" data-in="card"><a href="${D[n].href}"${['', ' data-par="-5"', ' data-par="9"'][i]}>
            <span class="trio__photo"><span class="m-cur"><span class="m-cur__in"><img src="/img/${TRIO_IMG[n].img}" alt="" loading="lazy" width="960" height="640" sizes="${i === 0 ? '(max-width: 720px) 92vw, 44vw' : '(max-width: 720px) 46vw, 30vw'}" style="--pos: ${TRIO_IMG[n].pos}" /></span></span></span>
            <span class="trio__name">${n}</span><span class="trio__line">${SHORT[n]}</span>
          </a></li>`).join('\n          ')}
        </ul>
        <p class="trio__more" data-in="up">Also beside you: ${DEPTS.filter((d) => !FEATURED.includes(d.name)).map((d) => `<a href="${d.href}">${d.name}</a>`).join(', ')}, and <a href="/programs/">all of our work</a>.</p>
      </div>
    </section>

    <!-- 6 INITIATIVES: prints laid on the page -->
    <section class="alt-section alt-init" aria-labelledby="alt-init-title">
      <div class="container">
        <h2 class="alt-title alt-title--center" id="alt-init-title" data-in="words">Our initiatives</h2>
        <ul class="alt-prints" data-in-group="140">
          ${INITIATIVES.map((c, i) => `<li class="alt-print" style="--turn: ${[-3, 2, -1.5][i]}deg" data-in="card">
            <div class="alt-print__photo"><span class="m-cur"><span class="m-cur__in"><img src="/img/${c.img}" alt="${c.alt}" loading="lazy" width="1200" height="800" sizes="(max-width: 900px) 80vw, 30vw" style="--pos: ${c.pos}" data-par="5" data-par-scale="1.14" /></span></span></div>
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
          <h2 class="alt-title" id="alt-stories-title" data-in="words">Stories &amp; News</h2>
          <a class="alt-link" href="/news/" data-in="up">All stories ${arrow}</a>
        </div>
        <ul class="alt-mag" data-in-group="90">
          ${latest(3).map((p) => `<li data-in="row"><a class="alt-story" href="/news/${p.slug}/">
            ${p.image ? `<span class="alt-story__thumb"><img src="${p.image}" alt="" loading="lazy" width="240" height="240" sizes="120px" /></span>` : ''}
            <time class="alt-story__date" datetime="${p.date}">${fmtDate(p.date)}</time>
            <span class="alt-story__title">${p.title}</span>
          </a></li>`).join('\n          ')}
        </ul>
      </div>
    </section>
`,
  });
