import { layout, chev, PHONE, TEL } from '../layout.js';
import { HOURS } from '../content/need-help.js';
import { latest, fmtDate } from './news.js';
import { DEPTS, INITIATIVES, IMPACT } from './home.js';

/* ALTERNATIVE HOME "Option 3" (/opcion-3/, Dec 2026): "Almanac". Same brand tokens and content as
   the live home, in an editorial almanac layout: asymmetric 7/5 and 5/7 grids, hairline rules,
   mono labels, lots of paper. Dense and useful at the top, slower and narrative in the middle.
   1 Hero: a typographic statement beside a "help desk" column (phone, hours, three direct ways in)
      and a thin strip of portraits. No full-bleed photo, no scattered photos.
   2 Bento "What Aleph does": programs, figures and the founding principle in one uneven grid.
   3 One family's path: a sticky stage on the left, five steps scrolling on the right, a coral
      progress line; each step names the program that helps at that moment (main.js, data-journey).
   4 Ledger: the figures as an annual-report table with counters, then initiatives as text-led cards.
   5 Newsroom as a list of headlines, then a navy band: get help or give.
   Copy for the journey steps and bento tiles is written from the program descriptions already on the
   site (no invented people or quotes); Aleph to review. Styles: src/styles/home-v3.css (.page-v3). */
export const route = 'opcion-3/index.html';

const arrow = '<svg class="icon" aria-hidden="true"><use href="#i-arrow-right"/></svg>';
const D = Object.fromEntries(DEPTS.map((d) => [d.name, d]));
const img = (src, pos, w, h, sizes, alt = '') =>
  `<img src="/img/${src}" alt="${alt}" loading="lazy" width="${w}" height="${h}" sizes="${sizes}" style="--pos: ${pos}" />`;

/* 1 Hero portraits: people Aleph walks with (photos from the site's library) */
const FACES = [
  ['impact/impact-1981.jpg', '62% 38%'],
  ['need-help/reentry-1.jpg', '50% 40%'],
  ['init-military.jpg', '50% 12%'],
  ['impact/impact-staff.jpg', '62% 48%'],
  ['want-to-help/volunteer-1.jpg', '50% 40%'],
];
const WAYS_IN = [
  { label: 'Someone was just arrested', href: '/i-need-help/just-arrested/' },
  { label: 'A loved one is in prison', href: '/i-need-help/loved-one/' },
  { label: 'Coming home from prison', href: '/i-need-help/reentry/' },
];

/* 3 One family's path: the moments a family meets, and who at Aleph helps then */
const PATH = [
  { stage: 'The arrest', text: 'The first hours are the hardest. A person at Aleph listens, explains what happens next and finds the right help, free and confidential.', program: 'I Need Help', href: '/i-need-help/just-arrested/', img: 'need-help/just-arrested-1.jpg', pos: '50% 50%' },
  { stage: 'In court', text: D['Alternative Sentencing'].desc, program: 'Alternative Sentencing', href: D['Alternative Sentencing'].href, img: D['Alternative Sentencing'].img, pos: D['Alternative Sentencing'].pos },
  { stage: 'Inside', text: D['Prison Programs'].desc, program: 'Prison Programs', href: D['Prison Programs'].href, img: 'impact/impact-staff.jpg', pos: '62% 48%' },
  { stage: 'At home', text: D['Family Services'].desc, program: 'Family Services', href: D['Family Services'].href, img: D['Family Services'].img, pos: D['Family Services'].pos },
  { stage: 'Coming home', text: D['Reentry Services'].desc, program: 'Reentry Services', href: D['Reentry Services'].href, img: D['Reentry Services'].img, pos: D['Reentry Services'].pos },
];

export const render = () =>
  layout({
    title: '[Preview] Aleph Institute — No one alone. No one forgotten.',
    description: 'Alternative homepage layout for review. Not linked from the site.',
    bodyClass: 'page-v3',
    label: 'Home',
    current: '/',
    main: `
    <!-- 1 HERO: statement + help desk -->
    <section class="v3-hero" aria-labelledby="hero-title">
      <div class="container v3-hero__grid">
        <div class="v3-hero__statement">
          <p class="v3-label">Aleph Institute · Since 1981</p>
          <h1 class="v3-hero__title" id="hero-title">No one alone.<span class="v3-hero__title-2">No one forgotten.</span></h1>
          <p class="v3-hero__lede">Aleph provides free support to people in prison, in the military, in crisis, and to their families, regardless of background or faith.</p>
          <a class="v3-textlink" href="/give/">I want to help ${arrow}</a>
        </div>
        <aside class="v3-desk" aria-labelledby="desk-title">
          <p class="v3-label v3-desk__label"><span class="v3-dot" aria-hidden="true"></span> Help desk · free and confidential</p>
          <h2 class="v3-desk__title" id="desk-title">Talk to a person now</h2>
          <a class="v3-desk__phone" href="${TEL}">${PHONE}</a>
          <p class="v3-desk__hours">${HOURS}</p>
          <ul class="v3-desk__ways" role="list">
            ${WAYS_IN.map((w) => `<li><a href="${w.href}">${w.label} ${arrow}</a></li>`).join('\n            ')}
          </ul>
          <div class="v3-desk__actions">
            <a class="btn btn--call" href="/i-need-help/">Get help now ${chev}</a>
            <a class="v3-textlink" href="/i-need-help/callback/">Request a callback</a>
          </div>
        </aside>
        <div class="v3-faces">
          <ul class="v3-faces__row" role="list" aria-hidden="true">
            ${FACES.map(([src, pos]) => `<li>${img(src, pos, 240, 240, '96px')}</li>`).join('')}
          </ul>
          <p class="v3-faces__caption"><strong>30,000+</strong> people served since our founding</p>
        </div>
      </div>
    </section>

    <!-- 2 BENTO: what Aleph does (programs, figures and the principle in one grid) -->
    <section class="v3-section v3-bento-wrap" aria-labelledby="bento-title">
      <div class="container">
        <header class="v3-head">
          <p class="v3-label">01 · What Aleph does</p>
          <h2 class="v3-title" id="bento-title">Wherever someone is facing a hard moment, we go there.</h2>
        </header>
        <ul class="v3-bento" role="list">
          <li class="v3-tile v3-tile--photo reveal">
            <a href="${D['Prison Programs'].href}">
              ${img('impact/impact-staff.jpg', '62% 48%', 1200, 900, '(max-width: 900px) 92vw, 50vw', D['Prison Programs'].alt)}
              <span class="v3-tile__cap"><span class="v3-label">Inside prisons</span><span class="v3-tile__name">Prison Programs</span><span class="v3-tile__desc">${D['Prison Programs'].desc}</span></span>
            </a>
          </li>
          <li class="v3-tile v3-tile--stat v3-tile--navy reveal">
            <span class="v3-tile__num">1981</span>
            <span class="v3-tile__desc">the year Aleph began standing beside families in crisis</span>
          </li>
          <li class="v3-tile v3-tile--program v3-tile--tall reveal">
            <a href="${D['Alternative Sentencing'].href}">
              <span class="v3-tile__thumb">${img(D['Alternative Sentencing'].img, D['Alternative Sentencing'].pos, 600, 600, '(max-width: 900px) 45vw, 16vw')}</span>
              <span class="v3-label">In court</span>
              <span class="v3-tile__name">Alternative Sentencing</span>
              <span class="v3-tile__desc">${D['Alternative Sentencing'].desc}</span>
              <span class="v3-tile__go">${arrow}</span>
            </a>
          </li>
          <li class="v3-tile v3-tile--stat v3-tile--sage reveal">
            <span class="v3-tile__num">${DEPTS.length}</span>
            <span class="v3-tile__desc">programs, one phone number</span>
          </li>
          <li class="v3-tile v3-tile--program reveal">
            <a href="${D['Family Services'].href}">
              <span class="v3-label">At home</span>
              <span class="v3-tile__name">Family Services</span>
              <span class="v3-tile__go">${arrow}</span>
            </a>
          </li>
          <li class="v3-tile v3-tile--quote reveal">
            <p class="v3-label">Our founding principle</p>
            <p class="v3-tile__quote">No Jew should have to face a difficult moment alone.</p>
            <a class="v3-textlink v3-textlink--inverse" href="/about/our-story/">Read our story ${arrow}</a>
          </li>
          <li class="v3-tile v3-tile--program reveal">
            <a href="${D['Reentry Services'].href}">
              <span class="v3-label">Coming home</span>
              <span class="v3-tile__name">Reentry Services</span>
              <span class="v3-tile__go">${arrow}</span>
            </a>
          </li>
          <li class="v3-tile v3-tile--stat v3-tile--line reveal">
            <span class="v3-tile__num">40+</span>
            <span class="v3-tile__desc">countries reached</span>
          </li>
          <li class="v3-tile v3-tile--all reveal">
            <a href="/programs/"><span class="v3-tile__name">All ${DEPTS.length} programs</span><span class="v3-tile__go">${arrow}</span></a>
          </li>
        </ul>
      </div>
    </section>

    <!-- 3 ONE FAMILY'S PATH: sticky stage + scrolling steps -->
    <section class="v3-section v3-path" data-journey data-progress="through" aria-labelledby="path-title">
      <div class="container v3-path__grid">
        <div class="v3-path__stage">
          <p class="v3-label">02 · One family’s path</p>
          <h2 class="v3-title" id="path-title">From the first phone call to coming home.</h2>
          <p class="v3-path__now" aria-hidden="true"><span class="v3-path__n" data-journey-n>01</span><span class="v3-path__name" data-journey-name>${PATH[0].stage}</span></p>
          <ol class="v3-path__bar" data-journey-bar role="list" aria-hidden="true">${PATH.map((_, i) => `<li${i === 0 ? ' class="is-active"' : ''}></li>`).join('')}</ol>
        </div>
        <ol class="v3-path__steps" role="list">
          ${PATH.map((s, i) => `<li class="v3-step${i === 0 ? ' is-active' : ''}" data-step="${i}" data-stage="${s.stage}">
            <span class="v3-step__media">${img(s.img, s.pos, 900, 600, '(max-width: 900px) 92vw, 46vw')}</span>
            <p class="v3-label">Step ${String(i + 1).padStart(2, '0')} · ${s.stage}</p>
            <p class="v3-step__text">${s.text}</p>
            <a class="v3-step__link" href="${s.href}"><span class="v3-step__how">How Aleph helps</span> ${s.program} ${arrow}</a>
          </li>`).join('\n          ')}
        </ol>
      </div>
    </section>

    <!-- 4 LEDGER: the figures as an annual-report table, then initiatives as text-led cards -->
    <section class="v3-section v3-ledger-wrap" aria-labelledby="ledger-title">
      <div class="container">
        <header class="v3-head v3-head--split">
          <p class="v3-label">03 · By the numbers</p>
          <h2 class="v3-title" id="ledger-title">Forty-five years, counted in people.</h2>
        </header>
        <dl class="v3-ledger">
          ${IMPACT.map((r, i) => `<div class="v3-ledger__row reveal">
            <span class="v3-ledger__i" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
            <dt>${r.dt}</dt>
            <dd ${r.attrs}>${r.dd}</dd>
          </div>`).join('\n          ')}
        </dl>
        <div class="v3-inits">
          <p class="v3-label v3-inits__label">Initiatives</p>
          <ul class="v3-inits__list" role="list">
            ${INITIATIVES.map((x) => `<li class="v3-init reveal">
              <span class="v3-init__thumb">${img(x.img, x.pos, 400, 400, '120px')}</span>
              <p class="v3-label">${x.cells[0]}</p>
              <h3 class="v3-init__title">${x.title}</h3>
              <p class="v3-init__text">${x.lead} ${x.rest}</p>
              ${x.href ? `<a class="v3-textlink" href="${x.href}">${x.cta}<span class="visually-hidden"> about ${x.title}</span> ${arrow}</a>` : '<p class="v3-init__soon">Launching soon</p>'}
            </li>`).join('\n            ')}
          </ul>
        </div>
      </div>
    </section>

    <!-- 5 NEWSROOM: headlines, then the navy band -->
    <section class="v3-section v3-news" aria-labelledby="news-title">
      <div class="container v3-news__grid">
        <header class="v3-news__head">
          <p class="v3-label">04 · Newsroom</p>
          <h2 class="v3-title" id="news-title">Latest from Aleph</h2>
          <a class="v3-textlink" href="/news/">All stories ${arrow}</a>
        </header>
        <ul class="v3-news__list" role="list">
          ${latest(4).map((p) => `<li><a class="v3-headline" href="/news/${p.slug}/">
            <time class="v3-headline__date" datetime="${p.date}">${fmtDate(p.date)}</time>
            <span class="v3-headline__title">${p.title}</span>
            <span class="v3-headline__go" aria-hidden="true">${arrow}</span>
          </a></li>`).join('\n          ')}
        </ul>
      </div>
    </section>

    <section class="v3-band on-dark" aria-label="Get help or give">
      <div class="container v3-band__grid">
        <div class="v3-band__col">
          <p class="v3-label">Need help?</p>
          <p class="v3-band__title">Talk to a person at Aleph. It is free and confidential.</p>
          <div class="v3-band__actions">
            <a class="btn btn--primary" href="${TEL}">Call ${PHONE}</a>
            <a class="btn btn--secondary" href="/i-need-help/">Get help ${chev}</a>
          </div>
        </div>
        <div class="v3-band__col">
          <p class="v3-label">Want to help?</p>
          <p class="v3-band__title">Give, volunteer, or support a program.</p>
          <div class="v3-band__actions">
            <a class="btn btn--primary" href="/give/">Give ${chev}</a>
            <a class="btn btn--secondary" href="/i-want-to-help/">Other ways to help ${chev}</a>
          </div>
        </div>
      </div>
    </section>
`,
  });
