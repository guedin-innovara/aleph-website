import { chev } from '../layout.js';
import { renderWith, pill } from './home-trace.js';

/* REVIEW PAGE (/opcion-3/hero/, Dec 9, 2026): Option 3 "Trazo" with another hero, "Arco", for the team
   to compare with the photo hero on /opcion-3/. Not linked from the site. Every other section is the
   same page.
   Built from the Mobbin collection "Aleph Help": Coda's hero (a dark field, thin concentric arches,
   a mono pill, a title whose second line is set softer) and Humble's hero (the words on the left, the
   picture beside them). The home's photo sits in an arch-shaped window on the right, ringed by the
   arches. On load the arches draw themselves and the window rises; then, pinned, the scroll opens
   the window until the photo fills the screen while the words step aside (src/trace.js, arcHero).
   Copy: the home's own. Without JS or with reduced motion: the same layout, still.
   Styles: src/styles/home-trace.css (".t3-arc"). */
export const route = 'opcion-3/hero/index.html';

const HERO = `
    <!-- 1 HERO "ARCO" -->
    <section class="t3-arc" data-t3-arc aria-labelledby="t3-title">
      <div class="t3-arc__stage">
        <svg class="t3-arc__lines" aria-hidden="true" data-arc-lines></svg>
        <div class="t3-arc__text" data-arc-text>
          ${pill('Since 1981 · Free and confidential', 't3-pill--light')}
          <h1 class="t3-arc__title" id="t3-title"><span>No one alone.</span> <span class="t3-arc__soft">No one forgotten.</span></h1>
          <p class="t3-arc__lede">Aleph cares for people who are cut off from their communities: in prison, in the military, and in crisis. And for the families who wait for them at home.</p>
          <div class="t3-arc__actions">
            <a class="btn t3-btn-light" href="/i-need-help/">Get help now ${chev}</a>
            <a class="btn t3-btn-ghost" href="/i-want-to-help/">I want to help ${chev}</a>
          </div>
        </div>
        <div class="t3-arc__slot" data-arc-slot>
          <img class="t3-arc__img" data-arc-img src="/img/hero.jpg" alt="A father kneels to hold his young son close in a stone courtyard at golden hour, both wearing kippot" width="2880" height="1920" fetchpriority="high" sizes="100vw" />
        </div>
      </div>
    </section>
`;

export const render = () => renderWith(HERO);
