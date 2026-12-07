import { layout, chev, PHONE, TEL } from '../layout.js';
import { HOURS } from '../content/need-help.js';
import { latest, newsRow } from './news.js';

export const route = 'index.html';

/* Hero footage (optional). Leave empty to use the photo push-in. To switch to a Mercury-style
   scroll-scrubbed video, drop the files in public/video/ and set the paths: a 5–8 s continuous
   forward camera move, encoded all-intra so scrubbing is smooth, e.g.
   ffmpeg -i in.mov -an -vf scale=1920:-2 -c:v libx264 -preset slow -crf 24 -g 1 -pix_fmt yuv420p -movflags +faststart hero-lg.mp4
   (and the same at scale=960:-2 for hero-sm.mp4, used up to 720 px wide). */
const HERO_VIDEO = { lg: '', sm: '' };

/* Split a phrase into word spans for the scroll "reading" highlight (Mission) */
const words = (text) => text.split(' ').map((w) => `<span class="w">${w}</span>`).join(' ');
/* Start: the three journeys */
export const START = [
  { title: 'I Need Help', desc: 'Find support for your situation, every request is handled with care and confidentiality.', cta: 'Find support', href: '/i-need-help/', img: 'start-help.jpg', pos: '74% 40%', tilt: '-3deg' },
  { title: 'I want to Help', desc: 'Make meaningful moments possible through giving, volunteering and support for our programs.', cta: 'Explore', href: '/give/', img: 'start-give.jpg', pos: '55% 50%', tilt: '2.5deg' },
  { title: 'Resources for Chaplains &amp; Officials', desc: 'Get support for yourself or a loved one.', cta: 'View resources', href: '/resources/', img: 'start-resources.jpg', pos: '78% 55%', tilt: '-1.5deg' },
];

/* Departments. PLACEHOLDER descriptions (written from each department's name) and photos borrowed
   from other pages, until Aleph supplies approved copy and images for each department. */
export const DEPTS = [
  { name: 'Alternative Sentencing', href: '/programs/alternative-sentencing/', img: 'need-help/just-arrested-2.jpg', pos: '50% 45%', alt: 'A man reading a letter in a sparse room', desc: 'Working with families, attorneys and courts to propose meaningful alternatives to incarceration.' },
  { name: 'Advocacy Services', href: '/programs/advocacy/', img: 'need-help/religious-advocacy-1.jpg', pos: '60% 30%', alt: 'An older man smiling warmly as he greets someone', desc: 'Standing up for the rights, dignity and religious needs of people in the justice system.' },
  { name: 'Prison Programs', href: '/programs/prison-programs/', img: 'departments.jpg', pos: '45% 40%', alt: 'An Aleph volunteer leading a study session with men in a prison classroom', desc: 'Study, holiday observance and spiritual support brought directly inside prisons.' },
  { name: 'Reentry Services', href: '/programs/reentry-services/', img: 'need-help/reentry-1.jpg', pos: '50% 40%', alt: 'Two people embracing in a reunion', desc: 'Preparing for release and walking alongside people as they rebuild life at home.' },
  { name: 'Family Services', href: '/programs/family-services/', img: 'need-help/loved-one-1.jpg', pos: '50% 50%', alt: 'Hands held together in support', desc: 'Guidance and practical help for spouses, parents and children of the incarcerated.' },
  { name: 'International Advocacy', href: '/programs/international-advocacy/', img: 'need-help/international-2.jpg', pos: '40% 35%', alt: 'A woman holding a phone showing a photo of a child', desc: 'Supporting people held abroad and their families, across borders and systems.' },
  { name: 'The Angel Program', href: '/programs/emotional-support-programs/', img: 'need-help/family-explorer-angels.jpg', pos: '62% 45%', alt: 'An Aleph rabbi laughing with men in prison uniforms around a table', desc: 'Volunteers who keep in touch and offer a steady, caring presence over time.' },
];

/* Initiatives: one frame each in the film. Photos from Aleph's own sites: Military from alephmilitary.org
   (2025 symposium), Project 432 and AIW from aleph-institute.org. AIW's photo is a generic stand-in
   (900px) until Aleph defines the initiative; its copy is still pending. */
export const INITIATIVES = [
  { title: 'Aleph Military', cells: ['Service members &amp; families', 'Recruitment to veteran life'],
    lead: 'Supporting Jewish service members and their families',
    rest: 'with religious and educational resources, from recruitment and deployment through life as a veteran.',
    cta: 'Find support', href: 'https://alephmilitary.org/', img: 'init-military.jpg', pos: '50% 12%', alt: 'A rabbi in a prayer shawl helps a young soldier wrap tefillin at the Aleph Military Symposium' },
  { title: 'Project 432', cells: ['Students &amp; young professionals', 'Financial &amp; legal guidance'],
    lead: 'Helping students, young professionals and businesses',
    rest: 'navigate financial and legal challenges with integrity, guided by timeless Jewish values.',
    cta: 'Explore', href: 'https://www.p432.org/', img: 'init-432.jpg', pos: '50% 50%', alt: 'Students at their desks in a wood-panelled study hall listening to a Project 432 workshop' },
  // No page or approved copy yet: the frame says so plainly and offers no dead link (href: '')
  { title: 'AIW', cells: ['New initiative', 'Launching soon'],
    lead: 'A new Aleph initiative is on its way.',
    rest: 'Its story and how to take part will be shared here soon.',
    cta: '', href: '', img: 'init-aiw.jpg', pos: '50% 50%', alt: 'Several hands stacked together in a show of support' },
];

/* Impact chapter: each figure is paired with a photo that takes the circle while it is active */
export const IMPACT = [
  { dt: 'People served since our founding', dd: '30,000+', attrs: 'data-count="30000" data-suffix="+"', img: 'impact/impact-1981.jpg', pos: '62% 38%', alt: 'An older rabbi with glasses and a kippah resting a hand on a young man’s shoulder as they talk outdoors' },
  { dt: 'Staff members', dd: '75+', attrs: 'data-count="75" data-suffix="+"', img: 'impact/impact-staff.jpg', pos: '62% 48%', alt: 'An Aleph rabbi in a black hat laughing with men in prison uniforms around a table' },
  { dt: 'Volunteers', dd: '500+', attrs: 'data-count="500" data-suffix="+"', img: 'impact/impact-communities.jpg', pos: '50% 55%', alt: 'Volunteers packing boxes of food, aid and medicine from a van for people waiting at a table' },
  { dt: 'Countries reached through international advocacy', dd: '40+', attrs: 'data-count="40" data-suffix="+"', img: 'impact/impact-countries.jpg', pos: '56% 40%', alt: 'A man with a backpack looking out of an airport window toward the control tower' },
];

/* OUR INITIATIVES (Dec 4, 2026): a horizontal film. No colour
   stages: real photos full-bleed under a neutral ink scrim. On wide screens the section pins and the
   vertical scroll slides the strip sideways (refs. Oryzo panels, Poly film strip on Mobbin); the
   next frame peeks in at the edge. On phones and under reduced motion it is a native swipe strip
   with scroll-snap. Focus moving into an off-screen frame scrolls the page to that frame (main.js).
   Photos are not lazy (low priority instead): sideways frames start lazy loading too late. */
const initiativesFilm = () => `
    <section class="initiatives initiatives--film" aria-labelledby="init-title">
      <div class="container rail-layout initiatives__head">
        <div class="rail-layout__rail"><p class="rail-label reveal">Initiatives</p></div>
        <div class="rail-layout__main reveal">
          <h2 class="initiatives__title" id="init-title">Our initiatives</h2>
          <p class="initiatives__sub">Focused care. Shared purpose.</p>
        </div>
      </div>
      <div class="film" data-progress="pin" data-film style="--n: ${INITIATIVES.length}">
        <div class="film__sticky">
          <ol class="film__track">
            ${INITIATIVES.map((c, i) => `<li class="film__frame" aria-labelledby="film-${i}">
              <img src="/img/${c.img}" alt="${c.alt}" fetchpriority="low" decoding="async" width="1200" height="800" sizes="(max-width: 900px) 86vw, 76vw" style="--pos: ${c.pos}" />
              <div class="film__caption on-dark">
                <p class="film__index">${String(i + 1).padStart(2, '0')} / ${String(INITIATIVES.length).padStart(2, '0')}</p>
                <h3 class="film__title" id="film-${i}">${c.title}</h3>
                <p class="film__cells">${c.cells.join(' · ')}</p>
                <p class="film__copy"><strong>${c.lead}</strong> ${c.rest}</p>
                ${c.href ? `<a class="btn film__btn" href="${c.href}">${c.cta}<span class="visually-hidden"> about ${c.title}</span> <svg class="chev"><use href="#i-chev"/></svg></a>` : ''}
              </div>
            </li>`).join('\n            ')}
          </ol>
          <div class="container film__meter" aria-hidden="true">
            <span class="film__count" data-film-count>01</span>
            <span class="film__bar"><span></span></span>
            <span class="film__count">${String(INITIATIVES.length).padStart(2, '0')}</span>
          </div>
        </div>
      </div>
    </section>
`;

const heroVideo = () =>
  HERO_VIDEO.lg
    ? `<video class="hero__video" data-hero-video muted playsinline preload="auto" poster="/img/hero.jpg" aria-hidden="true">
            ${HERO_VIDEO.sm ? `<source src="${HERO_VIDEO.sm}" type="video/mp4" media="(max-width: 720px)" />` : ''}
            <source src="${HERO_VIDEO.lg}" type="video/mp4" />
          </video>`
    : '';

const heroPhoto = () => `
    <!-- HERO (Figma: Hero - Homepage 1440×950) -->
    <section class="hero on-dark${HERO_VIDEO.lg ? ' hero--video' : ''}" data-hero aria-labelledby="hero-title">
      <div class="hero__sticky">
        <div class="hero__media media" data-hero-media>
          <img src="/img/hero.jpg" alt="A father kneels to hold his young son close in a stone courtyard at golden hour, both wearing kippot" width="2880" height="1920" fetchpriority="high" sizes="100vw" />
          ${heroVideo()}
          <img class="hero__blur hero__blur--soft" data-hero-blur-soft data-no-picture src="/img/_opt/hero-blur-soft.jpg" alt="" aria-hidden="true" width="640" height="427" decoding="async" />
          <img class="hero__blur" data-hero-blur data-no-picture src="/img/_opt/hero-blur.jpg" alt="" aria-hidden="true" width="640" height="427" decoding="async" />
        </div>
        <div class="hero__veil" data-hero-veil aria-hidden="true"></div>
        <div class="container hero__content" data-hero-content>
          <h1 class="hero__title" id="hero-title">No one alone.<br />No one forgotten.</h1>
          <div class="hero__aside">
          <p class="hero__lede">Since 1981, Aleph has provided free support to people in prison, in the military, in crisis, and to their families, regardless of background or faith.</p>
          <div class="hero__ctas">
            <a class="btn btn--primary" href="/i-need-help/">Get help now <svg class="chev"><use href="#i-chev"/></svg></a>
            <a class="btn btn--secondary" href="/give/">I want to help <svg class="chev"><use href="#i-chev"/></svg></a>
          </div>
          <p class="hero__arrest">Someone was just arrested? Call <a href="${TEL}">${PHONE}</a></p>
          </div>
        </div>
      </div>
      <!-- Crisis card (phones): overlaps the bottom of the hero so the help line is on the first screen -->
      <div class="crisis-card on-dark" role="region" aria-labelledby="crisis-title">
        <h2 class="crisis-card__title" id="crisis-title">Someone was just arrested?</h2>
        <p class="crisis-card__text">Talk to a person at Aleph now. It is free and confidential.</p>
        <a class="btn btn--primary crisis-card__call" href="${TEL}"><svg class="icon" aria-hidden="true"><use href="#i-phone"/></svg> Call ${PHONE}</a>
        <a class="btn btn--secondary" href="/i-need-help/callback/">Request a callback</a>
        <a class="crisis-card__link" href="/i-need-help/just-arrested/">What to do in the first hours</a>
        <p class="crisis-card__hours">${HOURS}</p>
      </div>
    </section>

`;

/* ALTERNATIVE HERO (preview, /preview/hero/, Dec 4, 2026): "Cinema". Opens like a film poster on
   paper: the title above a letterboxed photo (about 3:1), the lede and actions in the strip below.
   Pinned on wide screens; the scroll drives it (main.js, data-cine): the copy lifts away, the
   letterbox opens to full frame while the camera eases back, a white title card ("No one
   forgotten.") holds over the open scene, then the camera flies in, the defocus deepens in two
   steps and the scene dissolves into the paper. Film grain over the frame.
   Refs (Mobbin): Superpower Health Gap (framed photo on a light page), Creative Intelligence Co.
   (giant title above a photo that takes the width), Runway Frames (centred serif title card over a
   cinematic still), Glide (title set over a full-bleed rounded photo).
   Phones and reduced motion: no pin; title, letterboxed photo and the crisis card. */
const heroCinema = () => `
    <section class="cine" data-progress="pin" data-cine aria-labelledby="hero-title">
      <div class="cine__stage">
        <div class="cine__frame">
          <div class="cine__media">
            <img src="/img/hero.jpg" alt="A father kneels to hold his young son close in a stone courtyard at golden hour, both wearing kippot" width="2880" height="1920" fetchpriority="high" sizes="100vw" />
            <img class="cine__blur cine__blur--soft" data-no-picture src="/img/_opt/hero-blur-soft.jpg" alt="" aria-hidden="true" width="640" height="427" decoding="async" />
            <img class="cine__blur cine__blur--deep" data-no-picture src="/img/_opt/hero-blur.jpg" alt="" aria-hidden="true" width="640" height="427" decoding="async" />
          </div>
          <span class="cine__grain" aria-hidden="true"></span>
          <p class="cine__card" aria-hidden="true">No one forgotten.</p>
        </div>
        <span class="cine__veil" aria-hidden="true"></span>
        <div class="container cine__intro">
          <p class="cine__eyebrow">Since 1981 · Free and confidential</p>
          <h1 class="cine__title" id="hero-title">No one alone.<span class="cine__title-2"> No one forgotten.</span></h1>
        </div>
        <div class="container cine__foot">
          <p class="cine__lede">Aleph provides free support to people in prison, in the military, in crisis, and to their families, regardless of background or faith.</p>
          <div class="cine__ctas">
            <a class="btn btn--call" href="/i-need-help/">Get help now <svg class="chev"><use href="#i-chev"/></svg></a>
            <a class="btn btn--secondary" href="/give/">I want to help <svg class="chev"><use href="#i-chev"/></svg></a>
          </div>
        </div>
      </div>
      <!-- Crisis card (phones): same as the photo hero -->
      <div class="crisis-card on-dark" role="region" aria-labelledby="crisis-title">
        <h2 class="crisis-card__title" id="crisis-title">Someone was just arrested?</h2>
        <p class="crisis-card__text">Talk to a person at Aleph now. It is free and confidential.</p>
        <a class="btn btn--primary crisis-card__call" href="${TEL}"><svg class="icon" aria-hidden="true"><use href="#i-phone"/></svg> Call ${PHONE}</a>
        <a class="btn btn--secondary" href="/i-need-help/callback/">Request a callback</a>
        <a class="crisis-card__link" href="/i-need-help/just-arrested/">What to do in the first hours</a>
        <p class="crisis-card__hours">${HOURS}</p>
      </div>
    </section>
`;


/* OUR MISSION, live version: the statement reads word by word as it scrolls past */
const missionRead = () => `
    <!-- OUR MISSION (merged with Our story, UX review Dec 2026): the statement reads word by word as it
         scrolls past (ref. Flim); Aleph's founding principle sits beside the link to the full story. -->
    <section class="mission" aria-labelledby="mission-title">
      <div class="container">
        <header class="section-head reveal">
          <h2 class="section-title" id="mission-title">Our mission</h2>
          <p class="section-caption">Standing beside people in life’s hardest moments.</p>
        </header>
        <p class="mission__statement" data-progress="read">${words('For over 40 years, Aleph has been a constant presence in courtrooms, prisons, military bases, and kitchen tables')} <span class="mission__rest">${words('— walking with individuals and families in crisis with dignity, compassion, and unwavering commitment.')}</span></p>
        <div class="mission__foot">
          <a class="btn btn--primary reveal" href="/about/our-story/">Read our story <svg class="chev"><use href="#i-chev"/></svg></a>
          <p class="mission__quote mission__principle reveal">Through every chapter, one principle has remained at the center: <em>no Jew should have to face a difficult moment alone.</em></p>
        </div>
      </div>
    </section>
`;

/* OUR MISSION, alternative "Four places" (preview, /preview/mission/, Dec 2026). The statement names
   the four places Aleph shows up; here each one gets a photo, so the sentence becomes the layout.
   Refs (Mobbin): Raw Materials (label column beside a large ruled statement), Savor (large serif
   heading with photos below), sweetgreen (a coloured panel beside a photo for the principle).
   Photos are stand-ins from the site's library until Aleph supplies one per place. */
const PLACES = [
  { name: 'Courtrooms', line: 'Alternative sentencing and advocacy, beside families and attorneys.', img: 'need-help/just-arrested-2.jpg', pos: '50% 40%', href: '/programs/alternative-sentencing/' },
  { name: 'Prisons', line: 'Study, holidays and spiritual support, brought inside.', img: 'impact/impact-staff.jpg', pos: '62% 48%', href: '/programs/prison-programs/' },
  { name: 'Military bases', line: 'Service members and their families, from deployment to veteran life.', img: 'init-military.jpg', pos: '50% 14%', href: 'https://alephmilitary.org/' },
  { name: 'Kitchen tables', line: 'Families in crisis, at home, when the call comes.', img: 'story-2.jpg', pos: '50% 35%', href: '/programs/family-services/' },
];
const missionPlaces = () => `
    <!-- OUR MISSION, "Four places" (preview) -->
    <section class="mission mission--places" aria-labelledby="mission-title">
      <div class="container">
        <div class="mp-head">
          <div class="mp-head__label reveal">
            <h2 class="mp-eyebrow" id="mission-title">Our mission</h2>
            <p class="mp-since">Since 1981</p>
          </div>
          <p class="mp-lead reveal">For over 40 years, Aleph has been a constant presence in</p>
        </div>
        <ol class="mp-places" role="list">
          ${PLACES.map((pl, i) => `<li class="mp-place reveal">
            <a class="mp-place__link" href="${pl.href}">
              <span class="mp-place__media media"><img src="/img/${pl.img}" alt="" loading="lazy" width="720" height="960" sizes="(max-width: 700px) 90vw, (max-width: 1100px) 45vw, 22vw" style="--pos: ${pl.pos}" /></span>
              <span class="mp-place__num" aria-hidden="true">0${i + 1}</span>
              <span class="mp-place__name">${pl.name}${i < PLACES.length - 1 ? '<span class="mp-place__comma" aria-hidden="true">,</span>' : ''}</span>
              <span class="mp-place__line">${pl.line}</span>
            </a>
          </li>`).join('\n          ')}
        </ol>
        <p class="mp-rest reveal">— walking with individuals and families in crisis with dignity, compassion, and unwavering commitment.</p>
        <div class="mp-panel on-dark reveal">
          <p class="mp-panel__kicker">One principle, every chapter</p>
          <p class="mp-panel__quote">No Jew should have to face a difficult moment alone.</p>
          <a class="btn btn--primary mp-panel__cta" href="/about/our-story/">Read our story ${chev}</a>
        </div>
      </div>
    </section>
`;

export const render = ({ cinema = false, mission = 'read' } = {}) =>
  layout({
    title: `${cinema || mission !== 'read' ? '[Preview] ' : ''}Aleph Institute — No one alone. No one forgotten.`,
    description:
      'Since 1981, Aleph has provided free support to people in prison, in the military, in crisis, and to their families, regardless of background or faith.',
    bodyClass: cinema ? 'page-home-cine' : 'page-home',
    label: 'Home',
    current: '/',
    preload: '/img/hero.jpg',
    main: `
${cinema ? heroCinema() : heroPhoto()}
    <!-- WHERE WOULD YOU LIKE TO START (ref. Fourmula editorial rail + capability ladder):
         a narrow rail holds the label and a floating photo; the wide column stacks the three
         journeys as oversized ruled lines. The line nearest the middle of the screen (or under
         the pointer) is the active one, and the rail photo turns to match it. -->
    <section class="start" data-progress="ladder" aria-labelledby="start-title">
      <div class="container start__layout">
        <div class="start__rail">
          <p class="start__label reveal">Start here</p>
          <figure class="start__stage" aria-hidden="true">
            ${START.map((j, i) => `<span class="start__shot${i === 0 ? ' is-active' : ''}" style="--pos: ${j.pos}; --tilt: ${j.tilt}"><img src="/img/${j.img}" alt="" loading="lazy" width="560" height="560" sizes="(max-width: 900px) 1px, 420px" /></span>`).join('\n            ')}
          </figure>
        </div>
        <div class="start__main">
          <header class="start__head reveal">
            <h2 class="start__title" id="start-title">Where would you<br />like to start?</h2>
            <p class="start__caption">Different journeys. The same commitment to stand beside you.</p>
          </header>
          <ol class="start__list">
            ${START.map((j, i) => `<li class="start-row${i === 0 ? ' is-active' : ''}">
              <a class="start-row__link" href="${j.href}">
                <span class="start-row__num" aria-hidden="true">0${i + 1}</span>
                <span class="start-row__title">${j.title}</span>
                <span class="start-row__desc">${j.desc}</span>
                <span class="start-row__cta">${j.cta}</span>
                <span class="start-row__go" aria-hidden="true"><svg class="icon"><use href="#i-arrow"/></svg></span>
                <span class="start-row__media media"><img src="/img/${j.img}" alt="" loading="lazy" width="560" height="560" sizes="(max-width: 900px) 90vw, 1px" style="--pos: ${j.pos}" /></span>
              </a>
            </li>`).join('\n            ')}
          </ol>
        </div>
      </div>
    </section>

${mission === 'places' ? missionPlaces() : missionRead()}

    <!-- IMPACT (pinned; visual language ref. Fourmula): a pale rounded shell on the light canvas.
         Left, an "orbit": the active photo in a rounded tile at the centre, the four photos as small
         tiles riding a hairline ring that turns with the scroll while an ink arc traces progress.
         Right, an editorial column where each figure takes its turn in one slot. -->
    <section class="impact" data-progress="pin" data-steps="${IMPACT.length}" aria-labelledby="impact-title">
      <div class="impact__sticky">
        <div class="impact__shell">
          <div class="impact__stage">
            <div class="impact__orbit">
              <svg class="impact__ring" viewBox="0 0 100 100" aria-hidden="true"><circle class="impact__ring-track" cx="50" cy="50" r="41" /><circle class="impact__ring-fill" cx="50" cy="50" r="41" pathLength="1" /></svg>
              <div class="impact__thumbs" aria-hidden="true">
                ${IMPACT.map((f, i) => `<span class="impact__thumb${i % 2 ? ' impact__thumb--diamond' : ''}${i === 0 ? ' is-active' : ''}" style="--a: ${i * 90 - 45}deg"><span><img src="/img/${f.img}" alt="" loading="lazy" width="1600" height="1600" sizes="120px" style="--pos: ${f.pos}" /></span></span>`).join('\n                ')}
              </div>
              <div class="impact__circle">
                ${IMPACT.map((f, i) => `<img class="impact__photo${i === 0 ? ' is-active' : ''}" src="/img/${f.img}" alt="${f.alt}" loading="lazy" width="1600" height="1600" sizes="(max-width: 1024px) 60vw, 380px" style="--pos: ${f.pos}" />`).join('\n                ')}
              </div>
            </div>
          </div>
          <div class="impact__body">
            <header class="impact__head">
              <p class="rail-label">Impact</p>
              <h2 class="impact__title" id="impact-title">Our impact</h2>
              <p class="impact__sub">Every number represents a life touched.</p>
            </header>
            <p class="impact__lead"><strong>Behind every statistic is a person, a family, and a community</strong> that found support, dignity, and hope through Aleph.</p>
            <!-- On wide screens the figures share one slot: each rises in as its photo takes the centre tile -->
            <dl class="stats">
              ${IMPACT.map((f, i) => `<div class="stat${i === 0 ? ' is-active' : ''}"><dt>${f.dt}</dt><dd ${f.attrs}>${f.dd}</dd></div>`).join('\n              ')}
            </dl>
            <div class="impact__foot">
              <a class="btn btn--secondary" href="/programs/">See our work in action <svg class="chev"><use href="#i-chev"/></svg></a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- DEPARTMENTS (dark band): an expanding index. Seven oversized ruled lines; hovering one shows
         its photo following the cursor (fine pointers only), and opening one unfolds a short
         description, its photo and the link. One open at a time. -->
    <div class="dark-band on-dark">
      <section class="departments" aria-labelledby="dept-title">
        <div class="container">
          <header class="departments__head reveal">
            <h2 class="departments__title" id="dept-title">Our Departments</h2>
            <p class="departments__sub">Support for every step of the journey.</p>
          </header>
          <ol class="dept-index" data-dept-index>
            ${DEPTS.map((d, i) => `<li class="dept-row">
              <h3 class="dept-row__head">
                <button class="dept-row__trigger" type="button" aria-expanded="false" aria-controls="dept-panel-${i}" data-img="${i}">
                  <span class="dept-row__num" aria-hidden="true">0${i + 1}</span>
                  <span class="dept-row__name">${d.name}</span>
                  <span class="dept-row__plus" aria-hidden="true"></span>
                </button>
              </h3>
              <div class="dept-row__panel" id="dept-panel-${i}" role="region" aria-label="${d.name}">
                <div class="dept-row__inner">
                  <div class="dept-row__body">
                    <p class="dept-row__desc">${d.desc}</p>
                    <a class="btn btn--secondary btn--sm dept-row__link" href="${d.href}">Learn more<span class="visually-hidden"> about ${d.name}</span> <svg class="chev"><use href="#i-chev"/></svg></a>
                  </div>
                  <div class="dept-row__media media"><img src="/img/${d.img}" alt="${d.alt}" loading="lazy" width="960" height="640" sizes="(max-width: 900px) 90vw, 420px" style="--pos: ${d.pos}" /></div>
                </div>
              </div>
            </li>`).join('\n            ')}
          </ol>
        </div>
        <div class="dept-cursor" aria-hidden="true">
          ${DEPTS.map((d) => `<img src="/img/${d.img}" alt="" loading="lazy" width="960" height="640" sizes="300px" style="--pos: ${d.pos}" />`).join('\n          ')}
        </div>
      </section>
    </div>

${initiativesFilm()}
    <!-- STORIES & NEWS (editorial rail like Initiatives): the three latest stories from the blog
         (content/news.json). Each row's hairline draws in; on hover a pale shell rises behind it, the
         photo zooms and the arrow turns ahead. -->
    <section class="news" aria-labelledby="news-title">
      <div class="container rail-layout">
        <div class="rail-layout__rail"><p class="rail-label reveal">Stories</p></div>
        <div class="rail-layout__main">
          <header class="news__head reveal">
            <h2 class="section-title" id="news-title">Stories &amp; News</h2>
            <p class="section-caption">From the Aleph community.</p>
          </header>
          <ul class="news__list">${latest(3).map(newsRow).join('')}
          </ul>
          <a class="btn btn--secondary news__all reveal" href="/news/">All stories ${chev}</a>
        </div>
      </div>
    </section>

`,
  });

// The live home, plus the alternative cinema hero as a preview that nothing links to
export const pages = () => [
  { route, html: render() },
  { route: 'preview/hero/index.html', html: render({ cinema: true }) },
  { route: 'preview/mission/index.html', html: render({ mission: 'places' }) },
];
