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
const inlinePhoto = (src, pos) =>
  `<span class="w w--photo inline-photo" style="--pos: ${pos}"><img src="/img/${src}" alt="" loading="lazy" width="560" height="560" sizes="120px" /></span>`;

/* Impact chapter: each figure is paired with a photo that takes the circle while it is active */
const IMPACT = [
  { dt: 'Serving communities since', dd: '1981', attrs: 'data-count="1981" data-plain', img: 'need-help/religious-advocacy-1.jpg', pos: '60% 30%', alt: 'An older man smiling warmly as he greets someone' },
  { dt: 'Staff members', dd: '75+', attrs: 'data-count="75" data-suffix="+"', img: 'need-help/family-explorer-angels.jpg', pos: '60% 40%', alt: 'An Aleph rabbi talking and laughing with men in prison uniforms' },
  { dt: 'Serving communities since', dd: '500', attrs: 'data-count="500"', img: 'need-help/religious-advocacy-2.jpg', pos: '55% 50%', alt: 'Volunteers packing and handing out boxes of supplies' },
  { dt: 'Countries reached through international advocacy', dd: '40+', attrs: 'data-count="40" data-suffix="+"', img: 'need-help/international-1.jpg', pos: '35% 35%', alt: 'A man looking out of an airport window' },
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

    <!-- WHERE WOULD YOU LIKE TO START -->
    <section class="start" aria-labelledby="start-title">
      <div class="container">
        <header class="start__head reveal">
          <h2 class="section-title" id="start-title">Where would you<br />like to start?</h2>
          <p class="section-caption">Different journeys. The same commitment to stand beside you.</p>
        </header>
        <ul class="start__grid">
          <li class="start-card reveal">
            <a href="/i-need-help/" class="start-card__link">
              <div class="start-card__text">
                <h3>I Need Help</h3>
                <p>Find support for your situation, every request is handled with care and confidentiality.</p>
                <span class="link">Find support <svg class="chev"><use href="#i-chev"/></svg></span>
              </div>
              <div class="start-card__media media"><img src="/img/start-help.jpg" alt="" loading="lazy" width="560" height="560" sizes="(max-width: 1024px) 100vw, 420px" /></div>
            </a>
          </li>
          <li class="start-card reveal">
            <a href="/i-want-to-help/" class="start-card__link">
              <div class="start-card__text">
                <h3>I want to Help</h3>
                <p>Make meaningful moments possible through giving, volunteering and support for our programs.</p>
                <span class="link">Explore <svg class="chev"><use href="#i-chev"/></svg></span>
              </div>
              <div class="start-card__media media"><img src="/img/start-give.jpg" alt="" loading="lazy" width="560" height="560" sizes="(max-width: 1024px) 100vw, 420px" /></div>
            </a>
          </li>
          <li class="start-card reveal">
            <a href="/resources/" class="start-card__link">
              <div class="start-card__text">
                <h3>Resources for Chaplains &amp; Officials</h3>
                <p>Get support for yourself or a loved one.</p>
                <span class="link">View resources <svg class="chev"><use href="#i-chev"/></svg></span>
              </div>
              <div class="start-card__media media"><img src="/img/start-resources.jpg" alt="" loading="lazy" width="560" height="560" sizes="(max-width: 1024px) 100vw, 420px" /></div>
            </a>
          </li>
        </ul>
      </div>
    </section>

    <!-- OUR MISSION -->
    <section class="mission" aria-labelledby="mission-title">
      <div class="container">
        <header class="section-head reveal">
          <h2 class="section-title" id="mission-title">Our mission</h2>
          <p class="section-caption">Standing beside people in life’s hardest moments.</p>
        </header>
        <!-- Statement read word by word as it scrolls past; photos set between the words pop in as they are reached (ref. Flim inline tiles) -->
        <p class="mission__statement" data-progress="read">${words('For over 40 years, Aleph has been a constant presence in courtrooms, prisons')} ${inlinePhoto('departments.jpg', '40% 45%')}<span class="w">,</span> ${words('military bases')} ${inlinePhoto('init-military.jpg', '50% 42%')}<span class="w">,</span> ${words('and kitchen tables')} ${inlinePhoto('story-2.jpg', '48% 30%')} <span class="mission__rest">${words('— walking with individuals and families in crisis with dignity, compassion, and unwavering commitment.')}</span></p>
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

    <!-- IMPACT + DEPARTMENTS (dark band) -->
    <div class="dark-band on-dark">
      <!-- Pinned split chapter (ref. Flim): the circle opens, then each figure takes its turn with its own photo -->
      <section class="impact" data-progress="pin" data-steps="${IMPACT.length}" aria-labelledby="impact-title">
        <div class="impact__sticky">
          <div class="impact__stage">
            <div class="impact__circle">
              ${IMPACT.map((f, i) => `<img class="impact__photo${i === 0 ? ' is-active' : ''}" src="/img/${f.img}" alt="${f.alt}" loading="lazy" width="960" height="960" sizes="(max-width: 1024px) 80vw, 600px" style="--pos: ${f.pos}" />`).join('\n              ')}
              <svg class="impact__ring" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="49" pathLength="1" /></svg>
            </div>
          </div>
          <div class="impact__body">
            <header class="section-head">
              <h2 class="section-title impact__title" id="impact-title">Our impact</h2>
              <p class="section-caption">Every number represents a life touched.</p>
            </header>
            <p class="lead"><strong>Behind every statistic is a person, a family, and a community</strong> that found support, dignity, and hope through Aleph.</p>
            <!-- On wide screens the figures share one slot: each rises in as its photo takes the circle -->
            <dl class="stats">
              ${IMPACT.map((f, i) => `<div class="stat${i === 0 ? ' is-active' : ''}"><dt>${f.dt}</dt><dd ${f.attrs}>${f.dd}</dd></div>`).join('\n              ')}
            </dl>
            <div class="impact__foot">
              <a class="btn btn--primary btn--sm" href="/about/impact/">See our work in action <svg class="chev"><use href="#i-chev"/></svg></a>
              <p class="impact__count" aria-hidden="true"><span data-impact-index>01</span> / ${String(IMPACT.length).padStart(2, '0')}</p>
            </div>
          </div>
        </div>
      </section>

      <section class="departments" aria-labelledby="dept-title">
        <div class="container">
          <header class="section-head reveal">
            <h2 class="section-title" id="dept-title">Our Departments</h2>
            <p class="section-caption">Support for every step of the journey.</p>
          </header>
          <div class="departments__grid">
            <div class="departments__media media reveal"><img src="/img/departments.jpg" alt="An Aleph volunteer leading a study session with men in a prison classroom" loading="lazy" width="560" height="760" /></div>
            <ul class="dept-list">
              <li><a href="/departments/alternative-sentencing/">Alternative Sentencing <svg class="icon"><use href="#i-arrow"/></svg></a></li>
              <li><a href="/departments/advocacy/">Advocacy Services <svg class="icon"><use href="#i-arrow"/></svg></a></li>
              <li><a href="/departments/prison-programs/">Prison Programs <svg class="icon"><use href="#i-arrow"/></svg></a></li>
              <li><a href="/departments/reentry/">Reentry Services <svg class="icon"><use href="#i-arrow"/></svg></a></li>
              <li><a href="/departments/family/">Family Services <svg class="icon"><use href="#i-arrow"/></svg></a></li>
              <li><a href="/departments/international-advocacy/">International Advocacy <svg class="icon"><use href="#i-arrow"/></svg></a></li>
              <li><a href="/departments/angel-program/">The Angel Program <svg class="icon"><use href="#i-arrow"/></svg></a></li>
            </ul>
          </div>
        </div>
      </section>
    </div>

    <!-- STORIES OF LIGHT (carousel) -->
    <section class="stories paper" aria-labelledby="stories-title">
      <div class="container">
        <header class="section-head reveal">
          <h2 class="section-title" id="stories-title">Stories of light</h2>
          <p class="section-caption">The people behind the work.</p>
        </header>
      </div>
      <div class="stories__track" data-carousel tabindex="0" aria-label="Stories carousel">
        <article class="story">
          <div class="story__media media">
            <img src="/img/story-1.jpg" alt="Joseph Smith speaking to camera" loading="lazy" width="440" height="560" sizes="(max-width: 720px) 82vw, 280px" />
            <p class="story__name">Joseph Smith</p>
          </div>
          <figure class="story__quote">
            <blockquote>Knowing that Aleph is there gives me strength, no matter where I am in the world</blockquote>
            <figcaption>Joseph Smith</figcaption>
          </figure>
        </article>
        <article class="story">
          <div class="story__media media">
            <img src="/img/story-2.jpg" alt="Angel Barak speaking at a table" loading="lazy" width="440" height="560" sizes="(max-width: 720px) 82vw, 280px" />
            <p class="story__name">Angel Barak</p>
          </div>
          <figure class="story__quote">
            <blockquote>Knowing that Aleph is there gives me strength, no matter where I am in the world</blockquote>
            <figcaption>Angel Barak</figcaption>
          </figure>
        </article>
        <article class="story">
          <div class="story__media media">
            <img src="/img/story-1.jpg" alt="Joseph Smith speaking to camera" loading="lazy" width="440" height="560" sizes="(max-width: 720px) 82vw, 280px" />
            <p class="story__name">Joseph Smith</p>
          </div>
          <figure class="story__quote">
            <blockquote>Knowing that Aleph is there gives me strength, no matter where I am in the world</blockquote>
            <figcaption>Joseph Smith</figcaption>
          </figure>
        </article>
      </div>
      <div class="stories__dots" data-carousel-dots role="group" aria-label="Choose story"></div>
    </section>

    <!-- OUR STORY: the founding year drifts across behind; the archive photo opens like a curtain and settles with parallax -->
    <section class="our-story paper" data-progress="through" aria-labelledby="story-title">
      <p class="our-story__year" aria-hidden="true">1981</p>
      <div class="container our-story__grid">
        <figure class="our-story__media">
          <div class="our-story__frame media"><img src="/img/our-story.jpg" alt="Archival black-and-white photo of a rabbi visiting a man behind prison bars" loading="lazy" width="560" height="560" sizes="(max-width: 1024px) 90vw, 520px" /></div>
          <figcaption>From the archive</figcaption>
        </figure>
        <div class="our-story__body">
          <header class="section-head reveal">
            <h2 class="section-title" id="story-title">Our story</h2>
            <p class="section-caption">A commitment that began in 1981.</p>
          </header>
          <div class="our-story__copy reveal">
            <p class="our-story__p1">Aleph Institute was founded in response to the needs of Jews facing some of life’s most difficult circumstances.</p>
            <p class="our-story__p2">What began as a commitment to care for individuals and families has grown into a broader mission of support, connection, and advocacy.</p>
          </div>
          <p class="our-story__statement reveal">Through every chapter, one principle has remained at the center: <em>no Jew should have to face a difficult moment alone.</em></p>
          <a class="link reveal" href="/about/our-story/">Read our story <svg class="chev"><use href="#i-chev"/></svg></a>
        </div>
      </div>
    </section>

    <!-- OUR INITIATIVES -->
    <section class="initiatives" aria-labelledby="init-title">
      <div class="container initiatives__grid">
        <header class="initiatives__head reveal">
          <h2 class="section-title" id="init-title">Our<br />initiatives</h2>
          <p class="section-caption">Focused care. Shared purpose.</p>
        </header>
        <article class="init-card init-card--wide reveal">
          <div class="init-card__text">
            <h3>Aleph Military</h3>
            <p>Supporting Jewish service members and their families with religious and educational resources, from recruitment and deployment through life as a veteran.</p>
            <a class="link" href="/initiatives/military/">Find support <svg class="chev"><use href="#i-chev"/></svg></a>
          </div>
          <div class="init-card__media media"><img src="/img/init-military.jpg" alt="Jewish service members in uniform smiling together" loading="lazy" width="760" height="480" /></div>
        </article>
        <article class="init-card reveal">
          <div class="init-card__text">
            <h3>Project 432</h3>
            <p>Helping students, young professionals and businesses navigate financial and legal challenges with integrity, guided by timeless Jewish values.</p>
            <a class="link" href="/initiatives/project-432/">Explore <svg class="chev"><use href="#i-chev"/></svg></a>
          </div>
        </article>
        <article class="init-card reveal">
          <div class="init-card__text">
            <h3>AIW</h3>
            <p>Approved initiative description pending.</p>
            <a class="link" href="/initiatives/aiw/">View resources <svg class="chev"><use href="#i-chev"/></svg></a>
          </div>
        </article>
      </div>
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

    <!-- CLOSING CTA (ref. Pryzm): end the journey on the two main actions -->
    <section class="closing paper" aria-labelledby="closing-title">
      <div class="container closing__inner reveal">
        <h2 class="closing__title" id="closing-title">No one alone.<br />No one forgotten.</h2>
        <p class="closing__lede">Whether you need support or want to give it, start here.</p>
        <div class="closing__ctas">
          <a class="btn btn--primary" href="/i-need-help/"><svg class="icon"><use href="#i-people"/></svg> I Need Help <svg class="chev"><use href="#i-chev"/></svg></a>
          <a class="btn btn--outline" href="/i-want-to-help/">I want to Help <svg class="chev"><use href="#i-chev"/></svg></a>
        </div>
      </div>
    </section>
`,
  });
