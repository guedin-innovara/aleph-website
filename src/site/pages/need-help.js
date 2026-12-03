import { layout, chev, PHONE, TEL } from '../layout.js';
import { icon, helpActions, phoneBar, callbackForm } from '../parts.js';
import { picker, situations, HOURS, AFTER_HOURS, CALLBACK_TIME } from '../content/need-help.js';
import { PROGRAMS } from '../content/programs.js';

// I Need Help flow (brief "Aleph: I Need Help flow", Dec 3 2026). Someone whose family member was
// just arrested reaches a person in one tap: /i-need-help/ asks what is happening (arrest first),
// each situation page puts Call and Request a callback before any explanation, and one callback
// form (name and phone) replaces the old eight-field drawer. Styles: need-help.css · HELP FLOW.

const BASE = '/i-need-help/';
const program = (slug) => PROGRAMS.find((p) => p.slug === slug);
const back = (href, label) =>
  `<a class="back-link" href="${href}"><svg class="chev" aria-hidden="true"><use href="#i-chev-left"/></svg> ${label}</a>`;

const page = ({ title, current = BASE, main, description }) =>
  layout({
    title,
    description,
    bodyClass: 'page-need-help page-help-flow',
    label: 'I Need Help',
    current,
    cart: true,
    main,
  });

/* ---------- Screen 2: the picker ---------- */
const pickerPage = () =>
  page({
    title: 'I Need Help — Aleph Institute',
    description: 'Someone was just arrested, or is in prison, or coming home? Talk to a person at Aleph: free and confidential. Call 305-864-5553.',
    main: `
    <section class="help-page help-picker" aria-labelledby="picker-title">
      <div class="container help-page__col">
        ${back('/', 'Home')}
        <h1 class="help-page__title" id="picker-title">${picker.title}</h1>
        <p class="help-page__lede">${picker.lede}</p>

        <div class="arrest-card on-dark">
          <h2 class="arrest-card__title"><a href="${BASE}just-arrested/">${picker.arrest.title}</a></h2>
          <p class="arrest-card__text">${picker.arrest.text}</p>
          <div class="arrest-card__actions">
            <a class="btn btn--primary" href="${TEL}">${icon('phone')} Call now</a>
            <a class="btn btn--secondary" href="${BASE}just-arrested/">What to do</a>
          </div>
        </div>

        <ul class="picker-rows">
${picker.rows
  .map(
    (r) => `          <li><a class="picker-row" href="${BASE}${r.slug}/"><span class="picker-row__title">${r.title}</span><span class="picker-row__line">${r.line}</span>${chev}</a></li>`
  )
  .join('\n')}
          <li><a class="picker-row picker-row--pro" href="${picker.pro.href}"><span class="picker-row__title">${picker.pro.title}</span><svg class="icon" aria-hidden="true"><use href="#i-arrow-right"/></svg></a></li>
        </ul>

        <div class="not-sure">
          <h2 class="not-sure__title">${picker.notSure.title}</h2>
          <p>Call <a href="${TEL}">${PHONE}</a> ${picker.notSure.text}</p>
          <a class="btn btn--help-outline" href="${BASE}callback/">Request a callback</a>
        </div>

        <ul class="promises">
${picker.promises.map(([b, t]) => `          <li>${icon('check')}<span><strong>${b}</strong> ${t}</span></li>`).join('\n')}
        </ul>
      </div>
    </section>
${phoneBar()}`,
  });

/* ---------- Screen 3: the situation template ---------- */
const block = (id, title, body) => `
        <section class="help-block" aria-labelledby="${id}-title"${id === 'gather' ? ' id="gather"' : ''}>
          <h2 class="help-block__title" id="${id}-title">${title}</h2>${body}
        </section>`;

const situationPage = (s) => {
  const progs = (s.programs || []).map(program).filter(Boolean);
  return page({
    title: `${s.plainTitle} — I Need Help — Aleph Institute`,
    description: s.lede.slice(0, 160),
    current: BASE,
    main: `
    <article class="help-page situation-page" aria-labelledby="sit-title">
      <div class="container help-page__col">
        ${back(BASE, 'All situations')}
        <div class="situation-page__top">
          <div>
            <h1 class="help-page__title" id="sit-title">${s.title}</h1>
            <p class="help-page__lede">${s.lede}</p>
${helpActions({ callback: '#callback', hours: [HOURS, AFTER_HOURS] })}
          </div>
          <div class="situation-page__photo media"><img src="${s.image}" alt="${s.alt}" width="${s.size[0]}" height="${s.size[1]}" sizes="(max-width: 720px) 100vw, 380px" /></div>
        </div>
${
  s.gather
    ? block(
        'gather',
        'Before you call, gather what you can',
        `
          <p class="help-block__intro">${s.gather.intro}</p>
          <ul class="checklist">
${s.gather.items.map((it) => `            <li>${icon('check')}<span>${it}</span></li>`).join('\n')}
          </ul>`
      )
    : ''
}${block(
      'can',
      'What Aleph can do',
      `
          <ol class="can-list">
${s.can
  .map((c) => {
    const p = c.program && program(c.program);
    return `            <li><h3>${c.title}</h3><p>${c.body}</p>${p ? `<a class="inline-link" href="/programs/${p.slug}/">${p.name} ${chev}</a>` : ''}</li>`;
  })
  .join('\n')}
          </ol>`
    )}${s.note ? `\n        <div class="help-note" role="note"><p>${s.note}</p></div>` : ''}${
      s.call
        ? block(
            'call',
            'What happens when you call',
            `
          <ol class="call-steps">
${s.call.map(([t, b]) => `            <li><h3>${t}</h3><p>${b}</p></li>`).join('\n')}
          </ol>`
          )
        : ''
    }${
      s.faq
        ? block(
            'faq',
            'Questions people ask',
            `
          <div class="faq">
${s.faq.map(([q, a], n) => `            <details${n === 0 ? ' open' : ''}><summary>${q}<span class="faq__sign" aria-hidden="true"></span></summary><p>${a}</p></details>`).join('\n')}
          </div>`
          )
        : ''
    }
        <section class="help-block callback-box" id="callback" aria-labelledby="callback-title">
          <h2 class="help-block__title" id="callback-title">Rather we call you?</h2>
          <p class="help-block__intro">Two details and a person from Aleph calls you back ${CALLBACK_TIME}.</p>
${callbackForm({ situation: s.slug, gatherHref: s.gather ? '#gather' : `${BASE}just-arrested/#gather`, callbackTime: CALLBACK_TIME })}
        </section>${
          progs.length
            ? `
        <p class="help-programs">The programs behind this help: ${progs.map((p) => `<a class="inline-link" href="/programs/${p.slug}/">${p.name}</a>`).join(progs.length === 2 ? ' and ' : ', ')}.</p>`
            : ''
        }
      </div>
    </article>
${phoneBar('#callback')}`,
  });
};

/* ---------- Screen 4: the callback page ---------- */
const callbackPage = () =>
  page({
    title: 'Request a callback — I Need Help — Aleph Institute',
    description: 'Leave a name and a phone number and a person from Aleph will call you back. Free and confidential.',
    main: `
    <section class="help-page callback-page" aria-labelledby="cb-title">
      <div class="container help-page__col">
        <div class="callback-page__bar">
          ${back(BASE, 'Back').replace('class="back-link"', 'class="back-link" data-back')}
          <a class="callback-page__call" href="${TEL}">${icon('phone')} Call instead</a>
        </div>
        <h1 class="help-page__title" id="cb-title">We will call you back.</h1>
        <p class="help-page__lede">Leave a number. A person from Aleph will call you ${CALLBACK_TIME}.</p>
${callbackForm({ full: true, callbackTime: CALLBACK_TIME })}
      </div>
    </section>`,
  });

export const pages = () => [
  { route: 'i-need-help/index.html', html: pickerPage() },
  ...situations.map((s) => ({ route: `i-need-help/${s.slug}/index.html`, html: situationPage(s) })),
  { route: 'i-need-help/callback/index.html', html: callbackPage() },
];
