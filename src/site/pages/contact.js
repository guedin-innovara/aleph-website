import { layout, chev } from '../layout.js';

// Contact (template D). Offices, phones and team emails from aleph-institute.org/contact-us
// (checked Dec 1, 2026). The quick actions put calling first: most people writing in are in crisis.
export const route = 'contact/index.html';

const OFFICES = [
  {
    city: 'Surfside, Florida',
    name: 'National Headquarters',
    note: 'Joseph &amp; Sterna Gutnick National Headquarters',
    teams: 'Prison and military services',
    address: '9540 Collins Avenue<br />Surfside, FL 33154',
    phone: ['305-864-5553', '+13058645553'],
    fax: '305-864-5675',
  },
  {
    city: 'Los Angeles, California',
    name: 'Los Angeles Office',
    teams: 'Advocacy and alternative sentencing',
    address: '7304 Beverly Blvd #153<br />Los Angeles, CA 90036',
    phone: ['310-598-2142', '+13105982142'],
    fax: '323-297-4380',
  },
  {
    city: 'Brooklyn, New York',
    name: 'New York Office',
    teams: 'Family services',
    address: '543 Maple St, Suite 1<br />Brooklyn, NY 11225',
    phone: ['347-76-ALEPH (25374)', '+13477625374'],
    fax: '212-918-3468',
  },
];

const TEAMS = [
  ['General information', 'info@aleph-institute.org'],
  ['Family services', 'feels@aleph-institute.org'],
  ['Advocacy', 'advocacy@aleph-institute.org'],
  ['Alternative sentencing', 'altsentencing@aleph-institute.org'],
  ['Reentry services', 'reentry@aleph-institute.org'],
  ['Reception', 'receptionist@aleph-institute.org'],
];

export const render = () =>
  layout({
    title: 'Contact — Aleph Institute',
    description: 'Call, write or visit the Aleph Institute: offices in Surfside, Los Angeles and Brooklyn. All services are free.',
    bodyClass: 'page-contact',
    label: 'Contact',
    current: '/contact/',
    main: `
    <section class="page-head" aria-labelledby="contact-title">
      <div class="container page-head__inner">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <ol><li><a href="/">Home</a></li><li aria-current="page">Contact</li></ol>
        </nav>
        <h1 class="page-head__title" id="contact-title">We’re here to listen.</h1>
        <p class="page-head__lede">Whether you need support or want to help, a real person will answer. All of Aleph’s services are free, for people of every background and faith.</p>
        <div class="page-head__actions">
          <a class="btn btn--primary" href="tel:+13058645553"><svg class="icon" aria-hidden="true"><use href="#i-phone"/></svg> Call 305-864-5553</a>
          <a class="btn btn--secondary" href="/i-need-help/callback/">Request a callback ${chev}</a>
          <a class="btn btn--secondary" href="mailto:info@aleph-institute.org">Email us ${chev}</a>
        </div>
      </div>
    </section>

    <section class="contact-block" aria-labelledby="offices-title">
      <div class="container rail-layout">
        <div class="rail-layout__rail"><h2 class="rail-label reveal" id="offices-title">Offices</h2></div>
        <ul class="rail-layout__main office-list">
${OFFICES.map(
  (o) => `          <li class="office reveal">
            <div class="office__name">
              <p class="office__city">${o.city}</p>
              <h3>${o.name}</h3>
              <p class="office__teams">${o.teams}</p>
            </div>
            <address class="office__address">${o.note ? `<span>${o.note}</span>` : ''}${o.address}</address>
            <div class="office__lines">
              <a href="tel:${o.phone[1]}">${o.phone[0]}</a>
              <span>Fax ${o.fax}</span>
            </div>
          </li>`
).join('\n')}
        </ul>
      </div>
    </section>

    <section class="contact-block" aria-labelledby="teams-title">
      <div class="container rail-layout">
        <div class="rail-layout__rail"><h2 class="rail-label reveal" id="teams-title">Write to a team</h2></div>
        <ul class="rail-layout__main team-list">
${TEAMS.map(
  ([team, email]) => `          <li class="reveal"><a class="team-row" href="mailto:${email}">
            <span class="team-row__team">${team}</span>
            <span class="team-row__email">${email}</span>
            <span class="team-row__go" aria-hidden="true"><svg><use href="#i-arrow"/></svg></span>
          </a></li>`
).join('\n')}
        </ul>
      </div>
    </section>

    <section class="help-band-wrap" aria-labelledby="band-title">
      <div class="container rail-layout">
        <div class="rail-layout__rail"><p class="rail-label reveal">Support</p></div>
        <div class="rail-layout__main help-band reveal">
          <h2 class="help-band__title" id="band-title">Looking for help with a specific situation?</h2>
          <p class="help-band__text"><strong>Start from what is happening.</strong> We’ll show you how Aleph can help, step by step.</p>
          <a class="btn btn--primary" href="/i-need-help/">I Need Help ${chev}</a>
        </div>
      </div>
    </section>
`,
  });
