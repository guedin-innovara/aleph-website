/* Staged scroll for Option 2 "Escena" (/opcion-2/, src/site/pages/home-scene.js). Runs only where
   [data-scene] is present and reduced motion is off. Each scene is a tall section whose stage sticks
   (CSS, under html.has-motion); here we read how far the reader is through it (0–1), ease that value
   towards the scroll position each frame (a lerp: the smooth feel of a smooth-scroll library without
   taking over the scroll itself), and move the parts with transform and opacity only.
   Focus moving into a pinned scene scrolls to the step that shows it. */

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
const stages = [...document.querySelectorAll('[data-scene]')];

if (stages.length && !reduce.matches) {
  document.documentElement.classList.add('has-motion');
  window.__motion = true;

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = (t) => 1 - Math.pow(1 - t, 3); // out-cubic
  const io = (t, a, b) => ease(clamp((t - a) / (b - a)));
  let vw = innerWidth;
  let vh = innerHeight;
  const wide = () => vw > 900;

  /* Step scenes (B, D, E) toggle .is-on on a set of parallel lists */
  const stepper = (lists, n, onStep) => {
    let cur = -1;
    return (p) => {
      const i = Math.min(n - 1, Math.floor(p * n));
      if (i === cur) return;
      cur = i;
      lists.forEach((els) => els.forEach((el, k) => el.classList.toggle('is-on', k === i)));
      if (onStep) onStep(i);
    };
  };

  const SCENES = {
    /* A: the title parts, the wall rises and slides aside, the mission lands */
    a(el) {
      const l = el.querySelector('.s2-a__l');
      const r = el.querySelector('.s2-a__r');
      const cols = el.querySelector('.s2-a__cols');
      const plane = el.querySelector('.s2-a__plane');
      const copy = el.querySelector('.s2-a__copy');
      const veil = el.querySelector('.s2-a__veil');
      const drift = el.querySelector('.s2-a__drift');
      return (p) => {
        const part = io(p, 0, 0.3);
        const rise = io(p, 0, 0.5);
        const side = io(p, 0.45, 0.78);
        const land = io(p, 0.56, 0.82);
        l.style.transform = `translate3d(${-part * 34}vw,0,0)`;
        r.style.transform = `translate3d(${part * 34}vw,0,0)`;
        l.style.opacity = r.style.opacity = 1 - part;
        cols.style.transform = `translate3d(0,${-part * 60}px,0)`;
        cols.style.opacity = 1 - io(p, 0, 0.18);
        const assemble = document.documentElement.classList.contains('has-drift');
        drift.__p = clamp(p / 0.3); drift.__kick?.();  // the hero photos fly into their own slots in the wall (src/drift.js)…
        drift.style.opacity = String(Math.round((1 - clamp((p - 0.3) / 0.05)) * 1000) / 1000); // …which then takes over
        const x = wide() ? -side * 26 : 0; // vw
        const y = (assemble ? 0 : (1 - rise) * 105) - p * 30 - (wide() ? 0 : side * 22); // vh: rise, a steady drift, and up on phones
        const s = 1 - side * (wide() ? 0.12 : 0.2);
        plane.style.opacity = assemble ? clamp((p - 0.28) / 0.04) : io(p, 0.03, 0.22); // the hero opens on type alone
        plane.style.transform = `translate3d(-50%,-50%,0) translate3d(${x}vw,${y}vh,0) rotateX(52deg) rotateZ(-36deg) scale(${s})`;
        veil.style.transform = wide() ? `translate3d(${(1 - side) * 115}%,0,0)` : `translate3d(0,${(1 - side) * 115}%,0)`;
        copy.style.opacity = land;
        copy.style.transform = `translate3d(0,${(1 - land) * 48}px,0)`;
        copy.style.visibility = land > 0.01 ? 'visible' : 'hidden';
      };
    },

    /* B: the six situations step with the scroll */
    b(el) {
      const rows = [...el.querySelectorAll('.s2-b__row')];
      return stepper([rows, [...el.querySelectorAll('.s2-b__photo')], [...el.querySelectorAll('.s2-b__note')]], rows.length);
    },

    /* C: the sentence travels sideways; words ink in at the middle, photos swell as they pass */
    c(el) {
      const line = el.querySelector('.s2-c__line');
      const words = [...el.querySelectorAll('.s2-c__word')];
      const photos = [...el.querySelectorAll('.s2-c__photo')];
      let W = 0, wc = [], pc = [];
      const measure = () => {
        line.style.transform = 'none';
        W = line.scrollWidth;
        wc = words.map((w) => w.offsetLeft + w.offsetWidth / 2);
        pc = photos.map((ph) => ph.offsetLeft + ph.offsetWidth / 2);
      };
      measure();
      const fn = (p) => {
        const from = vw * 0.92;
        const to = -(W - vw * 0.9);
        const x = from + (to - from) * p;
        line.style.transform = `translate3d(${x}px,-50%,0)`;
        words.forEach((w, k) => w.classList.toggle('is-on', x + wc[k] < vw * 0.62));
        photos.forEach((ph, k) => {
          const d = Math.min(1, Math.abs(x + pc[k] - vw / 2) / (vw * 0.6));
          ph.style.transform = `scale(${0.62 + 0.38 * (1 - d)}) rotate(${(k % 2 ? 1 : -1) * 3 * d}deg)`;
        });
      };
      fn.measure = measure;
      return fn;
    },

    /* D: four steps; the active figure rolls in; a bar fills */
    d(el) {
      const steps = [...el.querySelectorAll('.s2-d__step')];
      const bar = el.querySelector('.s2-d__bar span');
      const step = stepper([steps, [...el.querySelectorAll('.s2-d__fig')]], steps.length);
      return (p) => { step(p); bar.style.transform = `scaleY(${p})`; };
    },

    /* E: the ring turns so each department comes to the front in turn */
    e(el) {
      const ring = el.querySelector('.s2-e__ring');
      const cards = [...el.querySelectorAll('.s2-e__card')];
      const count = el.querySelector('[data-ring-count]');
      const n = cards.length;
      const step = stepper([[...el.querySelectorAll('.s2-e__name')]], n, (i) => { count.textContent = String(i + 1).padStart(2, '0'); });
      return (p) => {
        step(p);
        const turn = p * (n - 1) * (360 / n); // the last card ends at the front
        ring.style.transform = `translateZ(calc(var(--R) * -1)) rotateY(${-turn}deg)`;
        cards.forEach((c, k) => {
          const cos = Math.cos(((k * 360) / n - turn) * (Math.PI / 180));
          c.style.opacity = (0.18 + 0.82 * Math.max(0, cos)).toFixed(3);
        });
      };
    },
  };

  const items = stages.map((el) => ({ el, fn: SCENES[el.dataset.scene](el), top: 0, len: 1, p: -1, t: 0, on: false }));

  const measure = () => {
    vw = innerWidth;
    vh = innerHeight;
    items.forEach((it) => {
      it.fn.measure?.();
      const r = it.el.getBoundingClientRect();
      it.top = r.top + scrollY;
      it.len = Math.max(1, it.el.offsetHeight - vh);
      it.p = -1; // force a redraw
    });
  };

  let raf = 0;
  const frame = () => {
    raf = 0;
    let moving = false;
    items.forEach((it) => {
      if (!it.on && it.p >= 0) return;
      it.t = clamp((scrollY - it.top) / it.len);
      const next = it.p < 0 ? it.t : it.p + (it.t - it.p) * 0.12;
      const p = Math.abs(it.t - next) < 0.0004 ? it.t : next;
      if (p !== it.p) { it.p = p; it.fn(p); }
      if (p !== it.t) moving = true;
    });
    if (moving) raf = requestAnimationFrame(frame);
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };

  const seen = new IntersectionObserver((entries) => {
    entries.forEach((e) => { const it = items.find((i) => i.el === e.target); if (it) it.on = e.isIntersecting; });
    kick();
  }, { rootMargin: '20% 0px' });
  items.forEach((it) => seen.observe(it.el));

  measure();
  frame();
  addEventListener('scroll', kick, { passive: true });
  let rt;
  addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { measure(); kick(); }, 120); });
  addEventListener('load', () => { measure(); kick(); });
  document.fonts?.ready.then(() => { measure(); kick(); });

  /* Keyboard: a link inside a pinned scene scrolls to the step that shows it */
  document.addEventListener('focusin', (e) => {
    const a = e.target.closest('[data-step]');
    const it = a && items.find((i) => i.el.contains(a));
    if (!it) return;
    const n = Number(it.el.style.getPropertyValue('--n')) || 1;
    const y = it.top + ((Number(a.dataset.step) + 0.5) / n) * it.len;
    window.scrollTo({ top: y, behavior: 'instant' });
    it.p = -1;
    kick();
  });

  /* Closing words roll in once the section arrives */
  const roll = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); roll.unobserve(e.target); }
  }), { threshold: 0.35 });
  document.querySelectorAll('[data-roll]').forEach((el) => roll.observe(el));
}
