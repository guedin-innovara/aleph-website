import { chev } from '../layout.js';
import { renderWith, pill } from './home-trace.js';

/* VARIANT of Option 3 (/opcion-3/hero-3d/, Dec 9, 2026): the hero "Abrazo". Not linked from the site;
   every other section is Option 3's own.
   After illoca's desk scene (Mobbin, the "Aleph Help" collection): the home's hero photo, a father who
   kneels to hold his young son in a stone courtyard at golden hour, modelled in 3D and drawn flat in
   two tones, paper and brand blue, the two figures in navy. A wall of stone courses, cypresses over
   it, an olive tree; the low sun throws the shadow of their embrace onto the wall. It fills the hero
   behind the words, with a coordinate readout in the corner. On load its pen lines draw themselves,
   then the tones fill in. Pinned, the scroll drives the camera, from the whole courtyard to the two
   of them, from the side, and the sun sinks; it ends on the camera of the photograph made for this page
   (public/img/hero-hug-photo.jpg), which comes through, the silhouettes (src/hug-pair.webp, src/hug-olive.webp) lying on its people and its olive (src/trace.js deskHero, src/hug3d.js with three.js, loaded only here). Without WebGL or
   with reduced motion: a still picture of the same scene.
   Copy: the home's own. Styles: src/styles/home-trace.css (".t3-desk"). */
export const route = 'opcion-3/hero-3d/index.html';

const HERO = `
    <!-- 1 HERO "ABRAZO": the father and son of the home photo, in 3D, drawn in two tones -->
    <section class="t3-desk" data-t3-desk aria-labelledby="t3-title">
      <div class="t3-desk__stage">
        <div class="t3-desk__view" data-desk-view role="img" aria-label="An illustration of a father kneeling to hold his young son close in a stone courtyard, low sun behind them">
          <img class="t3-desk__poster t3-desk__poster--wide" src="/img/hero-hug.jpg" alt="" width="1920" height="1200" loading="lazy" sizes="(max-aspect-ratio: 8/5) 160vh, 100vw" />
          <img class="t3-desk__poster t3-desk__poster--tall" src="/img/hero-hug-tall.jpg" alt="" width="800" height="1734" loading="lazy" sizes="100vw" />
          <img class="t3-desk__photo" data-desk-photo src="/img/hero-hug-photo.jpg" alt="" width="1717" height="916" loading="lazy" sizes="(max-aspect-ratio: 15/8) 188vh, 100vw" />
        </div>
        <div class="t3-desk__text" data-desk-text>
          ${pill('Since 1981 · Free and confidential')}
          <h1 class="t3-desk__title" id="t3-title"><span>No one alone.</span> <span class="t3-soft">No one forgotten.</span></h1>
          <p class="t3-desk__lede">Aleph cares for people who are cut off from their communities: in prison, in the military, and in crisis. And for the families who wait for them at home.</p>
          <div class="t3-desk__actions">
            <a class="btn btn--call" href="/i-need-help/">Get help now ${chev}</a>
            <a class="btn btn--secondary" href="/i-want-to-help/">I want to help ${chev}</a>
          </div>
        </div>
        <span class="t3-desk__xy" data-desk-xy aria-hidden="true">X −1.70 · Y 1.70 · Z 6.40</span>
      </div>
    </section>
`;

export const render = () => renderWith(HERO, ' page-t3-desk');
