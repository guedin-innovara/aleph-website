import { layout, chev } from '../layout.js';
import { GROUPS } from '../content/leadership.js';
import { REPORTS, POLICIES, REQUEST_EMAIL } from '../content/transparency.js';

// About pages: Leadership & Board (template C) and Transparency (template B).

const head = ({ id, crumb, title, lede }) => `
    <section class="page-head" aria-labelledby="${id}">
      <div class="container page-head__inner">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <ol><li><a href="/">Home</a></li><li>About</li><li aria-current="page">${crumb}</li></ol>
        </nav>
        <h1 class="page-head__title" id="${id}">${title}</h1>
        <p class="page-head__lede">${lede}</p>
      </div>
    </section>`;

const initials = (p) => p.name.replace(/<[^>]+>/g, '').replace(/^Rabbi\s+/, '').split(/\s+/).filter((w) => /^[A-Z]/.test(w)).slice(0, 2).map((w) => w[0]).join('');
const plain = (p) => p.plain || p.name.replace(/<[^>]+>/g, '');

const photo = (p) =>
  p.noPhoto
    ? `<span class="person__photo person__photo--initials" aria-hidden="true">${initials(p)}</span>`
    : `<span class="person__photo"><img src="/img/leadership/${p.slug}.jpg" alt="" loading="lazy" width="640" height="640" sizes="(max-width: 720px) 42vw, 220px" /></span>`;

const card = (p) => {
  const inner = `${photo(p)}
              <span class="person__name">${p.name}</span>
              <span class="person__title">${p.title}</span>`;
  return p.bio.length
    ? `            <li class="reveal"><button type="button" class="person" data-bio-open="bio-${p.slug}" aria-haspopup="dialog">
              ${inner}
              <span class="person__more">Read profile ${chev}</span>
            </button></li>`
    : `            <li class="reveal"><div class="person">
              ${inner}
            </div></li>`;
};

const bioDialog = (p) => `
    <dialog class="drawer bio" id="bio-${p.slug}" aria-labelledby="bio-${p.slug}-title" data-bio>
      <div class="drawer__inner">
        <button type="button" class="drawer__close" data-bio-close aria-label="Close"><svg class="icon" aria-hidden="true"><use href="#i-close"/></svg></button>
        <div class="bio__head">
          ${photo(p)}
          <div>
            <h2 class="bio__name" id="bio-${p.slug}-title">${p.name}</h2>
            <p class="bio__title">${p.title}</p>
          </div>
        </div>
        <div class="bio__body">${p.bio.map((t) => `<p>${t}</p>`).join('')}</div>
      </div>
    </dialog>`;

const leadership = () =>
  layout({
    title: 'Leadership & Board — Aleph Institute',
    description: 'The board of directors, executive and program leaders of the Aleph Institute.',
    bodyClass: 'page-about',
    label: 'Leadership',
    current: '/about/leadership/',
    main: `${head({
      id: 'lead-title',
      crumb: 'Leadership &amp; Board',
      title: 'The people behind the work.',
      lede: 'Rabbis, chaplains, advocates and professionals who have given years, often decades, to standing beside people in prison, in the military and in crisis.',
    })}
${GROUPS.map(
  (g) => `
    <section class="contact-block" aria-labelledby="group-${g.id}">
      <div class="container rail-layout">
        <div class="rail-layout__rail"><h2 class="rail-label reveal" id="group-${g.id}">${g.label}</h2></div>
        <ul class="rail-layout__main people-grid">
${g.people.map(card).join('\n')}
        </ul>
      </div>
    </section>`
).join('\n')}
${GROUPS.flatMap((g) => g.people.filter((p) => p.bio.length)).map(bioDialog).join('\n')}
`,
  });

const transparency = () =>
  layout({
    title: 'Financial Transparency — Aleph Institute',
    description: 'Aleph’s annual report, Form 990 and the policies that govern how we work and how we treat donors’ information.',
    bodyClass: 'page-about',
    label: 'Transparency',
    current: '/about/financials/',
    main: `${head({
      id: 'fin-title',
      crumb: 'Financial Transparency',
      title: 'Open books, clear policies.',
      lede: 'Aleph is a 501(c)(3) nonprofit. Here you’ll find our latest annual report and tax filing, and the policies that guide how we work and how we care for donors’ information.',
    })}

    <section class="contact-block" aria-labelledby="reports-title">
      <div class="container rail-layout">
        <div class="rail-layout__rail"><h2 class="rail-label reveal" id="reports-title">Reports</h2></div>
        <div class="rail-layout__main">
          <ul class="team-list">
${REPORTS.map(
  (r) => `            <li class="reveal"><a class="team-row" href="${r.href}">
              <span class="team-row__team">${r.title}</span>
              <span class="team-row__email">${r.note}</span>
              <span class="team-row__go" aria-hidden="true"><svg><use href="#i-arrow"/></svg></span>
            </a></li>`
).join('\n')}
          </ul>
          <p class="doc-request reveal">Need another year or document? Write to <a href="mailto:${REQUEST_EMAIL}">${REQUEST_EMAIL}</a>.</p>
        </div>
      </div>
    </section>

    <section class="contact-block" aria-labelledby="policies-title">
      <div class="container rail-layout">
        <div class="rail-layout__rail"><h2 class="rail-label reveal" id="policies-title">Policies</h2></div>
        <div class="rail-layout__main policy-list" data-accordion>
${POLICIES.map(
  (pol, n) => `          <div class="acc-item reveal" id="${pol.id}">
            <h3><button type="button" class="acc-item__trigger" aria-expanded="false" aria-controls="pol-${n}" id="pol-${n}-btn"><span>${pol.title}</span><span class="acc-item__sign" aria-hidden="true"></span></button></h3>
            <div class="acc-item__panel" id="pol-${n}" role="region" aria-labelledby="pol-${n}-btn">
              <div class="acc-item__inner"><div class="policy">${pol.body}</div></div>
            </div>
          </div>`
).join('\n')}
        </div>
      </div>
    </section>

    <section class="help-band-wrap" aria-labelledby="band-title">
      <div class="container rail-layout">
        <div class="rail-layout__rail"><p class="rail-label reveal">Give</p></div>
        <div class="rail-layout__main help-band reveal">
          <h2 class="help-band__title" id="band-title">Every gift goes to people who need it.</h2>
          <p class="help-band__text"><strong>All of Aleph’s services are free.</strong> See every way you can support the work.</p>
          <a class="btn btn--donate" href="/donate">Ways to give ${chev}</a>
        </div>
      </div>
    </section>
`,
  });

// Our story (template B): mission, history and the voices who shaped Aleph. From aleph-institute.org/about
// (checked Dec 1, 2026); quotes as published there.
const HIGHLIGHTS = [
  'Inmate visits, emotional support, spiritual guidance and encouragement',
  'Religious and medical rights advocacy',
  'Social services and crisis response for families with a loved one in prison',
  'Judicial counsel on alternative sentencing',
  'Faith-based rehabilitation and recidivism reduction',
  'Reentry guidance: housing, jobs and life skills',
  'Military chaplaincy training and support',
  'Spiritual guidance, provisions and aid to service members and their families',
  'Policy recommendations for religious rights and criminal justice reform',
  'Response to emergency international situations',
];
const QUOTES = [
  ['Our souls cannot be broken that they should need repair, nor deficient that they should need anything added. Our souls need only to be uncovered and allowed to shine…', 'The Lubavitcher Rebbe'],
  ['The Aleph Institute is doing extraordinary fine work. Its assistance to defendants and their families provide standards of compassion and aid worthy of emulation.', 'The Honorable Jack Weinstein, U.S. District Court, EDNY'],
];
const check = '<svg class="icon" aria-hidden="true"><use href="#i-check"/></svg>';
const section = (id, label, body) => `
    <section class="contact-block" aria-labelledby="${id}">
      <div class="container rail-layout">
        <div class="rail-layout__rail"><h2 class="rail-label reveal" id="${id}">${label}</h2></div>
        <div class="rail-layout__main">${body}
        </div>
      </div>
    </section>`;

const story = () =>
  layout({
    title: 'Our Story — Aleph Institute',
    description: 'Founded in 1981 at the direction of the Lubavitcher Rebbe, Aleph stands beside people in prison, in the military and in crisis, and the families who wait for them.',
    bodyClass: 'page-about',
    label: 'Our story',
    current: '/about/our-story/',
    main: `${head({
      id: 'story-title',
      crumb: 'Our story',
      title: 'No one alone. No one forgotten.',
      lede: 'Since 1981, Aleph has cared for people who are cut off from their communities: in prison, in the military, and at risk because of mental illness or addiction. And for the families who wait for them at home.',
    })}
${section('mission-title', 'Mission', `
          <p class="story-mission reveal">Aleph addresses the religious, educational and spiritual needs of people isolated from their community, advocates for their civil and religious rights, and supports the families left to fend for themselves at home.</p>
          <p class="story-p reveal">We are committed to criminal justice reform and to reducing recidivism, through prevention education, faith-based rehabilitation, reentry assistance, alternative sentencing guidance, and policy research.</p>`)}
${section('history-title', 'History', `
          <div class="program-what">
            <div class="program-what__text">
              <p class="story-p reveal">Aleph was founded in 1981 by Rabbi Sholom Ber Lipskar <span class="obm">OBM</span>, at the express direction of the Lubavitcher Rebbe, Rabbi Menachem M. Schneerson, with the early and steadfast endorsement of Judge Jack Weinstein of the Eastern District of New York.</p>
              <p class="story-p reveal">More than four decades later, Aleph has been recognized by jurists, judges, attorneys general and military officers, and is an ecclesiastical endorser for the U.S. Department of Defense. What began with one rabbi has grown into a national organization.</p>
              <dl class="story-stats reveal">
                <div><dt>Founded</dt><dd>1981</dd></div>
                <div><dt>Staff</dt><dd>75+</dd></div>
                <div><dt>Volunteers</dt><dd>500+</dd></div>
              </dl>
            </div>
            <figure class="program-what__photo story-archive media reveal reveal--curtain"><img src="/img/our-story.jpg" alt="Archival black-and-white photo of a rabbi visiting a man behind prison bars" width="900" height="600" sizes="(max-width: 900px) 90vw, 360px" style="--pos: 50% 40%" /></figure>
          </div>`)}
${section('words-title', 'In their words', `
          <div class="story-quotes">
${QUOTES.map(([q, who]) => `            <figure class="program-quote reveal">
              <svg class="program-quote__mark" aria-hidden="true"><use href="#i-quote"/></svg>
              <blockquote>${q}</blockquote>
              <figcaption>${who}</figcaption>
            </figure>`).join('\n')}
          </div>`)}
${section('work-title', 'Our work', `
          <p class="story-p reveal">Aleph serves military personnel and their families, people in prison and their families, and people coming home. Highlights of the work:</p>
          <ul class="checklist">
${HIGHLIGHTS.map((t) => `            <li class="reveal">${check}<span>${t}</span></li>`).join('\n')}
          </ul>`)}
${section('more-title', 'Learn more', `
          <ul class="team-list">
${[
  ['/programs/', 'Our programs', 'Nine programs, one commitment.'],
  ['/about/leadership/', 'Leadership &amp; Board', 'The people behind the work.'],
  ['/about/financials/', 'Financial transparency', 'Annual report, Form 990 and policies.'],
].map(([href, t, d]) => `            <li class="reveal"><a class="team-row" href="${href}"><span class="team-row__team">${t}</span><span class="team-row__email">${d}</span><span class="team-row__go" aria-hidden="true"><svg><use href="#i-arrow"/></svg></span></a></li>`).join('\n')}
          </ul>`)}
`,
  });

export const pages = () => [
  { route: 'about/our-story/index.html', html: story() },
  { route: 'about/leadership/index.html', html: leadership() },
  { route: 'about/financials/index.html', html: transparency() },
];
