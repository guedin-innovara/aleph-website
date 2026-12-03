// Shared page parts: accordion, two-photo collage, request drawer form, and the I Need Help
// flow's call buttons, phone bar and callback form.
import { chev, PHONE, TEL } from './layout.js';

export const icon = (name, cls = 'icon') => `<svg class="${cls}" aria-hidden="true"><use href="#i-${name}"/></svg>`;

export const requestBtn = (value, label = 'Request support', drawerId = 'request-drawer') =>
  `<button type="button" class="btn btn--primary" data-request="${value}" data-drawer-target="${drawerId}">${label} ${chev}</button>`;

export const accordion = (id, items) => `
              <div class="accordion" data-accordion>
${items
  .map(
    (it, n) => `                <div class="acc-item reveal${n === 0 ? ' is-open' : ''}">
                  <h3>
                    <button type="button" class="acc-item__trigger" aria-expanded="${n === 0}" aria-controls="acc-${id}-${n}" id="acc-${id}-${n}-btn">
                      ${icon(it.icon, 'acc-item__icon')}
                      <span>${it.title}</span>
                      <span class="acc-item__sign" aria-hidden="true"></span>
                    </button>
                  </h3>
                  <div class="acc-item__panel" id="acc-${id}-${n}" role="region" aria-labelledby="acc-${id}-${n}-btn">
                    <div class="acc-item__inner"><p>${it.body}</p></div>
                  </div>
                </div>`
  )
  .join('\n')}
              </div>`;

export const collage = (images, alts) => `
            <div class="collage">
              <div class="collage__a media reveal reveal--curtain"><img src="${images[0]}" alt="${alts[0]}" loading="lazy" width="522" height="790" sizes="(max-width: 720px) 45vw, 270px" /></div>
              <div class="collage__b media reveal reveal--curtain"><img src="${images[1]}" alt="${alts[1]}" loading="lazy" width="522" height="494" sizes="(max-width: 720px) 45vw, 270px" /></div>
            </div>`;

const esc = (t) => t.replace(/&(?!amp;)/g, '&amp;');

/**
 * Side drawer with a contact form (Figma "Request support" / volunteer drawers).
 * select: { label, name, options: [{ value, label }] } — placed first when `selectFirst`.
 */
export const requestDrawer = ({ id = 'request-drawer', title, intro, roles, select, selectFirst = false, submit, privacy }) => {
  const sel = select
    ? `
          <div class="field field--full">
            <label for="${id}-sel">${select.label}<span class="req" aria-hidden="true">*</span></label>
            <div class="select">
              <select id="${id}-sel" name="${select.name}" required data-request-select>
                <option value="" disabled selected>Select an option</option>
${select.options.map((o) => `                <option value="${o.value}">${esc(o.label)}</option>`).join('\n')}
              </select>
              ${icon('chev-down', 'select__icon')}
            </div>
          </div>`
    : '';
  const roleSet = roles
    ? `
          <fieldset class="field field--full">
            <legend>I am reaching out as<span class="req" aria-hidden="true">*</span></legend>
            <div class="choice-row choice-row--stack">
${roles
  .map(
    (r, n) =>
      `              <label class="choice"><input type="radio" name="role" value="${r}" required${n === 0 ? ' checked' : ''} /> <span>${r}</span></label>`
  )
  .join('\n')}
            </div>
          </fieldset>`
    : '';
  return `
    <dialog class="drawer" id="${id}" aria-labelledby="${id}-title" data-drawer>
      <div class="drawer__inner">
        <button type="button" class="drawer__close" data-drawer-close aria-label="Close">${icon('close')}</button>
        <form class="request-form" method="post" data-request-form data-form-kind="${id}" novalidate>
          <h2 class="request-form__title" id="${id}-title">${title}</h2>
          <p class="request-form__intro">${intro}</p>
${selectFirst ? sel : ''}${roleSet}

          <fieldset class="field field--full">
            <legend>Preferred way to contact you<span class="req" aria-hidden="true">*</span></legend>
            <div class="choice-row">
              <label class="choice"><input type="radio" name="contactPref" value="phone" checked required data-channel-pick /> <span>Phone</span></label>
              <label class="choice"><input type="radio" name="contactPref" value="email" data-channel-pick /> <span>Email</span></label>
            </div>
          </fieldset>
          <div class="field"><label for="${id}-first">First Name<span class="req" aria-hidden="true">*</span></label><input id="${id}-first" name="firstName" autocomplete="given-name" placeholder="First Name" required /></div>
          <div class="field"><label for="${id}-last">Last Name<span class="req" aria-hidden="true">*</span></label><input id="${id}-last" name="lastName" autocomplete="family-name" placeholder="Last Name" required /></div>
          <div class="field" data-channel="email"><label for="${id}-email">Email<span class="req" aria-hidden="true">*</span> <span class="opt">(optional)</span></label><input id="${id}-email" name="email" type="email" autocomplete="email" placeholder="you@example.com" /></div>
          <div class="field" data-channel="phone"><label for="${id}-phone">Phone<span class="req" aria-hidden="true">*</span> <span class="opt">(optional)</span></label><input id="${id}-phone" name="phone" type="tel" autocomplete="tel" placeholder="(123) 356-7689" required /></div>
${selectFirst ? '' : sel}
          <div class="field field--full">
            <label for="${id}-more">Tell us more about your situation <span class="opt">(optional)</span></label>
            <textarea id="${id}-more" name="details" rows="4" placeholder="Share any relevant details..."></textarea>
          </div>


          <div class="hp" aria-hidden="true"><label for="${id}-company">Company</label><input id="${id}-company" name="company" tabindex="-1" autocomplete="off" /></div>
          <p class="request-form__status field--full" data-form-status role="status" aria-live="polite"></p>
          <button type="submit" class="btn btn--primary field--full">${submit} ${chev}</button>
          <p class="request-form__privacy field--full">${icon('lock')} ${privacy}</p>
        </form>
      </div>
    </dialog>`;
};

/* ---------- I Need Help flow (brief, Dec 3 2026) ---------- */
const phoneIcon = '<svg class="icon" aria-hidden="true"><use href="#i-phone"/></svg>';

// Call first, then Request a callback. `callback` is "#callback" on situation pages (scrolls to the
// short form) and the callback page everywhere else.
export const helpActions = ({ callback = '/i-need-help/callback/', hours = [], cls = '' } = {}) => `
          <div class="help-actions${cls ? ` ${cls}` : ''}">
            <a class="btn btn--call" href="${TEL}">${phoneIcon} Call ${PHONE}</a>
            <a class="btn btn--help-outline" href="${callback}">Request a callback</a>${hours.map((h) => `
            <p class="help-actions__hours">${h}</p>`).join('')}
          </div>`;

// Phones only (CSS): pinned to the bottom of every help page
export const phoneBar = (callback = '/i-need-help/callback/') => `
    <div class="phone-bar" role="region" aria-label="Talk to Aleph">
      <a class="btn btn--call" href="${TEL}">${phoneIcon} Call</a>
      <a class="btn btn--help-outline" href="${callback}">Callback</a>
    </div>`;

/**
 * One callback form, two sizes. Full (/i-need-help/callback/): name, phone, who it is about, where
 * they are held. Short (foot of each situation page, id="callback"): name and phone. Posts through
 * the same endpoint and handler as the request form (main.js); email is not asked for.
 * situation: the page's slug, or "" to let the page fill it from ?from= (else "other").
 */
export const callbackForm = ({ full = false, situation = '', id = full ? 'cb' : `cb-${situation}`, gatherHref = '/i-need-help/just-arrested/#gather', callbackTime }) => `
        <div class="callback${full ? ' callback--full' : ''}" data-callback>
          <form class="callback__form" method="post" data-callback-form data-form-kind="callback" novalidate>
            <div class="field">
              <label for="${id}-name">Your name</label>
              <input id="${id}-name" name="name" autocomplete="name" required data-error="Add your name so we know who to ask for." />
            </div>
            <div class="field">
              <label for="${id}-phone">Phone number</label>
              <input id="${id}-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" required data-error="Add a phone number so we can call you back." />
            </div>${
              full
                ? `
            <fieldset class="field toggle-set">
              <legend>Who is this about?</legend>
              <div class="toggle-set__row">
                <label class="toggle"><input type="radio" name="about" value="me" /> <span>Me</span></label>
                <label class="toggle"><input type="radio" name="about" value="family" checked /> <span>Family member</span></label>
                <label class="toggle"><input type="radio" name="about" value="client" /> <span>My client</span></label>
              </div>
            </fieldset>
            <div class="field">
              <label for="${id}-held">Where are they held? <span class="opt">(optional)</span></label>
              <input id="${id}-held" name="held" autocomplete="off" />
            </div>`
                : ''
            }
            <input type="hidden" name="situation" value="${situation || 'other'}" data-situation-field${situation ? '' : ' data-from-query'} />
            <div class="hp" aria-hidden="true"><label for="${id}-company">Company</label><input id="${id}-company" name="company" tabindex="-1" autocomplete="off" /></div>
            <p class="callback__status" data-form-status role="status" aria-live="polite"></p>
            <button type="submit" class="btn btn--call callback__submit">Request a callback</button>
            <p class="callback__privacy">${icon('lock')} Only the team helping you sees this.</p>
          </form>
          <div class="callback__done" role="status" tabindex="-1" data-callback-done hidden>
            <span class="callback__check" aria-hidden="true">${icon('check')}</span>
            <h2 class="callback__done-title">Got it. We will call you.</h2>
            <p>A person from Aleph will call you ${callbackTime}. Keep your phone close: the call may come from [number: Aleph to confirm].</p>
            <a class="callback__wait" href="${gatherHref}" data-gather-link><span>While you wait</span> Gather what you can before the call ${chev}</a>
            <a class="btn btn--call" href="${TEL}">${phoneIcon} Cannot wait? Call ${PHONE}</a>
            <button type="button" class="callback__edit" data-callback-edit>Change my details</button>
          </div>
        </div>`;
