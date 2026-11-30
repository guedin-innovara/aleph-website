import { layout } from '../layout.js';

export const route = 'index.html';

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
    <section class="hero on-dark" data-hero aria-labelledby="hero-title">
      <div class="hero__sticky">
        <div class="hero__media media" data-hero-media>
          <img src="/img/hero.jpg" alt="A father in a kippah embracing his young son outdoors in warm evening light" width="2880" height="1900" fetchpriority="high" sizes="100vw" />
        </div>
        <div class="container hero__content" data-hero-content>
          <h1 class="hero__title" id="hero-title">No one alone.<br />No one forgotten.</h1>
          <p class="hero__lede">Since 1981, Aleph has provided free support to people in prison, in the military, in crisis, and to their families, regardless of background or faith.</p>
          <div class="hero__ctas">
            <a class="btn btn--primary" href="/i-need-help/"><svg class="icon"><use href="#i-people"/></svg> I Need Help <svg class="chev"><use href="#i-chev"/></svg></a>
            <a class="btn btn--ghost" href="/i-want-to-help/">I want to Help <svg class="chev"><use href="#i-chev"/></svg></a>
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
        <div class="mission__grid">
          <div class="mission__media media reveal"><img src="/img/mission.jpg" alt="Aleph rabbi speaking at a podium" loading="lazy" width="320" height="400" sizes="230px" /></div>
          <div class="mission__body reveal">
            <p class="lead"><strong>For over 40 years, Aleph has been a constant presence in courtrooms,</strong> prisons, military bases, and kitchen tables — walking with individuals and families in crisis with dignity, compassion, and unwavering commitment.</p>
            <a class="btn btn--primary btn--sm" href="/about/">About Aleph <svg class="chev"><use href="#i-chev"/></svg></a>
          </div>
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
      <section class="impact" aria-labelledby="impact-title">
        <div class="container impact__grid">
          <dl class="stats">
            <div class="stat reveal"><dt>Serving communities since</dt><dd data-count="1981" data-plain>1981</dd></div>
            <div class="stat reveal"><dt>Staff members</dt><dd data-count="75" data-suffix="+">75+</dd></div>
            <div class="stat reveal"><dt>Serving communities since</dt><dd data-count="500">500</dd></div>
            <div class="stat reveal"><dt>Countries reached through international advocacy</dt><dd data-count="40" data-suffix="+">40+</dd></div>
          </dl>
          <div class="impact__body reveal">
            <header class="section-head">
              <h2 class="section-title" id="impact-title">Our impact</h2>
              <p class="section-caption">Every number represents a life touched.</p>
            </header>
            <p class="lead"><strong>Behind every statistic is a person, a family, and a community</strong> that found support, dignity, and hope through Aleph.</p>
            <a class="btn btn--primary btn--sm" href="/about/impact/">See our work in action <svg class="chev"><use href="#i-chev"/></svg></a>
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
            <button class="story__play" type="button" aria-label="Play Joseph Smith’s story"><svg class="icon"><use href="#i-play"/></svg></button>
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
            <button class="story__play" type="button" aria-label="Play Angel Barak’s story"><svg class="icon"><use href="#i-play"/></svg></button>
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
            <button class="story__play" type="button" aria-label="Play story"><svg class="icon"><use href="#i-play"/></svg></button>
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

    <!-- OUR STORY -->
    <section class="our-story paper" aria-labelledby="story-title">
      <div class="container">
        <header class="section-head reveal">
          <h2 class="section-title" id="story-title">Our story</h2>
          <p class="section-caption">A commitment that began in 1981.</p>
        </header>
        <div class="our-story__grid">
          <div class="our-story__media media reveal"><img src="/img/our-story.jpg" alt="Archival black-and-white photo of a rabbi visiting a man behind prison bars" loading="lazy" width="560" height="560" /></div>
          <div class="our-story__body reveal">
            <p class="our-story__p1">Aleph Institute was founded in response to the needs of Jews facing some of life’s most difficult circumstances.</p>
            <p class="our-story__p2">What began as a commitment to care for individuals and families has grown into a broader mission of support, connection, and advocacy.</p>
            <p class="our-story__statement">Through every chapter, one principle has remained at the center: no Jew should have to face a difficult moment alone.</p>
            <a class="link" href="/about/our-story/">Read our story <svg class="chev"><use href="#i-chev"/></svg></a>
          </div>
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
              <h3><a href="#">Surfside hosts largest Jewish military sympo…</a></h3>
              <p class="news-item__date">February 18, 2026 · 9:41 AM EST</p>
            </div>
            <a class="link news-item__more" href="#" tabindex="-1" aria-hidden="true">View more <svg class="chev"><use href="#i-chev"/></svg></a>
          </li>
          <li class="news-item reveal">
            <div class="news-item__media media"><img src="/img/news-2.jpg" alt="" loading="lazy" width="280" height="180" sizes="140px" /></div>
            <div class="news-item__text">
              <h3><a href="#">Advocates, service members push for US…</a></h3>
              <p class="news-item__date">February 18, 2026 · 9:41 AM EST</p>
            </div>
            <a class="link news-item__more" href="#" tabindex="-1" aria-hidden="true">View more <svg class="chev"><use href="#i-chev"/></svg></a>
          </li>
          <li class="news-item reveal">
            <div class="news-item__media media"><img src="/img/news-3.jpg" alt="" loading="lazy" width="280" height="180" sizes="140px" /></div>
            <div class="news-item__text">
              <h3><a href="#">He Cried to His Mother in Prison: ‘I Also…</a></h3>
              <p class="news-item__date">February 18, 2026 · 9:41 AM EST</p>
            </div>
            <a class="link news-item__more" href="#" tabindex="-1" aria-hidden="true">View more <svg class="chev"><use href="#i-chev"/></svg></a>
          </li>
        </ul>
      </div>
    </section>
`,
  });
