import { chev } from '../layout.js';
import { renderWith, pill } from './home-trace.js';
import { heroPhoto } from './home.js';

/* THE HOMEPAGE (since Dec 10, 2026). Hero and section 2 changed on Dec 10, 2026 (the hero will be a video):
   1 HERO: the previous homepage's photo hero, as it was (home.js heroPhoto: the father and son, the camera
     pushes in, defocuses and dissolves to paper). It already takes the coming video: set HERO_VIDEO in
     home.js and the footage replaces the photo push-in, scroll-scrubbed.
   2 OUR STORY: the scroll story that used to be the hero, now the transition out of it. The hero
     dissolves to paper and the drawing is there: the man alone behind bars; the blue of his shadows
     spreads over the page; it draws back to the watercolour of a father kneeling to hold his son; the
     watercolour becomes the photograph; the photograph shrinks into the frame of section 3 ("Where we
     show up"). One WebGL canvas (src/story.js) driven by the scroll (src/trace.js storyHero).
     Its words are the home's own (Option 3's hero lede); "Read our story" stays in section 3.
   Without WebGL or with reduced motion: the drawing as a still picture, the photograph below it.
   The earlier homepage is kept as a draft at /borradores/home-anterior/ (home.js).
   Styles: src/styles/home-trace.css (".t3-story"), home.css (".hero", via body.page-home). */
const HOME = {
  title: 'Aleph Institute — No one alone. No one forgotten.',
  description: 'Since 1981, Aleph has provided free support to people in prison, in the military, in crisis, and to their families, regardless of background or faith.',
};
/* the prototype's old address forwards to the homepage (relative, so it works under any base path) */
const FORWARD = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Aleph Institute</title>
  <meta name="robots" content="noindex" />
  <meta http-equiv="refresh" content="0; url=../../" />
  <link rel="canonical" href="/" />
</head>
<body><p>This page has moved to the <a href="/">Aleph Institute homepage</a>.</p></body>
</html>
`;

const STORY = `
    <!-- 2 OUR STORY: from a man alone to a father and son, scroll-driven (the transition out of the hero) -->
    <section class="t3-story t3-story--chapter" data-t3-story aria-labelledby="t3-story-title">
      <div class="t3-story__stage">
        <div class="t3-story__view" data-story-view>
          <img class="t3-story__poster" data-story-poster src="/img/story/prison.webp" alt="An illustration of a man sitting alone on the floor of a cell, behind bars" width="1672" height="941" loading="lazy" />
        </div>
        <div class="t3-story__text" data-story-text>
          ${pill('Our story')}
          <h2 class="t3-story__title t3-story__title--chapter" id="t3-story-title">Aleph cares for people who are cut off from their communities: in prison, in the military, and in crisis.</h2>
          <p class="t3-story__lede">And for the families who wait for them at home.</p>
        </div>
      </div>
      <!-- the end of the story, for reduced motion and no WebGL: the photograph, as a still -->
      <figure class="t3-story__still">
        <img src="/img/story/hug-photo.jpg" alt="At sunset, a father kneels under a tree and kisses his young son's forehead as they embrace" width="1935" height="813" loading="lazy" sizes="(max-width: 900px) 100vw, 80vw" />
      </figure>
    </section>
`;
const HERO = heroPhoto() + STORY;

/* the photo the hero ends on is also the first figure of section 2 (in place of the courtroom photo),
   so the frame it settles into goes on to draw that same picture */
const FIRST = 'src="/img/news/nearly-200-judges-prosecutors-lawyers-and-practitioners-attend-alephs-alternative-sentencing-summit-at-georgetown.jpg" alt="" loading="lazy" width="800" height="600"';
const home = () => {
  const html = renderWith(HERO, ' page-t3-story page-home', HOME);
  if (!html.includes(FIRST)) throw new Error('home-trace-story: the first figure of section 2 has moved');
  return html.replace(FIRST, 'src="/img/story/hug-photo.jpg" alt="" loading="lazy" width="1935" height="813"');
};
export const pages = () => [
  { route: 'index.html', html: home() },
  { route: 'opcion-3/historia/index.html', html: FORWARD },
];
