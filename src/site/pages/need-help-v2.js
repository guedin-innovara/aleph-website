import { layout, chev, PHONE, TEL } from '../layout.js';
import { icon, helpActions, phoneBar, callbackForm } from '../parts.js';
import { picker, situations, HOURS, AFTER_HOURS, CALLBACK_TIME } from '../content/need-help.js';
import { PROGRAMS } from '../content/programs.js';

/* I Need Help — TEST VERSION v2 (Phase 3 of the design-system brief, Dec 10 2026). Not public:
   lives under /borradores/ (noindex, out of the sitemap and robots), linked from no menu. The live
   flow (need-help.js, /i-need-help/) is untouched. Same content, same callback form and handler,
   same phone bar; only the composition changes, in the site's editorial language:
   - picker: split head (question left; "Not sure?" with Call, callback and the promises right, so
     talking to a person is on the first screen; it comes after the list in
     the DOM so phones and screen readers get the situations first), then the six situations as one numbered index with
     their existing photos, "just arrested" first as the only navy band;
   - situation: words left / photo right head, then a sticky rail that lists the page's sections
     and keeps Call in reach, the blocks in a reading column, the callback form as a split panel,
     and every other situation at the end.
   Styles: src/styles/need-help-v2.css, all under .page-help-v2. To drop the test, delete this
   file and that stylesheet (and its import in main.js). */

const BASE = '/borradores/i-need-help-v2/';
const NOINDEX = '\n  <meta name="robots" content="noindex, nofollow" />';
const program = (slug) => PROGRAMS.find((p) => p.slug === slug);
const bySlug = (slug) => situations.find((s) => s.slug === slug);
const back = (href, label, attrs = '') =>
  `<a class="back-link" href="${href}"${attrs}><svg class="chev" aria-hidden="true"><use href="#i-chev-left"/></svg> ${label}</a>`;
const num = (n) => String(n).padStart(2, '0');
const go = `<span class="hv-go" aria-hidden="true">${icon('arrow-right')}</span>`;

const page = ({ title, main, description }) =>
  layout({
    title: `[Prueba] ${title}`,
    description,
    bodyClass: 'page-need-help page-help-flow page-help-v2',
    label: 'I Need Help',
    current: '/i-need-help/',
    cart: true,
    head: NOINDEX,
    main,
  });

const promises = () => `
            <ul class="promises hv-promises">
${picker.promises.map(([b, t]) => `              <li>${icon('check')}<span><strong>${b}</strong> ${t}</span></li>`).join('\n')}
            </ul>`;

/* ---------- Picker ---------- */
const row = (s, n) => {
  const r = picker.rows.find((x) => x.slug === s.slug);
  return `          <li><a class="hv-row" href="${BASE}${s.slug}/">
            <span class="hv-row__num">${num(n)}</span>
            <span class="hv-row__text"><span class="hv-row__title">${r.title}</span><span class="hv-row__line">${r.line}</span></span>
            <span class="hv-row__thumb"><img src="${s.image}" alt="" width="${s.size[0]}" height="${s.size[1]}" sizes="112px" loading="lazy" /></span>
            ${go}
          </a></li>`;
};

const pickerPage = () =>
  page({
    title: 'I Need Help — Aleph Institute',
    description: 'Someone was just arrested, or is in prison, or coming home? Talk to a person at Aleph: free and confidential. Call 305-864-5553.',
    main: `
    <section class="help-page hv-picker" aria-labelledby="picker-title">
      <div class="container hv-picker__grid">
        <div class="hv-picker__head">
          ${back('/', 'Home')}
          <h1 class="hv-title" id="picker-title">${picker.title}</h1>
          <p class="help-page__lede">${picker.lede}</p>
        </div>

        <div class="hv-picker__list">
          <div class="hv-arrest on-dark">
            <span class="hv-row__num">01</span>
            <div class="hv-arrest__text">
              <h2 class="hv-arrest__title"><a href="${BASE}just-arrested/">${picker.arrest.title}</a></h2>
              <p>${picker.arrest.text}</p>
            </div>
            <div class="hv-arrest__actions">
              <a class="btn btn--primary" href="${TEL}">${icon('phone')} Call now</a>
              <a class="btn btn--secondary" href="${BASE}just-arrested/">What to do ${chev}</a>
            </div>
          </div>
          <ul class="hv-rows">
${picker.rows.map((r, i) => row(bySlug(r.slug), i + 2)).join('\n')}
            <li><a class="hv-row hv-row--pro" href="${picker.pro.href}"><span class="hv-row__num" aria-hidden="true"></span><span class="hv-row__text"><span class="hv-row__title">${picker.pro.title}</span></span>${go}</a></li>
          </ul>
        </div>

        <aside class="hv-talk" aria-labelledby="talk-title">
          <h2 class="hv-talk__title" id="talk-title">${picker.notSure.title}</h2>
          <p>Call <a href="${TEL}">${PHONE}</a> ${picker.notSure.text}</p>
          <div class="hv-talk__actions">
            <a class="btn btn--call" href="${TEL}">${icon('phone')} Call ${PHONE}</a>
            <a class="btn btn--help-outline" href="${BASE}callback/">Request a callback</a>
          </div>${promises()}
        </aside>
      </div>
    </section>
${phoneBar(`${BASE}callback/`)}`,
  });

/* ---------- Situation ---------- */
const block = (id, title, body) => `
          <section class="help-block hv-block" id="${id}" aria-labelledby="${id}-title">
            <h2 class="help-block__title" id="${id}-title">${title}</h2>${body}
          </section>`;

const situationPage = (s) => {
  const progs = (s.programs || []).map(program).filter(Boolean);
  const toc = [
    s.gather && ['gather', 'Before you call, gather what you can'],
    ['can', 'What Aleph can do'],
    s.call && ['call', 'What happens when you call'],
    s.faq && ['faq', 'Questions people ask'],
    ['callback', 'Rather we call you?'],
  ].filter(Boolean);
  const others = situations.filter((o) => o.slug !== s.slug);
  const otherTitle = (o) => (o.slug === 'just-arrested' ? picker.arrest.title : picker.rows.find((r) => r.slug === o.slug).title);

  return page({
    title: `${s.plainTitle} — I Need Help — Aleph Institute`,
    description: s.lede.slice(0, 160),
    main: `
    <article class="help-page hv-sit" aria-labelledby="sit-title">
      <div class="container hv-sit__top">
        <div class="hv-sit__words">
          ${back(BASE, 'All situations')}
          <h1 class="hv-title hv-title--sit" id="sit-title">${s.title}</h1>
          <p class="help-page__lede">${s.lede}</p>
${helpActions({ callback: '#callback', hours: [HOURS, AFTER_HOURS] })}
        </div>
        <div class="hv-sit__photo media"><img src="${s.image}" alt="${s.alt}" width="${s.size[0]}" height="${s.size[1]}" sizes="(max-width: 720px) 100vw, 440px" /></div>
      </div>

      <div class="container hv-sit__body">
        <nav class="hv-rail" aria-label="On this page" data-hv-rail>
          <div class="hv-rail__in">
          <ol>
${toc.map(([id, t], i) => `            <li><a href="#${id}"><span>${num(i + 1)}</span>${t}</a></li>`).join('\n')}
          </ol>
          <a class="btn btn--call btn--sm hv-rail__call" href="${TEL}">${icon('phone')} Call ${PHONE}</a>
          </div>
        </nav>

        <div class="hv-sit__main">${
          s.gather
            ? block(
                'gather',
                'Before you call, gather what you can',
                `
            <p class="help-block__intro">${s.gather.intro}</p>
            <ul class="checklist">
${s.gather.items.map((it) => `              <li>${icon('check')}<span>${it}</span></li>`).join('\n')}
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
    return `              <li><h3>${c.title}</h3><p>${c.body}</p>${p ? `<a class="inline-link" href="/programs/${p.slug}/">${p.name} ${chev}</a>` : ''}</li>`;
  })
  .join('\n')}
            </ol>`
        )}${s.note ? `\n          <div class="help-note" role="note"><p>${s.note}</p></div>` : ''}${
          s.call
            ? block(
                'call',
                'What happens when you call',
                `
            <ol class="call-steps">
${s.call.map(([t, b]) => `              <li><h3>${t}</h3><p>${b}</p></li>`).join('\n')}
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
${s.faq.map(([q, a], n) => `              <details${n === 0 ? ' open' : ''}><summary>${q}<span class="faq__sign" aria-hidden="true"></span></summary><p>${a}</p></details>`).join('\n')}
            </div>`
              )
            : ''
        }${
          progs.length
            ? `
          <p class="help-programs">The programs behind this help: ${progs.map((p) => `<a class="inline-link" href="/programs/${p.slug}/">${p.name}</a>`).join(progs.length === 2 ? ' and ' : ', ')}.</p>`
            : ''
        }
        </div>
      </div>

      <div class="container">
        <section class="callback-box hv-callback" id="callback" aria-labelledby="callback-title">
          <div class="hv-callback__words">
            <h2 class="help-block__title" id="callback-title">Rather we call you?</h2>
            <p class="help-block__intro">Two details and a person from Aleph calls you back ${CALLBACK_TIME}.</p>
          </div>
${callbackForm({ situation: s.slug, gatherHref: s.gather ? '#gather' : `${BASE}just-arrested/#gather`, callbackTime: CALLBACK_TIME })}
        </section>

        <nav class="hv-others" aria-labelledby="others-title">
          <h2 class="hv-others__title" id="others-title"><a href="${BASE}">All situations</a></h2>
          <ul>
${others.map((o) => `            <li><a href="${BASE}${o.slug}/">${otherTitle(o)} ${chev}</a></li>`).join('\n')}
          </ul>
        </nav>
      </div>
    </article>
${phoneBar('#callback')}
    <script>
      // Rail: mark the section being read (aria-current), no motion
      (() => {
        const links = [...document.querySelectorAll('[data-hv-rail] ol a')];
        const map = new Map(links.map((a) => [a.hash.slice(1), a]));
        const io = new IntersectionObserver((es) => es.forEach((e) => {
          if (!e.isIntersecting) return;
          links.forEach((a) => a.removeAttribute('aria-current'));
          map.get(e.target.id)?.setAttribute('aria-current', 'true');
        }), { rootMargin: '-30% 0px -60% 0px' });
        map.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
      })();
    </script>`,
  });
};

/* ---------- Callback page ---------- */
const callbackPage = () =>
  page({
    title: 'Request a callback — I Need Help — Aleph Institute',
    description: 'Leave a name and a phone number and a person from Aleph will call you back. Free and confidential.',
    main: `
    <section class="help-page hv-cb" aria-labelledby="cb-title">
      <div class="container hv-cb__grid">
        <div class="hv-cb__words">
          ${back(BASE, 'Back', ' data-back')}
          <h1 class="hv-title" id="cb-title">We will call you back.</h1>
          <p class="help-page__lede">Leave a number. A person from Aleph will call you ${CALLBACK_TIME}.</p>
          <a class="callback-page__call" href="${TEL}">${icon('phone')} Call instead</a>${promises()}
        </div>
        <div class="hv-cb__form">
${callbackForm({ full: true, callbackTime: CALLBACK_TIME, gatherHref: `${BASE}just-arrested/#gather` })}
        </div>
      </div>
    </section>`,
  });

export const pages = () => [
  { route: 'borradores/i-need-help-v2/index.html', html: pickerPage() },
  ...situations.map((s) => ({ route: `borradores/i-need-help-v2/${s.slug}/index.html`, html: situationPage(s) })),
  { route: 'borradores/i-need-help-v2/callback/index.html', html: callbackPage() },
];
