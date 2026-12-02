import { layout, chev } from '../layout.js';

// Resources for professionals (template B): one page for the people who work alongside Aleph:
// chaplains, defense attorneys and justice officials. Facts from aleph-institute.org (checked
// Dec 2, 2026): /programs/prison-programs/{holiday-programs-and-supplies, educational-programs-and-materials,
// rabbinical-visitations, order-passover-supplies, liberator-2} and /programs/clemency-work.
// Program detail lives on the program pages; this page routes each audience to what it needs.
export const route = 'resources/index.html';

const UP = 'https://aleph-institute.org/wp-content/uploads';
const ORDERS = [
  [`${UP}/2026/01/JewishSuppIy.com-Chaplains-Passover-Order-Form-2026.pdf`, 'Passover order form for chaplains', 'PDF · paid orders from chaplains, 2026'],
  [`${UP}/2026/01/Inmate-S.P.O.-Commissary-Passover-Order-Form-2026.pdf`, 'Passover order form for S.P.O. and commissary', 'PDF · orders placed by people in custody, 2026'],
  ['https://www.jewishsupply.com/', 'Place a paid order', 'All paid orders go through JewishSupply.com'],
];
const LIBERATOR = `${UP}/2026/11/Liberator_Chanukah_5787-web.pdf`;

const CHAPLAINS = [
  ['Holiday programs and supplies', 'Rabbis and volunteers lead services in facilities nationwide. We ship shofars, machzorim, lulavim and esrogim and sukkahs for the High Holidays, menorahs and candles for Chanukah, mishloach manot for Purim, and seder plates and matzah for Passover.'],
  ['Correspondence courses', 'The Sparks of Light courses, from Hebrew reading to Jewish law and Tanya, are accredited by the Federal Bureau of Prisons under the First Step Act.'],
  ['Torah on the Phone', 'A weekly 15-minute call with a volunteer mentor for anyone who wants to learn and ask questions.'],
  ['Audio and tablet learning', 'Free classes, texts and books on prison-approved tablets and MP3 players.'],
  ['Rabbinical visits', 'More than 750 people visited each month, and a summer program that reaches over 300 facilities so no one goes a year without a visit.'],
  ['Tefillin, tzitzit and books', 'Free for those who commit to using them and cannot afford them, along with Jewish books on ethics, Chassidism and inspiration.'],
];

const ATTORNEYS = [
  ['/programs/alternative-sentencing/', 'Alternative sentencing', 'When invited by a client and counsel, we prepare and present alternatives to long incarceration.'],
  ['/programs/advocacy/', 'Clemency and compassionate release', 'Direct advocacy and case stewardship, alone or with partner organizations.'],
  ['mailto:altsentencing@aleph-institute.org', 'Refer a client', 'altsentencing@aleph-institute.org'],
];

const OFFICIALS = [
  ['Religious accommodation', 'Kosher food, religious items and the time and space to observe.'],
  ['Health and humanitarian needs', 'Urgent medical care, furloughs and conditions of confinement.'],
  ['Designation and transfers', 'Facility designation and international treaty transfers.'],
  ['Policy and reform', 'Work with courts, prosecutors and advocates, including support for the First Step Act.'],
];

const svc = (items) => `
          <ol class="svc-list">
${items.map(([t, d], n) => `            <li class="svc reveal"><span class="svc__n" aria-hidden="true">${String(n + 1).padStart(2, '0')}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('\n')}
          </ol>`;

const rows = (items) => `
          <ul class="team-list">
${items.map(([href, t, d]) => `            <li class="reveal"><a class="team-row" href="${href}"><span class="team-row__team">${t}</span><span class="team-row__email">${d}</span><span class="team-row__go" aria-hidden="true"><svg><use href="#i-arrow"/></svg></span></a></li>`).join('\n')}
          </ul>`;

const rail = (id, label, body) => `
    <section class="contact-block" id="${id}" aria-labelledby="${id}-title">
      <div class="container rail-layout">
        <div class="rail-layout__rail"><h2 class="rail-label reveal" id="${id}-title">${label}</h2></div>
        <div class="rail-layout__main">${body}
        </div>
      </div>
    </section>`;

export const render = () =>
  layout({
    title: 'Resources for chaplains, attorneys &amp; officials — Aleph Institute',
    description: 'Holiday supplies and order forms, accredited courses and visits for chaplains; alternative sentencing and clemency for attorneys; advocacy for justice officials.',
    bodyClass: 'page-about',
    label: 'Resources',
    current: '/resources/',
    main: `
    <section class="page-head" aria-labelledby="res-title">
      <div class="container page-head__inner">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <ol><li><a href="/">Home</a></li><li aria-current="page">Resources for professionals</li></ol>
        </nav>
        <h1 class="page-head__title" id="res-title">Working with someone in custody? We can help.</h1>
        <p class="page-head__lede">Aleph works alongside chaplains, defense attorneys and justice officials across the country. Every service is free, and open to people of all backgrounds and faiths.</p>
        <div class="page-head__actions">
          <a class="btn btn--primary" href="#chaplains">For chaplains ${chev}</a>
          <a class="btn btn--secondary" href="#attorneys">For attorneys</a>
          <a class="btn btn--secondary" href="#officials">For officials</a>
        </div>
      </div>
    </section>
${rail('chaplains', 'For chaplains', `
          <p class="story-p story-p--first reveal">What Aleph can bring to the people in your facility, all year round. To enroll someone in a course or request materials, write to <a class="inline-link" href="mailto:courses@aleph-institute.org">courses@aleph-institute.org</a>.</p>${svc(CHAPLAINS)}
          <h3 class="checklist__title reveal">Order holiday supplies</h3>${rows(ORDERS)}
          <p class="doc-request reveal">Read the latest issue of <a class="inline-link" href="${LIBERATOR}">The Liberator</a>, Aleph’s magazine for people who are incarcerated (Chanukah 5787 / 2026, PDF).</p>`)}
${rail('attorneys', 'For attorneys', `
          <p class="story-p story-p--first reveal">Aleph has worked with defense counsel for four decades, and federal and state courts have imposed alternative sentences based in part on factors we identified.</p>${rows(ATTORNEYS)}
          <p class="doc-request reveal">Aleph’s advocacy is never tied to donations. Under our no-donation policy for advocacy, gifts connected to a case are declined or refunded.</p>`)}
${rail('officials', 'For officials', `
          <p class="story-p story-p--first reveal">Our advocacy team works with local, state and federal agencies, handling each case with care and professionalism.</p>${svc(OFFICIALS)}`)}

    <section class="help-band-wrap" aria-labelledby="band-title">
      <div class="container rail-layout">
        <div class="rail-layout__rail"><p class="rail-label reveal">Contact</p></div>
        <div class="rail-layout__main help-band reveal">
          <h2 class="help-band__title" id="band-title">Talk to our advocacy team.</h2>
          <p class="help-band__text"><strong>All of Aleph’s services are free.</strong> <a href="tel:+13058645553">305-864-5553</a><span aria-hidden="true"> · </span><a href="mailto:advocacy@aleph-institute.org">advocacy@aleph-institute.org</a></p>
        </div>
      </div>
    </section>
`,
  });
