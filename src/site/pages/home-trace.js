import { MOTION_HEAD } from '../motion-head.js';
import { layout, chev, PHONE, TEL } from '../layout.js';
import { picker, situations } from '../content/need-help.js';
import { DEPTS, INITIATIVES, IMPACT } from './home.js';

/* ALTERNATIVE HOME "Option 3" (/opcion-3/, Dec 8, 2026): "Trazo" (tracing). Built from the references
   saved in the Mobbin collection "Aleph Help": Daylight (a centred serif title, a lined grid), Coda (mono pill labels hung on a dashed line, a figure shown one at a time on an arc, pill
   tabs, colour cards), Humble (steps set as a staircase) and illoca (graph paper, a two-tone blue and
   paper palette, the letter that slides out of its envelope, and the drawn scene).
   1 Hero "Arco" (Coda's dark field and concentric arches, Humble's words-left, picture-right): the
     home's photo in an arch window ringed by thin arches. On load the arches draw and the window
     rises; pinned, the scroll opens the window until the photo fills the screen (src/trace.js).
   2 Trazo, the signature scene (illoca): pinned; four real photos of the places Aleph shows up are
     drawn as blue lines on tracing paper, then filled in flat two-tone, as the camera pushes in
     (src/trace.js, WebGL). The place's name changes beside the frame.
   3 The promise (Coda "The facts"): three cards, the help page's own lines.
   4 Impact (Coda): one figure at a time on a dashed arc, pinned, with a counter and dots.
   5 What happens when you call (Humble roadmap): three steps rising as a staircase, then the phone.
   6 Departments (Coda pill tabs): on wide screens, pinned, the scroll slides the seven panels
     sideways and the bar marks the one in view; on phones and under reduced motion, tabs.
   7 Initiatives (Humble folder cards): a sticky index beside three folders that stack as the page
     scrolls, each with "Who it is for" and "How Aleph helps" (labels mine, Aleph to review).
   8 The letter (illoca "An open letter"): on a navy band, Aleph's mission rises out of an envelope,
     then the three actions.
   Copy: everything is the site's own, except the headings "Where we show up" and "What happens when
   you call", written for this layout (Aleph to review). Under reduced motion, without WebGL or
   without JS, nothing pins: the scene shows the four photos in two tones and every list is static.
   Styles: src/styles/home-trace.css (scoped to .page-t3). */
export const route = 'opcion-3/index.html';

const arrow = '<svg class="icon" aria-hidden="true"><use href="#i-arrow-right"/></svg>';
const phone = '<svg class="icon" aria-hidden="true"><use href="#i-phone"/></svg>';

/* 2: the places, each with a real photo; the photo is drawn and filled by src/trace.js. wc: on the
   homepage (page-t3-story) the photo turns into its watercolour instead (the approved pictures, as
   supplied); map: where the photo sits on the watercolour, "ax ay bx by" (watercolour uv = b + photo uv * a),
   measured by matching the two pictures */
const PLACES = [
  { word: 'Courtrooms.', img: 'news/nearly-200-judges-prosecutors-lawyers-and-practitioners-attend-alephs-alternative-sentencing-summit-at-georgetown.jpg', w: 800, h: 600, wc: { img: 'watercolor/courtrooms.webp', w: 1448, h: 1086, map: '1 1 0 0' } },
  { word: 'Prisons.', img: 'news/handcuffs-behind-my-fathers-back.jpg', w: 1600, h: 1131, wc: { img: 'watercolor/prisons.webp', w: 1448, h: 1086, map: '1.025 0.9667 -0.0063 0.0167' } },
  { word: 'Military bases.', img: 'news/military-chaplaincy-training-program-and-shabbaton.jpg', w: 1600, h: 1068, wc: { img: 'watercolor/military-bases.webp', w: 1536, h: 1024, map: '1.1 1.0935 -0.0563 -0.0748' } },
  { word: 'Kitchen tables.', img: 'story-2.jpg', w: 706, h: 1052, wc: { img: 'watercolor/kitchen-tables.webp', w: 1463, h: 1075, map: '0.95 1.9153 0.0312 -0.4407' } },
];

/* 3: the help page's promises (the one still waiting for Aleph's wording stays out) */
const PROMISES = picker.promises.filter(([, text]) => !text.includes('['));

/* 5: the help page's own three steps, for a family */
const STEPS = situations.find((s) => s.call && !s.call.some(([, t]) => t.includes('['))).call;

/* A sheet of graph paper with a folder tab (illoca): src/trace.js draws its photo in lines, then fills
   it in two tones, as it comes into view. Without WebGL or with reduced motion, the photo shows in two
   tones (CSS). fig: the figure number, continuing the drawn scene's 01–04 */
/* the departments' watercolours (the approved pictures, as supplied), for the homepage: the sheet turns
   from the photo into its watercolour (src/trace.js). map: where the photo sits on the watercolour,
   "ax ay bx by" (watercolour uv = b + photo uv * a), measured by matching the two pictures; focus: where the
   sheet's crop centres on the watercolour (x y, 0–1), so the faces stay in the frame */
const DEPT_WC = {
  'Alternative Sentencing': { img: 'alternative-sentencing', w: 1254, h: 1254, map: '1.075 1.0188 -0.0437 -0.0187', focus: '0.5 0.4' },
  'Advocacy Services': { img: 'advocacy-services', w: 1024, h: 1536, map: '0.9688 0.9792 0.0063 0.0042', focus: '0.5 0.32' },
  'Prison Programs': { img: 'prison-programs', w: 1086, h: 1448, map: '1.1625 1.3099 -0.075 -0.1972', focus: '0.5 0.32' },
  'Reentry Services': { img: 'reentry-services', w: 1024, h: 1536, map: '0.9938 1.0083 0.0063 -0.0083', focus: '0.5 0.36' },
  'Family Services': { img: 'family-services', w: 1024, h: 1536, map: '0.9938 1.0042 0 -0.0042', focus: '0.5 0.45' },
  'International Advocacy': { img: 'international-advocacy', w: 1024, h: 1536, map: '1.2688 0.8 -0.1437 0.0417', focus: '0.5 0.27' },
  'The Angel Program': { img: 'the-angel-program', w: 2000, h: 667, map: '1.025 0.9057 -0.0125 0.0189', focus: '0.55 0.5' },
};
const wcImg = (wc) => (wc ? `<img class="t3-sheet__wc" src="/img/watercolor/departments/${wc.img}.webp" alt="" loading="lazy" width="${wc.w}" height="${wc.h}" data-map="${wc.map}" data-focus="${wc.focus}" style="object-position: ${wc.focus.split(' ').map((v) => `${v * 100}%`).join(' ')}" data-no-picture />` : '');

const sheet = ({ img, alt = '', fig, name, w = 960, h = 640, sizes, cls = '', wc = null }) => `<figure class="t3-sheet ${cls}" data-sheet>
              ${name ? `<span class="t3-sheet__tab" aria-hidden="true">Fig. ${String(fig).padStart(2, '0')} — ${name}</span>` : ''}
              <span class="t3-sheet__paper"><img src="/img/${img}" alt="${alt}" loading="lazy" width="${w}" height="${h}" sizes="${sizes}" />${wcImg(wc)}<canvas aria-hidden="true"></canvas></span>
              ${name ? '<span class="t3-sheet__xy" data-sheet-xy aria-hidden="true"></span>' : ''}
            </figure>`;

/* A mono pill hung on a dashed line (Coda) */
export const pill = (text, cls = '') => `<p class="t3-pill ${cls}"><span>${text}</span></p>`;

const HERO = `
    <!-- 1 HERO "ARCO" (Coda, Humble): the photo in an arch window that opens to the full screen -->
    <section class="t3-arc" data-t3-arc aria-labelledby="t3-title">
      <div class="t3-arc__stage">
        <svg class="t3-arc__lines" aria-hidden="true" data-arc-lines></svg>
        <div class="t3-arc__text" data-arc-text>
          ${pill('Since 1981 · Free and confidential', 't3-pill--light')}
          <h1 class="t3-arc__title" id="t3-title"><span>No one alone.</span> <span class="t3-arc__soft">No one forgotten.</span></h1>
          <p class="t3-arc__lede">Aleph cares for people who are cut off from their communities: in prison, in the military, and in crisis. And for the families who wait for them at home.</p>
          <div class="t3-arc__actions">
            <a class="btn t3-btn-light" href="/i-need-help/">Get help now ${chev}</a>
            <a class="btn t3-btn-ghost" href="/i-want-to-help/">I want to help ${chev}</a>
          </div>
        </div>
        <div class="t3-arc__slot" data-arc-slot>
          <img class="t3-arc__img" data-arc-img src="/img/hero.jpg" alt="A father kneels to hold his young son close in a stone courtyard at golden hour, both wearing kippot" width="2880" height="1920" fetchpriority="high" sizes="100vw" />
        </div>
      </div>
    </section>
`;

/* hero: the markup of section 1; cls: extra body classes; meta: title and description (the previews say
   they are previews; the homepage, home-trace-story.js, passes the home's own). /opcion-3/hero-3d/
   (home-trace-3d.js) passes its own hero */
const PREVIEW = {
  title: '[Preview] Aleph Institute — No one alone. No one forgotten.',
  description: 'Alternative homepage layout for review. Not linked from the site.',
};
export const renderWith = (hero = HERO, cls = '', meta = PREVIEW) =>
  layout({
    title: meta.title,
    description: meta.description,
    bodyClass: `page-t3${cls}`,
    label: 'Home',
    current: '/',
    head: MOTION_HEAD,
    main: `
${hero}
    <!-- 2 TRAZO: the places, drawn -->
    <section class="t3-trace" data-t3-trace style="--n: ${PLACES.length}" aria-labelledby="t3-trace-title">
      <div class="t3-trace__stage">
        <div class="t3-trace__text">
          ${pill('Where we show up')}
          <h2 class="t3-trace__places" id="t3-trace-title">
            ${PLACES.map((p, i) => `<span class="t3-trace__place${i === 0 ? ' is-on' : ''}">${p.word}</span>`).join('\n            ')}
          </h2>
          <p class="t3-trace__mission">For over 40 years, Aleph has been a constant presence in courtrooms, prisons, military bases and kitchen tables.</p>
          <a class="t3-link" href="/about/our-story/">Read our story ${arrow}</a>
          <p class="t3-trace__count" aria-hidden="true"><span data-trace-count>01</span> / 0${PLACES.length}</p>
        </div>
        <figure class="t3-trace__frame" aria-hidden="true">
          <span class="t3-trace__tab">Fig. <span data-trace-fig>01</span> — <span data-trace-name>${PLACES[0].word.replace('.', '')}</span></span>
          <div class="t3-trace__sheet">
            <canvas class="t3-trace__canvas" data-trace></canvas>
            <div class="t3-trace__imgs">
              ${PLACES.map((p) => `<span class="t3-trace__ph"><img src="/img/${p.img}" alt="" loading="lazy" width="${p.w}" height="${p.h}" sizes="(max-width: 900px) 90vw, 55vw" />${p.wc ? `<img class="t3-trace__wc" src="/img/${p.wc.img}" alt="" loading="lazy" width="${p.wc.w}" height="${p.wc.h}" data-map="${p.wc.map}" data-no-picture />` : ''}</span>`).join('\n              ')}
            </div>
          </div>
          <span class="t3-trace__xy" data-trace-xy>X 0.00 · Y 0.00</span>
        </figure>
      </div>
    </section>

    <!-- 3 THE PROMISE -->
    <section class="t3-facts" aria-labelledby="t3-facts-title">
      <div class="container">
        <div class="t3-head" data-in-group="90">
          ${pill('Our promise')}
          <h2 class="t3-h2" id="t3-facts-title" data-in="up">Free and confidential. <span class="t3-soft">For anyone.</span></h2>
        </div>
        <ul class="t3-facts__cards" role="list" data-in-group="110">
          ${PROMISES.map(([title, text], i) => `<li class="t3-fact" data-in="up"><span class="t3-badge" aria-hidden="true">0${i + 1}</span><p class="t3-fact__title">${title}</p><p class="t3-fact__text">${text}</p></li>`).join('\n          ')}
        </ul>
      </div>
    </section>

    <!-- 4 IMPACT, ONE FIGURE AT A TIME -->
    <section class="t3-stats" data-t3-stats style="--n: ${IMPACT.length}" aria-labelledby="t3-stats-title">
      <div class="t3-stats__stage">
        ${pill('Every number is a person', 't3-stats__pill')}
        <h2 class="visually-hidden" id="t3-stats-title">Impact</h2>
        <p class="t3-stats__count" aria-hidden="true"><span data-stats-count>01</span> / 0${IMPACT.length}</p>
        <svg class="t3-stats__arc" viewBox="0 0 1000 420" preserveAspectRatio="none" aria-hidden="true"><path d="M20 420 C 120 40, 880 40, 980 420" /></svg>
        <dl class="t3-stats__list">
          ${IMPACT.map((f, i) => `<div class="t3-stat${i === 0 ? ' is-on' : ''}"><dt>${f.dt}</dt><dd><span class="t3-stat__num">${f.dd}</span></dd></div>`).join('\n          ')}
        </dl>
        <ol class="t3-stats__dots" aria-hidden="true">${IMPACT.map((_, i) => `<li${i === 0 ? ' class="is-on"' : ''}></li>`).join('')}</ol>
      </div>
    </section>

    <!-- 5 WHAT HAPPENS WHEN YOU CALL -->
    <section class="t3-call" aria-labelledby="t3-call-title">
      <div class="container">
        <div class="t3-head" data-in-group="90">
          ${pill('Talk to us')}
          <h2 class="t3-h2" id="t3-call-title" data-in="up">What happens <span class="t3-soft">when you call</span></h2>
        </div>
        <svg class="t3-ink-defs" width="0" height="0" aria-hidden="true" focusable="false"><filter id="t3-ink-edge" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="4" seed="7" /><feDisplacementMap in="SourceGraphic" scale="26" xChannelSelector="R" yChannelSelector="G" /></filter><filter id="t3-ink-line" x="-300%" y="-5%" width="700%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.06 0.012" numOctaves="2" seed="3" /><feDisplacementMap in="SourceGraphic" scale="5" xChannelSelector="R" yChannelSelector="G" /></filter></svg>
        <ol class="t3-stairs" role="list" data-in-group="140">
          <li class="t3-stairs__rail" aria-hidden="true" role="presentation"><span class="t3-stairs__ink"></span></li>
          ${STEPS.map(([title, text], i) => `<li class="t3-stair" data-in="up" style="--i: ${i}"><span class="t3-stair__rule" aria-hidden="true"></span><span class="t3-stair__node" aria-hidden="true">${i + 1}</span><span class="t3-stair__n">Step ${i + 1}</span><p class="t3-stair__title">${title}</p><p class="t3-stair__text">${text}</p></li>`).join('\n          ')}
          <li class="t3-stair t3-stair--call" data-in="up" style="--i: ${STEPS.length}"><span class="t3-stair__ink" aria-hidden="true"></span><span class="t3-stair__n">Free and confidential</span><p class="t3-stair__title">Call us</p><a class="btn t3-btn-light" href="${TEL}">${phone} ${PHONE}</a><a class="t3-link t3-link--light" href="/i-need-help/">${picker.title} ${arrow}</a></li>
        </ol>
      </div>
    </section>

    <!-- 6 DEPARTMENTS, PILL TABS -->
    <section class="t3-depts" data-t3-tabs style="--n: ${DEPTS.length}" aria-labelledby="t3-depts-title">
      <div class="container">
        <div class="t3-head">
          ${pill('Our departments')}
          <h2 class="t3-h2" id="t3-depts-title">Seven ways <span class="t3-soft">we stand beside people</span></h2>
        </div>
        <div class="t3-tabs" role="tablist" aria-label="Departments" hidden>
          ${DEPTS.map((d, i) => `<button class="t3-tab" type="button" role="tab" id="t3-tab-${i}" aria-controls="t3-panel-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${d.name}</button>`).join('\n          ')}
        </div>
        <div class="t3-panels">
          ${DEPTS.map((d, i) => `<article class="t3-panel" id="t3-panel-${i}" role="tabpanel" aria-labelledby="t3-tab-${i}">
            ${sheet({ img: d.img, alt: d.alt, fig: 5 + i, name: d.name, sizes: '(max-width: 900px) 90vw, 50vw', cls: 't3-panel__sheet', wc: DEPT_WC[d.name] })}
            <div class="t3-panel__text">
              <span class="t3-panel__n">0${i + 1} / 0${DEPTS.length}</span>
              <h3 class="t3-panel__name">${d.name}</h3>
              <p class="t3-panel__desc">${d.desc}</p>
              <a class="btn btn--secondary btn--sm" href="${d.href}">Learn more ${chev}<span class="visually-hidden"> about ${d.name}</span></a>
            </div>
          </article>`).join('\n          ')}
        </div>
      </div>
    </section>

    <!-- 7 INITIATIVES, FOLDERS THAT STACK (Humble) -->
    <section class="t3-ib" data-t3-ib style="--n: ${INITIATIVES.length}" aria-labelledby="t3-ib-title">
      <div class="container t3-ib__grid">
        <div class="t3-ib__side">
          ${pill('Our initiatives')}
          <h2 class="t3-ib__title" id="t3-ib-title">Focused care. <span class="t3-soft">Shared purpose.</span></h2>
          <ol class="t3-ib__index" role="list">
            ${INITIATIVES.map((c, i) => `<li${i === 0 ? ' class="is-on"' : ''}><a href="#t3-ib-${i + 1}"><span>${String(i + 1).padStart(2, '0')}</span> ${c.title}</a></li>`).join('\n            ')}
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
              ${c.href ? `<a class="t3-ib__go" href="${c.href}" target="_blank" rel="noopener">${c.cta} ${arrow}<span class="visually-hidden"> about ${c.title} (opens in a new tab)</span></a>` : '<p class="t3-ib__go is-soon">Launching soon</p>'}
            </div>
          </article>`).join('\n          ')}
        </div>
      </div>
    </section>

    <!-- 8 THE LETTER -->
    <section class="t3-letter" data-t3-letter aria-labelledby="t3-letter-title">
      <div class="t3-letter__stage">
        <div class="t3-letter__head">
          ${pill('Since 1981', 't3-pill--light')}
          <h2 class="t3-letter__title" id="t3-letter-title">Our mission</h2>
        </div>
        <div class="t3-letter__scene">
          <div class="t3-env t3-env--back" aria-hidden="true"></div>
          <div class="t3-paper" data-letter-paper>
            <p>Aleph addresses the religious, educational and spiritual needs of people isolated from their community, advocates for their civil and religious rights, and supports the families left to fend for themselves at home.</p>
            <p>We are committed to criminal justice reform and to reducing recidivism, through prevention education, faith-based rehabilitation, reentry assistance, alternative sentencing guidance, and policy research.</p>
            <p class="t3-paper__sign">Aleph Institute</p>
          </div>
          <div class="t3-env t3-env--front" aria-hidden="true"></div>
        </div>
        <div class="t3-letter__actions">
          <a class="btn btn--donate" href="/give/">Donate ${chev}</a>
          <a class="btn t3-btn-ghost" href="/i-want-to-help/volunteer/">Volunteer ${chev}</a>
          <a class="btn t3-btn-light" href="/i-need-help/">Get help now ${chev}</a>
        </div>
      </div>
    </section>
`,
  });

export const render = () => renderWith();
