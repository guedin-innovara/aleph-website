import { layout, chev } from '../layout.js';
import { CAMPAIGN as C } from '../content/campaign.js';

// Seasonal campaign (template F) and Careers (template B).

const head = ({ id, crumbs, title, lede, actions = '' }) => `
    <section class="page-head" aria-labelledby="${id}">
      <div class="container page-head__inner">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <ol><li><a href="/">Home</a></li>${crumbs}</ol>
        </nav>
        <h1 class="page-head__title" id="${id}">${title}</h1>
        <p class="page-head__lede">${lede}</p>${actions ? `\n        <div class="page-head__actions">${actions}</div>` : ''}
      </div>
    </section>`;

const section = (id, label, body) => `
    <section class="contact-block" aria-labelledby="${id}">
      <div class="container rail-layout">
        <div class="rail-layout__rail"><h2 class="rail-label reveal" id="${id}">${label}</h2></div>
        <div class="rail-layout__main">${body}
        </div>
      </div>
    </section>`;

const row = ([href, t, d]) =>
  `            <li class="reveal"><a class="team-row" href="${href}"><span class="team-row__team">${t}</span><span class="team-row__email">${d}</span><span class="team-row__go" aria-hidden="true"><svg><use href="#i-arrow"/></svg></span></a></li>`;

const tier = (t) => `            <section class="gift-tier reveal" aria-label="${'$'}${t.price} gifts">
              <p class="gift-tier__price">${'$'}${t.price}</p>
              <ul>${t.gifts.map((g) => `<li>${g}</li>`).join('')}</ul>
            </section>`;

const campaign = () =>
  layout({
    title: `${C.name} · ${C.season} — Aleph Institute`,
    description: `${C.name}: this Chanukah, give a personal gift to a child with a parent in prison. Gifts from $${C.tiers[0].price}.`,
    bodyClass: 'page-campaign',
    label: C.name,
    current: '/i-want-to-help/campaign/',
    main: `${head({
      id: 'camp-title',
      crumbs: `<li><a href="/give/">Give</a></li><li aria-current="page">${C.name}</li>`,
      title: C.title,
      lede: C.lede,
      actions: `<a class="btn btn--donate" href="${C.giveUrl}"><svg class="icon" aria-hidden="true"><use href="#i-gift"/></svg> Choose a gift ${chev}</a>`,
    })}
${section('camp-why', C.season, `
          <div class="camp-why reveal">
            <p class="story-mission">${C.why}</p>
            <dl class="story-stats"><div><dt>Children this year</dt><dd>${C.children}</dd></div></dl>
          </div>`)}
${section('camp-gifts', 'Choose a gift', `
          <div class="gift-tiers">
${C.tiers.map(tier).join('\n')}
          </div>
          <p class="camp-note reveal">You choose the gift and quantity on Aleph’s secure campaign form, and get a receipt by email.</p>
          <a class="btn btn--donate reveal" href="${C.giveUrl}">Choose a gift ${chev}</a>`)}
${section('camp-more', 'More ways to help', `
          <ul class="team-list">
${[
  ['/i-want-to-help/', 'Sponsor a specific need', 'Tefillin, camp, family aid and more, all year round.'],
  ['/give/', 'Ways to give', 'Online, donor-advised funds and bank transfer.'],
].map(row).join('\n')}
          </ul>`)}
`,
  });

// Careers, from aleph-institute.org/careers (checked Dec 1, 2026; no open positions listed then)
const JOBS_EMAIL = 'jobs@aleph-institute.org';
const careers = () =>
  layout({
    title: 'Careers — Aleph Institute',
    description: 'Work at the Aleph Institute: offices in Miami, Brooklyn and Los Angeles, and remote roles.',
    bodyClass: 'page-about',
    label: 'Careers',
    current: '/about/careers/',
    main: `${head({
      id: 'jobs-title',
      crumbs: '<li>About</li><li aria-current="page">Careers</li>',
      title: 'Work on the front lines of care.',
      lede: 'Aleph’s team works from offices in Miami, Brooklyn and Los Angeles, and remotely. We look for problem-solvers with positive attitudes who want their work to change lives.',
      actions: `<a class="btn btn--primary" href="mailto:${JOBS_EMAIL}">Email ${JOBS_EMAIL} ${chev}</a>`,
    })}
${section('jobs-why', 'The work', `
          <p class="story-p story-p--first reveal">Together we help people in prison and their families with humanitarian, religious and social services, help people stay out of prison through alternative sentencing and diversion, walk alongside people as they return home, and serve Jewish members of the U.S. armed forces.</p>
          <p class="story-p reveal">You’ll work independently and collaboratively, in a fast-paced environment where every day counts for someone.</p>`)}
${section('jobs-open', 'Open positions', `
          <p class="jobs-empty reveal">There are no open positions listed right now.</p>
          <p class="story-p reveal">If you believe you can make a remarkable impact, we’d still like to hear from you. Send your résumé to <a class="inline-link" href="mailto:${JOBS_EMAIL}">${JOBS_EMAIL}</a> and tell us how your background could contribute to the work.</p>`)}
${section('jobs-eeo', 'Equal opportunity', `
          <p class="story-p story-p--first reveal">The Aleph Institute is an equal-opportunity employer and does not discriminate on any basis, including race, religion, gender, sexual orientation or nationality. Our policies don’t allow us to sponsor work visas.</p>
          <a class="btn btn--secondary reveal jobs-policy" href="/about/financials/#equal-opportunity">Read our policies ${chev}</a>`)}
`,
  });

export const pages = () => [
  { route: 'i-want-to-help/campaign/index.html', html: campaign() },
  { route: 'about/careers/index.html', html: careers() },
];
