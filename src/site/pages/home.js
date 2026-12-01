import { layout } from '../layout.js';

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
const START = [
  { title: 'I Need Help', desc: 'Find support for your situation, every request is handled with care and confidentiality.', cta: 'Find support', href: '/i-need-help/', img: 'start-help.jpg', pos: '74% 40%', tilt: '-3deg' },
  { title: 'I want to Help', desc: 'Make meaningful moments possible through giving, volunteering and support for our programs.', cta: 'Explore', href: '/i-want-to-help/', img: 'start-give.jpg', pos: '55% 50%', tilt: '2.5deg' },
  { title: 'Resources for Chaplains &amp; Officials', desc: 'Get support for yourself or a loved one.', cta: 'View resources', href: '/resources/', img: 'start-resources.jpg', pos: '78% 55%', tilt: '-1.5deg' },
];

/* Departments. PLACEHOLDER descriptions (written from each department's name) and photos borrowed
   from other pages, until Aleph supplies approved copy and images for each department. */
const DEPTS = [
  { name: 'Alternative Sentencing', href: '/departments/alternative-sentencing/', img: 'need-help/just-arrested-2.jpg', pos: '50% 45%', alt: 'A man reading a letter in a sparse room', desc: 'Working with families, attorneys and courts to propose meaningful alternatives to incarceration.' },
  { name: 'Advocacy Services', href: '/departments/advocacy/', img: 'need-help/religious-advocacy-1.jpg', pos: '60% 30%', alt: 'An older man smiling warmly as he greets someone', desc: 'Standing up for the rights, dignity and religious needs of people in the justice system.' },
  { name: 'Prison Programs', href: '/departments/prison-programs/', img: 'departments.jpg', pos: '45% 40%', alt: 'An Aleph volunteer leading a study session with men in a prison classroom', desc: 'Study, holiday observance and spiritual support brought directly inside prisons.' },
  { name: 'Reentry Services', href: '/departments/reentry/', img: 'need-help/reentry-1.jpg', pos: '50% 40%', alt: 'Two people embracing in a reunion', desc: 'Preparing for release and walking alongside people as they rebuild life at home.' },
  { name: 'Family Services', href: '/departments/family/', img: 'need-help/loved-one-1.jpg', pos: '50% 50%', alt: 'Hands held together in support', desc: 'Guidance and practical help for spouses, parents and children of the incarcerated.' },
  { name: 'International Advocacy', href: '/departments/international-advocacy/', img: 'need-help/international-2.jpg', pos: '40% 35%', alt: 'A woman holding a phone showing a photo of a child', desc: 'Supporting people held abroad and their families, across borders and systems.' },
  { name: 'The Angel Program', href: '/departments/angel-program/', img: 'need-help/family-explorer-angels.jpg', pos: '62% 45%', alt: 'An Aleph rabbi laughing with men in prison uniforms around a table', desc: 'Volunteers who keep in touch and offer a steady, caring presence over time.' },
];

/* Stories of light. PLACEHOLDER testimonials carried over from the design file — replace with real,
   approved stories (name or initials, photo with consent, one line of context).
   Video: set `video` to an MP4 in public/video/ (the photo becomes its poster and a play button
   appears); add `captions` (a .vtt file) so the story is accessible without sound. */
const STORIES = [
  { name: 'Joseph Smith', img: 'story-1.jpg', alt: 'Joseph Smith speaking to camera', quote: 'Knowing that Aleph is there gives me strength, no matter where I am in the world.', context: '', video: '', captions: '' },
  { name: 'Angel Barak', img: 'story-2.jpg', alt: 'Angel Barak speaking at a table', quote: 'Knowing that Aleph is there gives me strength, no matter where I am in the world.', context: '', video: '', captions: '' },
];

/* Initiatives: one colour chapter each. PLACEHOLDER photos for Project 432 and AIW (borrowed from
   other pages) until Aleph supplies their own; AIW copy is still pending approval. */
const INITIATIVES = [
  { title: 'Aleph Military', from: 'var(--color-brand)', cells: ['Service members &amp; families', 'Recruitment to veteran life'],
    lead: 'Supporting Jewish service members and their families',
    rest: 'with religious and educational resources, from recruitment and deployment through life as a veteran.',
    cta: 'Find support', href: '/initiatives/military/', img: 'init-military.jpg', pos: '50% 42%', zoom: 1.25, alt: 'Jewish service members in uniform smiling together' },
  { title: 'Project 432', from: '#6b7350', cells: ['Students &amp; young professionals', 'Financial &amp; legal guidance'],
    lead: 'Helping students, young professionals and businesses',
    rest: 'navigate financial and legal challenges with integrity, guided by timeless Jewish values.',
    cta: 'Explore', href: '/initiatives/project-432/', img: 'story-1.jpg', pos: '50% 35%', alt: 'A young man talking with a smile in a busy study hall' },
  { title: 'AIW', from: '#3a747d', cells: ['Details pending', 'Awaiting approved copy'],
    lead: 'Approved initiative description pending.',
    rest: '',
    cta: 'View resources', href: '/initiatives/aiw/', img: 'need-help/reentry-2.jpg', pos: '50% 30%', alt: 'A man with a backpack looking up hopefully outdoors' },
];

/* Impact chapter: each figure is paired with a photo that takes the circle while it is active */
const IMPACT = [
  { dt: 'Serving communities since', dd: '1981', attrs: 'data-count="1981" data-plain', img: 'impact/impact-1981.jpg', pos: '62% 38%', alt: 'An older rabbi with glasses and a kippah resting a hand on a young man’s shoulder as they talk outdoors' },
  { dt: 'Staff members', dd: '75+', attrs: 'data-count="75" data-suffix="+"', img: 'impact/impact-staff.jpg', pos: '62% 48%', alt: 'An Aleph rabbi in a black hat laughing with men in prison uniforms around a table' },
  { dt: 'Serving communities since', dd: '500', attrs: 'data-count="500"', img: 'impact/impact-communities.jpg', pos: '50% 55%', alt: 'Volunteers packing boxes of food, aid and medicine from a van for people waiting at a table' },
  { dt: 'Countries reached through international advocacy', dd: '40+', attrs: 'data-count="40" data-suffix="+"', img: 'impact/impact-countries.jpg', pos: '56% 40%', alt: 'A man with a backpack looking out of an airport window toward the control tower' },
];

const heroVideo = () =>
  HERO_VIDEO.lg
    ? `<video class="hero__video" data-hero-video muted playsinline preload="auto" poster="/img/hero.jpg" aria-hidden="true">
            ${HERO_VIDEO.sm ? `<source src="${HERO_VIDEO.sm}" type="video/mp4" media="(max-width: 720px)" />` : ''}
            <source src="${HERO_VIDEO.lg}" type="video/mp4" />
          </video>`
    : '';

export const render = () =>
  layout({
    title: 'Aleph Institute — No one alone. No one forgotten.',
    description:
      'Since 1981, Aleph has provided free support to people in prison, in the military, in crisis, and to their families, regardless of background or faith.',
    bodyClass: 'page-home',
    label: 'Home',
    current: '/',
    preload: '/img/hero.jpg',
    main: `
    <!-- HERO (Figma: Hero - Homepage 1440×950) -->
    <section class="hero on-dark${HERO_VIDEO.lg ? ' hero--video' : ''}" data-hero aria-labelledby="hero-title">
      <div class="hero__sticky">
        <div class="hero__media media" data-hero-media>
          <img src="/img/hero.jpg" alt="A father kneels to hold his young son close in a stone courtyard at golden hour, both wearing kippot" width="2880" height="1920" fetchpriority="high" sizes="100vw" />
          ${heroVideo()}
        </div>
        <div class="hero__veil" data-hero-veil aria-hidden="true"></div>
        <div class="container hero__content" data-hero-content>
          <h1 class="hero__title" id="hero-title">No one alone.<br />No one forgotten.</h1>
          <div class="hero__aside">
          <p class="hero__lede">Since 1981, Aleph has provided free support to people in prison, in the military, in crisis, and to their families, regardless of background or faith.</p>
          <div class="hero__ctas">
            <a class="btn btn--primary" href="/i-need-help/"><svg class="icon"><use href="#i-people"/></svg> I Need Help <svg class="chev"><use href="#i-chev"/></svg></a>
            <a class="btn btn--ghost" href="/i-want-to-help/">I want to Help <svg class="chev"><use href="#i-chev"/></svg></a>
          </div>
          </div>
        </div>
      </div>
    </section>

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

    <!-- OUR MISSION -->
    <section class="mission" aria-labelledby="mission-title">
      <div class="container">
        <header class="section-head reveal">
          <h2 class="section-title" id="mission-title">Our mission</h2>
          <p class="section-caption">Standing beside people in life’s hardest moments.</p>
        </header>
        <!-- Statement read word by word as it scrolls past (ref. Flim) -->
        <p class="mission__statement" data-progress="read">${words('For over 40 years, Aleph has been a constant presence in courtrooms, prisons, military bases, and kitchen tables')} <span class="mission__rest">${words('— walking with individuals and families in crisis with dignity, compassion, and unwavering commitment.')}</span></p>
        <div class="mission__foot">
          <a class="btn btn--primary btn--sm reveal" href="/about/">About Aleph <svg class="chev"><use href="#i-chev"/></svg></a>
          <figure class="mission__quote reveal">
            <svg class="mission__quote-mark" aria-hidden="true"><use href="#i-quote"/></svg>
            <blockquote>Aleph showed up when we felt completely alone. They gave us hope</blockquote>
            <figcaption>Family member</figcaption>
          </figure>
        </div>
      </div>
    </section>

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
              <a class="pill-btn" href="/about/impact/">See our work in action</a>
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
                    <a class="dept-row__link" href="${d.href}">Learn more <svg class="icon"><use href="#i-arrow"/></svg></a>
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

    <!-- STORIES OF LIGHT: a deck of story cards. One story at a time, large; the next ones peek
         behind, tilted. Drag the top card away (or use the arrows / arrow keys) and it flies off
         while the next rises. No counter: the "Up next" name says where you are going. -->
    <section class="stories paper" aria-labelledby="stories-title">
      <div class="container">
        <header class="stories__head reveal">
          <h2 class="stories__title" id="stories-title">Stories of light</h2>
          <p class="stories__sub">The people behind the work.</p>
        </header>
        <div class="deck reveal" data-deck aria-roledescription="carousel" aria-label="Stories of light">
          <div class="deck__stack">
            ${STORIES.map((st, i) => `<article class="deck-card" aria-roledescription="slide" aria-label="${st.name}" data-name="${st.name}">
              <div class="deck-card__media media">${st.video
                ? `<video class="deck-card__video" preload="none" playsinline poster="/img/${st.img}" aria-label="${st.alt}">
                  <source src="${st.video}" type="video/mp4" />${st.captions ? `<track kind="captions" src="${st.captions}" srclang="en" label="English" default />` : ''}
                </video>
                <button class="deck-card__play" type="button" aria-label="Play ${st.name}’s story"><svg class="icon"><use href="#i-play"/></svg></button>`
                : `<img src="/img/${st.img}" alt="${st.alt}" loading="lazy" width="440" height="560" sizes="(max-width: 900px) 80vw, 420px" draggable="false" />`}</div>
              <figure class="deck-card__quote">
                <blockquote>${st.quote}</blockquote>
                <figcaption>${st.name}${st.context ? ` · ${st.context}` : ''}</figcaption>
              </figure>
            </article>`).join('\n            ')}
          </div>
          <div class="deck__nav">
            <button class="deck__btn" type="button" data-deck-prev aria-label="Previous story"><svg class="icon"><use href="#i-chev"/></svg></button>
            <button class="deck__btn" type="button" data-deck-next aria-label="Next story"><svg class="icon"><use href="#i-chev"/></svg></button>
            <p class="deck__next" aria-live="polite">Up next · <span data-deck-next-name></span></p>
          </div>
        </div>
      </div>
    </section>

    <!-- OUR STORY (ref. Fourmula editorial rail): label rail with a 1981 → Today timeline that fills as the
         section passes; the principle leads as the headline, then the archive photo (curtain + parallax) and copy -->
    <section class="our-story paper" data-progress="through" aria-labelledby="story-title">
      <div class="container rail-layout">
        <div class="rail-layout__rail our-story__rail">
          <h2 class="rail-label reveal" id="story-title">Our story</h2>
          <div class="our-story__line" aria-hidden="true">
            <span class="our-story__mark">1981</span>
            <span class="our-story__track"><span class="our-story__fill"></span></span>
            <span class="our-story__mark">Today</span>
          </div>
        </div>
        <div class="rail-layout__main our-story__main">
          <p class="our-story__statement reveal">Through every chapter, one principle has remained at the center: <em>no Jew should have to face a difficult moment alone.</em></p>
          <div class="our-story__grid">
            <figure class="our-story__media">
              <div class="our-story__frame media"><img src="/img/our-story.jpg" alt="Archival black-and-white photo of a rabbi visiting a man behind prison bars" loading="lazy" width="560" height="560" sizes="(max-width: 1024px) 90vw, 480px" /></div>
              <figcaption>From the archive</figcaption>
            </figure>
            <div class="our-story__copy reveal">
              <p class="our-story__since">A commitment that began in 1981</p>
              <p class="our-story__p1">Aleph Institute was founded in response to the needs of Jews facing some of life’s most difficult circumstances.</p>
              <p class="our-story__p2">What began as a commitment to care for individuals and families has grown into a broader mission of support, connection, and advocacy.</p>
              <a class="pill-btn" href="/about/our-story/">Read our story</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- OUR INITIATIVES (ref. Fourmula immersive numbered chapters): editorial rail heading, then one
         full-height colour chapter per initiative. Chapters stack as you scroll — each slides up
         over the previous one — and every gradient resolves into the same deep navy. -->
    <section class="initiatives" aria-labelledby="init-title">
      <div class="container rail-layout initiatives__head">
        <div class="rail-layout__rail"><p class="rail-label reveal">Initiatives</p></div>
        <div class="rail-layout__main reveal">
          <h2 class="initiatives__title" id="init-title">Our initiatives</h2>
          <p class="initiatives__sub">Focused care. Shared purpose.</p>
        </div>
      </div>
      <ol class="chapters">
        ${INITIATIVES.map((c, i) => `<li class="chapter" style="--from: ${c.from}; --i: ${i}">
          <article class="chapter__stage" data-progress="through" aria-labelledby="init-${i}">
            <header class="chapter__top">
              <h3 class="chapter__title" id="init-${i}">${c.title}</h3>
            </header>
            <ul class="chapter__cells">${c.cells.map((cell) => `<li>${cell}</li>`).join('')}</ul>
            <p class="chapter__copy"><strong>${c.lead}</strong> ${c.rest}</p>
            <a class="chapter__btn" href="${c.href}">${c.cta}</a>
            <div class="chapter__media"><img src="/img/${c.img}" alt="${c.alt}" loading="lazy" width="1200" height="800" sizes="(max-width: 900px) 92vw, 1040px" style="--pos: ${c.pos}; --zoom: ${c.zoom || 1}" /></div>
          </article>
        </li>`).join('\n        ')}
      </ol>
    </section>

    <!-- IN THE NEWS -->
    <section class="news" aria-labelledby="news-title">
      <div class="container news__grid">
        <header class="news__head reveal">
          <h2 class="section-title" id="news-title">In the News</h2>
          <p class="section-caption">Verified coverage and publication links pending.</p>
        </header>
        <ul class="news__list">
          <li class="news-item reveal">
            <div class="news-item__media media"><img src="/img/news-1.jpg" alt="" loading="lazy" width="280" height="180" sizes="140px" /></div>
            <div class="news-item__text">
              <h3>Surfside hosts largest Jewish military sympo…</h3>
              <p class="news-item__date">February 18, 2026 · 9:41 AM EST</p>
            </div>
          </li>
          <li class="news-item reveal">
            <div class="news-item__media media"><img src="/img/news-2.jpg" alt="" loading="lazy" width="280" height="180" sizes="140px" /></div>
            <div class="news-item__text">
              <h3>Advocates, service members push for US…</h3>
              <p class="news-item__date">February 18, 2026 · 9:41 AM EST</p>
            </div>
          </li>
          <li class="news-item reveal">
            <div class="news-item__media media"><img src="/img/news-3.jpg" alt="" loading="lazy" width="280" height="180" sizes="140px" /></div>
            <div class="news-item__text">
              <h3>He Cried to His Mother in Prison: ‘I Also…</h3>
              <p class="news-item__date">February 18, 2026 · 9:41 AM EST</p>
            </div>
          </li>
        </ul>
      </div>
    </section>

    <!-- CLOSING CTA: the hero's promise returns as a left-aligned headline, then the two main journeys as
         large path tiles (navy for help, pale shell for giving) -->
    <section class="closing paper" aria-labelledby="closing-title">
      <div class="container">
        <div class="closing__head">
          <h2 class="closing__title reveal" id="closing-title">No one alone.<br />No one forgotten.</h2>
          <p class="closing__lede reveal">Whether you need support or want to give it, start here.</p>
        </div>
        <div class="closing__paths">
          <a class="closing-path closing-path--help reveal" href="/i-need-help/">
            <span class="closing-path__label">For you or a loved one</span>
            <span class="closing-path__title">I Need Help</span>
            <span class="closing-path__desc">Find support for your situation. Every request is handled with care and confidentiality.</span>
            <span class="closing-path__go" aria-hidden="true"><svg><use href="#i-arrow"/></svg></span>
          </a>
          <a class="closing-path closing-path--give reveal" href="/i-want-to-help/">
            <span class="closing-path__label">Give, sponsor or volunteer</span>
            <span class="closing-path__title">I want to Help</span>
            <span class="closing-path__desc">Make meaningful moments possible through giving, volunteering and support for our programs.</span>
            <span class="closing-path__go" aria-hidden="true"><svg><use href="#i-arrow"/></svg></span>
          </a>
        </div>
      </div>
    </section>
`,
  });
