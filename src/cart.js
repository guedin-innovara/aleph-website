// Giving cart: state in localStorage (per-browser convenience, wrapped in try/catch),
// rendered into the "Your Gift" panel on /i-want-to-help/. Checkout goes to a configurable
// URL (VITE_CHECKOUT_URL); there is no payment gateway in this phase.
const KEY = 'aleph-cart';
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

export function readCart() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]').filter((i) => i && i.id && i.qty > 0);
  } catch {
    return [];
  }
}
let memory = readCart();
function writeCart(items) {
  memory = items;
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
  } catch {
    /* storage blocked: the cart lives for this page view only */
  }
}
const count = () => memory.reduce((n, i) => n + i.qty, 0);
// Small WebP variant from public/img/_opt (falls back to the original on error)
const thumb = (src) => src.replace(/\/img\/(.+)\.(jpe?g|png)$/i, '/img/_opt/$1-480.webp') // keeps any base path in front;
const fmt = (n) => `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

function updatePill(bump = false) {
  const el = document.querySelector('[data-cart-count]');
  if (!el) return;
  const n = count();
  el.textContent = String(n);
  const pill = el.closest('[data-cart-pill]');
  pill.classList.toggle('has-items', n > 0);
  pill.setAttribute('aria-label', `Giving cart, ${n} item${n === 1 ? '' : 's'}`);
  if (bump && !reduceMotion.matches) {
    pill.classList.remove('is-bumped');
    void pill.offsetWidth; // restart the animation
    pill.classList.add('is-bumped');
  }
}
updatePill();

const directory = document.querySelector('[data-directory]');
if (directory) {
  const catalog = new Map(
    [...directory.querySelectorAll('[data-need]')].map((c) => [
      c.dataset.need,
      { title: c.dataset.title, price: Number(c.dataset.price), image: c.dataset.image },
    ])
  );
  const split = directory.querySelector('[data-split]');
  const gift = directory.querySelector('[data-gift]');
  const list = gift.querySelector('[data-gift-list]');
  const empty = gift.querySelector('[data-gift-empty]');
  const totalEl = gift.querySelector('[data-gift-total]');
  const bar = directory.querySelector('[data-gift-open]');
  const checkout = gift.querySelector('[data-checkout]');
  const note = gift.querySelector('[data-checkout-note]');
  const checkoutUrl = import.meta.env.VITE_CHECKOUT_URL || '';
  const isSheet = () => window.matchMedia('(max-width: 1100px)').matches;

  memory = memory.filter((i) => catalog.has(i.id)); // drop items no longer offered

  let lastFocus = null;
  const openSheet = () => {
    lastFocus = document.activeElement;
    gift.classList.add('is-open');
    gift.focus({ preventScroll: true });
  };
  const closeSheet = () => {
    if (!gift.classList.contains('is-open')) return;
    gift.classList.remove('is-open');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  };

  const render = () => {
    list.innerHTML = memory
      .map((i) => {
        const p = catalog.get(i.id);
        return `<li class="gift-item" data-id="${i.id}">
          <img class="gift-item__img" src="${thumb(p.image)}" alt="" width="72" height="56" onerror="this.onerror=null;this.src='${p.image}'" />
          <div><p class="gift-item__name">${p.title}</p><p class="gift-item__price">${fmt(p.price * i.qty)}</p><p class="gift-item__unit">${fmt(p.price)} each</p></div>
          <div class="qty" role="group" aria-label="Quantity for ${p.title}">
            <button type="button" data-qty="-1" aria-label="Remove one ${p.title}"><svg class="icon"><use href="#i-minus"/></svg></button>
            <output aria-live="polite">${i.qty}</output>
            <button type="button" data-qty="1" aria-label="Add one ${p.title}"><svg class="icon"><use href="#i-plus"/></svg></button>
          </div>
        </li>`;
      })
      .join('') +
      (removed
        ? `<li class="gift-undo" role="status">Removed ${catalog.get(removed.id).title}. <button type="button" data-undo>Undo</button></li>`
        : '');
    const total = memory.reduce((s, i) => s + catalog.get(i.id).price * i.qty, 0);
    const n = count();
    totalEl.textContent = fmt(total);
    empty.hidden = n > 0;
    split.classList.toggle('has-items', n > 0 || !!removed); // keep the panel while Undo is offered
    bar.hidden = n === 0;
    bar.querySelector('[data-gift-bar-count]').textContent = `${n} item${n === 1 ? '' : 's'}`;
    bar.querySelector('[data-gift-bar-total]').textContent = fmt(total);
    if (n === 0 && !removed) closeSheet();
  };

  // Last line removed with "−": offered back for 5 s
  let removed = null;
  const setQty = (id, qty) => {
    const at = memory.findIndex((i) => i.id === id);
    if (qty <= 0 && at !== -1) {
      clearTimeout(removed?.timer);
      removed = { id, qty: memory[at].qty || 1, at, timer: setTimeout(() => { removed = null; render(); }, 5000) };
    }
    const items = memory.filter((i) => i.id !== id);
    if (qty > 0) items.splice(at === -1 ? items.length : at, 0, { id, qty: Math.min(qty, 99) });
    writeCart(items);
    render();
  };
  const qtyOf = (id) => (memory.find((i) => i.id === id) || {}).qty || 0;

  directory.addEventListener('click', (e) => {
    const add = e.target.closest('[data-add]');
    if (add) {
      setQty(add.dataset.add, qtyOf(add.dataset.add) + 1);
      updatePill(true);
      add.classList.add('is-added');
      clearTimeout(add._t);
      add._t = setTimeout(() => add.classList.remove('is-added'), 1400);
      return;
    }
    if (e.target.closest('[data-undo]') && removed) {
      const { id, at, timer } = removed;
      clearTimeout(timer);
      removed = null;
      const items = memory.filter((i) => i.id !== id);
      items.splice(Math.min(at, items.length), 0, { id, qty: 1 });
      writeCart(items);
      render();
      updatePill();
      list.querySelector(`[data-id="${id}"] [data-qty="1"]`)?.focus();
      return;
    }
    const q = e.target.closest('[data-qty]');
    if (q) {
      const id = q.closest('[data-id]').dataset.id;
      setQty(id, qtyOf(id) + Number(q.dataset.qty));
      updatePill();
      const again = list.querySelector(`[data-id="${id}"] [data-qty="${q.dataset.qty}"]`) || list.querySelector('[data-undo]') || gift;
      again.focus();
    }
  });

  bar.addEventListener('click', openSheet);
  directory.querySelectorAll('[data-gift-close]').forEach((b) => b.addEventListener('click', closeSheet));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeSheet();
  });

  // Header pill / #cart: open the sheet on small screens, focus the panel on large ones
  const goToCart = () => {
    if (isSheet()) {
      if (count()) openSheet();
    } else gift.focus();
  };
  if (location.hash === '#cart') requestAnimationFrame(goToCart);
  const pill = document.querySelector('[data-cart-pill]');
  if (pill)
    pill.addEventListener('click', (e) => {
      e.preventDefault();
      goToCart();
    });

  checkout.addEventListener('click', (e) => {
    if (checkoutUrl) {
      checkout.href = checkoutUrl;
      return;
    }
    e.preventDefault();
    note.textContent = 'Checkout is not connected yet: set VITE_CHECKOUT_URL. No payment was taken.';
  });

  // Category filters
  const status = directory.querySelector('[data-filter-status]');
  directory.querySelectorAll('[data-filter]').forEach((btn) =>
    btn.addEventListener('click', () => {
      directory.querySelectorAll('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      const f = btn.dataset.filter;
      let shown = 0;
      directory.querySelectorAll('[data-need]').forEach((card) => {
        const show = f === 'all' || card.dataset.cat === f;
        card.hidden = !show;
        card.classList.toggle('is-filtered-in', show && !reduceMotion.matches);
        if (show) shown++;
      });
      status.textContent = `${shown} need${shown === 1 ? '' : 's'} shown`;
    })
  );

  render();
}
