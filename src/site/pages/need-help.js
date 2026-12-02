import { layout, chev } from '../layout.js';
import { icon, requestBtn as reqBtn, accordion as acc, collage, requestDrawer } from '../parts.js';
import { hub, situations, requestForm } from '../content/need-help.js';
import { PROGRAMS } from '../content/programs.js';

// The programs behind each situation (situations are the entry point; programs hold the detail)
const PROGRAMS_FOR = {
  'just-arrested': ['alternative-sentencing', 'advocacy'],
  'loved-one': ['prison-programs', 'advocacy'],
  'family-support': ['family-services', 'emotional-support-programs'],
  reentry: ['reentry-services'],
  'religious-advocacy': ['advocacy'],
  international: ['international-advocacy', 'immigration-affairs'],
};
const programLinks = (s) => {
  const list = (PROGRAMS_FOR[s.slug] || []).map((slug) => PROGRAMS.find((p) => p.slug === slug)).filter(Boolean);
  return list.length
    ? `\n          <p class="situation__programs"><span>Programs behind this support</span>${list.map((p) => `<a href="/programs/${p.slug}/">${p.name} ${chev}</a>`).join('')}</p>`
    : '';
};

// One template, one URL per situation. Every page carries all panels so the tabs can
// switch in place (short fade + pushState); without JS the tabs are plain links.
// In Figma there is no separate hub: /i-need-help/ is the "Just arrested" view.

const BASE = '/i-need-help/';
const urlFor = (s, i) => (i === 0 ? BASE : `${BASE}${s.slug}/`);
const requestBtn = (s, label) => reqBtn(s.slug, label);

const steps = (s) => `
          <div class="steps${s.note ? ' steps--with-note' : ''}" style="--steps:${s.steps.length}">
            <ol class="steps__list">
${s.steps
  .map(
    (st, n) => `              <li class="step reveal" style="--i:${n}">
                <span class="step__n" aria-hidden="true">${st.n}</span>
                <div><h3 class="step__title">${st.title}</h3><p class="step__body">${st.body}</p></div>
              </li>`
  )
  .join('\n')}
            </ol>${
              s.note
                ? `
            <div class="steps__note" role="note"><h3>${s.note.title}</h3><p>${s.note.body}</p></div>`
                : ''
            }
          </div>`;

const accordion = (s) => acc(s.slug, s.items);

const collageAndAccordion = (s) => `
          <div class="situation__body">
${collage(s.images, s.alts)}
            <div class="situation__support">${accordion(s)}
              ${requestBtn(s)}
            </div>
          </div>`;

// Family Support: vertical option list + detail card (Figma "Support explorer")
const explorer = (s) => `
          <div class="explorer" data-explorer>
            <div class="explorer__list" role="tablist" aria-label="${s.helpTitle}" aria-orientation="vertical">
${s.explorer
  .map(
    (opt, n) => `              <button type="button" role="tab" class="explorer__tab" id="ex-${s.slug}-${n}-tab" aria-controls="ex-${s.slug}-${n}" aria-selected="${n === 0}" tabindex="${n === 0 ? 0 : -1}">${icon(opt.icon)}<span>${opt.title}</span></button>`
  )
  .join('\n')}
            </div>
            <div class="explorer__panels">
${s.explorer
  .map(
    (opt, n) => `              <div class="explorer__panel" role="tabpanel" id="ex-${s.slug}-${n}" aria-labelledby="ex-${s.slug}-${n}-tab"${n === 0 ? '' : ' hidden'}>
                <div class="explorer__media media"><img src="${opt.image}" alt="${opt.alt}" loading="lazy" width="972" height="286" sizes="(max-width: 720px) 100vw, 860px" /></div>
                <h3 class="explorer__title">${opt.title}</h3>
                <p class="explorer__body">${opt.body}</p>${
                  opt.tags ? `\n                <ul class="explorer__tags">${opt.tags.map((t) => `<li>${t}</li>`).join('')}</ul>` : ''
                }
                ${requestBtn(s)}
              </div>`
  )
  .join('\n')}
            </div>
          </div>`;

const panel = (s, i, active) => `
        <article class="situation situation--${s.head}" id="situation-${s.slug}" data-situation="${s.slug}" data-url="${urlFor(s, i)}" data-title="${s.plainTitle}"${active ? '' : ' hidden'}>
          <header class="situation__head">
            <h2 class="situation__title">${s.title}</h2>
            <p class="situation__intro">${s.intro}</p>
          </header>${s.steps ? steps(s) : ''}${s.helpTitle ? `\n          <h3 class="situation__help">${s.helpTitle}</h3>` : ''}${
  s.explorer ? explorer(s) : collageAndAccordion(s)
}${programLinks(s)}
        </article>`;

const tabs = (activeIdx) => `
        <nav class="support-tabs" aria-label="Situations">
          <ul data-scroll-fade data-ink>
${situations
  .map(
    (s, i) =>
      `            <li><a href="${urlFor(s, i)}" data-tab="${s.slug}"${i === activeIdx ? ' aria-current="page"' : ''}>${s.tab}</a></li>`
  )
  .join('\n')}
          </ul>
        </nav>`;

const drawer = () =>
  requestDrawer({
    title: requestForm.title,
    intro: requestForm.intro,
    roles: requestForm.roles,
    select: {
      label: 'How can we help',
      name: 'situation',
      options: [...situations.map((s) => ({ value: s.slug, label: s.plainTitle })), { value: 'other', label: 'Something else' }],
    },
    submit: requestForm.submit,
    privacy: requestForm.privacy,
  });

const render = (activeIdx) => {
  const active = situations[activeIdx];
  return layout({
    title: activeIdx === 0 ? 'I Need Help — Aleph Institute' : `${active.plainTitle} — I Need Help — Aleph Institute`,
    description: hub.lede,
    bodyClass: 'page-need-help',
    label: 'I Need Help',
    current: '/i-need-help/',
    cart: true,
    preload: hub.image,
    main: `
    <!-- "A window that opens": the photo starts as a rounded window beside the headline and opens
         to the full right half as the page scrolls (pinned on wide screens; on phones it opens on
         load so the situation tabs stay one short scroll away). need-help.css · WINDOW HERO -->
    <section class="nh-hero nh-hero--window" data-progress="pin" aria-labelledby="nh-title">
      <div class="nh-hero__stage">
        <div class="nh-hero__media media">
          <div class="nh-window"><img src="${hub.image}" alt="A woman sitting by a sunlit window, looking outside" width="1122" height="1402" fetchpriority="high" sizes="(max-width: 720px) 100vw, 62vw" /></div>
        </div>
        <div class="container nh-hero__content">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a class="breadcrumb__back" href="/" aria-label="Back to Home"><svg class="chev"><use href="#i-chev-left"/></svg></a>
            <ol><li><a href="/">Home</a></li><li aria-current="page">I Need Help</li></ol>
          </nav>
          <h1 class="nh-hero__title" id="nh-title">${hub.title}</h1>
          <p class="nh-hero__lede">${hub.lede}</p>
          <p class="nh-hero__call">Need to talk now? <a href="tel:+13058645553"><svg class="icon" aria-hidden="true"><use href="#i-phone"/></svg> 305-864-5553</a></p>
        </div>
      </div>
    </section>

    <section class="support" id="support" aria-labelledby="support-title">
      <div class="container">
        <div class="rail-layout support__intro">
          <div class="rail-layout__rail"><p class="rail-label reveal">Support</p></div>
          <header class="rail-layout__main support__head reveal">
            <h2 class="support__title" id="support-title">${hub.supportTitle}</h2>
            <p class="section-caption">${hub.supportCaption}</p>
          </header>
        </div>
${tabs(activeIdx)}
        <div class="support__panels" data-situations>
${situations.map((s, i) => panel(s, i, i === activeIdx)).join('\n')}
        </div>
      </div>
    </section>

    <section class="help-band-wrap" aria-labelledby="band-title">
      <div class="container rail-layout">
        <div class="rail-layout__rail"><p class="rail-label reveal">Contact</p></div>
        <div class="rail-layout__main help-band reveal">
          <h2 class="help-band__title" id="band-title">${hub.band.title}</h2>
          <p class="help-band__text"><strong>${hub.band.strong}</strong> ${hub.band.text}</p>
          <a class="btn btn--primary" href="${hub.band.href}">${hub.band.cta} ${chev}</a>
        </div>
      </div>
    </section>
${drawer()}
`,
  });
};

export const pages = () =>
  situations.map((s, i) => ({
    route: i === 0 ? 'i-need-help/index.html' : `i-need-help/${s.slug}/index.html`,
    html: render(i),
  }));
