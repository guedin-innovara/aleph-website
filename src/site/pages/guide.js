import { layout, chev } from '../layout.js';

/* RADIUS GUIDE (/guia/, Dec 2026). Unlinked page for the team: one standard for the corners of
   cards, photos and buttons on Option 2 (/opcion-2/). Spanish, for internal review.
   The values live in src/styles/tokens.css; page styles: src/styles/guide.css (scoped to .page-guide). */
export const route = 'guia/index.html';

const SCALE = [
  { token: '--radius-card', val: '24px', use: 'Tarjetas y paneles de color', ex: 'Puertas de "Where to start", panel de la misión, tarjeta de crisis, mosaicos', shape: 'card' },
  { token: '--radius-media', val: '16px', use: 'Fotos de 160 px o más', ex: 'Fotos de las puertas, lugares de la misión, fotos de programas, fotos del hero', shape: 'media' },
  { token: '--radius-thumb', val: '12px', use: 'Imágenes de menos de 160 px', ex: 'Miniaturas de historias, fotos del mosaico en móvil', shape: 'thumb' },
  { token: '--radius-full', val: '999px', use: 'Botones, píldoras y conmutadores', ex: 'Todos los botones, enlace "Saltar al contenido", etiquetas', shape: 'full' },
  { token: '50%', val: 'círculo', use: 'Avatares y caras', ex: 'Caras junto a las cifras de impacto', shape: 'round' },
];

const MAP = [
  ['Botones (Get help now, Donate, Call…)', '--radius-full'],
  ['Puertas "Where to start" (tarjeta)', '--radius-card'],
  ['Foto dentro de cada puerta', '--radius-media'],
  ['Panel "One principle, every chapter"', '--radius-card'],
  ['Tarjeta de crisis (llamar)', '--radius-card'],
  ['Fotos de los lugares (Courtrooms, Prisons…)', '--radius-media'],
  ['Fotos de programas (trío)', '--radius-media'],
  ['Fotos del hero (escritorio)', '--radius-media'],
  ['Fotos del hero (móvil, pequeñas)', '--radius-thumb'],
  ['Miniaturas de historias', '--radius-thumb'],
  ['Caras de impacto', '50%'],
  ['Copias de las iniciativas', '0 · excepción'],
];

export const render = () =>
  layout({
    title: '[Guía] Bordes y esquinas — Aleph Institute',
    description: 'Guía interna de radios para la Opción 2. No enlazada desde el sitio.',
    bodyClass: 'page-guide',
    label: 'Guía',
    current: '/',
    main: `
    <section class="g-hero">
      <div class="container">
        <p class="g-kicker">Guía interna · Opción 2</p>
        <h1 class="g-h1">Bordes y esquinas</h1>
        <p class="g-lede">Cinco valores para todas las esquinas de la Opción 2. Si un elemento no encaja en ninguno, se habla antes de inventar uno nuevo.</p>
      </div>
    </section>

    <section class="g-sec" aria-labelledby="g-scale">
      <div class="container">
        <h2 class="g-h2" id="g-scale">1. La escala</h2>
        <ul class="g-scale" role="list">
          ${SCALE.map((s) => `<li class="g-swatch">
            <span class="g-swatch__shape g-swatch__shape--${s.shape}" aria-hidden="true"></span>
            <code class="g-swatch__token">${s.token}</code>
            <span class="g-swatch__val">${s.val}</span>
            <strong class="g-swatch__use">${s.use}</strong>
            <span class="g-swatch__ex">${s.ex}</span>
          </li>`).join('\n          ')}
        </ul>
      </div>
    </section>

    <section class="g-sec g-sec--paper" aria-labelledby="g-live">
      <div class="container">
        <h2 class="g-h2" id="g-live">2. Ejemplos en vivo</h2>
        <p class="g-note">Estos ejemplos usan los mismos tokens que la página. Si cambia un token, cambian aquí y allá.</p>
        <div class="g-live">
          <div class="g-live__cell">
            <p class="g-cap">Botones · <code>--radius-full</code></p>
            <div class="g-btns">
              <a class="btn btn--call" href="#g-live">Get help now ${chev}</a>
              <a class="btn btn--primary" href="#g-live">Read our story ${chev}</a>
              <a class="btn btn--secondary" href="#g-live">I want to help ${chev}</a>
              <a class="btn btn--secondary btn--sm" href="#g-live">Pequeño</a>
            </div>
          </div>
          <div class="g-live__cell">
            <p class="g-cap">Tarjeta con foto · <code>--radius-card</code> + <code>--radius-media</code></p>
            <div class="g-card">
              <img class="g-card__photo" src="/img/need-help/loved-one-1.jpg" alt="" loading="lazy" width="720" height="540" />
              <p class="g-card__title">Tarjeta de 24 px</p>
              <p class="g-card__text">La foto interior usa 16 px: 24 − 8 de margen.</p>
            </div>
          </div>
          <div class="g-live__cell">
            <p class="g-cap">Panel · <code>--radius-card</code></p>
            <div class="g-panel"><p>No Jew should have to face a difficult moment alone.</p></div>
            <p class="g-cap g-cap--gap">Miniatura y avatar · <code>--radius-thumb</code> · <code>50%</code></p>
            <div class="g-row">
              <img class="g-thumb" src="/img/story-2.jpg" alt="" loading="lazy" width="96" height="96" />
              <img class="g-avatar" src="/img/impact/impact-staff.jpg" alt="" loading="lazy" width="56" height="56" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="g-sec" aria-labelledby="g-rules">
      <div class="container">
        <h2 class="g-h2" id="g-rules">3. Reglas</h2>
        <ol class="g-rules">
          <li><strong>Solo tokens.</strong> Nunca escribas un número suelto (<code>border-radius: 20px</code>). Usa <code>var(--radius-…)</code>. La única cifra permitida es <code>50%</code> para círculos.</li>
          <li><strong>Por tamaño, no por gusto.</strong> Una foto de 160 px o más lleva <code>--radius-media</code>; si es más pequeña, <code>--radius-thumb</code>.</li>
          <li><strong>Esquinas anidadas.</strong> Si algo redondeado va dentro de otra cosa redondeada: radio interior = radio exterior − margen (mínimo 8 px). Así las curvas quedan paralelas.</li>
          <li><strong>Todo lo que se pulsa es una píldora.</strong> Botones, enlaces tipo botón y conmutadores llevan <code>--radius-full</code>, a cualquier tamaño.</li>
          <li><strong>Una excepción documentada.</strong> Las copias de las iniciativas mantienen esquinas rectas a propósito: imitan papel fotográfico. Las fotos de las puertas usan 16 px con un marco de papel de 10 px y una inclinación de ±2°.</li>
        </ol>

        <div class="g-dd">
          <figure class="g-dd__item g-dd__item--do">
            <div class="g-card g-card--mini"><span class="g-card__photo g-card__photo--block"></span></div>
            <figcaption><strong>Sí</strong> · tarjeta 24, foto 16 (margen 8)</figcaption>
          </figure>
          <figure class="g-dd__item g-dd__item--dont">
            <div class="g-card g-card--mini g-card--bad"><span class="g-card__photo g-card__photo--block"></span></div>
            <figcaption><strong>No</strong> · la foto con el mismo radio que la tarjeta deja una curva gruesa en las esquinas</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section class="g-sec g-sec--paper" aria-labelledby="g-map">
      <div class="container">
        <h2 class="g-h2" id="g-map">4. Cada elemento de la Opción 2</h2>
        <table class="g-table">
          <thead><tr><th scope="col">Elemento</th><th scope="col">Token</th></tr></thead>
          <tbody>
            ${MAP.map(([el, t]) => `<tr><td>${el}</td><td><code>${t}</code></td></tr>`).join('\n            ')}
          </tbody>
        </table>
        <h3 class="g-h3">Para revisar el código</h3>
        <p class="g-note">Este comando muestra cualquier radio que no use un token (debe devolver solo <code>50%</code>):</p>
        <pre class="g-pre"><code>grep -n "border-radius" src/styles/home-alt.css src/styles/mission-places.css | grep -v "var(--radius"</code></pre>
      </div>
    </section>
`,
  });
