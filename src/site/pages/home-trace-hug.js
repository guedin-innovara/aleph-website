import { chev } from '../layout.js';
import { renderWith, pill } from './home-trace.js';

/* PROTOTYPE, phase 2 of the watercolour embrace (Dec 10, 2026): the approved scene of the father and son
   (public/img/story-hug/00-referencia.webp) rebuilt from its own layers, as supplied (01 father and son,
   02 olive, 03 floor and shadows; all 1933 × 814, one origin), in the hero, still. No scroll story yet.
   The four layers share one box (.t3-hug__scene): one size, one origin, one scale, so they cannot drift.
   ?fit=a|b|c|d compares the framings (see the CSS). Not linked; /opcion-3/historia/ is untouched.
   To drop it: delete this file and public/img/story-hug/. */
export const route = 'opcion-3/historia-abrazo/index.html';

const HERO = `
    <style>
      .t3-hug { --ivory: rgb(248 247 243); --ar: 1933 / 814; }
      .has-t3 .t3-hug.t3-story { height: auto; }
      .t3-hug .t3-story__stage { position: relative; height: 100svh; min-height: 560px; background: var(--ivory); }
      .t3-hug__scene { position: absolute; bottom: 0; aspect-ratio: var(--ar); z-index: 0; }
      .t3-hug__scene img { position: absolute; inset: 0; width: 100%; height: 100%; display: block; max-width: none; }
      /* a: the whole picture across the width (as the reference); b: full height, right edge on the page's;
         c: full height, the pair where the man sits in the first scene (two thirds across) */
      .t3-hug[data-fit="a"] .t3-hug__scene, .t3-hug[data-fit="d"] .t3-hug__scene { left: 0; width: 100%; }
      /* d: as a, the olive's crown (cut by the picture's own top edge) fading into the paper, as the bars' tops do */
      .t3-hug[data-fit="d"] .t3-hug__scene img:nth-child(2) { -webkit-mask-image: linear-gradient(180deg, transparent 0%, #000 30%); mask-image: linear-gradient(180deg, transparent 0%, #000 30%); }
      .t3-hug[data-fit="b"] .t3-hug__scene { right: 0; height: 100%; }
      .t3-hug[data-fit="c"] .t3-hug__scene { left: 66.5%; height: 100%; transform: translateX(-68.2%); }
      @media (max-aspect-ratio: 9/10) {
        .t3-hug[data-fit] .t3-hug__scene { left: 50%; right: auto; height: auto; width: 240%; transform: translateX(-68.2%); }
        .t3-hug .t3-story__stage::after { content: ""; position: absolute; inset: 0; z-index: 1; pointer-events: none;
          background: linear-gradient(180deg, rgb(248 247 243 / 0.96) 0%, rgb(248 247 243 / 0.85) 40%, rgb(248 247 243 / 0) 58%); }
      }
    </style>
    <section class="t3-story t3-hug" data-fit="d" aria-labelledby="t3-title">
      <div class="t3-story__stage">
        <div class="t3-hug__scene" aria-hidden="true">
          <img src="/img/story-hug/03-suelo.webp" alt="" width="1933" height="814" />
          <img src="/img/story-hug/02-olivo.webp" alt="" width="1933" height="814" />
          <img src="/img/story-hug/01-padre-nino.webp" alt="" width="1933" height="814" fetchpriority="high" />
        </div>
        <div class="t3-story__text">
          ${pill('Since 1981 · Free and confidential')}
          <h1 class="t3-story__title" id="t3-title"><span>No one alone.</span> <span class="t3-soft">No one forgotten.</span></h1>
          <p class="t3-story__lede">Aleph cares for people who are cut off from their communities: in prison, in the military, and in crisis. And for the families who wait for them at home.</p>
          <div class="t3-story__actions">
            <a class="btn btn--call" href="/i-need-help/">Get help now ${chev}</a>
            <a class="btn btn--secondary" href="/i-want-to-help/">I want to help ${chev}</a>
          </div>
        </div>
      </div>
    </section>
    <script>(() => { const f = new URLSearchParams(location.search).get('fit'); if (/^[abcd]$/.test(f || '')) document.querySelector('.t3-hug').dataset.fit = f; })();</script>
`;

export const render = () => renderWith(HERO, ' page-t3-story page-t3-hug');
