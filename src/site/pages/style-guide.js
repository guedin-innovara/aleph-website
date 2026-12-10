import { layout, chev, PHONE, TEL } from '../layout.js';
import { icon } from '../parts.js';

/* Aleph Institute — Visual Style Guide / v1 (internal, Dec 10 2026).
   Hidden route under /borradores/: noindex, kept out of the sitemap and robots (HIDDEN in
   scripts/generate.mjs) and linked from no menu. Every example below is the site's real component
   with its real classes, so the guide changes when the code does. Values in the swatch and type
   tables are read live from the computed CSS, not typed in.
   Three blocks, never mixed: 1 approved (in the code), 2 principles from the references,
   3 recommendations pending approval. Styles are inline and scoped to .page-guide. */

export const route = 'borradores/guia-de-estilos/index.html';

const HEAD = `
  <meta name="robots" content="noindex, nofollow" />
  <style>
    .page-guide main { padding-top: calc(88px + var(--space-8)); }
    .g-head { padding-bottom: var(--space-8); }
    .g-head h1 { font-family: var(--font-display); font-weight: 400; font-size: var(--text-hero); line-height: .98; letter-spacing: var(--track-hero); max-width: 16ch; }
    .g-head p { margin-top: var(--space-4); max-width: 44rem; font-size: var(--text-lg); line-height: 1.5; color: var(--color-text-2); }
    .g-toc { display: flex; flex-wrap: wrap; gap: var(--space-2) var(--space-5); margin-top: var(--space-6); }
    .g-toc a { font-size: var(--text-sm); font-weight: 600; color: var(--color-brand); }
    .g-toc a:hover { text-decoration: underline; text-underline-offset: 4px; }
    .g-part { padding-block: var(--space-9) 0; }
    .g-part__head { display: flex; flex-wrap: wrap; align-items: baseline; gap: var(--space-3) var(--space-5); padding-bottom: var(--space-6); }
    .g-part__num { font-family: var(--font-mono); font-size: var(--text-xs); letter-spacing: var(--track-label); text-transform: uppercase; padding: 4px 10px; border-radius: var(--radius-full); box-shadow: inset 0 0 0 1px currentColor; }
    .g-part__title { font-family: var(--font-display); font-weight: 400; font-size: var(--text-4xl); line-height: var(--leading-display); letter-spacing: var(--track-display); }
    .g-part--approved .g-part__num { color: var(--color-brand-dark); }
    .g-part--refs .g-part__num { color: #5d6544; }
    .g-part--pending .g-part__num { color: var(--color-coral-deeper); }
    .g-sec { padding-bottom: var(--space-8); }
    .g-sec .rail-layout__main > * + * { margin-top: var(--space-6); }
    .g-sec h3 { font-family: var(--font-display); font-weight: 400; font-size: var(--text-2xl); line-height: 1.15; letter-spacing: var(--track-display); }
    .g-sec h4 { font-size: var(--text-md); font-weight: 700; }
    .g-note { max-width: 46rem; color: var(--color-text-2); line-height: 1.6; }
    .g-note code, .g-table code, .g-rules code { font-family: var(--font-mono); font-size: .85em; background: var(--color-shell); padding: 1px 5px; border-radius: 4px; color: var(--color-text); }
    .g-rules { display: grid; gap: var(--space-2); max-width: 46rem; line-height: 1.55; }
    .g-rules li { position: relative; padding-left: 22px; }
    .g-rules li::before { content: ""; position: absolute; left: 4px; top: .65em; width: 8px; height: 1px; background: currentColor; }
    .g-rules--no li::before { width: 10px; height: 10px; top: .45em; left: 2px; background: none; border: 1px solid var(--color-coral-deep); border-radius: 50%; }
    .g-swatches { display: grid; grid-template-columns: repeat(auto-fill, minmax(168px, 1fr)); gap: var(--space-4); }
    .g-swatch { display: grid; gap: var(--space-2); font-size: var(--text-xs); }
    .g-swatch__chip { height: 88px; border-radius: var(--radius-thumb); box-shadow: inset 0 0 0 1px var(--color-line); display: grid; align-content: end; padding: 8px 10px; font-weight: 700; font-size: var(--text-sm); }
    .g-swatch b { font-size: var(--text-sm); }
    .g-swatch code { font-family: var(--font-mono); color: var(--color-text-2); }
    .g-table { width: 100%; border-collapse: collapse; font-size: var(--text-sm); }
    .g-table th, .g-table td { text-align: left; vertical-align: top; padding: var(--space-3) var(--space-3) var(--space-3) 0; border-bottom: 1px solid var(--color-line); }
    .g-table th { font-family: var(--font-mono); font-weight: 400; font-size: var(--text-xs); letter-spacing: var(--track-label); text-transform: uppercase; color: var(--color-text-2); }
    .g-scroll { overflow-x: auto; }
    .g-type-row { display: grid; grid-template-columns: minmax(0, 200px) minmax(0, 1fr); gap: var(--space-4); align-items: baseline; padding-block: var(--space-4); border-bottom: 1px solid var(--color-line); }
    .g-type-row:first-child { border-top: 1px solid var(--color-line); }
    .g-type-row__meta { font-family: var(--font-mono); font-size: var(--text-xs); letter-spacing: .02em; color: var(--color-text-2); line-height: 1.5; }
    .g-demo { padding: var(--space-6); border-radius: var(--radius-card); background: var(--color-surface); border: var(--border-card); }
    .g-demo--dark { background: var(--color-brand-dark); color: #fff; border: 0; }
    .g-demo--shell { background: var(--color-shell); border: 0; }
    .g-row { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-3); }
    .g-cap { display: block; margin-top: var(--space-2); font-family: var(--font-mono); font-size: var(--text-xs); letter-spacing: .02em; color: var(--color-text-2); }
    .g-demo--dark .g-cap { color: var(--color-text-inverse-2); }
    .g-spaces { display: grid; gap: var(--space-2); }
    .g-space { display: grid; grid-template-columns: 150px 1fr; align-items: center; gap: var(--space-3); font-family: var(--font-mono); font-size: var(--text-xs); color: var(--color-text-2); }
    .g-space i { display: block; height: 12px; background: var(--color-teal); border-radius: 2px; }
    .g-radii { display: flex; flex-wrap: wrap; gap: var(--space-4); }
    .g-radii div { width: 120px; height: 90px; background: var(--color-shell); box-shadow: inset 0 0 0 1px var(--color-line); display: grid; place-items: end start; padding: 8px; font-family: var(--font-mono); font-size: var(--text-xs); color: var(--color-text-2); }
    .g-media { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: var(--space-6); align-items: start; }
    .g-media figure { display: grid; gap: var(--space-3); }
    .g-frame { border-radius: var(--radius-media); overflow: hidden; box-shadow: var(--shadow-media); aspect-ratio: 4 / 5; background: var(--color-placeholder); }
    .g-frame img { width: 100%; height: 100%; object-fit: cover; }
    .g-frame--wide { aspect-ratio: 3 / 2; }
    .g-frame--paper { box-shadow: none; background: var(--color-bg); border-radius: 0; aspect-ratio: auto; }
    .g-frame--paper img { height: auto; object-fit: contain; mix-blend-mode: multiply; }
    .g-media figcaption { font-size: var(--text-sm); color: var(--color-text-2); line-height: 1.5; }
    .g-refs { display: grid; gap: 0; }
    .g-ref { display: grid; grid-template-columns: minmax(0, 180px) minmax(0, 1fr) minmax(0, 1fr); gap: var(--space-5); padding-block: var(--space-5); border-bottom: 1px solid var(--color-line); }
    .g-ref:first-child { border-top: 1px solid var(--color-line); }
    .g-ref h4 { font-family: var(--font-display); font-weight: 400; font-size: var(--text-xl); }
    .g-ref h4 + p { margin-top: var(--space-1); font-size: var(--text-sm); color: var(--color-text-2); }
    .g-ref p, .g-ref li { font-size: var(--text-sm); line-height: 1.55; }
    .g-ref strong { display: block; margin-bottom: var(--space-1); font-family: var(--font-mono); font-weight: 400; font-size: var(--text-xs); letter-spacing: var(--track-label); text-transform: uppercase; color: var(--color-text-2); }
    .g-ref a { color: var(--color-brand); text-decoration: underline; text-underline-offset: 3px; }
    .g-pending { display: grid; gap: 0; counter-reset: rec; }
    .g-pending li { counter-increment: rec; display: grid; grid-template-columns: 48px minmax(0, 1fr) minmax(0, 220px); gap: var(--space-4); padding-block: var(--space-4); border-bottom: 1px solid var(--color-line); line-height: 1.55; font-size: var(--text-sm); }
    .g-pending li:first-child { border-top: 1px solid var(--color-line); }
    .g-pending li::before { content: counter(rec, decimal-leading-zero); font-family: var(--font-mono); font-size: var(--text-xs); color: var(--color-coral-deeper); padding-top: 3px; }
    .g-pending b { display: block; font-size: var(--text-md); }
    .g-pending span { color: var(--color-text-2); }
    .g-motion { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: var(--space-4); }
    .g-motion button { display: grid; gap: var(--space-2); justify-items: start; padding: var(--space-4); border-radius: var(--radius-thumb); box-shadow: inset 0 0 0 1px var(--color-line); text-align: left; font-size: var(--text-sm); }
    .g-motion button:hover { background: var(--color-surface); }
    .g-motion i { display: block; width: 40px; height: 40px; border-radius: 8px; background: var(--color-brand); }
    .g-motion code { font-family: var(--font-mono); font-size: var(--text-xs); color: var(--color-text-2); }
    @media (max-width: 900px) {
      .g-ref, .g-pending li { grid-template-columns: 1fr; gap: var(--space-2); }
      .g-type-row { grid-template-columns: 1fr; gap: var(--space-1); }
    }
  </style>`;

/* One section of the guide on the site's own editorial rail (label left, content right) */
const sec = (id, label, body) => `
    <section class="g-sec" id="${id}" aria-labelledby="${id}-l">
      <div class="container rail-layout">
        <div class="rail-layout__rail"><h2 class="rail-label" id="${id}-l">${label}</h2></div>
        <div class="rail-layout__main">${body}
        </div>
      </div>
    </section>`;

const part = (n, cls, title) => `
    <div class="container g-part g-part--${cls}">
      <div class="g-part__head"><span class="g-part__num">${n}</span><h2 class="g-part__title">${title}</h2></div>
    </div>`;

const SW = [
  ['--color-brand-dark', 'Navy institucional', 'Acciones de ayuda (Call, Get help), superficies de crisis, texto de acento.', '#fff'],
  ['--color-brand', 'Azul de marca', 'Enlaces, botón primario, foco.', '#fff'],
  ['--color-brand-dark-hover', 'Navy hover', 'Hover de acciones de ayuda.', '#fff'],
  ['--color-brand-hover', 'Azul hover', 'Hover del primario.', '#fff'],
  ['--color-coral-deep', 'Coral AA', 'Solo Donate. Blanco encima: 4.5:1.', '#fff'],
  ['--color-coral', 'Coral de logo', 'Acentos gráficos: comillas, filetes. Nunca con texto blanco.', 'var(--color-brand-dark)'],
  ['--color-sage', 'Salvia', 'Acento de ilustración y logo. Sin texto encima.', 'var(--color-text)'],
  ['--color-teal', 'Turquesa', 'Foco sobre oscuro, hover en listas oscuras.', 'var(--color-text)'],
  ['--color-text', 'Tinta', 'Texto principal.', '#fff'],
  ['--color-text-2', 'Tinta 2', 'Texto secundario y metadatos. 5.28:1 sobre papel.', '#fff'],
  ['--color-bg', 'Papel', 'Fondo de todas las páginas.', 'var(--color-text)'],
  ['--color-surface', 'Blanco', 'Tarjetas, campos de formulario.', 'var(--color-text)'],
  ['--color-shell', 'Concha', 'Paneles suaves: formulario, notas, "Not sure?".', 'var(--color-text)'],
  ['--color-placeholder', 'Placeholder', 'Fondo de marcos de imagen mientras cargan.', 'var(--color-text)'],
  ['--color-surface-dark', 'Banda oscura', 'Banda de impacto (home anterior).', '#fff'],
];

const swatches = SW.map(
  ([v, name, use, ink]) => `
            <div class="g-swatch"><div class="g-swatch__chip" style="background:var(${v});color:${ink}">Aa</div><b>${name}</b><code data-var="${v}">${v}</code><span>${use}</span></div>`
).join('');

const CONTRAST = [
  ['--color-text', '--color-bg', 'Texto principal sobre papel'],
  ['--color-text-2', '--color-bg', 'Texto secundario sobre papel'],
  ['--color-brand', '--color-bg', 'Enlace sobre papel'],
  ['#ffffff', '--color-brand-dark', 'Blanco sobre navy (Call)'],
  ['#ffffff', '--color-coral-deep', 'Blanco sobre coral AA (Donate)'],
  ['#ffffff', '--color-coral', 'Blanco sobre coral de logo (no usar)'],
  ['--color-text-2', '--color-shell', 'Secundario sobre concha'],
];

const TYPE = [
  ['page-head__title', 'H1 de página interna', 'No one alone. No one forgotten.', 'font-family:var(--font-display);font-size:var(--text-hero);line-height:.98;letter-spacing:var(--track-hero)'],
  ['section-band__title', 'H2 de banda / capítulo', 'Ways to get involved', 'font-family:var(--font-display);font-size:var(--text-4xl);line-height:var(--leading-display);letter-spacing:var(--track-display)'],
  ['section-title · help-page__title', 'H2 de sección', 'What is happening right now?', 'font-family:var(--font-display);font-size:var(--text-3xl);line-height:var(--leading-display);letter-spacing:var(--track-display)'],
  ['help-block__title · office h3', 'H3 de bloque', 'What happens when you call', 'font-family:var(--font-display);font-size:var(--text-2xl);line-height:1.15'],
  ['team-row__team', 'H4 de fila', 'Alternative sentencing', 'font-family:var(--font-display);font-size:var(--text-xl);line-height:1.2'],
  ['can-list h3', 'H5 en sans (dentro de listas)', 'Send a rabbi to see them.', 'font-size:var(--text-lg);font-weight:600;line-height:1.3'],
  ['picker-row__title · call-steps h3', 'H6 / título de fila', 'Someone is coming home', 'font-size:var(--text-md);font-weight:600;line-height:1.35'],
  ['page-head__lede', 'Entradilla', 'Whether you need support or want to help, a real person will answer.', 'font-size:var(--text-xl);line-height:1.4;color:var(--color-text-2)'],
  ['body', 'Párrafo', 'A rabbi or chaplain can visit them where they are held, so they are not alone in there.', 'font-size:var(--text-md);line-height:var(--leading-body)'],
  ['picker-row__line · section-caption', 'Texto pequeño / pie', 'Housing, work and a plan for the months after release', 'font-size:var(--text-sm);line-height:1.45;color:var(--color-text-2)'],
  ['rail-label · news-row__date', 'Etiqueta mono', 'Ways to give', 'font-family:var(--font-mono);font-size:var(--text-xs);letter-spacing:var(--track-label);text-transform:uppercase;color:var(--color-text-3)'],
];

const typeRows = TYPE.map(
  ([cls, role, sample, style]) => `
            <div class="g-type-row"><div class="g-type-row__meta"><b style="font-family:var(--font-body);font-size:var(--text-sm);color:var(--color-text)">${role}</b><br />.${cls}<br /><span data-measure></span></div><p style="${style}" data-type>${sample}</p></div>`
).join('');

const SPACE = [
  ['--space-1', '4'], ['--space-2', '8'], ['--space-2-5', '10'], ['--space-3', '16'], ['--space-4', '20'], ['--space-5', '24'],
  ['--space-6', '32'], ['--space-7', '40'], ['--space-8', '48'], ['--space-9', '76'],
];

const render = () =>
  layout({
    title: '[Interno] Aleph Institute — Visual Style Guide / v1',
    description: 'Internal style guide. Not public.',
    bodyClass: 'page-guide',
    label: 'Style guide',
    head: HEAD,
    main: `
    <header class="container g-head">
      <p class="rail-label">Documento interno · no enlazado · noindex</p>
      <h1>Aleph Institute — Visual Style Guide / v1</h1>
      <p>Consolida lo que ya existe en el código a 10 dic 2026 (rama main 71abc11). Cada ejemplo es el componente real con sus clases reales; los valores de color, contraste y tipografía se leen en vivo del CSS calculado. Tres bloques separados: <b>1 · aprobado</b>, <b>2 · principios de referentes</b>, <b>3 · recomendaciones pendientes</b>.</p>
      <nav class="g-toc" aria-label="Contenido">
        <a href="#color">A · Color</a><a href="#type">B · Tipografía</a><a href="#layout">C · Layout</a><a href="#components">D · Componentes</a><a href="#art">E · Dirección de arte</a><a href="#motion">F · Movimiento</a><a href="#refs">2 · Referentes</a><a href="#pending">3 · Pendiente</a>
      </nav>
    </header>
${part('1 · Aprobado', 'approved', 'Lo que existe y está aprobado')}
${sec('color', 'A · Identidad y color', `
          <p class="g-note">Fuente: <code>src/styles/tokens.css</code> (espejo de las variables de Figma "Website 2.0" más el sistema Opción 3). El valor bajo cada nombre se lee del CSS en vivo.</p>
          <div class="g-swatches">${swatches}
          </div>
          <h3>Contrastes medidos</h3>
          <div class="g-scroll"><table class="g-table" data-contrast><thead><tr><th>Par</th><th>Uso</th><th>Ratio</th><th>WCAG</th></tr></thead><tbody>
${CONTRAST.map(([fg, bg, use]) => `            <tr data-fg="${fg}" data-bg="${bg}"><td><span style="display:inline-block;padding:2px 10px;border-radius:6px;background:${bg.startsWith('--') ? `var(${bg})` : bg};color:${fg.startsWith('--') ? `var(${fg})` : fg};font-weight:600">Aa</span> <code>${fg}</code> / <code>${bg}</code></td><td>${use}</td><td data-ratio></td><td data-grade></td></tr>`).join('\n')}
          </tbody></table></div>
          <h4>Reglas</h4>
          <ul class="g-rules">
            <li><b>Navy = ayuda.</b> Toda acción de "Call", "Get help" o callback es navy (<code>.btn--call</code>, <code>.btn--help-outline</code>). La tarjeta de arresto es la única superficie navy de I Need Help.</li>
            <li><b>Coral = dar.</b> Solo Donate usa coral, y siempre el tono AA <code>--color-coral-deep</code>. El coral del logo es acento gráfico, nunca fondo de texto.</li>
            <li><b>Papel, no blanco.</b> Las páginas viven sobre <code>--color-bg</code> #fbfaf7. El blanco puro se reserva para campos y tarjetas.</li>
            <li><b>Superficie oscura</b> (<code>.on-dark</code>): primario pasa a blanco con texto navy, secundario a contorno blanco, foco a turquesa o blanco.</li>
            <li>Salvia y turquesa no llevan texto: son color de ilustración, de foco y de estados.</li>
          </ul>`)}
${sec('type', 'B · Tipografía', `
          <p class="g-note">Tres familias, autoalojadas: <b>Hedvig Letters Serif</b> (display, 400), <b>Manrope</b> (texto, 400–700), <b>IBM Plex Mono</b> (solo etiquetas). Escala fluida de 375 a 1440 px. La columna izquierda muestra el tamaño calculado en esta ventana.</p>
          <div>${typeRows}
          </div>
          <h4>Enlaces</h4>
          <div class="g-row"><a class="link" href="#type">Read our story ${chev}</a><span class="g-cap">.link — azul, 14/500, subrayado y chevron en hover</span></div>
          <p>En texto corrido: <a class="inline-link" href="#type" style="color:var(--color-brand);font-weight:600">Alternative Sentencing</a> <span class="g-cap" style="display:inline">.inline-link</span></p>
          <ul class="g-rules">
            <li>Display siempre a peso 400; la jerarquía la da el tamaño, no el peso.</li>
            <li>Tracking: <code>--track-hero</code> −0.035em en H1, <code>--track-display</code> −0.03em en títulos serif, <code>--track-label</code> +0.08em en mono.</li>
            <li>Mono solo para metadatos (fechas, etiquetas de raíl, pies de cifra). Nunca en párrafos ni botones.</li>
            <li>Suelo de accesibilidad: 13 px (<code>--text-xs</code>).</li>
          </ul>`)}
${sec('layout', 'C · Layout y espacio', `
          <p class="g-note">Contenedor <code>--container</code> 1288 px + <code>--gutter</code> clamp(16, 5.5vw, 76). Ritmo de sección <code>--space-section</code> 96 → 160 px. Las páginas internas usan el <b>raíl editorial</b> (esta misma página): etiqueta mono a la izquierda en el 26 %, contenido en el 74 %, separados por filetes. En ≤900 px el raíl se apila.</p>
          <div class="g-spaces">
${SPACE.map(([v, px]) => `            <div class="g-space"><span>${v} · ${px}px</span><i style="width:var(${v})"></i></div>`).join('\n')}
            <div class="g-space"><span>--space-section</span><i style="width:var(--space-section)"></i></div>
            <div class="g-space"><span>--gutter</span><i style="width:var(--gutter)"></i></div>
          </div>
          <ul class="g-rules">
            <li><b>Plantillas en uso:</b> cabecera de página (<code>.page-head</code>) · raíl editorial (<code>.rail-layout</code>) · banda de sección (<code>.section-band</code>) · columna de lectura de 760 px (I Need Help, artículos).</li>
            <li><b>Asimetría:</b> 26/74 en el raíl, 7/5 texto–imagen en cabeceras con foto. Evitar rejillas simétricas de tres tarjetas iguales.</li>
            <li><b>Espacio negativo:</b> una idea por sección; título → 48 px → contenido.</li>
            <li>Breakpoints en el código: 1100 (cabecera y menú), 900 (raíl apilado), 720 (móvil, barra de teléfono), 560 y 359 (cabecera compacta).</li>
          </ul>`)}
${sec('components', 'D · Componentes', `
          <h3>Botones</h3>
          <div class="g-demo">
            <div class="g-row">
              <a class="btn btn--primary" href="#components">Primary ${chev}</a>
              <a class="btn btn--secondary" href="#components">Secondary</a>
              <a class="btn btn--call" href="${TEL}">${icon('phone')} Call ${PHONE}</a>
              <a class="btn btn--help-outline" href="#components">Request a callback</a>
              <a class="btn btn--donate" href="#components">${icon('heart')} Donate</a>
              <a class="btn btn--secondary btn--sm" href="#components">Small 40px</a>
            </div>
            <span class="g-cap">.btn 48px · .btn--sm 40px (44 en móvil) · píldora, 600, chevron que avanza 3px, presión scale(.97), foco 2px</span>
          </div>
          <div class="g-demo g-demo--dark on-dark">
            <div class="g-row"><a class="btn btn--primary" href="#components">${icon('phone')} Call now</a><a class="btn btn--secondary" href="#components">What to do</a></div>
            <span class="g-cap">.on-dark: primario blanco, secundario contorno blanco</span>
          </div>
          <h3>Filas y listas</h3>
          <div>
            <ul class="picker-rows" style="margin:0">
              <li><a class="picker-row" href="#components"><span class="picker-row__title">Someone is coming home</span><span class="picker-row__line">Housing, work and a plan for the months after release</span>${chev}</a></li>
            </ul>
            <span class="g-cap">.picker-row — selector de situación (I Need Help)</span>
          </div>
          <div>
            <ul class="team-list"><li class="is-in"><a class="team-row" href="#components"><span class="team-row__team">Reentry services</span><span class="team-row__email">reentry@aleph-institute.org</span><span class="team-row__go">${icon('arrow')}</span></a></li></ul>
            <span class="g-cap">.team-row — fila de índice con círculo de flecha (Contact, Give, Programs)</span>
          </div>
          <div class="faq">
            <details open><summary>Does it cost anything?<span class="faq__sign" aria-hidden="true"></span></summary><p>No. Aleph's help is free, and our advocacy is never tied to donations.</p></details>
            <details><summary>Do we need to be religious?<span class="faq__sign" aria-hidden="true"></span></summary><p>Ejemplo de acordeón: &lt;details&gt; nativo, accesible por teclado.</p></details>
          </div>
          <h3>Formularios</h3>
          <div class="g-demo g-demo--shell">
            <form class="callback" style="margin:0" onsubmit="return false" aria-label="Ejemplo de formulario (no envía)">
              <div class="callback__form">
                <div class="field"><label for="g-name">Your name</label><input id="g-name" autocomplete="off" /></div>
                <div class="field"><label for="g-phone">Phone number</label><input id="g-phone" type="tel" aria-invalid="true" aria-describedby="g-err" /><p id="g-err" class="field__error" style="font-size:var(--text-sm);color:#c4383a">Add a phone number so we can call you back.</p></div>
                <fieldset class="field toggle-set"><legend>Who is this about?</legend><div class="toggle-set__row"><label class="toggle"><input type="radio" name="g-about" /> <span>Me</span></label><label class="toggle"><input type="radio" name="g-about" checked /> <span>Family member</span></label></div></fieldset>
                <button class="btn btn--call callback__submit" type="button">Request a callback</button>
              </div>
            </form>
            <span class="g-cap">.field · input 52px radio 12 · foco borde azul + halo 3px · error rojo #c4383a con aria-invalid · .toggle (radio en píldora) · ejemplo no conectado</span>
          </div>
          <h3>Etiquetas y estados</h3>
          <div class="g-row"><span class="rail-label">Rail label</span><span class="news-row__date">Feb 13, 2025</span><span class="g-part__num" style="color:var(--color-brand-dark)">Píldora mono (home)</span></div>
          <ul class="g-rules">
            <li><b>Cabecera:</b> transparente sobre héroe, sólida a 72 px con papel 92 % y desenfoque (sin desenfoque en ≤720). Get help navy (relleno en I Need Help), Donate coral con latido, menú a pantalla completa.</li>
            <li><b>Pie:</b> cuatro columnas con títulos mono, wordmark serif gigante al final.</li>
            <li><b>Tarjetas:</b> radio 24, borde 1px navy 8 %, sin sombra; la imagen interior radio 16.</li>
            <li><b>Estados:</b> hover = color + chevron/flecha; foco = contorno 2px azul (turquesa o blanco sobre oscuro); disabled = opacidad .6.</li>
            <li><b>Táctil:</b> mínimo 44 px en todo lo pulsable en móvil.</li>
          </ul>`)}
${sec('art', 'E · Dirección de arte', `
          <div class="g-media">
            <figure><div class="g-frame"><img src="/img/need-help/loved-one-1.jpg" alt="Family members holding hands" loading="lazy" /></div><figcaption><b>Fotografía documental.</b> Personas reales, manos y gestos antes que caras posadas. Marco radio 16 + <code>--shadow-media</code> (filete + sombra navy larga y suave).</figcaption></figure>
            <figure><div class="g-frame g-frame--wide" style="box-shadow:none;border-radius:0;background:var(--color-bg)"><img src="/img/story/prison.webp" alt="Drawn man sitting behind bars, from the homepage story" loading="lazy" /></div><figcaption><b>Ilustración editorial 2D</b> de la historia de la home: dos tintas (navy y papel), figura en silueta que se funde con el papel; sin contorno de tarjeta.</figcaption></figure>
            <figure><div class="g-frame g-frame--paper"><img src="/img/want-to-help/tefillin.jpg" alt="Watercolour tefillin" loading="lazy" /></div><figcaption><b>Acuarela de objeto</b> (I Want to Help). Sobre papel, sin marco ni sombra, multiplicada para que el blanco del escaneo desaparezca.</figcaption></figure>
          </div>
          <ul class="g-rules">
            <li>La imagen se integra con el fondo: o va enmarcada como "hoja" con <code>--shadow-media</code>, o va directamente sobre papel sin marco. Nunca un recorte con fondo blanco sobre papel.</li>
            <li>Una imagen por idea. El texto manda en páginas de ayuda; la imagen acompaña, no decora.</li>
            <li><code>object-fit: cover</code> en marcos con proporción fija; nunca estirar. AVIF/WebP con srcset 480/960/1600 se generan al compilar.</li>
            <li>Profundidad: solo dos niveles (plano y hoja). Sin glassmorphism, sin degradados decorativos.</li>
          </ul>`)}
${sec('motion', 'F · Movimiento', `
          <div class="g-scroll"><table class="g-table"><thead><tr><th>Token / patrón</th><th>Valor</th><th>Dónde</th></tr></thead><tbody>
            <tr><td><code>--ease-out</code></td><td>cubic-bezier(.22, 1, .36, 1)</td><td>Toda entrada y hover</td></tr>
            <tr><td><code>--ease-in-out</code></td><td>cubic-bezier(.65, 0, .35, 1)</td><td>Cierre del menú</td></tr>
            <tr><td><code>--dur-fast / base / menu</code></td><td>160 / 200 / 300 ms</td><td>Presión, hover, cabecera</td></tr>
            <tr><td><code>.reveal</code></td><td>opacidad 600 ms + 12 px 500 ms</td><td>Bloques de páginas internas</td></tr>
            <tr><td><code>.page-head</code> inner-rise</td><td>700 ms, escalonado 80 ms</td><td>Cabeceras internas</td></tr>
            <tr><td>Filetes que se dibujan</td><td>scaleX 900 ms</td><td>Filas de Contact, Give, Programs</td></tr>
            <tr><td>Menú</td><td>cortina 450 ms + líneas 600 ms, escalonado 45 ms</td><td>Navegación</td></tr>
            <tr><td>Historia de la home (WebGL)</td><td>540svh escritorio / 410svh móvil</td><td>Solo home. No reutilizar.</td></tr>
          </tbody></table></div>
          <div class="g-motion" data-motion-demo>
            <button type="button" data-ease="var(--ease-out)" data-dur="200ms"><i></i>Hover / microinteracción<code>200ms --ease-out</code></button>
            <button type="button" data-ease="var(--ease-out)" data-dur="600ms"><i></i>Entrada de bloque<code>600ms --ease-out</code></button>
            <button type="button" data-ease="var(--ease-in-out)" data-dur="400ms"><i></i>Cierre<code>400ms --ease-in-out</code></button>
          </div>
          <ul class="g-rules">
            <li>Solo <code>transform</code> y <code>opacity</code>. Sin scroll suavizado ni parallax.</li>
            <li><code>prefers-reduced-motion</code>: las duraciones-token pasan a 0, <code>.reveal</code> se muestra fija, el menú no hace cortina y la historia de la home queda estática.</li>
            <li>En páginas de ayuda el movimiento es mínimo: nada debe retrasar el botón Call.</li>
          </ul>`)}
${part('2 · Referentes', 'refs', 'Principios tomados de los referentes')}
${sec('refs', '2 · Principios (no copias)', `
          <p class="g-note"><b>Fuentes consultadas de verdad:</b> la colección de Mobbin <a class="link" style="display:inline;font-size:inherit" href="https://mobbin.com/collections/5dde5279-454f-484d-b4e9-96fdc6c82c57">"Aleph Help"</a> (21 secciones, revisadas el 10 dic 2026) y el documento <code>docs/plan-elevacion-referentes.md</code> sobre Melius y Pryzm (30 nov 2026; no los volví a abrir en vivo). <b>Refero:</b> el acceso funciona, pero en el proyecto no hay registro de qué estilos de Refero se usaron, así que no se citan como fuente.</p>
          <div class="g-refs">
            <div class="g-ref"><div><h4>Daylight</h4><p>4 secciones</p></div><div><strong>Observado</strong><p>Título serif centrado sobre foto a sangre; etiqueta mono diminuta encima; retícula de filetes con fotos en celdas alternas; un solo CTA.</p></div><div><strong>Principio</strong><p>Una idea por pantalla. Etiqueta pequeña + titular grande + mucho aire. La retícula de filetes ordena sin cajas.</p></div></div>
            <div class="g-ref"><div><h4>Coda</h4><p>6 secciones</p></div><div><strong>Observado</strong><p>Etiquetas mono en píldora sobre línea discontinua; una cifra a la vez sobre arco; pestañas en píldora; tarjetas de color.</p></div><div><strong>Principio</strong><p>Las etiquetas mono marcan capítulos. Mostrar un dato por vez. (Descartado: tarjetas de color saturado y titulares en mayúsculas.)</p></div></div>
            <div class="g-ref"><div><h4>Humble</h4><p>7 secciones</p></div><div><strong>Observado</strong><p>Héroe dividido (titular izquierda, texto y CTAs derecha); pasos en escalera; línea de tiempo con puntos; FAQ en acordeón; pestañas con filete.</p></div><div><strong>Principio</strong><p>Palabras a la izquierda, acción a la derecha. Los procesos se cuentan como pasos con línea. Es la base de "What happens when you call".</p></div></div>
            <div class="g-ref"><div><h4>illoca</h4><p>4 secciones</p></div><div><strong>Observado</strong><p>Papel cuadriculado; paleta de dos tintas azul/papel; carta saliendo del sobre; escena dibujada a sangre; wordmark gigante en el pie.</p></div><div><strong>Principio</strong><p>Ilustración en dos tintas integrada al fondo, no pegada. La carta como gesto íntimo. Origen de la historia y del pie actuales.</p></div></div>
            <div class="g-ref"><div><h4>Melius · Pryzm</h4><p>doc. 30 nov</p></div><div><strong>Adoptado</strong><p>Serif display grande y cerrada; encabezado título-izquierda / acción-derecha; banda final de CTA; radios unificados 24/16; entradas 600/500 ms.</p></div><div><strong>Descartado</strong><p>Fondos oscuros continuos, estética tech, Lenis, muros de logos, collage flotante.</p></div></div>
          </div>`)}
${part('3 · Pendiente', 'pending', 'Recomendaciones pendientes de aprobación')}
${sec('pending', '3 · Propuestas', `
          <p class="g-note">Nada de esta lista está aplicado en producción. Cada punto necesita aprobación.</p>
          <ol class="g-pending">
            <li><div><b>Mover <code>.rail-layout</code> y <code>.rail-label</code> a pages.css</b><span>Hoy viven en home.css (la hoja de la home anterior, ahora borrador) aunque las usan 6 páginas internas. <code>.rail-label</code> conserva 0.06em en vez de <code>--track-label</code>.</span></div><span>Mantenimiento · sin cambio visual salvo +0.02em de tracking</span></li>
            <li><div><b>Un solo patrón de cabecera con foto</b><span>I Want to Help, Volunteer y las situaciones resuelven "texto + imagen" de tres formas distintas.</span></div><span>Coherencia · medio</span></li>
            <li><div><b>Acuarelas sin fondo blanco</b><span>En I Want to Help los objetos van sobre recortes con blanco: se integran mejor multiplicados sobre papel.</span></div><span>Dirección de arte · bajo esfuerzo</span></li>
            <li><div><b>I Need Help en el lenguaje de raíl</b><span>Es la única sección en columna de 760 px. Ver la versión de prueba en /borradores/i-need-help-v2/.</span></div><span>Fase 3 · en revisión</span></li>
            <li><div><b>Tokenizar el rojo de error</b><span><code>#c4383a</code> está escrito a mano en need-help.css.</span></div><span>Mantenimiento</span></li>
          </ol>`)}
    <div style="height:var(--space-section)"></div>
    <script>
      (() => {
        const cs = getComputedStyle(document.documentElement);
        const val = (v) => (v.startsWith('--') ? cs.getPropertyValue(v).trim() : v);
        document.querySelectorAll('[data-var]').forEach((el) => { el.textContent = el.dataset.var + ' · ' + val(el.dataset.var); });
        const rgb = (c) => { const d = document.createElement('i'); d.style.color = c; document.body.append(d); const m = getComputedStyle(d).color.match(/[\\d.]+/g).map(Number); d.remove(); return m.slice(0, 3); };
        const lum = (c) => { const [r, g, b] = rgb(c).map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
        document.querySelectorAll('[data-contrast] tr[data-fg]').forEach((tr) => {
          const a = lum(val(tr.dataset.fg)), b = lum(val(tr.dataset.bg));
          const r = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
          tr.querySelector('[data-ratio]').textContent = r.toFixed(2) + ':1';
          tr.querySelector('[data-grade]').textContent = r >= 7 ? 'AAA' : r >= 4.5 ? 'AA' : r >= 3 ? 'AA grande' : 'No pasa';
        });
        document.querySelectorAll('[data-type]').forEach((p) => {
          const s = getComputedStyle(p);
          p.closest('.g-type-row').querySelector('[data-measure]').textContent = Math.round(parseFloat(s.fontSize)) + 'px / ' + (parseFloat(s.lineHeight) / parseFloat(s.fontSize)).toFixed(2) + ' · ' + s.fontWeight + ' · ' + (s.letterSpacing === 'normal' ? '0' : s.letterSpacing);
        });
        const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
        document.querySelectorAll('[data-motion-demo] button').forEach((b) => b.addEventListener('click', () => {
          const i = b.querySelector('i');
          if (reduce) return;
          i.style.transition = 'none'; i.style.transform = 'translateX(0)'; i.offsetWidth;
          i.style.transition = 'transform ' + b.dataset.dur + ' ' + b.dataset.ease; i.style.transform = 'translateX(120px)';
          setTimeout(() => { i.style.transform = 'translateX(0)'; }, 900);
        }));
      })();
    </script>`,
  });

export { render };
