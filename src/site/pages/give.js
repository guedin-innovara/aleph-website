import { layout, chev } from '../layout.js';

// Give (template F): the hub every "Donate" button opens. Giving methods and details come from
// aleph-institute.org/donation (checked Dec 1, 2026). There is no payment gateway in the new site
// yet, so "Donate online" opens Aleph's current donation form; swap GIVE_ONLINE when one exists.
export const route = 'give/index.html';

const GIVE_ONLINE = 'https://aleph-institute.org/donation/';
const EIN = '59-2291627';

const WAYS = [
  {
    n: '01',
    title: 'Online',
    body: 'Give by card in a few minutes. You’ll get a receipt by email for your records.',
    links: [
      ['Donate by card', GIVE_ONLINE],
      ['Give with PayPal', 'https://www.paypal.com/donate?hosted_button_id=RLEHRLZQ3JAVA'],
    ],
  },
  {
    n: '02',
    title: 'Donor-advised fund',
    body: 'Recommend a grant to The Aleph Institute Inc from your fund. Use the details below.',
    links: [
      ['OJC Fund · charity card', 'https://secure.ojccardpaymentsite.org/MwAAADYAAAAwAAAANQAAAA=='],
      ['The Donors’ Fund', 'https://thedonorsfund.org/'],
    ],
    note: `Fidelity Charitable: search for EIN ${EIN}.`,
  },
  {
    n: '03',
    title: 'Bank transfer',
    body: 'ACH and wire transfers are welcome. Call or write to us and we’ll send the instructions.',
    links: [
      ['305-864-5553', 'tel:+13058645553'],
      ['info@aleph-institute.org', 'mailto:info@aleph-institute.org'],
    ],
  },
];

const MORE = [
  ['Sponsor a specific need', 'Choose what your gift provides: tefillin, camp, family aid and more.', '/i-want-to-help/'],
  ['Volunteer', 'Write to someone in prison, visit, or help at holiday programs.', '/i-want-to-help/volunteer/'],
  ['Unwrapping Hope · Chanukah', 'Send a personal gift to a child with a parent in prison.', 'https://aleph-institute.org/chanukah'],
];

export const render = () =>
  layout({
    title: 'Give — Aleph Institute',
    description: 'Give online, through a donor-advised fund or by bank transfer. Every gift keeps someone from facing prison, crisis or loss alone.',
    bodyClass: 'page-give',
    label: 'Give',
    current: '/give/',
    main: `
    <section class="page-head" aria-labelledby="give-title">
      <div class="container page-head__inner">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <ol><li><a href="/">Home</a></li><li aria-current="page">Give</li></ol>
        </nav>
        <h1 class="page-head__title" id="give-title">Your gift means no one faces it alone.</h1>
        <p class="page-head__lede">Since 1981, every one of Aleph’s services has been free. Your support keeps it that way: for people in prison, their families, and those coming home.</p>
        <div class="page-head__actions">
          <a class="btn btn--donate" href="${GIVE_ONLINE}"><svg class="icon" aria-hidden="true"><use href="#i-heart"/></svg> Donate online ${chev}</a>
          <a class="btn btn--secondary" href="/i-want-to-help/">Sponsor a specific need ${chev}</a>
        </div>
      </div>
    </section>

    <section class="contact-block" aria-labelledby="ways-title">
      <div class="container rail-layout">
        <div class="rail-layout__rail"><h2 class="rail-label reveal" id="ways-title">Ways to give</h2></div>
        <ol class="rail-layout__main way-list">
${WAYS.map(
  (w) => `          <li class="way reveal">
            <span class="way__n" aria-hidden="true">${w.n}</span>
            <div class="way__text">
              <h3>${w.title}</h3>
              <p>${w.body}</p>${w.note ? `\n              <p class="way__note">${w.note}</p>` : ''}
            </div>
            <ul class="way__links">
${w.links.map(([label, href]) => `              <li><a class="btn btn--secondary btn--sm" href="${href}">${label} ${chev}</a></li>`).join('\n')}
            </ul>
          </li>`
).join('\n')}
        </ol>
      </div>
    </section>

    <section class="contact-block" aria-labelledby="details-title">
      <div class="container rail-layout">
        <div class="rail-layout__rail"><h2 class="rail-label reveal" id="details-title">Details for your fund</h2></div>
        <div class="rail-layout__main reveal">
          <dl class="give-details">
            <div><dt>Legal name</dt><dd>The Aleph Institute Inc</dd></div>
            <div><dt>EIN</dt><dd><span data-copy-value>${EIN}</span> <button type="button" class="copy-btn" data-copy aria-label="Copy EIN">Copy</button></dd></div>
            <div><dt>Address</dt><dd>9540 Collins Ave, Surfside, FL 33154</dd></div>
            <div><dt>Status</dt><dd>501(c)(3) nonprofit organization</dd></div>
          </dl>
          <p class="give-fine">All contributions are made with the understanding that the directors of the Aleph Institute have complete control and administration over the use and distribution of the donated funds.</p>
        </div>
      </div>
    </section>

    <section class="contact-block" aria-labelledby="more-title">
      <div class="container rail-layout">
        <div class="rail-layout__rail"><h2 class="rail-label reveal" id="more-title">More ways to help</h2></div>
        <ul class="rail-layout__main team-list">
${MORE.map(
  ([title, desc, href]) => `          <li class="reveal"><a class="team-row" href="${href}">
            <span class="team-row__team">${title}</span>
            <span class="team-row__email">${desc}</span>
            <span class="team-row__go" aria-hidden="true"><svg><use href="#i-arrow"/></svg></span>
          </a></li>`
).join('\n')}
        </ul>
      </div>
    </section>
`,
  });
