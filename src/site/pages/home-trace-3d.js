import { chev } from '../layout.js';
import { renderWith, pill } from './home-trace.js';

/* VARIANT of Option 3 (/opcion-3/hero-3d/, Dec 9, 2026): the hero "Abrazo". Not linked from the site;
   every other section is Option 3's own.
   A photograph made for this page (a father kneeling to hold his son against a stone wall at golden
   hour) fills the hero behind the words, in depth: split in two layers, background and the pair, each
   projected from the photograph's own camera (src/hug25d.js, three.js, loaded only here). On load it
   draws itself in the pen and two tones of Option 3; pinned, the scroll brings the camera in from back
   and aside (the pair moves against the wall) to the photograph's own point of view, where the drawing
   gives way to the photograph (src/trace.js, deskHero). A coordinate readout sits in the corner.
   Without WebGL or with reduced motion: the photograph.
   Copy: the home's own. Styles: src/styles/home-trace.css (".t3-desk"). */
export const route = 'opcion-3/hero-3d/index.html';

const HERO = `
    <!-- 1 HERO "ABRAZO": the photograph of a father and son, in depth, drawn, then real -->
    <section class="t3-desk" data-t3-desk aria-labelledby="t3-title">
      <div class="t3-desk__stage">
        <div class="t3-desk__view" data-desk-view role="img" aria-label="A father kneels to hold his young son close against a stone wall at golden hour; their shadow falls on the stones">
          <img class="t3-desk__poster" src="/img/hero-hug.jpg" alt="" width="1717" height="916" fetchpriority="high" sizes="(max-aspect-ratio: 15/8) 188vh, 100vw" />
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
        <span class="t3-desk__xy" data-desk-xy aria-hidden="true">X −0.70 · Y 1.10 · Z 1.50</span>
      </div>
    </section>
`;

export const render = () => renderWith(HERO, ' page-t3-desk');
