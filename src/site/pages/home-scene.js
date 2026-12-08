import { MOTION_HEAD } from '../motion-head.js';
import { layout, chev, PHONE, TEL } from '../layout.js';
import { picker } from '../content/need-help.js';
import { DEPTS, INITIATIVES, IMPACT } from './home.js';

/* ALTERNATIVE HOME "Option 2" (/opcion-2/, Dec 8, 2026): "Escena". A second take on Option 2 after the
   client asked for something far more striking, from the reference premotio.com: one long staged
   scroll, giant type, an isometric wall of photos, a list that steps with the scroll, a sentence that
   travels sideways, rolling figures and a ring of cards. Same brand tokens, same content as the live
   home; the previous Option 2 ("Gathering") is kept at /opcion-2/anterior/.
   A Hero + wall: "No one alone. / No one (forgotten)." centred, with the previous Option 2's eight
     photos at its sides, floating in depth (src/drift.js, WebGL: they fly in on arrival, drift, blur
     and split colour as they come near; the title inverts over them, as in premotio's hero). The scroll
     throws them past the viewer, parts the title and a
     tilted wall of real photos rises, then the mission sentence lands beside it.
   B What is happening? The six situations as giant lines; the scroll steps through them, the photo,
     a short line and the link follow the active one (premotio "presets" list).
   C Courtrooms. Prisons. Military bases. Kitchen tables. One sentence that travels sideways, a photo
     between each place; each word inks in as it reaches the middle.
   D Impact: "Every number is a person." Four steps; the active figure rolls into place like an
     odometer, its face beside it.
   E Our departments: seven photo cards on a turning ring; the front one is named on the left.
   F Initiatives: three cards (premotio pricing cards).
   G Closing call: "Help someone not be (forgotten)." set as a staircase, with the three actions.
   Throughout, as in premotio: headings appear letter by letter in a random order as they scroll in, and
   dissolve the same way as they leave at the top; the giant sentence's letters arrive sunk and tilted
   and settle as they travel; the situation photos are revealed from the bottom up.
   Scenes A to E pin (position: sticky) while the scroll drives them: src/scene.js reads each one's
   progress and eases it (a lerp, like a smooth-scroll library, without taking over the scroll).
   Under reduced motion, or with no JS, nothing pins: every scene is a plain static layout.
   Styles: src/styles/home-scene.css (scoped to .page-s2). Radii follow the guide at /guia/. */
export const route = 'opcion-2/index.html';

const arrow = '<svg class="icon" aria-hidden="true"><use href="#i-arrow-right"/></svg>';

/* A: the wall. 30 real photos (news stories, help pages, impact), decorative; 8 × 6 tiles, the first 18 again to fill it */
const WALL = [
  'news/a-quest-to-visit-every-jewish-inmate-in-america-1.jpg', 'need-help/reentry-1.jpg', 'news/menorah-behind-bars.jpg',
  'impact/impact-staff.jpg', 'news/for-one-afternoon-they-were-just-dads-1.jpg', 'init-military.jpg',
  'news/the-shofar-in-the-ecuador-prison.jpg', 'need-help/loved-one-1.jpg', 'news/heroes-of-hope-gala.jpg',
  'news/two-little-girls.jpg', 'impact/impact-communities.jpg', 'news/first-person-meeting-a-lifer-in-prison-1.jpg',
  'need-help/religious-advocacy-1.jpg', 'news/yom-kippur-2017.jpg', 'init-432.jpg',
  'news/for-children-of-prisoners-summer-camp-helps-them-feel-just-like-everyone-else.jpg', 'impact/impact-1981.jpg', 'news/a-quest-to-visit-every-jewish-inmate-in-america-3.jpg',
  'need-help/international-2.jpg', 'news/military-chaplaincy-training-program-and-shabbaton.jpg', 'news/for-one-afternoon-they-were-just-dads-2.jpg',
  'story-2.jpg', 'news/the-smile-that-lit-up-a-room.jpg', 'need-help/family-explorer-angels.jpg',
  'news/a-quest-to-visit-every-jewish-inmate-in-america-4.jpg', 'impact/impact-countries.jpg', 'news/in-prison-but-not-alone-anymore.jpg',
  'need-help/just-arrested-2.jpg', 'news/project-tikvah-general-info.jpg', 'news/for-one-afternoon-they-were-just-dads.jpg',
];

/* A: the hero photos, the same eight as the previous Option 2's hero ("Gathering"), placed where it
   placed them: three down each side of the centred title, two below the buttons. src/drift.js lays
   them out (fractions of the screen) and floats them in depth. [image, x, y, tilt in degrees] */
const SEEDS = [
  ['impact/impact-1981.jpg', 0.145, 0.24, -4], ['need-help/reentry-1.jpg', 0.07, 0.52, 3], ['init-military.jpg', 0.145, 0.8, -2],
  ['impact/impact-staff.jpg', 0.85, 0.25, 4], ['need-help/loved-one-1.jpg', 0.93, 0.53, -3], ['impact/impact-communities.jpg', 0.85, 0.81, 2],
  ['need-help/religious-advocacy-1.jpg', 0.4, 0.87, -5], ['need-help/family-explorer-angels.jpg', 0.6, 0.84, 3],
].map(([img, x, y, turn]) => ({ img, x, y, turn }));

/* A: the stream behind them, every other photo of the wall, so no photo shows twice at once */
const POOL = WALL.filter((img) => !SEEDS.some((g) => g.img === img));

/* B: the six situations, with the picker's own short lines */
const SITS = [
  { slug: 'just-arrested', title: picker.arrest.title, line: 'The first hours and days, before trial.', img: 'need-help/just-arrested-2.jpg', pos: '50% 40%' },
  ...picker.rows.map((r) => ({ ...r })),
].map((s, i) => ({ ...s, ...[{}, { img: 'need-help/loved-one-2.jpg', pos: '50% 45%' }, { img: 'need-help/loved-one-1.jpg', pos: '50% 50%' },
  { img: 'need-help/reentry-1.jpg', pos: '50% 40%' }, { img: 'need-help/religious-advocacy-1.jpg', pos: '60% 30%' }, { img: 'need-help/international-1.jpg', pos: '50% 40%' }][i] }));

/* C: the places, each followed by a photo */
const PLACES = [
  { word: 'Courtrooms.', img: 'need-help/just-arrested-1.jpg', pos: '50% 40%' },
  { word: 'Prisons.', img: 'news/handcuffs-behind-my-fathers-back.jpg', pos: '34% 50%' },
  { word: 'Military bases.', img: 'news/military-chaplaincy-training-program-and-shabbaton.jpg', pos: '50% 55%' },
  { word: 'Kitchen tables.', img: 'story-2.jpg', pos: '50% 40%' },
];

/* D: an odometer. Each digit is a column 0–9 that rolls to its value; commas and "+" stay put */
const odometer = (s) => [...s].map((ch, k) => (/\d/.test(ch)
  ? `<span class="s2-odo__col" style="--v: ${ch}; --k: ${k}"><span>${'0123456789'.split('').map((d) => `<i>${d}</i>`).join('')}</span></span>`
  : `<span class="s2-odo__sym">${ch}</span>`)).join('');

/* Split text into masked characters for the entry roll (hero and closing words) */
const chars = (t) => [...t].map((c, i) => (c === ' ' ? ' ' : `<span class="s2-ch" style="--c: ${i}"><span>${c}</span></span>`)).join('');

export const render = () =>
  layout({
    title: '[Preview] Aleph Institute — No one alone. No one forgotten.',
    description: 'Alternative homepage layout for review. Not linked from the site.',
    bodyClass: 'page-s2',
    label: 'Home',
    current: '/',
    head: MOTION_HEAD,
    main: `
    <!-- A HERO + WALL -->
    <section class="s2-a" data-scene="a" aria-labelledby="s2-title">
      <div class="s2-a__stage">
        <div class="s2-a__wall" aria-hidden="true">
          <div class="s2-a__plane">
            ${[...WALL, ...WALL.slice(0, 18)].map((img, i) => `<img class="s2-a__tile" src="/img/${img}" alt="" width="320" height="400" sizes="240px" ${i < 12 ? '' : 'loading="lazy" '}/>`).join('\n            ')}
          </div>
        </div>
        <canvas class="s2-a__drift" data-drift aria-hidden="true" data-seeds='${JSON.stringify(SEEDS.map(({ x, y, turn }) => [x, y, turn]))}'></canvas>
        <div class="s2-a__seeds" aria-hidden="true">
          ${[...SEEDS.map((g) => g.img), ...POOL].map((img) => `<img src="/img/${img}" alt="" width="360" height="360" sizes="220px" />`).join('\n          ')}
        </div>
        <div class="s2-a__hero">
          <p class="s2-label s2-a__kicker">Since 1981 · Free and confidential</p>
          <h1 class="s2-a__title" id="s2-title" aria-label="No one alone. No one forgotten.">
            <span class="s2-a__l">${chars('No one alone.')}</span>
            <span class="s2-a__r">${chars('No one')} <span class="s2-paren">(${chars('forgotten')})</span></span>
          </h1>
          <div class="s2-a__cols">
            <div class="s2-a__actions">
              <a class="btn btn--call" href="/i-need-help/">Get help now ${chev}</a>
              <a class="btn btn--secondary" href="/i-want-to-help/">I want to help ${chev}</a>
            </div>
          </div>
          <button class="s2-a__pause" type="button" data-drift-toggle aria-pressed="false" aria-label="Pause the moving photos">Pause</button>
        </div>
        <div class="s2-a__veil" aria-hidden="true"></div>
        <div class="s2-a__copy">
          <h2 class="s2-label">Our mission</h2>
          <p class="s2-a__mission">For over 40 years, Aleph has been a constant presence in courtrooms, prisons, military bases and kitchen tables.</p>
          <a class="btn btn--primary" href="/about/our-story/">Read our story ${chev}</a>
        </div>
      </div>
    </section>

    <!-- B WHAT IS HAPPENING? -->
    <section class="s2-b" data-scene="b" style="--n: ${SITS.length}" aria-labelledby="s2-b-title">
      <div class="s2-b__stage">
        <h2 class="s2-label s2-b__label" id="s2-b-title">What is happening?</h2>
        <ol class="s2-b__list" role="list">
          ${SITS.map((s, i) => `<li class="s2-b__row${i === 0 ? ' is-on' : ''}"><a class="s2-b__item" href="/i-need-help/${s.slug}/" data-step="${i}"><span class="s2-b__arrow" aria-hidden="true">&rarr;</span><span class="s2-b__text">${s.title}</span></a></li>`).join('\n          ')}
        </ol>
        <div class="s2-b__media" aria-hidden="true">
          ${SITS.map((s, i) => `<img class="s2-b__photo${i === 0 ? ' is-on' : ''}" src="/img/${s.img}" alt="" loading="lazy" width="720" height="900" sizes="(max-width: 900px) 60vw, 30vw" style="--pos: ${s.pos}" />`).join('\n          ')}
        </div>
        <div class="s2-b__notes">
          ${SITS.map((s, i) => `<p class="s2-b__note${i === 0 ? ' is-on' : ''}"><span>${s.line}</span></p>`).join('\n          ')}
          <a class="s2-link s2-b__all" href="/i-need-help/">Not sure? Talk to us ${arrow}</a>
        </div>
      </div>
    </section>

    <!-- C THE PLACES, TRAVELLING SIDEWAYS -->
    <section class="s2-c" data-scene="c" aria-labelledby="s2-c-title">
      <div class="s2-c__stage">
        <p class="s2-label s2-c__label" aria-hidden="true">Where we show up</p>
        <h2 class="s2-c__line" id="s2-c-title">
          ${PLACES.map((p) => `<span class="s2-c__word">${p.word}</span> <img class="s2-c__photo" src="/img/${p.img}" alt="" loading="lazy" width="480" height="320" sizes="22vw" style="--pos: ${p.pos}" />`).join('\n          ')}
        </h2>
      </div>
    </section>

    <!-- D IMPACT, ROLLING FIGURES -->
    <section class="s2-d" data-scene="d" style="--n: ${IMPACT.length}" aria-labelledby="s2-d-title">
      <div class="s2-d__stage container">
        <div class="s2-d__head">
          <p class="s2-label">Impact</p>
          <h2 class="s2-d__title" id="s2-d-title" data-dissolve>Every number is a person.</h2>
        </div>
        <div class="s2-d__figure" aria-hidden="true">
          ${IMPACT.map((f, i) => `<div class="s2-d__fig${i === 0 ? ' is-on' : ''}">
            <img class="s2-d__face" src="/img/${f.img}" alt="" loading="lazy" width="160" height="160" sizes="96px" style="--pos: ${f.pos}" />
            <p class="s2-odo">${odometer(f.dd)}</p>
          </div>`).join('\n          ')}
        </div>
        <ol class="s2-d__steps" role="list">
          ${IMPACT.map((f, i) => `<li class="s2-d__step${i === 0 ? ' is-on' : ''}"><span class="s2-d__n" aria-hidden="true">0${i + 1}</span><span class="s2-d__val">${f.dd}</span> <span class="s2-d__dt">${f.dt}</span></li>`).join('\n          ')}
        </ol>
        <span class="s2-d__bar" aria-hidden="true"><span></span></span>
      </div>
    </section>

    <!-- E OUR DEPARTMENTS, A TURNING RING -->
    <section class="s2-e" data-scene="e" style="--n: ${DEPTS.length}" aria-labelledby="s2-e-title">
      <div class="s2-e__stage container">
        <div class="s2-e__head">
          <h2 class="s2-label" id="s2-e-title">Our departments</h2>
          <p class="s2-e__count" aria-hidden="true"><span data-ring-count>01</span> / 0${DEPTS.length}</p>
          <div class="s2-e__names" aria-hidden="true">
            ${DEPTS.map((d, i) => `<div class="s2-e__name${i === 0 ? ' is-on' : ''}"><p class="s2-e__title">${d.name}</p><p class="s2-e__desc">${d.desc}</p></div>`).join('\n            ')}
          </div>
        </div>
        <ul class="s2-e__ring" role="list">
          ${DEPTS.map((d, i) => `<li class="s2-e__card" style="--i: ${i}"><a href="${d.href}" data-step="${i}">
            <img src="/img/${d.img}" alt="" loading="lazy" width="480" height="600" sizes="(max-width: 900px) 46vw, 20vw" style="--pos: ${d.pos}" />
            <span class="s2-e__card-name">${d.name}</span>
            <span class="visually-hidden">: ${d.desc}</span>
          </a></li>`).join('\n          ')}
        </ul>
      </div>
    </section>

    <!-- F INITIATIVES -->
    <section class="s2-f" aria-labelledby="s2-f-title">
      <div class="container">
        <div class="s2-f__head">
          <h2 class="s2-f__title" id="s2-f-title" data-dissolve>Our initiatives</h2>
          <p class="s2-f__sub" data-dissolve>Focused care. Shared purpose.</p>
        </div>
        <ul class="s2-f__cards" role="list" data-in-group="110">
          ${INITIATIVES.map((c) => `<li class="s2-f__card" data-in="card">
            <span class="s2-f__media"><span class="m-cur"><span class="m-cur__in"><img src="/img/${c.img}" alt="${c.alt}" loading="lazy" width="720" height="540" sizes="(max-width: 900px) 90vw, 30vw" style="--pos: ${c.pos}" /></span></span></span>
            <p class="s2-f__kicker">${c.cells[0]}</p>
            <h3 class="s2-f__name">${c.title}</h3>
            <p class="s2-f__text">${c.lead} ${c.rest}</p>
            ${c.href ? `<a class="btn btn--secondary btn--sm" href="${c.href}" target="_blank" rel="noopener">${c.cta} ${chev}<span class="visually-hidden"> (opens in a new tab)</span></a>` : '<p class="s2-f__soon">Launching soon</p>'}
          </li>`).join('\n          ')}
        </ul>
      </div>
    </section>

    <!-- G CLOSING CALL -->
    <section class="s2-g" aria-labelledby="s2-g-title">
      <div class="container s2-g__inner">
        <h2 class="s2-g__title" id="s2-g-title" aria-label="Help someone not be forgotten." data-dissolve><span class="s2-g__l1">${chars('Help someone')}</span> <span class="s2-g__l2">${chars('not be')} <span class="s2-paren">(${chars('forgotten')})</span></span></h2>
        <p class="s2-g__sub" data-in="up">Every gift reaches someone who is waiting.</p>
        <div class="s2-g__actions" data-in-group="90">
          <a class="btn btn--primary" href="/give/" data-in="up">Donate ${chev}</a>
          <a class="btn btn--secondary" href="/i-want-to-help/volunteer/" data-in="up">Volunteer ${chev}</a>
          <a class="btn btn--call" href="/i-need-help/" data-in="up">Get help now ${chev}</a>
        </div>
      </div>
    </section>
`,
  });
