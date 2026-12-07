/* Scroll choreography shared by the alternative homes (Option 2 "Gathering" /opcion-2/ and Option 4
   "Film" /opcion-4/): it runs on any page whose markup carries data-in. Transform and opacity only.
   Nothing here runs under prefers-reduced-motion, and nothing is hidden before html.has-motion is
   set (by MOTION_HEAD in src/site/motion-head.js, or here), so the page reads fine without it.
   Generic styles: src/styles/motion.css; page-specific touches live in each page's stylesheet.

   Entries (IntersectionObserver, once):
     data-in="up"     quick micro entry for labels, text, buttons, list items
     data-in="rise"   a larger rise for the hero's phrases
     data-in="words"  headlines: each word rises from behind its own mask
     data-in="row"    a row slides up while its rule draws from the left
     data-in="stat"   a figure rises while its rule draws
     data-in="card"   a card settles from a slight tilt and its photo (.m-cur) opens like a curtain
     data-in="panel"  a block grows into place from a slightly smaller scale
     Figures with data-count inside an entry count up as it arrives.
     data-in-group="<ms>": the stagger between siblings that enter in the same frame.
   Scroll-linked (one rAF per frame, only for elements on screen):
     data-par="<percent>"  drift against the scroll (negative goes with it)
     data-par-rot="<deg>"  slight rotation across the pass;  data-par-scale="<n>"  constant scale
     data-read             the mission sentence lights up word by word as it is read
     [data-hero-scenes] / [data-hero-inner]  the hero sinks and fades as it scrolls out */

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

if (document.querySelector('[data-in]') && !reduce.matches) {
  document.documentElement.classList.add('has-motion');
  window.__motion = true;

  /* ---------- Split headlines into masked words ---------- */
  const splitWords = (el) => {
    let n = 0;
    [...el.childNodes].forEach((node) => {
      if (node.nodeType !== Node.TEXT_NODE) return;
      const frag = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.append(' '); return; }
        const w = document.createElement('span');
        w.className = 'v4-w';
        const inner = document.createElement('span');
        inner.textContent = part;
        inner.style.setProperty('--wi', n++);
        w.append(inner);
        frag.append(w);
      });
      node.replaceWith(frag);
    });
  };
  document.querySelectorAll('[data-in="words"]').forEach(splitWords);

  /* ---------- Count-up for figures (1.4 s, ease-out), after the entry's own delay ---------- */
  const countUp = (el, delay = 0) => {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    if (!target) return;
    const fmt = (v) => `${Math.round(v).toLocaleString('en-US')}${suffix}`;
    el.textContent = fmt(0);
    setTimeout(() => {
      const t0 = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / 1400);
        el.textContent = fmt(target * (1 - (1 - p) ** 3));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, delay + 150);
  };

  /* ---------- Entries, staggered within each frame's batch ---------- */
  const groupStep = (el) => {
    const g = el.closest('[data-in-group]');
    return g ? Number(g.dataset.inGroup) || 70 : 0;
  };
  const onEnter = (entries, obs) => {
      const batches = new Map();
      entries
        .filter((e) => e.isIntersecting)
        .map((e) => e.target)
        .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
        .forEach((el) => {
          const g = el.closest('[data-in-group]') || el.parentElement;
          const k = batches.get(g) || 0;
          batches.set(g, k + 1);
          el.style.setProperty('--d', `${k * groupStep(el)}ms`);
          el.classList.add('is-in');
          if (!el.closest('.reveal')) el.querySelectorAll('[data-count]').forEach((n) => countUp(n, k * groupStep(el)));
          obs.unobserve(el);
          // Once settled, hovers answer at once (the stagger delay is only for the entry)
          el.addEventListener('transitionend', (e) => { if (e.target === el) el.style.setProperty('--d', '0ms'); }, { once: false });
        });
  };
  const io = new IntersectionObserver(onEnter, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  // Cards sit in a horizontal strip: one that only peeks in from the side still enters
  const ioCards = new IntersectionObserver(onEnter, { rootMargin: '0px 0px -8% 0px', threshold: 0 });
  document.querySelectorAll('[data-in]').forEach((el) => (el.dataset.in === 'card' ? ioCards : io).observe(el));

  /* ---------- Scroll-linked work ---------- */
  const vh = () => window.innerHeight;
  const onScreen = new Set();
  const watch = new IntersectionObserver(
    (entries) => entries.forEach((e) => (e.isIntersecting ? onScreen.add(e.target) : onScreen.delete(e.target))),
    { rootMargin: '15% 0px 15% 0px' }
  );
  const parEls = [...document.querySelectorAll('[data-par]')];
  parEls.forEach((el) => watch.observe(el));

  // Mission sentence: words light up between 85% and 40% of the screen
  const read = document.querySelector('[data-read]');
  let readWords = [];
  let lit = -1;
  if (read) {
    splitWords(read);
    readWords = [...read.querySelectorAll('.v4-w')];
    read.classList.add('is-reading');
    watch.observe(read);
  }

  const hero = document.querySelector('[data-film]');
  const heroScenes = document.querySelector('[data-hero-scenes]');
  const heroInner = document.querySelector('[data-hero-inner]');
  if (hero) watch.observe(hero);

  const frame = () => {
    ticking = false;
    const h = vh();
    parEls.forEach((el) => {
      if (!onScreen.has(el)) return;
      const r = el.getBoundingClientRect();
      // -1 when the element's centre is a screen below the centre, +1 a screen above
      const p = Math.max(-1.2, Math.min(1.2, (h / 2 - (r.top + r.height / 2)) / h));
      const amp = Number(el.dataset.par) || 0;
      const rot = Number(el.dataset.parRot) || 0;
      const sc = Number(el.dataset.parScale) || 1;
      el.style.transform = `translate3d(0, ${(p * amp).toFixed(2)}%, 0)${rot ? ` rotate(${(p * rot).toFixed(2)}deg)` : ''}${sc !== 1 ? ` scale(${sc})` : ''}`;
    });
    if (read && onScreen.has(read)) {
      const r = read.getBoundingClientRect();
      const start = h * 0.85;
      const end = h * 0.4;
      const p = Math.max(0, Math.min(1, (start - r.top) / (start - end + r.height)));
      const n = Math.round(p * readWords.length);
      if (n !== lit) {
        lit = n;
        readWords.forEach((w, i) => w.classList.toggle('is-lit', i < n));
      }
    }
    if (hero && onScreen.has(hero)) {
      const p = Math.max(0, Math.min(1, window.scrollY / Math.max(hero.offsetHeight, 1)));
      heroScenes.style.transform = `translate3d(0, ${(p * 22).toFixed(2)}%, 0) scale(${(1 + p * 0.06).toFixed(4)})`;
      heroInner.style.transform = `translate3d(0, ${(-p * 90).toFixed(1)}px, 0)`;
      heroInner.style.opacity = String(Math.max(0, 1 - p * 1.4).toFixed(3));
    }
  };
  let ticking = false;
  const request = () => {
    if (!ticking) { ticking = true; requestAnimationFrame(frame); }
  };
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
  // Observers report asynchronously: run one frame once they have
  requestAnimationFrame(() => requestAnimationFrame(frame));
}
