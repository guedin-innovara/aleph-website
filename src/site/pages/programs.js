import { layout, chev } from '../layout.js';
import { PROGRAMS } from '../content/programs.js';
import { GROUPS } from '../content/leadership.js';

// Our work: the programs index and one page per program (template A). Situations in I Need Help
// stay the entry point; each program page links back to the situations it serves.

const LEADERS = Object.fromEntries(GROUPS.flatMap((g) => g.people).map((p) => [p.slug, p]));
const plain = (html) => html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&');
const check = '<svg class="icon" aria-hidden="true"><use href="#i-check"/></svg>';

const rail = (id, label, body, extra = '') => `
    <section class="contact-block${extra}" aria-labelledby="${id}">
      <div class="container rail-layout">
        <div class="rail-layout__rail"><h2 class="rail-label reveal" id="${id}">${label}</h2></div>
        <div class="rail-layout__main">${body}
        </div>
      </div>
    </section>`;

const rows = (items) => `
          <ul class="team-list">
${items
  .map(
    (it) => `            <li class="reveal"><a class="team-row" href="${it.href}">
              <span class="team-row__team">${it.title}</span>
              <span class="team-row__email">${it.desc}</span>
              <span class="team-row__go" aria-hidden="true"><svg><use href="#i-arrow"/></svg></span>
            </a></li>`
  )
  .join('\n')}
          </ul>`;

const leaderCard = (slug) => {
  const p = LEADERS[slug];
  if (!p) return '';
  const photo = p.noPhoto
    ? `<span class="person__photo person__photo--initials" aria-hidden="true">${plain(p.name).replace(/^Rabbi\s+/, '').split(' ').map((w) => w[0]).slice(0, 2).join('')}</span>`
    : `<span class="person__photo"><img src="/img/leadership/${p.slug}.jpg" alt="" loading="lazy" width="640" height="640" sizes="96px" /></span>`;
  return `            <li class="reveal"><a class="leader" href="/about/leadership/">
              ${photo}
              <span><span class="leader__name">${p.name}</span><span class="leader__title">${p.title}</span></span>
            </a></li>`;
};

const programPage = (pr) => {
  const c = pr.contact || {};
  const primaryHref = c.href || (c.email && c.cta ? `mailto:${c.email}` : '/i-need-help/callback/');
  const primaryLabel = c.cta || (c.href ? 'Request support' : 'Request a callback');
  const services = pr.services
    ? `
          <ol class="svc-list">
${pr.services
  .map(
    ([t, d, more], n) => `            <li class="svc reveal"><span class="svc__n" aria-hidden="true">${String(n + 1).padStart(2, '0')}</span><div><h3>${t}</h3>${d ? `<p>${d}</p>` : ''}${more ? `<p class="svc__more">${more}</p>` : ''}</div></li>`
  )
  .join('\n')}
          </ol>`
    : '';
  const checklist = (items) => `
          <ul class="checklist">
${items.map((t) => `            <li class="reveal">${check}<span>${t}</span></li>`).join('\n')}
          </ul>`;
  const groups = pr.groups
    ? pr.groups.map(([title, items]) => `\n          <h3 class="checklist__title reveal">${title}</h3>${checklist(items)}`).join('')
    : '';
  const quote = pr.quote
    ? `
          <figure class="program-quote reveal">
            <svg class="program-quote__mark" aria-hidden="true"><use href="#i-quote"/></svg>
            <blockquote>${pr.quote[0]}</blockquote>
            <figcaption>${pr.quote[1]}</figcaption>
          </figure>`
    : '';
  const contactLines = [
    c.phone ? `<a href="tel:${c.phone[1]}">${c.phone[0]}</a>` : '',
    c.email ? `<a href="mailto:${c.email}">${c.email}</a>` : '',
  ].filter(Boolean).join('<span aria-hidden="true"> · </span>');

  return layout({
    title: `${plain(pr.name)} — Aleph Institute`,
    description: pr.short,
    bodyClass: 'page-program',
    label: plain(pr.name),
    current: `/programs/${pr.slug}/`,
    main: `
    <section class="page-head" aria-labelledby="prog-title">
      <div class="container page-head__inner">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <ol><li><a href="/">Home</a></li><li><a href="/programs/">Our work</a></li><li aria-current="page">${pr.name}</li></ol>
        </nav>
        <h1 class="page-head__title" id="prog-title">${pr.name}</h1>
        <p class="page-head__lede">${pr.lede}</p>
        <div class="page-head__actions">
          <a class="btn btn--primary" href="${primaryHref}">${primaryLabel} ${chev}</a>${
            c.phone ? `\n          <a class="btn btn--secondary" href="tel:${c.phone[1]}"><svg class="icon" aria-hidden="true"><use href="#i-phone"/></svg> ${c.phone[0]}</a>` : ''
          }
        </div>
      </div>
    </section>

${rail('what-title', 'What we do', `
          <div class="program-what">
            <div class="program-what__text">
          <div class="program-intro reveal">${pr.intro.map((t) => `<p>${t}</p>`).join('')}</div>${groups}${pr.checklist ? checklist(pr.checklist) : ''}${quote}${
  pr.note ? `\n          <p class="program-note reveal">${pr.note}</p>` : ''
}
            </div>
            <div class="program-what__photo media reveal reveal--curtain"><img src="/img/${pr.image}" alt="${pr.alt}" width="522" height="652" sizes="(max-width: 900px) 90vw, 360px" style="--pos: ${pr.pos}" /></div>
          </div>`)}${
  services ? rail('how-title', pr.servicesLabel || 'How we help', services) : ''
}
${rail('lead-title', pr.leaders.length > 1 ? 'Who leads it' : 'Who leads it', `
          <ul class="leader-list">
${pr.leaders.map(leaderCard).join('\n')}
          </ul>`)}
${rail('rel-title', 'Related', rows(pr.related))}

    <section class="help-band-wrap" aria-labelledby="band-title">
      <div class="container rail-layout">
        <div class="rail-layout__rail"><p class="rail-label reveal">Contact</p></div>
        <div class="rail-layout__main help-band reveal">
          <h2 class="help-band__title" id="band-title">Talk to the ${pr.name} team.</h2>
          <p class="help-band__text"><strong>All of Aleph’s services are free.</strong> ${contactLines}</p>
        </div>
      </div>
    </section>
`,
  });
};

const index = () =>
  layout({
    title: 'Our work — Aleph Institute',
    description: 'Aleph’s programs: prison programs, family services, reentry, alternative sentencing, advocacy, immigration, international advocacy, the Angel Program and prevention.',
    bodyClass: 'page-program',
    label: 'Our work',
    current: '/programs/',
    main: `
    <section class="page-head" aria-labelledby="work-title">
      <div class="container page-head__inner">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <ol><li><a href="/">Home</a></li><li aria-current="page">Our work</li></ol>
        </nav>
        <h1 class="page-head__title" id="work-title">How we help.</h1>
        <p class="page-head__lede">Nine programs, one commitment: no one alone, no one forgotten. Not sure which one fits? Start from your situation and we’ll point the way.</p>
        <div class="page-head__actions">
          <a class="btn btn--primary" href="/i-need-help/">I Need Help ${chev}</a>
        </div>
      </div>
    </section>
${rail('prog-list', 'Programs', rows(PROGRAMS.map((p) => ({ href: `/programs/${p.slug}/`, title: p.name, desc: p.short }))))}
${rail('init-list', 'Initiatives', rows([
  { href: 'https://alephmilitary.org/', title: 'Aleph Military', desc: 'Religious and educational support for Jewish service members and their families.' },
  { href: 'https://www.p432.org/', title: 'Project 432', desc: 'Financial and legal guidance with integrity, for students, professionals and businesses.' },
]))}
`,
  });

export const pages = () => [
  { route: 'programs/index.html', html: index() },
  ...PROGRAMS.map((p) => ({ route: `programs/${p.slug}/index.html`, html: programPage(p) })),
];
