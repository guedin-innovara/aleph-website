import { layout, chev, PHONE, TEL } from '../layout.js';

// 404 (GitHub Pages and most static hosts serve /404.html for any missing path).
// Offers the four places most visitors are looking for instead of a dead end.
export const route = '404.html';

const row = ([href, t, d]) =>
  `            <li class="reveal"><a class="team-row" href="${href}"><span class="team-row__team">${t}</span><span class="team-row__email">${d}</span><span class="team-row__go" aria-hidden="true"><svg><use href="#i-arrow"/></svg></span></a></li>`;

export const render = () =>
  layout({
    title: 'Page not found — Aleph Institute',
    description: 'The page you were looking for has moved or no longer exists.',
    bodyClass: 'page-about',
    label: 'Page not found',
    current: '/404',
    main: `
    <section class="page-head" aria-labelledby="nf-title">
      <div class="container page-head__inner">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <ol><li><a href="/">Home</a></li><li aria-current="page">Page not found</li></ol>
        </nav>
        <h1 class="page-head__title" id="nf-title">This page has moved, but help hasn’t.</h1>
        <p class="page-head__lede">The link may be old, or the address may have a typo. If you need help, a person at Aleph is one call away. Here is where most people are headed.</p>
        <div class="page-head__actions">
          <a class="btn btn--call" href="${TEL}"><svg class="icon" aria-hidden="true"><use href="#i-phone"/></svg> Call ${PHONE}</a>
          <a class="btn btn--help-outline" href="/i-need-help/">Get help</a>
          <a class="btn btn--secondary" href="/">Back to home ${chev}</a>
        </div>
      </div>
    </section>
    <section class="contact-block" aria-labelledby="nf-more">
      <div class="container rail-layout">
        <div class="rail-layout__rail"><h2 class="rail-label reveal" id="nf-more">Popular pages</h2></div>
        <ul class="rail-layout__main team-list">
${[
  ['/i-need-help/', 'I need help', 'Support for you or someone you love, free of charge.'],
  ['/give/', 'Give', 'Donate, sponsor a need or volunteer.'],
  ['/programs/', 'Our work', 'Nine programs, from prison visits to reentry.'],
  ['/contact/', 'Contact', 'Call 305-864-5553 or write to the right team.'],
].map(row).join('\n')}
        </ul>
      </div>
    </section>
`,
  });
