import { chev } from '../layout.js';
import { renderWith, pill } from './home-trace.js';

/* VARIANT of Option 3 (/opcion-3/hero-3d/, Dec 9, 2026): the hero "Mesa". Not linked from the site;
   every other section is Option 3's own.
   After illoca's desk scene (Mobbin, the "Aleph Help" collection): a room modelled in 3D and drawn
   flat in two tones, paper and brand blue, with a navy figure. Here it is a kitchen table: someone
   writing a letter, a lamp, a mug, a phone, the envelope, a framed family photo; the window throws
   its cross across the floor. It sits as a sheet on graph paper (tab "Fig. 00", a coordinate
   readout), beside the words. On load its pen lines draw themselves, then the tones fill in. Pinned,
   the scroll opens the sheet to the full screen while the camera moves from the whole room to over
   the writer's shoulder and the light turns (src/trace.js deskHero, src/desk3d.js with three.js,
   loaded only here). Without WebGL or with reduced motion: a still picture of the same scene.
   Copy: the home's own. Styles: src/styles/home-trace.css (".t3-desk"). */
export const route = 'opcion-3/hero-3d/index.html';

const HERO = `
    <!-- 1 HERO "MESA": a kitchen table in 3D, drawn in two tones -->
    <section class="t3-desk" data-t3-desk aria-labelledby="t3-title">
      <div class="t3-desk__stage">
        <div class="t3-desk__text" data-desk-text>
          ${pill('Since 1981 · Free and confidential')}
          <h1 class="t3-desk__title" id="t3-title"><span>No one alone.</span> <span class="t3-soft">No one forgotten.</span></h1>
          <p class="t3-desk__lede">Aleph cares for people who are cut off from their communities: in prison, in the military, and in crisis. And for the families who wait for them at home.</p>
          <div class="t3-desk__actions">
            <a class="btn btn--call" href="/i-need-help/">Get help now ${chev}</a>
            <a class="btn btn--secondary" href="/i-want-to-help/">I want to help ${chev}</a>
          </div>
        </div>
        <figure class="t3-desk__sheet">
          <span class="t3-sheet__tab" aria-hidden="true">Fig. 00 — Kitchen table</span>
          <div class="t3-desk__hole" data-desk-hole></div>
          <span class="t3-desk__xy" data-desk-xy aria-hidden="true">X 2.20 · Y 2.50 · Z 3.70</span>
        </figure>
        <div class="t3-desk__view" data-desk-view role="img" aria-label="An illustration of a kitchen table by a window: someone sits writing a letter, beside a lamp, a mug, a phone, an envelope and a framed family photo">
          <img class="t3-desk__poster" src="/img/hero-desk.jpg" alt="" width="1600" height="1200" fetchpriority="high" sizes="(max-width: 900px) 100vw, 50vw" />
        </div>
      </div>
    </section>
`;

export const render = () => renderWith(HERO, ' page-t3-desk');
