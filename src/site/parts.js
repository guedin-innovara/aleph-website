// Shared page parts: accordion, two-photo collage, request drawer form.
import { chev } from './layout.js';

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
          <button type="submit" class="btn btn--submit field--full">${submit} ${icon('arrow-right')}</button>
          <p class="request-form__privacy field--full">${icon('lock')} ${privacy}</p>
        </form>
      </div>
    </dialog>`;
};
