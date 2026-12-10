import { chev } from '../layout.js';
import { renderWith, pill } from './home-trace.js';

/* PROTOTYPE of Option 3 (/opcion-3/historia/, Dec 9, 2026): cinematic scroll storytelling. Not linked from
   the site; every other section is Option 3's own. Isolation → transition → connection → humanity → hope:
   1 the hero as approved: words left, the man sitting alone behind bars right (public/img/story/prison.webp);
   2 the blue of his shadows spreads over the page, from the shapes of the drawing itself, the bars fade;
   3 the blue draws back to the watercolour of a father kneeling to hold his son, the olive beside them
     (public/img/story/hug-scene.webp, the approved picture, shown through masks of its layers);
   4 the watercolour becomes the photograph: the real people dissolve in where the drawn ones are, then the
     wall, the paving and the olive spread out from them (public/img/hero-hug-photo.jpg);
   5 the photograph shrinks into the frame of section 2, whose words come in beside it.
   One WebGL canvas, one fragment shader (src/story.js), driven by the scroll (src/trace.js storyHero);
   the fields it thresholds are made from the pictures themselves (public/img/story/*-field.png).
   Without WebGL or with reduced motion: the hero as a still picture, the photograph below it.
   Copy: the home's own. Styles: src/styles/home-trace.css (".t3-story"). */
export const route = 'opcion-3/historia/index.html';

const HERO = `
    <!-- 1 HERO "HISTORIA": from a man alone to a father and son, scroll-driven -->
    <section class="t3-story" data-t3-story aria-labelledby="t3-title">
      <div class="t3-story__stage">
        <div class="t3-story__view" data-story-view>
          <img class="t3-story__poster" data-story-poster src="/img/story/prison.webp" alt="An illustration of a man sitting alone on the floor of a cell, behind bars" width="1672" height="941" fetchpriority="high" />
        </div>
        <div class="t3-story__text" data-story-text>
          ${pill('Since 1981 · Free and confidential')}
          <h1 class="t3-story__title" id="t3-title"><span>No one alone.</span> <span class="t3-soft">No one forgotten.</span></h1>
          <p class="t3-story__lede">Aleph cares for people who are cut off from their communities: in prison, in the military, and in crisis. And for the families who wait for them at home.</p>
          <div class="t3-story__actions">
            <a class="btn btn--call" href="/i-need-help/">Get help now ${chev}</a>
            <a class="btn btn--secondary" href="/i-want-to-help/">I want to help ${chev}</a>
          </div>
        </div>
      </div>
      <!-- the end of the story, for reduced motion and no WebGL: the photograph, as a still -->
      <figure class="t3-story__still">
        <img src="/img/hero-hug-photo.jpg" alt="A father kneels in a stone courtyard to hold his young son close" width="1717" height="916" loading="lazy" sizes="(max-width: 900px) 100vw, 80vw" />
      </figure>
    </section>
`;

/* the photo the hero ends on is also the first figure of section 2 (in place of the courtroom photo),
   so the frame it settles into goes on to draw that same picture */
const FIRST = 'src="/img/news/nearly-200-judges-prosecutors-lawyers-and-practitioners-attend-alephs-alternative-sentencing-summit-at-georgetown.jpg" alt="" loading="lazy" width="800" height="600"';
export const render = () => {
  const html = renderWith(HERO, ' page-t3-story');
  if (!html.includes(FIRST)) throw new Error('home-trace-story: the first figure of section 2 has moved');
  return html.replace(FIRST, 'src="/img/hero-hug-photo.jpg" alt="" loading="lazy" width="1717" height="916"');
};
