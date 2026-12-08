// Self-hosted fonts (no third-party request). Variable Manrope + Hedvig with its optical-size axis.
import '@fontsource-variable/manrope';
import '@fontsource-variable/hedvig-letters-serif/opsz.css';
import '@fontsource/ibm-plex-mono/latin-400.css'; // labels only
import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';
import './styles/home.css';
import './styles/need-help.css';
import './styles/want-to-help.css';
import './styles/pages.css';
import './styles/home-alt.css'; // alternative home "Gathering", /opcion-2/ (scoped to .page-alt)
import './styles/departments-options.css'; // /preview/departments/ comparison (scoped to .page-depts)
import './styles/hero-cinema.css'; // alternative hero, /preview/hero/ (scoped to .cine)
import './styles/mission-places.css'; // Gathering mission, /opcion-2/ (scoped to .mission--places)
import './styles/home-v3.css'; // alternative home "Almanac", /opcion-3/anterior/ (scoped to .page-v3)
import './styles/motion.css'; // shared entries for src/motion.js (only under html.has-motion)
import './styles/home-v4.css'; // alternative home "Film", /opcion-4/ (scoped to .page-v4)
import './styles/guide.css'; // radius guide, /guia/ (scoped to .page-guide)
import './styles/home-scene.css'; // Option 2 "Escena", /opcion-2/ (scoped to .page-s2)
import './styles/home-trace.css'; // Option 3 "Trazo", /opcion-3/ (scoped to .page-t3)
import './cart.js';
import './motion.js'; // scroll choreography for the alternative homes (runs only where data-in is present)
import './scene.js'; // staged scroll for Option 2 "Escena" (runs only where data-scene is present)
import './trace.js'; // Option 3 "Trazo": pinned scenes, the drawn places (WebGL), department tabs (only on .page-t3)
import './drift.js'; // Option 2 "Escena" hero: photos drifting in 3D (WebGL, only where data-drift is present)

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- Image placeholders: hide broken images until Figma exports land ---------- */
function markMissing(img) {
  img.classList.add('is-missing');
  img.closest('[data-logo]')?.classList.add('is-missing');
}
document.querySelectorAll('img').forEach((img) => {
  if (img.complete && img.naturalWidth === 0) markMissing(img);
  else img.addEventListener('error', () => markMissing(img), { once: true });
});

/* ---------- Header: transparent over the hero, solid afterwards ---------- */
const header = document.querySelector('[data-header]');
const hero = document.querySelector('[data-hero]');
const heroMedia = document.querySelector('[data-hero-media]');
const heroContent = document.querySelector('[data-hero-content]');
const heroVeil = document.querySelector('[data-hero-veil]');
const heroBlur = document.querySelector('[data-hero-blur]');
const heroBlurSoft = document.querySelector('[data-hero-blur-soft]');
const heroVideo = document.querySelector('[data-hero-video]');
const scrollTimelines = CSS.supports('animation-timeline: scroll()');

function heroTravel() {
  return hero ? hero.offsetHeight - window.innerHeight : 0;
}
// Phones have no pinned travel: the scene plays while the hero scrolls away (home.css --hero-range)
const heroRange = () => (heroTravel() > 0 ? heroTravel() : window.innerHeight * 0.6);
function heroProgress() {
  if (!hero) return 1;
  return Math.min(1, Math.max(0, window.scrollY / Math.max(heroRange(), 1)));
}
const phase = (p, from, to) => Math.min(1, Math.max(0, (p - from) / (to - from)));
const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
const easeInOutSine = (t) => -(Math.cos(Math.PI * t) - 1) / 2; // softer start and end, for slow scrubs

/* Scroll-scrubbed hero video (when HERO_VIDEO is set): eases currentTime toward the scroll
   position instead of jumping, so the camera move stays smooth on coarse wheel steps. */
let videoTarget = 0;
let videoRaf = 0;
function scrubVideo() {
  videoRaf = 0;
  if (!heroVideo.duration) return;
  const diff = videoTarget - heroVideo.currentTime;
  if (Math.abs(diff) < 0.01) return;
  heroVideo.currentTime += diff * 0.25;
  videoRaf = requestAnimationFrame(scrubVideo);
}

let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    ticking = false;
    const travel = heroTravel();
    // Solid header once the scene has dissolved into the light (or after a still hero)
    // (a still hero: once its photo has passed under the header)
    const heroEnd = travel > 0 ? travel * 0.8 : hero ? hero.querySelector('.hero__sticky').offsetHeight - header.offsetHeight : 0;
    header.classList.toggle('is-solid', hero ? window.scrollY > heroEnd : window.scrollY > 40);

    if (!hero || reduceMotion.matches) return;
    const p = heroProgress();
    if (heroVideo) {
      videoTarget = p * (heroVideo.duration || 0);
      if (!videoRaf) videoRaf = requestAnimationFrame(scrubVideo);
    }
    // Fallback for browsers without scroll-driven animations; same phases as home.css
    if (!scrollTimelines) {
      if (!heroVideo) heroMedia.style.transform = `scale(${1 + 2.4 * phase(p, 0, 0.85) ** 1.6})`; // gently accelerating fly-in
      const lift = phase(p, 0, 0.25) ** 2;
      heroContent.style.transform = `translateY(${-64 * lift}px)`;
      heroContent.style.opacity = String(1 - lift);
      if (heroBlurSoft) heroBlurSoft.style.opacity = String(easeInOut(phase(p, 0.08, 0.45)));
      if (heroBlur) heroBlur.style.opacity = String(easeInOut(phase(p, 0.35, 0.75)));
      heroVeil.style.opacity = String(easeInOut(phase(p, 0.68, 0.9)));
    }
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll);
heroVideo?.addEventListener('loadedmetadata', onScroll);
onScroll();

/* ---------- Menu panel ---------- */
const toggle = document.querySelector('[data-menu-toggle]');
const panel = document.querySelector('[data-nav-panel]');

function setMenu(open, fromKeyboard = true) {
  document.body.classList.toggle('menu-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.querySelector('.visually-hidden').textContent = open ? 'Close menu' : 'Open menu';
  // Full-screen menu: the page behind can't be reached by keyboard or screen reader while it's open
  document.querySelectorAll('main, .site-footer').forEach((el) => (el.inert = open));
  // Move focus into the menu for keyboard users; a pointer click leaves it on the close button
  if (open && fromKeyboard) panel.querySelector('a')?.focus({ preventScroll: true });
}
// Destination preview beside the list: follows hover and keyboard focus
const previews = [...panel.querySelectorAll('.nav-panel__preview img')];
panel.querySelectorAll('[data-nav-i]').forEach((a) => {
  const show = () => previews.forEach((img, k) => img.classList.toggle('is-active', k === Number(a.dataset.navI)));
  a.addEventListener('pointerenter', show);
  a.addEventListener('focus', show);
});
toggle.addEventListener('click', (e) => setMenu(toggle.getAttribute('aria-expanded') !== 'true', e.detail === 0));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && document.body.classList.contains('menu-open')) {
    setMenu(false);
    toggle.focus();
  }
});
document.addEventListener('click', (e) => {
  if (!document.body.classList.contains('menu-open')) return;
  if (!panel.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
});

/* ---------- Reveal on scroll + stat count-up ---------- */
function countUp(el) {
  const target = Number(el.dataset.count);
  const suffix = el.dataset.suffix || '';
  if (reduceMotion.matches || el.hasAttribute('data-plain')) return;
  const start = performance.now();
  const dur = 1100;
  const step = (now) => {
    const t = Math.min(1, (now - start) / dur);
    const v = Math.round(target * (1 - Math.pow(1 - t, 3)));
    el.textContent = v.toLocaleString('en-US') + suffix;
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      entry.target.querySelectorAll('[data-count]').forEach(countUp);
      io.unobserve(entry.target);
    });
  },
  { rootMargin: '0px 0px -10% 0px', threshold: 0.1 }
);
document.querySelectorAll('.reveal').forEach((el, i) => {
  // Stagger siblings inside the same grid
  const siblings = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
  el.style.transitionDelay = `${Math.min(siblings.indexOf(el), 2) * 70}ms`; // stagger capped at 3 items
  io.observe(el);
});

/* ---------- Scroll progress: [data-progress] sections get --p (0–1) and step hooks ----------
   "pin":     progress over the section's own extra height while its sticky inner stays put
              (falls back to a pass-through reading when the section is not taller than the screen)
   "read":    from the element's top at 85% of the screen to its bottom at 45% (word highlight)
   "through": the whole pass, from entering at the bottom to leaving at the top
   "end":     from entering at the bottom until its own bottom meets the screen's (page footer)
   "leave":   from resting at the top of the page until scrolled out (inner-page heroes)
   One rAF write per frame; under reduced motion everything is shown in its settled state. */
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const progressEls = [...document.querySelectorAll('[data-progress]')];

function setupProgress(el) {
  const mode = el.dataset.progress;
  if (mode === 'read') {
    const ws = [...el.querySelectorAll('.w')];
    let lit = -1;
    el.onProgress = (p) => {
      const n = Math.round(p * ws.length);
      if (n === lit) return;
      ws.forEach((w, i) => w.classList.toggle('is-lit', i < n));
      lit = n;
    };
  }
  if (mode === 'ladder') {
    // Start: the row nearest the middle of the screen is active; pointer or keyboard focus overrides
    const rows = [...el.querySelectorAll('.start-row')];
    const shots = [...el.querySelectorAll('.start__shot')];
    let current = 0;
    let held = -1;
    const set = (i) => {
      if (i === current) return;
      current = i;
      rows.forEach((r, k) => r.classList.toggle('is-active', k === i));
      shots.forEach((sh, k) => sh.classList.toggle('is-active', k === i));
    };
    if (!reduceMotion.matches) el.classList.add('is-ladder');
    rows.forEach((r, k) => {
      r.addEventListener('pointerenter', () => { held = k; set(k); });
      r.addEventListener('focusin', () => { held = k; set(k); });
    });
    el.querySelector('.start__list')?.addEventListener('pointerleave', () => { held = -1; el.onProgress(); });
    el.onProgress = () => {
      if (held >= 0) return;
      const mid = window.innerHeight * 0.5;
      let best = 0;
      let bestD = Infinity;
      rows.forEach((r, k) => {
        const b = r.getBoundingClientRect();
        const d = Math.abs(b.top + b.height / 2 - mid);
        if (d < bestD) { bestD = d; best = k; }
      });
      set(best);
    };
  }
  if (mode === 'pin' && el.hasAttribute('data-cine')) {
    // Alternative "cinema" hero (preview): one eased value per beat, written as custom properties
    const easeIn = (t) => t ** 1.6;
    const ph = (p, a, b) => clamp01((p - a) / (b - a));
    const set = (k, v) => el.style.setProperty(k, v.toFixed(4));
    el.onProgress = (p) => {
      if (!el.pinned) { el.classList.remove('is-past-copy'); return; }
      const t1 = easeInOut(ph(p, 0, 0.16));
      set('--t1', t1);
      set('--open', easeInOut(ph(p, 0.04, 0.36)));
      set('--push', easeIn(ph(p, 0.34, 0.92)));
      set('--t2', easeInOut(ph(p, 0.3, 0.42)) * (1 - easeInOut(ph(p, 0.6, 0.7))));
      set('--lift2', easeInOut(ph(p, 0.6, 0.7)));
      set('--b1', easeInOut(ph(p, 0.46, 0.66)));
      set('--b2', easeInOut(ph(p, 0.56, 0.78)));
      set('--veil', easeInOut(ph(p, 0.66, 0.86)));
      el.classList.toggle('is-past-copy', t1 > 0.98);
    };
  }
  if (mode === 'pin' && el.hasAttribute('data-gather')) {
    // Alternative home hero (preview): eight photos sit around the title and buttons, then gather into
    // a 4×2 mosaic below them while "No one alone." turns into "No one forgotten.". They never cross
    // the text: the side photos stay in columns beside it while they move down (--ga), and only once
    // they are below it do they move across and resize (--gb). The two photos below the text stay below.
    const ph = (p, a, b) => clamp01((p - a) / (b - a));
    const stage = el.firstElementChild;
    const photos = [...el.querySelectorAll('.gather__photo')];
    const textParts = [...el.querySelectorAll('.gather__eyebrow, .gather__title, .gather__ctas')];
    const layout = () => {
      if (!el.pinned) return;
      const s = stage.getBoundingClientRect();
      const W = s.width;
      const H = s.height;
      const M = 32; // clear margin around the text (covers the turned corners and the 28px title shift)
      const box = textParts.map((n) => n.getBoundingClientRect()).reduce((u, r) => ({
        l: Math.min(u.l, r.left - s.left), r: Math.max(u.r, r.right - s.left), t: Math.min(u.t, r.top - s.top), b: Math.max(u.b, r.bottom - s.top),
      }), { l: Infinity, r: -Infinity, t: Infinity, b: -Infinity });
      box.b += 28; // the second title line rises from 28px lower
      const top0 = 104; // below the header
      const safe = box.b + M; // the band where everything ends, below the text
      const band = Math.max(H - safe - 16, 160);
      // End: 4×2 mosaic in the band
      const cellW = W * 0.1625;
      const end = (col, row) => ({ x: W * 0.16 + col * W * 0.1725, y: safe + band * (0.04 + row * 0.5), w: cellW, h: band * 0.44 });
      const ends = [end(0, 0), end(1, 0), end(0, 1), end(3, 0), end(2, 0), end(3, 1), end(1, 1), end(2, 1)];
      // Start: three in a column on each side of the text, two below it
      const colW = Math.min(box.l - M - 12, W * 0.13);
      const sides = colW >= 72;
      const starts = [];
      if (sides) {
        const h = colW * 0.95;
        const gap = Math.max(Math.min((H - top0 - 3 * h - 24) / 2, 28), 8);
        const lx = (k) => (k % 2 ? 12 : box.l - M - colW);
        const rx = (k) => (k % 2 ? W - 12 - colW : box.r + M);
        [0, 1, 2].forEach((k) => starts.push({ x: lx(k), y: top0 + k * (h + gap), w: colW, h }));
        [0, 1, 2].forEach((k) => starts.push({ x: rx(k), y: top0 + 18 + k * (h + gap), w: colW, h }));
      } else {
        // Too narrow for columns beside the text: these six start low in the band instead
        [0.02, 0.18, 0.34, 0.52, 0.68, 0.84].forEach((fx, k) => starts.push({ x: W * fx, y: safe + band * (k % 2 ? 0.5 : 0.06), w: W * 0.13, h: band * 0.42 }));
      }
      starts.push({ x: W * 0.34, y: safe + band * 0.3, w: W * 0.12, h: band * 0.5 });
      starts.push({ x: W * 0.53, y: safe + band * 0.22, w: W * 0.11, h: band * 0.5 });
      photos.forEach((p, i) => {
        const a = starts[i];
        const z = ends[i];
        // When (in down-progress) this photo's top clears the text: from then on it may also move across
        p.clearAt = z.y > a.y ? clamp01((safe - a.y) / (z.y - a.y)) : 0;
        p.style.setProperty('--x0', `${a.x.toFixed(1)}px`); p.style.setProperty('--y0', `${a.y.toFixed(1)}px`);
        p.style.setProperty('--w0', `${a.w.toFixed(1)}px`); p.style.setProperty('--h0', `${a.h.toFixed(1)}px`);
        p.style.setProperty('--x1', `${z.x.toFixed(1)}px`); p.style.setProperty('--y1', `${z.y.toFixed(1)}px`);
        p.style.setProperty('--w1', `${z.w.toFixed(1)}px`); p.style.setProperty('--h1', `${z.h.toFixed(1)}px`);
      });
    };
    document.fonts?.ready.then(() => { el.laidOut = false; requestAnimationFrame(() => el.onProgress?.(el.lastP ?? 0)); });
    window.addEventListener('resize', () => { el.laidOut = false; });
    el.onProgress = (p) => {
      if (!el.pinned) return;
      el.lastP = p;
      if (!el.laidOut) { layout(); el.laidOut = true; }
      // One slow, continuous gathering (3–80% of the pinned scroll). Each photo moves down on a gentle
      // curve and starts moving across the moment its top is below the text, so the two motions
      // overlap instead of running one after the other.
      const g = ph(p, 0.03, 0.8);
      const down = (t) => easeInOutSine(ph(t, 0, 0.7));
      el.style.setProperty('--g', easeInOutSine(g).toFixed(4));
      photos.forEach((ph_) => {
        const d = down(g);
        // first moment (in g) at which the photo is below the text
        let lo = 0, hi = 1;
        for (let k = 0; k < 18; k++) { const m = (lo + hi) / 2; if (down(m) >= ph_.clearAt) hi = m; else lo = m; }
        const start = ph_.clearAt <= 0 ? 0 : hi;
        const across = start >= 1 ? 0 : easeInOutSine(ph((g - start) / (1 - start), 0, 1));
        ph_.style.setProperty('--ga', d.toFixed(4));
        ph_.style.setProperty('--gb', (d >= ph_.clearAt ? across : 0).toFixed(4));
      });
      el.style.setProperty('--s', easeInOutSine(ph(p, 0.66, 0.84)).toFixed(4));
    };
  }
  if (mode === 'pin' && el.hasAttribute('data-film')) {
    // Initiatives film: the frame nearest the scroll position is in front; the counter
    // follows it. Keyboard focus entering a frame scrolls the page to that frame's position.
    const frames = [...el.querySelectorAll('.film__frame')];
    const count = el.querySelector('[data-film-count]');
    const stage = el.firstElementChild;
    let current = -1;
    el.onProgress = (p) => {
      if (!el.pinned) return;
      const i = Math.round(p * (frames.length - 1));
      if (i === current) return;
      current = i;
      frames.forEach((f, k) => f.classList.toggle('is-active', k === i));
      if (count) count.textContent = String(i + 1).padStart(2, '0');
    };
    frames.forEach((f, k) =>
      f.addEventListener('focusin', () => {
        if (!el.pinned) return;
        stage.scrollLeft = 0; // focus must not scroll the clipped stage itself
        const travel = el.offsetHeight - window.innerHeight;
        window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + (travel * k) / (frames.length - 1), behavior: 'instant' });
      })
    );
  }
  if (mode === 'pin' && el.dataset.steps) {
    // Continuous, 1:1 with the scroll: s runs 0 → steps-1 after the circle has opened (first 20%).
    // Each figure and its photo share one easing: a plateau while it is the current step, then it
    // leaves upward (or waits below) through the 0.5-wide band around each step boundary.
    const steps = Number(el.dataset.steps);
    const photos = [...el.querySelectorAll('.impact__photo')];
    const thumbs = [...el.querySelectorAll('.impact__thumb')];
    const stats = [...el.querySelectorAll('.stat')];
    const index = el.querySelector('[data-impact-index]');
    const counted = new Set();
    let current = -1;
    el.onProgress = (p) => {
      const s = clamp01((p - 0.2) / 0.75) * (steps - 1);
      const i = Math.round(s);
      stats.forEach((st, k) => {
        const d = s - k;
        const e = Math.sign(d) * clamp01((Math.abs(d) - 0.25) / 0.5); // -1 below · 0 settled · 1 gone up
        st.style.setProperty('--e', e.toFixed(3));
        photos[k]?.style.setProperty('opacity', (1 - Math.abs(e)).toFixed(3));
      });
      if (i === current) return;
      current = i;
      if (index) index.textContent = String(i + 1).padStart(2, '0');
      thumbs.forEach((t, k) => t.classList.toggle('is-active', k === i));
      stats.forEach((st, k) => {
        st.classList.toggle('is-active', k === i);
        st.classList.toggle('is-done', k < i);
        const dd = st.querySelector('[data-count]');
        if (k <= i && dd && !counted.has(k)) { counted.add(k); countUp(dd); }
      });
    };
  }
}

function progressOf(el, r, vh) {
  const mode = el.dataset.progress;
  if (mode === 'pin') {
    // Pinned only where CSS makes the inner sticky (wide screens); otherwise read it as it passes
    const travel = r.height - vh;
    if (travel > 1 && el.pinned) return -r.top / travel;
    return (vh * 0.8 - r.top) / Math.max(r.height, 1);
  }
  if (mode === 'read') return (vh * 0.85 - r.top) / (vh * 0.4 + r.height);
  if (mode === 'end') return (vh - r.top) / Math.max(r.height, 1); // reaches 1 at the very bottom of the page
  if (mode === 'leave') return -r.top / Math.max(r.height, 1); // 0 at rest at the top of the page, 1 once scrolled past (inner heroes)
  return (vh - r.top) / (vh + r.height);
}

let progressTicking = false;
function updateProgress() {
  progressTicking = false;
  const vh = window.innerHeight;
  if (!updateProgress.measured) {
    progressEls.forEach((el) => {
      const inner = el.firstElementChild;
      el.pinned = el.dataset.progress === 'pin' && inner && getComputedStyle(inner).position === 'sticky';
      el.classList.toggle('is-pinned', Boolean(el.pinned));
    });
    updateProgress.measured = true;
  }
  for (const el of progressEls) {
    const r = el.getBoundingClientRect();
    if (r.bottom < -vh * 0.5 || r.top > vh * 1.5) continue;
    const p = clamp01(progressOf(el, r, vh));
    el.style.setProperty('--p', p.toFixed(4));
    el.onProgress?.(p);
  }
}
progressEls.forEach(setupProgress);
if (reduceMotion.matches) {
  progressEls.forEach((el) => {
    el.style.setProperty('--p', { through: '0.5', leave: '0' }[el.dataset.progress] ?? '1');
    el.querySelectorAll('.w').forEach((w) => w.classList.add('is-lit'));
    el.querySelectorAll('.stat').forEach((st) => st.classList.add('is-done'));
  });
} else if (progressEls.length) {
  const requestProgress = () => {
    if (!progressTicking) { progressTicking = true; requestAnimationFrame(updateProgress); }
  };
  window.addEventListener('scroll', requestProgress, { passive: true });
  window.addEventListener('resize', () => { updateProgress.measured = false; requestProgress(); });
  updateProgress();
}

/* ---------- Departments: expanding index + cursor-following preview ---------- */
const deptIndex = document.querySelector('[data-dept-index]');
if (deptIndex) {
  const section = deptIndex.closest('.departments');
  const rows = [...deptIndex.querySelectorAll('.dept-row')];
  rows.forEach((row) => {
    const trigger = row.querySelector('.dept-row__trigger');
    trigger.addEventListener('click', () => {
      const open = !row.classList.contains('is-open');
      rows.forEach((r) => {
        r.classList.toggle('is-open', r === row && open);
        r.querySelector('.dept-row__trigger').setAttribute('aria-expanded', String(r === row && open));
      });
    });
  });

  // Preview photo that follows a fine pointer with a little lag and a tilt from the horizontal speed
  const cursor = section.querySelector('.dept-cursor');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  if (cursor && finePointer.matches && !reduceMotion.matches) {
    section.classList.add('has-cursor');
    const imgs = [...cursor.querySelectorAll('img')];
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0, active = false;
    const tick = () => {
      const vx = tx - x;
      x += vx * 0.18;
      y += (ty - y) * 0.18;
      cursor.style.setProperty('--x', `${x.toFixed(1)}px`);
      cursor.style.setProperty('--y', `${y.toFixed(1)}px`);
      cursor.style.setProperty('--r', `${Math.max(-10, Math.min(10, vx * 0.12)).toFixed(2)}deg`);
      raf = active || Math.abs(vx) > 0.5 ? requestAnimationFrame(tick) : 0;
    };
    rows.forEach((row, i) => {
      row.querySelector('.dept-row__head').addEventListener('pointerenter', (e) => {
        if (row.classList.contains('is-open')) return;
        if (!active) { x = tx = e.clientX; y = ty = e.clientY; }
        active = true;
        imgs.forEach((im, k) => im.classList.toggle('is-active', k === i));
        cursor.classList.add('is-on');
        if (!raf) raf = requestAnimationFrame(tick);
      });
      row.querySelector('.dept-row__head').addEventListener('pointerleave', () => { active = false; cursor.classList.remove('is-on'); });
      row.querySelector('.dept-row__trigger').addEventListener('click', () => { active = false; cursor.classList.remove('is-on'); });
    });
    deptIndex.addEventListener('pointermove', (e) => { tx = e.clientX; ty = e.clientY; });
  }
}

/* ---------- Stories: a deck of cards (drag, buttons or arrow keys) ---------- */
const deck = document.querySelector('[data-deck]');
if (deck) {
  let cards = [...deck.querySelectorAll('.deck-card')];
  const nextName = deck.querySelector('[data-deck-next-name]');
  const layout = () => {
    cards.forEach((c, k) => {
      c.style.setProperty('--k', String(Math.min(k, 3)));
      c.classList.toggle('is-top', k === 0);
      c.classList.toggle('is-hidden', k > 2);
      c.inert = k !== 0;
    });
    if (nextName) nextName.textContent = cards[1]?.dataset.name || cards[0].dataset.name;
  };
  const advance = (dir = 1) => {
    if (cards.length < 2) return;
    stopVideos();
    if (dir > 0) {
      const top = cards[0];
      if (reduceMotion.matches) { cards = [...cards.slice(1), top]; layout(); return; }
      top.style.setProperty('--fly', top.style.getPropertyValue('--dx').startsWith('-') || !top.style.getPropertyValue('--dx') ? '-120%' : '120%');
      top.style.setProperty('--fly-r', top.style.getPropertyValue('--fly') === '120%' ? '14deg' : '-14deg');
      top.classList.add('is-leaving');
      cards = [...cards.slice(1), top];
      layout();
      top.inert = true;
      setTimeout(() => {
        top.style.transition = 'none';
        top.classList.remove('is-leaving');
        top.style.removeProperty('--dx');
        top.style.removeProperty('--dr');
        void top.offsetWidth;
        top.style.transition = '';
      }, 460);
    } else {
      const last = cards[cards.length - 1];
      cards = [last, ...cards.slice(0, -1)];
      layout();
    }
  };
  // Video stories: play inline with controls; pause whenever the card leaves the top
  const stopVideos = () => deck.querySelectorAll('.deck-card__video').forEach((v) => { v.pause(); v.closest('.deck-card').classList.remove('is-playing'); });
  deck.querySelectorAll('.deck-card__play').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.deck-card');
      const video = card.querySelector('video');
      video.controls = true;
      card.classList.add('is-playing');
      video.play();
      video.focus();
    });
  });
  deck.querySelector('[data-deck-next]')?.addEventListener('click', () => advance(1));
  deck.querySelector('[data-deck-prev]')?.addEventListener('click', () => advance(-1));
  deck.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); advance(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); advance(-1); }
  });

  // Drag the top card: it follows the pointer with a tilt; past a threshold it flies off
  let startX = 0, dragging = null;
  deck.addEventListener('pointerdown', (e) => {
    const card = e.target.closest('.deck-card.is-top');
    if (!card || e.button !== 0 || e.target.closest('button, video')) return;
    dragging = card;
    startX = e.clientX;
    card.setPointerCapture(e.pointerId);
    card.classList.add('is-dragging');
  });
  deck.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    dragging.style.setProperty('--dx', `${dx}px`);
    dragging.style.setProperty('--dr', `${dx * 0.04}deg`);
  });
  const release = (e) => {
    if (!dragging) return;
    const card = dragging;
    dragging = null;
    card.classList.remove('is-dragging');
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 110) advance(1);
    else { card.style.removeProperty('--dx'); card.style.removeProperty('--dr'); }
  };
  deck.addEventListener('pointerup', release);
  deck.addEventListener('pointercancel', release);
  layout();
}

/* ---------- Accordion: one item open at a time (Figma Card_3 variants) ---------- */
document.addEventListener('click', (e) => {
  const trigger = e.target.closest('.acc-item__trigger');
  if (!trigger) return;
  const item = trigger.closest('.acc-item');
  const willOpen = !item.classList.contains('is-open');
  item.parentElement.querySelectorAll('.acc-item.is-open').forEach((other) => {
    other.classList.remove('is-open');
    other.querySelector('.acc-item__trigger').setAttribute('aria-expanded', 'false');
  });
  item.classList.toggle('is-open', willOpen);
  trigger.setAttribute('aria-expanded', String(willOpen));
});

/* ---------- Profile drawers (Leadership): one <dialog> per person, opened from its card ---------- */
document.querySelectorAll('[data-bio-open]').forEach((btn) => {
  const dialog = document.getElementById(btn.dataset.bioOpen);
  if (!dialog) return;
  btn.addEventListener('click', () => dialog.showModal());
  dialog.querySelector('[data-bio-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); }); // backdrop
  dialog.addEventListener('close', () => btn.focus());
});

/* ---------- Copy to clipboard ([data-copy] next to a [data-copy-value]) ---------- */
document.querySelectorAll('[data-copy]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const value = btn.parentElement.querySelector('[data-copy-value]')?.textContent.trim();
    try { await navigator.clipboard.writeText(value); } catch { return; }
    btn.textContent = 'Copied';
    btn.classList.add('is-done');
    setTimeout(() => { btn.textContent = 'Copy'; btn.classList.remove('is-done'); }, 2000);
  });
});

/* ---------- Sliding ink: one pill glides under the active tab or filter ([data-ink] lists) ---------- */
document.querySelectorAll('[data-ink]').forEach((list) => {
  const ink = document.createElement('li');
  ink.className = 'ink';
  ink.setAttribute('aria-hidden', 'true');
  list.append(ink);
  const place = () => {
    const a = list.querySelector('[aria-current="page"], [aria-pressed="true"]');
    if (!a || !a.offsetWidth) return;
    ink.style.width = `${a.offsetWidth}px`;
    ink.style.height = `${a.offsetHeight}px`;
    const li = a.closest('li'); // items are positioned (to sit above the ink), so offsets add up from the list
    ink.style.transform = `translate(${li.offsetLeft + a.offsetLeft}px, ${li.offsetTop + a.offsetTop}px)`;
  };
  place();
  requestAnimationFrame(() => ink.classList.add('is-ready')); // no slide on first paint
  new MutationObserver(place).observe(list, { subtree: true, attributes: true, attributeFilter: ['aria-current', 'aria-pressed'] });
  window.addEventListener('resize', place);
  document.fonts?.ready.then(place);
});

/* ---------- Situation tabs: swap in place with a short fade, keep real URLs ---------- */
const panelsWrap = document.querySelector('[data-situations]');
if (panelsWrap) {
  const tabLinks = [...document.querySelectorAll('[data-tab]')];
  const panels = new Map([...panelsWrap.querySelectorAll('[data-situation]')].map((p) => [p.dataset.situation, p]));
  const baseTitle = 'Aleph Institute';

  const show = (slug, { push = true } = {}) => {
    const next = panels.get(slug);
    const current = [...panels.values()].find((p) => !p.hidden);
    if (!next || next === current) return;
    tabLinks.forEach((t) => (t.dataset.tab === slug ? t.setAttribute('aria-current', 'page') : t.removeAttribute('aria-current')));
    tabLinks.find((t) => t.dataset.tab === slug)?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    document.title = next.dataset.url.endsWith('/i-need-help/') ? `I Need Help — ${baseTitle}` : `${next.dataset.title} — I Need Help — ${baseTitle}`;
    if (push) history.pushState({ slug }, '', next.dataset.url);
    // If the tab row has scrolled under the header, bring it back so the new situation reads from its top
    const nav = document.querySelector('.support-tabs');
    const headerH = document.querySelector('[data-header]').offsetHeight;
    if (nav && nav.getBoundingClientRect().top < headerH) {
      window.scrollTo({ top: nav.getBoundingClientRect().top + window.scrollY - headerH - 8, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    }

    const swap = () => {
      if (current) { current.hidden = true; current.classList.remove('is-leaving'); }
      next.hidden = false;
      if (reduceMotion.matches) return;
      next.classList.add('is-entering');
      requestAnimationFrame(() => requestAnimationFrame(() => next.classList.remove('is-entering')));
    };
    if (current && !reduceMotion.matches) {
      current.classList.add('is-leaving');
      setTimeout(swap, 180);
    } else swap();
  };

  tabLinks.forEach((t) =>
    t.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      show(t.dataset.tab);
    })
  );
  window.addEventListener('popstate', () => {
    const match = [...panels.values()].find((p) => p.dataset.url === location.pathname);
    if (match) show(match.dataset.situation, { push: false });
  });
}

/* ---------- Support explorer: vertical tabs with arrow-key support ---------- */
document.querySelectorAll('[data-explorer]').forEach((ex) => {
  const tabs = [...ex.querySelectorAll('[role="tab"]')];
  const select = (tab, focus = false) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', (e) => {
      const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
      if (e.key in keys) {
        e.preventDefault();
        select(tabs[(i + keys[e.key] + tabs.length) % tabs.length], true);
      } else if (e.key === 'Home' || e.key === 'End') {
        e.preventDefault();
        select(tabs[e.key === 'Home' ? 0 : tabs.length - 1], true);
      }
    });
  });
});

/* ---------- Request support drawer + form ---------- */
// Submissions go to a configurable endpoint (VITE_REQUEST_ENDPOINT in .env); no CRM in this phase.
document.querySelectorAll('[data-drawer]').forEach((drawer) => {
  const form = drawer.querySelector('[data-request-form]');
  const status = form.querySelector('[data-form-status]');
  const submit = form.querySelector('[type="submit"]');
  const endpoint = import.meta.env.VITE_REQUEST_ENDPOINT || '';
  let opener = null;

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-request]');
    if (!btn || (btn.dataset.drawerTarget || 'request-drawer') !== drawer.id) return;
    opener = btn;
    const sel = form.querySelector('[data-request-select]');
    if (sel && !sel.value && [...sel.options].some((o) => o.value === btn.dataset.request)) sel.value = btn.dataset.request;
    drawer.showModal();
  });
  drawer.querySelector('[data-drawer-close]').addEventListener('click', () => drawer.close());
  drawer.addEventListener('click', (e) => { if (e.target === drawer) drawer.close(); }); // backdrop
  drawer.addEventListener('close', () => opener?.focus());

  const showError = (field, msg) => {
    field.setAttribute('aria-invalid', 'true');
    const wrap = field.closest('.field');
    let err = wrap.querySelector('.field__error');
    if (!err) {
      err = document.createElement('p');
      err.className = 'field__error';
      err.id = `${field.id || field.name}-error`;
      wrap.append(err);
    }
    err.textContent = msg;
    field.setAttribute('aria-describedby', err.id);
  };
  const clearError = (field) => {
    field.removeAttribute('aria-invalid');
    field.closest('.field')?.querySelector('.field__error')?.remove();
  };
  // Only the preferred channel (phone or email) is required
  const syncChannel = () => {
    const pick = form.querySelector('[data-channel-pick]:checked')?.value || 'phone';
    form.querySelectorAll('[data-channel]').forEach((wrap) => {
      const on = wrap.dataset.channel === pick;
      wrap.classList.toggle('is-required', on);
      const input = wrap.querySelector('input');
      input.required = on;
      if (!on) clearError(input);
    });
  };
  form.querySelectorAll('[data-channel-pick]').forEach((r) => r.addEventListener('change', syncChannel));
  form.addEventListener('reset', () => setTimeout(syncChannel));
  syncChannel();

  form.addEventListener('input', (e) => clearError(e.target));
  form.addEventListener('change', (e) => clearError(e.target));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.className = 'request-form__status field--full';
    status.textContent = '';
    let firstBad = null;
    form.querySelectorAll('input:not([type="radio"]), select, textarea').forEach((f) => {
      clearError(f);
      if (!f.checkValidity()) {
        showError(f, f.validity.valueMissing ? 'This field is required.' : f.type === 'email' ? 'Enter a valid email address.' : 'Check this field.');
        firstBad ||= f;
      }
    });
    if (firstBad) { firstBad.focus(); return; }
    // Honeypot filled = bot: show success, send nothing
    if (form.querySelector('[name="company"]').value) {
      form.reset();
      status.classList.add('is-success');
      status.textContent = 'Thank you. Your request was received.';
      return;
    }

    if (!endpoint) {
      status.textContent = 'Request form is not connected yet: set VITE_REQUEST_ENDPOINT to enable submissions. Nothing was sent.';
      return;
    }
    submit.disabled = true;
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify((({ company, ...data }) => ({ form: form.dataset.formKind, ...data }))(Object.fromEntries(new FormData(form)))),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      status.classList.add('is-success');
      status.textContent = 'Thank you. Your request was received and someone from Aleph will reach out.';
    } catch {
      status.textContent = 'We could not send your request. Please try again in a moment.';
    } finally {
      submit.disabled = false;
    }
  });
});

/* ---------- Callback form (I Need Help flow) ----------
   Two fields (name, phone) and, on the full page, who it is about and where they are held. Nothing is
   checked until the button is pressed; errors are words under the field, tied to it with
   aria-describedby and announced when focus moves to the first one. The confirmation replaces the
   form (role="status") and "Change my details" brings the form back with what was typed.
   Posts to the same endpoint as the request form (VITE_REQUEST_ENDPOINT). */
const REQUEST_ENDPOINT = import.meta.env.VITE_REQUEST_ENDPOINT || '';
document.querySelectorAll('[data-callback]').forEach((box) => {
  const form = box.querySelector('[data-callback-form]');
  const done = box.querySelector('[data-callback-done]');
  const status = form.querySelector('[data-form-status]');
  const submit = form.querySelector('[type="submit"]');
  const sit = form.querySelector('[data-situation-field]');
  // Full page: the situation the visitor came from (?from=slug, else the referring help page)
  if (sit?.hasAttribute('data-from-query')) {
    const from = new URLSearchParams(location.search).get('from') || (document.referrer.match(/\/i-need-help\/([a-z-]+)\//) || [])[1];
    if (from && from !== 'callback') sit.value = from;
  }
  const fields = [...form.querySelectorAll('input[required]')];
  const clear = (f) => {
    f.removeAttribute('aria-invalid');
    f.removeAttribute('aria-describedby');
    f.closest('.field').querySelector('.field__error')?.remove();
  };
  fields.forEach((f) => f.addEventListener('input', () => f.hasAttribute('aria-invalid') && clear(f)));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.textContent = '';
    let firstBad = null;
    fields.forEach((f) => {
      clear(f);
      const short = f.type === 'tel' && f.value.trim() && f.value.replace(/\D/g, '').length < 7;
      if (!f.value.trim() || short) {
        const err = document.createElement('p');
        err.className = 'field__error';
        err.id = `${f.id}-error`;
        err.textContent = f.value.trim() ? 'Check the number: it looks too short.' : f.dataset.error;
        f.closest('.field').append(err);
        f.setAttribute('aria-invalid', 'true');
        f.setAttribute('aria-describedby', err.id);
        firstBad ||= f;
      }
    });
    if (firstBad) { firstBad.focus(); return; }

    const show = () => {
      form.hidden = true;
      done.hidden = false;
      done.focus({ preventScroll: true });
      done.scrollIntoView({ block: 'nearest', behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    };
    if (form.querySelector('[name="company"]').value) return show(); // honeypot: pretend, send nothing
    if (!REQUEST_ENDPOINT) {
      status.textContent = 'This form is not connected yet, so nothing was sent. Please call 305-864-5553.';
      return;
    }
    submit.disabled = true;
    try {
      const { company, ...data } = Object.fromEntries(new FormData(form));
      const res = await fetch(REQUEST_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ form: form.dataset.formKind, ...data }),
      });
      if (!res.ok) throw new Error(String(res.status));
      show();
    } catch {
      status.textContent = 'We could not send this. Please try again, or call 305-864-5553.';
    } finally {
      submit.disabled = false;
    }
  });
  box.querySelector('[data-callback-edit]').addEventListener('click', () => {
    done.hidden = true;
    form.hidden = false;
    fields[0].focus();
  });
});

// "Back" on the callback page returns to where the visitor was, when that was this site
document.querySelectorAll('[data-back]').forEach((a) =>
  a.addEventListener('click', (e) => {
    if (document.referrer.startsWith(location.origin) && history.length > 1) {
      e.preventDefault();
      history.back();
    }
  })
);

/* ---------- Edge fades on horizontal scrollers (tabs, filters) ---------- */
document.querySelectorAll('[data-scroll-fade]').forEach((el) => {
  const update = () => {
    const max = el.scrollWidth - el.clientWidth;
    el.classList.toggle('fade-start', el.scrollLeft > 4);
    el.classList.toggle('fade-end', max - el.scrollLeft > 4);
  };
  el.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
  new ResizeObserver(update).observe(el);
  update();
});

/* ---------- Back to top (footer): smooth unless reduced motion; the link's #main target is the fallback ---------- */
document.querySelectorAll('[data-to-top]').forEach((a) =>
  a.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    document.getElementById('main')?.focus({ preventScroll: true });
  })
);

/* ---------- /preview/departments/: option 1 cover and option 2 one-at-a-time ---------- */
document.querySelectorAll('[data-dept-cover]').forEach((cover) => {
  const links = [...cover.querySelectorAll('.cover__link')];
  const shots = [...cover.querySelectorAll('.cover__shot')];
  const show = (i) => {
    links.forEach((l, k) => l.classList.toggle('is-active', k === i));
    shots.forEach((s, k) => s.classList.toggle('is-active', k === i));
  };
  links.forEach((l, i) => { l.addEventListener('pointerenter', () => show(i)); l.addEventListener('focus', () => show(i)); });
});
document.querySelectorAll('[data-dept-solo]').forEach((solo) => {
  const slides = [...solo.querySelectorAll('.solo__slide')];
  let current = 0;
  const show = (i) => {
    current = (i + slides.length) % slides.length;
    slides.forEach((s, k) => { s.hidden = k !== current; });
  };
  solo.classList.add('is-solo');
  show(0);
  solo.querySelector('[data-solo-prev]')?.addEventListener('click', () => show(current - 1));
  solo.querySelector('[data-solo-next]')?.addEventListener('click', () => show(current + 1));
  // Swipe on touch screens
  let x0 = null;
  solo.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') x0 = e.clientX; });
  solo.addEventListener('pointerup', (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0;
    x0 = null;
    if (Math.abs(dx) > 48) show(current + (dx < 0 ? 1 : -1));
  });
});

/* ---------- /opcion-3/: "One family's path". The step nearest the middle of the screen is active;
   the sticky stage on the left shows its number and name and fills the bar up to it. ---------- */
document.querySelectorAll('[data-journey]').forEach((section) => {
  const steps = [...section.querySelectorAll('[data-step]')];
  const n = section.querySelector('[data-journey-n]');
  const name = section.querySelector('[data-journey-name]');
  const bars = [...section.querySelectorAll('[data-journey-bar] li')];
  let current = 0;
  const show = (i) => {
    if (i === current) return;
    current = i;
    steps.forEach((s, k) => s.classList.toggle('is-active', k === i));
    bars.forEach((b, k) => { b.classList.toggle('is-active', k === i); b.classList.toggle('is-done', k < i); });
    if (n) n.textContent = String(i + 1).padStart(2, '0');
    if (name) {
      name.textContent = steps[i].dataset.stage;
      name.classList.remove('is-swap');
      void name.offsetWidth; // restart the swap animation
      name.classList.add('is-swap');
    }
  };
  const seen = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) show(Number(e.target.dataset.step)); }),
    { rootMargin: '-45% 0px -45% 0px' },
  );
  steps.forEach((s) => seen.observe(s));
});

/* ---------- /opcion-4/ ("Film"): the hero changes scene every 6 seconds. The phrase of the current
   scene lights up and its bar fills; Pause stops both (and resumes where it left off). Under reduced
   motion it starts paused. ---------- */
document.querySelectorAll('[data-film]').forEach((hero) => {
  const MS = 6000;
  const scenes = [...hero.querySelectorAll('.v4-hero__scene')];
  const words = [...hero.querySelectorAll('.v4-hero__word')];
  const bars = [...hero.querySelectorAll('.v4-film__bar li')];
  const film = hero.querySelector('.v4-film');
  const toggle = hero.querySelector('[data-film-toggle]');
  hero.style.setProperty('--film-ms', `${MS}ms`);
  let i = 0;
  let timer = 0;
  let started = 0;
  let left = MS;
  let paused = false;
  const show = (n) => {
    i = n;
    scenes.forEach((el, k) => el.classList.toggle('is-active', k === i));
    words.forEach((el, k) => el.classList.toggle('is-active', k === i));
    bars.forEach((el, k) => {
      el.classList.remove('is-active');
      el.classList.toggle('is-done', k < i);
    });
    void bars[i].offsetWidth; // restart the fill animation
    bars[i].classList.add('is-active');
  };
  const run = (ms) => {
    clearTimeout(timer);
    started = performance.now();
    left = ms;
    timer = setTimeout(() => { show((i + 1) % scenes.length); run(MS); }, ms);
  };
  const setPaused = (p) => {
    paused = p;
    film.classList.toggle('is-paused', p);
    toggle.textContent = p ? 'Play' : 'Pause';
    toggle.setAttribute('aria-pressed', String(p));
    if (p) { clearTimeout(timer); left = Math.max(0, left - (performance.now() - started)); }
    else run(left);
  };
  toggle.addEventListener('click', () => setPaused(!paused));
  show(0);
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { left = MS; started = performance.now(); setPaused(true); }
  else run(MS);
});
