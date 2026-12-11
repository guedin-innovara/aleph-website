/* Option 3 "Trazo" (/opcion-3/, src/site/pages/home-trace.js): the pinned scenes, the drawn places, the
   department tabs. Runs only on .page-t3. The tabs work everywhere; the rest only with reduced motion
   off, and the drawn scene only with WebGL. html.has-t3 turns the pinned layouts on
   (src/styles/home-trace.css); without it every section is static.

   The drawn scene (after illoca's illustrated desk): each place's real photo is read as a texture and
   drawn in a fragment shader on graph paper, in three moves tied to the scroll: blue lines trace its
   edges (a difference of Gaussians) across the sheet, then flat two-tone fills (navy, brand blue, paper) flood in
   under them while the camera pushes in, then the sheet is wiped clean for the next place. On the
   homepage (page-t3-story) a place that has a watercolour (img.t3-trace__wc) turns from the photograph
   into it instead: the paint spreads over the photo, with a darker wet edge, and the photo greys out
   just ahead of it. */

const page = document.querySelector('.page-t3');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- Departments (Coda pill bar) ----------
   Wide screens with motion: the section pins and the scroll slides the seven panels sideways
   (deptsScene below); the bar is then a set of buttons that marks where you are (aria-current) and
   jumps the scroll to a department. Phones, reduced motion: WAI-ARIA tabs with arrow keys. */
const tabsRoot = page && document.querySelector('[data-t3-tabs]');
const wide = window.matchMedia('(min-width: 901px)');
const depts = { slide: false, go: null };                                       // go(i): set by deptsScene
if (tabsRoot) {
  const list = tabsRoot.querySelector('.t3-tabs');
  const tabs = [...list.querySelectorAll('.t3-tab')];
  const panels = tabs.map((t, i) => document.getElementById(`t3-panel-${i}`));
  let cur = 0;
  list.hidden = false;
  const mark = (i) => {                                                         // the bar follows the scroll
    cur = i;
    tabs.forEach((t, k) => {
      if (depts.slide) { if (k === i) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current'); t.classList.toggle('is-on', k === i); }
      else { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; }
    });
    const t = tabs[i];                                                          // keep it in view inside the bar only: never move the page
    if (list.scrollWidth > list.clientWidth) list.scrollTo({ left: t.offsetLeft - (list.clientWidth - t.offsetWidth) / 2 });
  };
  const select = (i, focus) => {
    if (depts.slide) { depts.go?.(i); if (focus) tabs[i].focus(); return; }
    mark(i);
    panels.forEach((p, k) => { p.hidden = k !== i; p.classList.toggle('is-new', k === i); });
    panels[i].querySelector('[data-sheet]')?.dispatchEvent(new Event('sheet:play'));    // its photo is drawn
    if (focus) tabs[i].focus();
  };
  const apply = () => {
    depts.slide = wide.matches && !reduce.matches;
    tabsRoot.classList.toggle('is-slide', depts.slide);
    if (depts.slide) {                                                          // every panel shown, side by side
      list.removeAttribute('role'); list.setAttribute('aria-label', 'Jump to a department');
      tabs.forEach((t) => { t.removeAttribute('role'); t.removeAttribute('aria-selected'); t.removeAttribute('aria-controls'); t.tabIndex = 0; });
      panels.forEach((p) => { p.removeAttribute('role'); p.hidden = false; });
    } else {
      list.setAttribute('role', 'tablist'); list.setAttribute('aria-label', 'Departments');
      tabs.forEach((t, i) => { t.setAttribute('role', 'tab'); t.setAttribute('aria-controls', `t3-panel-${i}`); t.removeAttribute('aria-current'); t.classList.remove('is-on'); });
      panels.forEach((p) => p.setAttribute('role', 'tabpanel'));
      select(cur);
    }
    mark(cur);
  };
  depts.mark = mark;
  tabs.forEach((t, i) => t.addEventListener('click', () => select(i)));
  list.addEventListener('keydown', (e) => {
    const i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    select((to + tabs.length) % tabs.length, true);
  });
  apply();
  wide.addEventListener('change', apply);
}

if (page && !reduce.matches) {
  document.documentElement.classList.add('has-t3');
  const home = document.body.classList.contains('page-home') && document.body.classList.contains('page-t3-story');
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  /* The drawings read the original photo (the full JPEG in the img's src), not the smaller, more
     compressed copy the browser picked from srcset: compression grain would turn into stray lines */
  const originals = new Map();
  const original = (img, done) => {
    let o = originals.get(img);
    if (!o) { o = new Image(); o.decoding = 'async'; o.src = img.getAttribute('src'); originals.set(img, o); }
    if (o.complete && o.naturalWidth) done(o); else o.addEventListener('load', () => done(o), { once: true });
  };
  const ease = (t) => 1 - Math.pow(1 - clamp(t), 3);
  const pad = (i) => String(i + 1).padStart(2, '0');
  let vh = innerHeight;

  /* ---------- the drawing: one shader for the pinned scene and the small sheets ---------- */
  const VS = `attribute vec2 aPos; varying vec2 vUv; void main(){ vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }`;
  const FS = `precision mediump float;
    uniform sampler2D uTex; uniform vec2 uRes, uTexel, uScale, uOff; uniform float uDraw, uFill, uErase, uDpr, uHas, uPhoto;
    uniform sampler2D uWater; uniform float uWc, uWash; uniform vec2 uWcA, uWcB;   // the watercolour, and where the photo sits on it
    varying vec2 vUv;
    const vec3 PAPER = vec3(0.984, 0.980, 0.969);
    const vec3 NAVY = vec3(0.051, 0.129, 0.282);
    const vec3 BLUE = vec3(0.216, 0.357, 0.514);
    float lum(vec2 uv){ return dot(texture2D(uTex, uv).rgb, vec3(0.299, 0.587, 0.114)); }
    float blur(vec2 uv, vec2 r){                                              // a 3x3 Gaussian at radius r
      float c = lum(uv) * 0.25;
      c += (lum(uv + vec2(r.x, 0.0)) + lum(uv - vec2(r.x, 0.0)) + lum(uv + vec2(0.0, r.y)) + lum(uv - vec2(0.0, r.y))) * 0.125;
      c += (lum(uv + r) + lum(uv - r) + lum(uv + vec2(r.x, -r.y)) + lum(uv + vec2(-r.x, r.y))) * 0.0625;
      return c; }
    float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + 1.0), f.x), f.y); }
    void main(){
      vec2 px = vUv * uRes;
      float cell = 28.0 * uDpr;
      vec2 g = step(fract(px / cell), vec2(uDpr / cell));
      vec3 sheet = mix(PAPER, mix(PAPER, BLUE, 0.13), max(g.x, g.y));        // graph paper
      vec3 col = sheet;
      if (uHas > 0.5) {
        vec2 uv = vec2(vUv.x, 1.0 - vUv.y) * uScale + uOff;                  // with a watercolour, its uv
        vec2 wuv = uv;
        if (uWc > 0.5) uv = (wuv - uWcB) / uWcA;                                 // the photo's uv, under the same point
        vec2 st = max(uTexel, uScale / uRes);                                   // one step: a texel, or a screen pixel if larger
        float g1 = blur(uv, st);                                                // a fine and a coarse blur of the photo...
        float g2 = blur(uv, st * 2.6);
        float edge = smoothstep(0.016, 0.05, g2 - g1);                          // ...their difference is the pen line (DoG): one clean stroke, no grain
        float l = blur(uv, st * 1.8);                                           // tones from the smoothed photo: flat, no speckle
        vec3 tone = mix(NAVY, BLUE, smoothstep(0.2, 0.235, l));                // three flat tones
        tone = mix(tone, PAPER, smoothstep(0.5, 0.535, l));
        float nz = noise(px / (34.0 * uDpr));
        float d = vUv.x * 0.6 + (1.0 - vUv.y) * 0.4;                           // the pen moves from the top left
        float drawM = smoothstep(0.0, 0.05, uDraw * 1.4 - d - nz * 0.22);
        float fillM = smoothstep(0.0, 0.12, uFill * 1.55 - vUv.y * 0.15 - (1.0 - vUv.y) * 0.75 - nz * 0.4);
        float wipe = smoothstep(0.0, 0.06, uErase * 1.45 - vUv.x - nz * 0.3);
        float photoM = smoothstep(0.0, 0.1, uPhoto * 1.5 - (1.0 - vUv.x) * 0.6 - vUv.y * 0.4 - nz * 0.3);   // the photograph itself, first
        col = mix(col, texture2D(uTex, uv).rgb, photoM);
        if (uWc > 0.5) {                                                        // photo to watercolour: the paint spreads from the lower left
          float wn = noise(px / (110.0 * uDpr)) * 0.6 + noise(px / (30.0 * uDpr)) * 0.3 + noise(px / (9.0 * uDpr)) * 0.1;
          float f = uWash * 1.9 - (vUv.y * 0.55 + vUv.x * 0.45) - wn * 0.75;
          float washM = smoothstep(0.0, 0.12, f);
          float rim = smoothstep(0.0, 0.04, f) * (1.0 - smoothstep(0.04, 0.2, f)) * (1.0 - smoothstep(0.85, 1.0, uWash));
          float wet = smoothstep(-0.3, 0.0, f) * (1.0 - washM);                 // just ahead of the paint the photo greys out
          col = mix(col, mix(PAPER, BLUE, 0.35) * (0.55 + 0.6 * lum(uv)), wet * 0.35);
          vec3 wcol = texture2D(uWater, wuv + (wn - 0.5) * 0.012 * (1.0 - washM)).rgb;
          col = mix(col, wcol, washM);
          col = mix(col, col * vec3(0.72, 0.8, 0.94), rim * 0.7);              // the wet edge
        }
        col = mix(col, tone, fillM);
        col = mix(col, NAVY, edge * drawM * (1.0 - fillM * 0.7));
        col = mix(col, sheet, wipe);
      }
      gl_FragColor = vec4(col, 1.0);
    }`;

  /* ---------- 2: the drawn places (WebGL) ---------- */
  const trace = () => {
    const el = document.querySelector('[data-t3-trace]');
    const canvas = el?.querySelector('[data-trace]');
    if (!canvas) return null;
    let gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: false });
    const places = [...el.querySelectorAll('.t3-trace__place')];
    const count = el.querySelector('[data-trace-count]');
    const fig = el.querySelector('[data-trace-fig]');
    const name = el.querySelector('[data-trace-name]');
    const xy = el.querySelector('[data-trace-xy]');
    const imgs = [...el.querySelectorAll('.t3-trace__ph')].map((ph) => ph.querySelector('img:not(.t3-trace__wc)'));
    const n = places.length;
    const photoFirst = document.body.classList.contains('page-t3-story');
    const wcs = photoFirst ? [...el.querySelectorAll('.t3-trace__ph')].map((ph) => ph.querySelector('.t3-trace__wc')) : [];


    let W = 1, H = 1, dpr = 1, curP = 0, last = -1, step = -1;
    let prog, U = {}, textures = [], waters = [];
    if (gl) {
      const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
      prog = gl.createProgram();
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS));
      gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) gl = null;
    }
    if (!gl) el.classList.add('no-gl');                                       // the static two-tone photos stay
    if (gl) {
      gl.useProgram(prog);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const a = gl.getAttribLocation(prog, 'aPos');
      gl.enableVertexAttribArray(a);
      gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
      ['uTex', 'uRes', 'uTexel', 'uScale', 'uOff', 'uDraw', 'uFill', 'uErase', 'uDpr', 'uHas', 'uPhoto', 'uWater', 'uWc', 'uWash', 'uWcA', 'uWcB'].forEach((k) => { U[k] = gl.getUniformLocation(prog, k); });
      gl.uniform1i(U.uWater, 1);
      /* the photos: loaded now (they sit hidden behind the canvas), uploaded once each */
      const upload = (src) => {
        const t = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, t);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, src);
        return { t, w: src.naturalWidth, h: src.naturalHeight };
      };
      imgs.forEach((img, i) => {
        img.loading = 'eager';
        original(img, (src) => { textures[i] = upload(src); last = -1; draw(curP); });
      });
      wcs.forEach((img, i) => {                                                 // the watercolours, after the photos
        if (!img) return;
        const [ax, ay, bx, by] = img.dataset.map.split(' ').map(Number);
        original(img, (src) => { waters[i] = { ...upload(src), a: [ax, ay], b: [bx, by] }; last = -1; draw(curP); });
      });
    }

    const size = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(devicePixelRatio || 1, 1.25);
      W = Math.max(1, Math.round(r.width * dpr)); H = Math.max(1, Math.round(r.height * dpr));
      if (gl) { canvas.width = W; canvas.height = H; gl.viewport(0, 0, W, H); }
      last = -1;
    };

    function draw(p) {
      curP = p;
      const at = clamp(p) * n;
      const i = Math.min(n - 1, Math.floor(at));
      const lp = at - i;
      if (i !== step) {
        step = i;
        places.forEach((pl, k) => pl.classList.toggle('is-on', k === i));
        count.textContent = fig.textContent = pad(i);
        name.textContent = places[i].textContent.replace('.', '');
      }
      const lz = photoFirst ? clamp((lp - 0.22) / 0.78) : lp;                    // historia: the photo holds still first
      const zoom = 1 + 0.14 * ease(lz);                                         // the camera pushes in
      if (xy) xy.textContent = `X ${(i * 412.37 + lz * 236.1).toFixed(2)} · Y ${(318.9 - lz * 141.6 + i * 57.2).toFixed(2)} · ${Math.round(zoom * 100)}%`;
      if (!gl || Math.abs(p - last) < 0.0004) return;
      last = p;
      const tx = textures[i];
      const wc = tx && waters[i];                                                // the watercolour sets the framing
      gl.uniform2f(U.uRes, W, H);
      gl.uniform1f(U.uWc, wc ? 1 : 0);
      gl.uniform1f(U.uDpr, dpr);
      gl.uniform1f(U.uHas, tx ? 1 : 0);
      if (tx) {
        const fr = wc || tx;
        const ca = W / H, ia = fr.w / fr.h;
        let sx = 1, sy = 1;                                                      // cover the sheet
        if (ia > ca) sx = ca / ia; else sy = ia / ca;
        sx /= zoom; sy /= zoom;
        gl.uniform2f(U.uScale, sx, sy);
        gl.uniform2f(U.uOff, (1 - sx) / 2 + 0.03 * lz * sx, (1 - sy) / 2 - 0.02 * lz * sy);
        gl.uniform2f(U.uTexel, 1 / tx.w, 1 / tx.h);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, tx.t);
        gl.uniform1i(U.uTex, 0);
        if (wc) {
          gl.uniform2f(U.uWcA, wc.a[0], wc.a[1]);
          gl.uniform2f(U.uWcB, wc.b[0], wc.b[1]);
          gl.activeTexture(gl.TEXTURE1);
          gl.bindTexture(gl.TEXTURE_2D, wc.t);
          gl.activeTexture(gl.TEXTURE0);
        }
      }
      gl.uniform1f(U.uWash, 0);
      if (wc) {                                                                // the photograph, then its watercolour
        /* the photo is there at once (the first one already from the story above), the paint takes most of
           the place's scroll, and the page goes blank only for a moment between two places */
        gl.uniform1f(U.uPhoto, i === 0 || !photoFirst ? 1 : ease(lp / 0.05));
        gl.uniform1f(U.uWash, clamp((lp - 0.1) / 0.62));
        gl.uniform1f(U.uDraw, 0);
        gl.uniform1f(U.uFill, 0);
      } else if (photoFirst) {                                                 // historia: each place is the photograph, then its two tones
        gl.uniform1f(U.uPhoto, i === 0 ? 1 : ease(lp / 0.16));                  //    the first arrives as a photo from the hero
        gl.uniform1f(U.uDraw, ease((lp - 0.24) / 0.3));
        gl.uniform1f(U.uFill, ease((lp - 0.3) / 0.36));
      } else {
        gl.uniform1f(U.uPhoto, 0);
        gl.uniform1f(U.uDraw, ease(lp / 0.38));
        gl.uniform1f(U.uFill, ease((lp - 0.32) / 0.42));
      }
      gl.uniform1f(U.uErase, i < n - 1 ? ease((lp - (wc ? 0.93 : 0.86)) / (wc ? 0.07 : 0.14)) : 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    size();
    draw(0);
    return { el, fn: draw, size };
  };

  /* ---------- 4: one figure at a time ---------- */
  const stats = () => {
    const el = document.querySelector('[data-t3-stats]');
    if (!el || home) return null;                                               // the homepage: statsHome below
    const items = [...el.querySelectorAll('.t3-stat')];
    const dots = [...el.querySelectorAll('.t3-stats__dots li')];
    const count = el.querySelector('[data-stats-count]');
    let cur = -1;
    return { el, fn: (p) => {
      const i = Math.min(items.length - 1, Math.floor(clamp(p) * items.length));
      if (i === cur) return;
      cur = i;
      items.forEach((it, k) => it.classList.toggle('is-on', k === i));
      dots.forEach((d, k) => d.classList.toggle('is-on', k === i));
      count.textContent = pad(i);
    } };
  };

  /* ---------- 8: the letter rises out of its envelope ---------- */
  const letter = () => {
    const el = document.querySelector('[data-t3-letter]');
    const paper = el?.querySelector('[data-letter-paper]');
    if (!paper) return null;
    const back = el.querySelector('.t3-env--back');
    const stage = el.querySelector('.t3-letter__stage');
    return { el, fn: (p) => {
      const open = ease(p / 0.25);                                               // the flap opens
      const rise = ease((p - 0.2) / 0.55);                                       // then the letter comes out
      const scene = paper.parentElement.offsetHeight;
      const env = back.offsetHeight;
      const top = Math.max(0, scene - paper.offsetHeight - 18);                  // fully out: its top meets the scene's
      const inside = paper.offsetHeight - env * 0.55;                            // at rest only its top shows
      paper.style.transform = `translate3d(0, ${(-top * rise + inside * (1 - rise)).toFixed(1)}px, 0) rotate(${((1 - rise) * -1.5).toFixed(2)}deg)`;
      back.style.setProperty('--flap', (0.15 + 0.85 * open).toFixed(3));
      stage.style.setProperty('--act', ease((p - 0.72) / 0.18).toFixed(3));
    } };
  };

  /* ---------- the small sheets: a photo drawn, then filled, when it comes into view (illoca) ----------
     Departments and initiatives. One offscreen WebGL context draws each sheet
     in turn and copies the frame onto that sheet's own 2D canvas, so any number of sheets costs one
     context. A sheet plays on its first sight, and again when its tab or figure comes back
     ("sheet:play"). The photo itself stays in the page, unseen, for screen readers. */
  const sheets = () => {
    const els = [...document.querySelectorAll('[data-sheet]')];
    if (!els.length) return;
    const off = document.createElement('canvas');
    const gl = off.getContext('webgl', { antialias: false, premultipliedAlpha: false, preserveDrawingBuffer: true });
    if (!gl) return;                                                          // the static two tones stay
    const sh = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); return o; };
    const prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    const U = {};
    ['uTex', 'uRes', 'uTexel', 'uScale', 'uOff', 'uDraw', 'uFill', 'uErase', 'uDpr', 'uHas', 'uPhoto', 'uWater', 'uWc', 'uWash', 'uWcA', 'uWcB'].forEach((k) => { U[k] = gl.getUniformLocation(prog, k); });
    gl.uniform1i(U.uWater, 1);
    const tex = new Map();
    const wait = new Set();
    const texOf = (img) => {
      if (tex.has(img)) return tex.get(img);
      if (!wait.has(img)) {                                                     // fetch the original once, then redraw
        wait.add(img);
        original(img, (src) => { make(img, src); items.filter((it) => (it.img === img || it.wc === img) && it.t0 < 0).forEach(render); });
      }
      return null;
    };
    const make = (img, src) => {
      const t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, src);
      tex.set(img, { t, w: src.naturalWidth, h: src.naturalHeight });
    };
    document.documentElement.classList.add('has-sheets');
    /* on the homepage, a sheet with a watercolour (img.t3-sheet__wc) turns from the photo into it */
    const wcOn = document.body.classList.contains('page-t3-story');
    const items = els.map((el, k) => ({ el, k, img: el.querySelector('img:not(.t3-sheet__wc)'), wc: wcOn ? el.querySelector('.t3-sheet__wc') : null, cv: el.querySelector('canvas'), xy: el.querySelector('[data-sheet-xy]'), t0: -1, lp: 0, seen: false }));

    const render = (it) => {
      const r = it.cv.getBoundingClientRect();
      if (!r.width) return;
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      const W = Math.max(1, Math.round(r.width * dpr)), H = Math.max(1, Math.round(r.height * dpr));
      if (it.cv.width !== W || it.cv.height !== H) { it.cv.width = W; it.cv.height = H; }
      if (off.width !== W || off.height !== H) { off.width = W; off.height = H; }
      gl.viewport(0, 0, W, H);
      const tx = texOf(it.img);
      const wt = tx && it.wc ? texOf(it.wc) : null;                             // the watercolour sets the framing
      const lp = it.lp;
      const zoom = 1 + 0.08 * ease(lp);
      gl.uniform2f(U.uRes, W, H);
      gl.uniform1f(U.uWc, wt ? 1 : 0);
      gl.uniform1f(U.uDpr, dpr * 0.8);
      gl.uniform1f(U.uHas, tx ? 1 : 0);
      if (tx) {
        const fr = wt || tx;
        const ca = W / H, ia = fr.w / fr.h;
        let sx = 1, sy = 1;
        if (ia > ca) sx = ca / ia; else sy = ia / ca;
        sx /= zoom; sy /= zoom;
        gl.uniform2f(U.uScale, sx, sy);
        const [fx, fy] = wt ? (it.wc.dataset.focus || '0.5 0.5').split(' ').map(Number) : [0.5, 0.5];   // the crop's centre
        gl.uniform2f(U.uOff, (1 - sx) * fx, (1 - sy) * fy);
        if (wt) {
          const [ax, ay, bx, by] = it.wc.dataset.map.split(' ').map(Number);
          gl.uniform2f(U.uWcA, ax, ay);
          gl.uniform2f(U.uWcB, bx, by);
          gl.activeTexture(gl.TEXTURE1);
          gl.bindTexture(gl.TEXTURE_2D, wt.t);
          gl.activeTexture(gl.TEXTURE0);
        }
        gl.uniform2f(U.uTexel, 1 / tx.w, 1 / tx.h);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, tx.t);
        gl.uniform1i(U.uTex, 0);
      }
      if (it.wc) {                                                              // the photo, then the paint spreading over it (lp: the scroll)
        gl.uniform1f(U.uPhoto, 1);
        gl.uniform1f(U.uWash, wt ? clamp((lp - 0.08) / 0.84) : 0);              // the photo alone until the paint has loaded
        gl.uniform1f(U.uDraw, 0);
        gl.uniform1f(U.uFill, 0);
      } else {
        gl.uniform1f(U.uPhoto, 0);
        gl.uniform1f(U.uWash, 0);
        gl.uniform1f(U.uDraw, ease(lp / 0.45));
        gl.uniform1f(U.uFill, ease((lp - 0.35) / 0.55));
      }
      gl.uniform1f(U.uErase, 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      const ctx = it.ctx || (it.ctx = it.cv.getContext('2d'));
      ctx.drawImage(off, 0, 0);
      if (it.xy) it.xy.textContent = `X ${(it.k * 233.71 + lp * 188.4).toFixed(2)} · Y ${(402.6 - lp * 97.3).toFixed(2)} · ${Math.round(zoom * 100)}%`;
    };
    let raf = 0;
    const loop = (now) => {
      raf = 0;
      let again = false;
      items.forEach((it) => {
        if (it.t0 < 0) return;
        it.lp = clamp((now - it.t0) / 2600);
        render(it);
        if (it.lp < 1) again = true; else it.t0 = -1;
      });
      if (again) raf = requestAnimationFrame(loop);
    };
    const play = (it) => {
      if (it.wc) return;                                                        // the watercolours follow the scroll (below)
      it.seen = true;
      it.lp = 0;
      it.t0 = performance.now();
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const look = new IntersectionObserver((entries) => entries.forEach((e) => {
      const it = items.find((x) => x.el === e.target);
      if (it && e.isIntersecting && !it.seen) play(it);
    }), { threshold: 0.35 });
    items.forEach((it) => {
      it.img.loading = 'eager';
      it.img.addEventListener('load', () => { if (it.t0 < 0) render(it); }, { once: true });
      it.el.addEventListener('sheet:play', () => play(it));
      look.observe(it.el);
      render(it);                                                              // blank graph paper until it plays
    });
    /* the departments' watercolours, tied to the scroll. Sliding (wide screens): each panel's paint spreads as
       it glides in and settles, on the same measure as deptsScene (f: which panel, fractional; read unclamped
       from the section's place, so the first starts as the section comes up and the last ends as it pins
       out). Tabs (phones): as the sheet rises through the screen. */
    const wcItems = items.filter((it) => it.wc);
    const tabsEl = document.querySelector('[data-t3-tabs]');
    const nPanels = tabsEl ? tabsEl.querySelectorAll('.t3-panel').length : 1;
    wcItems.forEach((it) => { it.i = [...tabsEl.querySelectorAll('.t3-panel')].indexOf(it.el.closest('.t3-panel')); it.lp = -1; });
    const follow = () => {
      sraf = 0;
      let f = 0;
      if (depts.slide && tabsEl) {
        const R = tabsEl.getBoundingClientRect();
        f = (-R.top / Math.max(1, tabsEl.offsetHeight - innerHeight)) * 1.06 * (nPanels - 1);
      }
      const T = tabsEl.getBoundingClientRect();
      const near = T.top < innerHeight * 2 && T.bottom > -innerHeight;
      wcItems.forEach((it) => {
        const r = it.el.getBoundingClientRect();
        if (!r.width) { if (near && texOf(it.img)) texOf(it.wc); return; }      // a hidden tab: fetched ahead, drawn when it shows
        if (r.bottom < -50 || r.top > innerHeight + 50 || r.right < -50 || r.left > innerWidth + 50) return;   // off screen: left as it is
        const lp = depts.slide ? clamp((f - it.i + 0.75) / 1.1) : clamp((innerHeight * 1.0 - r.top) / (innerHeight * 0.85));
        if (Math.abs(lp - it.lp) < 0.002) return;
        it.lp = lp;
        render(it);
      });
    };
    let sraf = 0;
    const kickF = () => { if (!sraf) sraf = requestAnimationFrame(follow); };
    if (wcItems.length) {
      addEventListener('scroll', kickF, { passive: true });
      tabsEl.addEventListener('click', () => setTimeout(kickF, 60));             // a tab shows another sheet in place
      kickF();
    }
    let rt;
    addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { items.forEach((it) => { if (it.t0 < 0) render(it); }); wcItems.forEach((it) => { it.lp = -1; }); kickF(); }, 150); });
  };
  sheets();

  /* ---------- 5, homepage: what happens when you call. Ink runs down the thread as the page scrolls
     (its tip at 62% of the screen), wets each step's node as it passes, then spreads through the call
     card from where the thread enters it. Scrolling back up dries it again. ---------- */
  const callInk = () => {
    const ol = document.querySelector('body.page-home.page-t3-story .t3-stairs');
    const rail = ol && ol.querySelector('.t3-stairs__rail');
    const card = ol && ol.querySelector('.t3-stair--call');
    if (!rail || !card) return;
    const steps = [...ol.querySelectorAll('.t3-stair:not(.t3-stair--call)')].map((el) => ({ el, node: el.querySelector('.t3-stair__node') }));
    ol.classList.add('ink-live');
    let raf = 0, last = '';
    const run = () => {
      raf = 0;
      const R = rail.getBoundingClientRect(), C = card.getBoundingClientRect();
      if (R.top > innerHeight * 1.5 || C.bottom < -innerHeight * 0.5) return;
      const tip = innerHeight * 0.62;
      const end = C.top - R.top + 2;                                            // the thread's length down to the card
      const ink = clamp((tip - R.top) / Math.max(1, end));
      const fill = clamp((tip - C.top) / (Math.max(C.height, innerHeight * 0.3) * 0.95));
      const key = `${ink.toFixed(3)} ${fill.toFixed(3)}`;
      if (key === last) return;
      last = key;
      ol.style.setProperty('--ink', (ink * end / Math.max(1, R.height)).toFixed(4));
      ol.style.setProperty('--ink-done', ink >= 1 ? 1 : 0);
      ol.style.setProperty('--fill', (fill * fill * (3 - 2 * fill)).toFixed(4));
      steps.forEach((s) => { s.el.classList.toggle('is-dry', s.node.getBoundingClientRect().top + s.node.offsetHeight / 2 > tip); });
      card.classList.toggle('is-inked', fill > 0.8);                  // white only once the ink is under all of the text
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(run); };
    addEventListener('scroll', kick, { passive: true });
    addEventListener('resize', () => { last = ''; kick(); });
    run();
  };
  callInk();

  /* ---------- 4, homepage: the four figures on one screen (no pin). Each counts up with the scroll as
     it rises into view, and its hairline draws. Screen readers get the final figure. ---------- */
  const statsHome = () => {
    const el = home && document.querySelector('[data-t3-stats]');
    if (!el) return;
    const fmt = (n) => n.toLocaleString('en-US');
    const items = [...el.querySelectorAll('.t3-stat')].map((st) => {
      const num = st.querySelector('.t3-stat__num');
      const text = num.textContent.trim();
      const m = text.match(/^([\d,]+)(.*)$/);
      if (!m) return null;
      const to = Number(m[1].replace(/,/g, '')), suffix = m[2];
      num.setAttribute('aria-hidden', 'true');
      num.insertAdjacentHTML('afterend', `<span class="visually-hidden">${text}</span>`);
      num.style.minWidth = `${num.getBoundingClientRect().width}px`;         // the figure does not jostle as it counts
      return { st, num, to, suffix, last: -1 };
    }).filter(Boolean);
    el.classList.add('is-live');
    let raf = 0;
    const run = () => {
      raf = 0;
      items.forEach((it) => {
        const r = it.st.getBoundingClientRect();
        const p = clamp((innerHeight * 0.96 - r.top) / (innerHeight * 0.5));
        const k = 1 - Math.pow(1 - p, 3);
        const v = Math.round(it.to * k);
        it.st.style.setProperty('--p', k.toFixed(3));
        if (v === it.last) return;
        it.last = v;
        it.num.textContent = fmt(v) + (p > 0 ? it.suffix : '');
      });
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(run); };
    addEventListener('scroll', kick, { passive: true });
    addEventListener('resize', kick);
    run();
  };
  statsHome();

  /* ---------- 7: the initiative folders (Humble): the folder on top sets the index ---------- */
  const initsB = () => {
    const el = document.querySelector('[data-t3-ib]');
    if (!el) return;
    const folders = [...el.querySelectorAll('.t3-ib__folder')];
    const marks = [...el.querySelectorAll('.t3-ib__index li')];
    let raf = 0;
    const check = () => {
      raf = 0;
      let top = 0;
      folders.forEach((f, i) => { if (f.getBoundingClientRect().top < vh * 0.55) top = i; });
      folders.forEach((f, i) => f.classList.toggle('is-under', i < top));
      marks.forEach((m, i) => m.classList.toggle('is-on', i === top));
    };
    addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(check); }, { passive: true });
    check();
  };
  initsB();


  /* ---------- 1: the hero's arch window opens to the full screen ---------- */
  const arcHero = () => {
    const el = document.querySelector('[data-t3-arc]');
    if (!el) return null;
    const stage = el.firstElementChild;
    const slot = el.querySelector('[data-arc-slot]');
    const img = el.querySelector('[data-arc-img]');
    const text = el.querySelector('[data-arc-text]');
    const svg = el.querySelector('[data-arc-lines]');
    let g = null;
    const size = () => {
      const st = stage.getBoundingClientRect(), r = slot.getBoundingClientRect();
      const W = st.width, H = st.height;
      g = { W, H, x: r.left - st.left, y: r.top - st.top, w: r.width, h: r.height };
      const step = g.w * 0.17;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      svg.innerHTML = [1, 2, 3, 4, 5].map((k) => {                              // concentric arches around the window (Coda)
        const d = k * step, l = g.x - d, rr = g.x + g.w + d, R = (rr - l) / 2, top = g.y - d * 1.05;
        return `<path pathLength="1" style="--k: ${k}" d="M${l.toFixed(1)} ${H + 4} V${(top + R).toFixed(1)} A${R.toFixed(1)} ${R.toFixed(1)} 0 0 1 ${rr.toFixed(1)} ${(top + R).toFixed(1)} V${H + 4}" />`;
      }).join('');
      svg.style.transformOrigin = `${g.x + g.w / 2}px ${H}px`;
    };
    return { el, size, fn: (p) => {
      if (!g) size();
      const q = ease(p / 0.85);
      const o = 1 - q;
      const R = (g.w / 2) * o;
      const bottom = Math.max(0, g.H - g.y - g.h) * o;
      const dw = Math.max(g.W, g.H * 1.5);                                       // the photo as "cover" draws it (3:2, --pos 66%)
      const slack = dw - g.W, off = slack * 0.66;
      const shift = (g.x + g.w / 2 - (0.72 * dw - off)) * o;                     // moves father and son into the arch
      const off2 = Math.min(slack, Math.max(0, off - shift));                    // first by sliding the photo inside its box
      const tx = shift - (off - off2);                                           // the rest by moving the box
      if (slack > 0) img.style.setProperty('--pos', `${((off2 / slack) * 100).toFixed(2)}% 40%`);
      const ty = Math.max(0, g.y + 0.28 * g.h - 0.32 * g.H) * o;                  // and down, so their faces sit under the arch's crown
      img.style.setProperty('--clip', `inset(${(g.y * o - ty).toFixed(1)}px ${((g.W - g.x - g.w) * o + tx).toFixed(1)}px ${(bottom + ty).toFixed(1)}px ${(g.x * o - tx).toFixed(1)}px round ${R.toFixed(1)}px ${R.toFixed(1)}px 0 0)`);  // the clip is in the image's own frame, before its shift
      img.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
      text.style.transform = `translate3d(${(-q * 70).toFixed(1)}px, 0, 0)`;
      text.style.opacity = String(1 - ease(p / 0.22));
      svg.style.transform = `scale(${(1 + q * 0.7).toFixed(4)})`;
      svg.style.opacity = String(1 - ease(p / 0.6));
    } };
  };

  /* ---------- 6: the departments slide sideways as the page scrolls (wide screens) ---------- */
  const deptsScene = () => {
    const el = tabsRoot;
    if (!el) return null;
    const track = el.querySelector('.t3-panels');
    const panels = [...track.children];
    const n = panels.length;
    let cur = -1;
    const scene = { el, fn: (p) => {
      if (!depts.slide) return;
      const f = clamp(p * 1.06) * (n - 1);                                       // a little rest on the last one
      const k = Math.floor(f), t = f - k;
      const x = Math.min(n - 1, k + ease(clamp((t - 0.25) / 0.5)));             // hold, then glide to the next
      track.style.setProperty('--x', x.toFixed(4));
      const i = Math.round(x);
      if (i === cur) return;
      cur = i;
      panels.forEach((q, j) => { q.classList.toggle('is-on', j === i); q.classList.toggle('is-new', j === i); });
      const r = el.getBoundingClientRect();                                     // only once in view: off screen (on load), the sheet plays when it is first seen
      if (r.top < innerHeight && r.bottom > 0) panels[i].querySelector('[data-sheet]')?.dispatchEvent(new Event('sheet:play'));
      depts.mark?.(i);
    } };
    depts.go = (i) => {                                                         // a button: scroll to that department
      const top = el.getBoundingClientRect().top + scrollY;
      const len = Math.max(1, el.offsetHeight - innerHeight);
      const p = Math.max(0, i - 0.15) / (n - 1) / 1.06;
      window.scrollTo({ top: top + p * len, behavior: 'smooth' });
    };
    return scene;
  };

  /* ---------- variant /opcion-3/hero-3d/: the father and son of the home's photo, in 3D, behind the words ----------
     src/hug3d.js (three.js) is fetched only here. The scene fills the stage; the scroll drives its camera
     from the whole courtyard to the two of them, while the words and the paper veil under them leave */
  const deskHero = () => {
    const el = document.querySelector('[data-t3-desk]');
    if (!el) return null;
    const stage = el.firstElementChild;
    const view = el.querySelector('[data-desk-view]');
    const text = el.querySelector('[data-desk-text]');
    const xy = el.querySelector('[data-desk-xy]');
    const photo = el.querySelector('[data-desk-photo]');
    let R = null, desk = null, fit = null, lastP = 0;
    const size = () => {
      const st = stage.getBoundingClientRect();
      R = { x: 0, y: 0, w: st.width, h: st.height };
      desk?.size(R.w, R.h);
      if (fit) photo.style.setProperty('--pos', `${(fit(R).pos * 100).toFixed(2)}% 50%`);   // the crop the camera ends on
    };
    const fn = (p) => {
      lastP = p;
      if (!R) size();
      const out = ease(p / 0.2);
      text.style.transform = `translate3d(0, ${(-out * 40).toFixed(1)}px, 0)`;
      text.style.opacity = String(1 - out);
      text.style.visibility = out > 0.99 ? 'hidden' : '';
      view.style.setProperty('--veil', String(1 - ease(p / 0.3)));
      if (desk) {
        desk.frame(R, ease(p / 0.92));
        photo.style.opacity = String(ease((p - 0.84) / 0.13));                  // the photograph comes through at the end
        const c = desk.camera.position;
        xy.textContent = `X ${c.x.toFixed(2)} · Y ${c.y.toFixed(2)} · Z ${c.z.toFixed(2)}`;
      }
    };
    import('./hug3d.js').then(({ createHug, photoFit }) => {
      desk = createHug(view);
      fit = photoFit;
      if (!desk) return;                                                        // no WebGL: the still picture stays
      view.classList.add('is-live');
      size();
      fn(lastP);
      desk.intro();
    });
    return { el, size, fn };
  };

  /* ---------- the homepage's section 2 "Our story" (first the hero of /opcion-3/historia/): the man alone becomes the father and son (src/story.js) ----------
     One canvas, one shader, five stages on the hero's progress p. Its last stretch overlaps the next
     section (body.page-t3-story .t3-trace, a negative margin): that section is already pinned under the
     stage. The photograph stays full bleed: once it is whole, the camera pushes in toward the embrace (a
     focal point on the two of them, drawn toward the middle of the screen, never uncovering an edge), then
     the photograph lifts away like a page, still moving in, and uncovers section 2 pinned beneath, whose
     first sheet starts from the same photograph. Everything is a function of p, so scrolling up plays it back. */
  const storyHero = () => {
    const el = document.querySelector('[data-t3-story]');
    if (!el) return null;
    const stage = el.firstElementChild;
    const view = el.querySelector('[data-story-view]');
    const text = el.querySelector('[data-story-text]');
    const poster = el.querySelector('[data-story-poster]');
    const next = document.querySelector('[data-t3-trace]');
    const still = el.querySelector('.t3-story__still img');
    let G = null, story = null, lib = null, lastP = 0;
    /* parallax: on a mouse, the camera leans a little toward the pointer, so the planes slide past each other */
    const look = { x: 0, y: 0, tx: 0, ty: 0, raf: 0 };
    const lean = () => {
      look.raf = 0;
      look.x += (look.tx - look.x) * 0.08; look.y += (look.ty - look.y) * 0.08;
      if (Math.abs(look.tx - look.x) + Math.abs(look.ty - look.y) > 0.001) look.raf = requestAnimationFrame(lean);
      else { look.x = look.tx; look.y = look.ty; }
      fn(lastP);
    };
    if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
      stage.addEventListener('pointermove', (e) => {
        const r = stage.getBoundingClientRect();
        look.tx = ((e.clientX - r.left) / r.width) * 2 - 1; look.ty = ((e.clientY - r.top) / r.height) * 2 - 1;
        if (!look.raf) look.raf = requestAnimationFrame(lean);
      });
      stage.addEventListener('pointerleave', () => { look.tx = 0; look.ty = 0; if (!look.raf) look.raf = requestAnimationFrame(lean); });
    }
    const lerp = (a, b, t) => a + (b - a) * t;
    /* 6: the push in. The focal point is the embrace (the two faces and the arms around them, in the
       photograph's pixels); it drifts toward a point near the middle of the screen while the photograph
       grows about it, and the photograph always covers the screen. Gentler on narrow screens, where the
       crop is already close: the faces stay whole. */
    const push = (base, z) => {
      const narrow = G.W < 720, mid = G.W < 1100;
      const F = narrow ? { x: 1268, y: 250 } : { x: 1285, y: 300 };
      const zoom = 1 + (narrow ? 0.16 : mid ? 0.26 : 0.4) * z;
      const fx = base.x + (F.x / lib.PHOTO.w) * base.w, fy = base.y + (F.y / lib.PHOTO.h) * base.h;
      const tx = lerp(fx, G.W * (narrow ? 0.5 : 0.56), z), ty = lerp(fy, G.H * (narrow ? 0.46 : 0.44), z);
      const w = base.w * zoom, h = base.h * zoom;
      const x = Math.min(0, Math.max(G.W - w, tx - (F.x / lib.PHOTO.w) * w));
      const y = Math.min(0, Math.max(G.H - h, ty - (F.y / lib.PHOTO.h) * h));
      return { x, y, w, h };
    };
    const size = () => {
      const st = stage.getBoundingClientRect();
      const W = st.width, H = st.height;
      G = { W, H, full: { x: 0, y: 0, w: W, h: H } };
      if (lib) {
        const P = lib.placePrison(W, H);
        Object.assign(poster.style, { left: `${P.x}px`, top: `${P.y}px`, width: `${P.w}px`, height: `${P.h}px` });
      }
      story?.size();
    };
    const fn = (p) => {
      lastP = p;
      if (!G) size();
      const out = ease((p - 0.05) / 0.06);                                       // 1: the words leave first (read while the section pins)
      text.style.transform = `translate3d(0, ${(-out * 40).toFixed(1)}px, 0)`;
      text.style.opacity = String(1 - out);
      text.style.visibility = out > 0.99 ? 'hidden' : '';
      view.style.setProperty('--veil', String(1 - out));
      if (!story || !lib) return;
      const sm = (a, b) => { const t = clamp((p - a) / (b - a)); return t * t * (3 - 2 * t); };
      const z = sm(0.72, 0.93);                                                  // 6: the camera pushes in toward the embrace,
      const lift = ease((p - 0.87) / 0.13);                                      // 7: and the photograph lifts away, uncovering section 2
      const photo = push(lib.coverPhoto(G.full), z);
      const clip = { x: 0, y: -G.H * lift, w: G.W, h: G.H };
      photo.y = Math.min(photo.y - G.H * lift * 0.82, clip.y);                    //    a touch slower than its edge (depth), never short of it
      const lx = look.x * 0.015 * G.W, ly = look.y * 0.01 * G.H;                 // the pointer's lean (none once the photograph is in place)
      story.frame({
        prison: lib.placePrison(G.W, G.H),
        photo,
        clip,
        rad: 0,
        feather: G.H * 0.38 * Math.min(1, lift * 3),                             //    its lower edge a soft wash, not a cut
        cam1: (() => { const t = sm(0, 0.3); return { zoom: 1 + 0.12 * t, px: -0.025 * G.W * t - lx, py: -0.012 * G.H * t - ly }; })(),   // 1-2: the camera moves in among the planes,
        cam3: (() => { const t = 1 - sm(0.3, 0.46); return { zoom: 1 + 0.08 * t, px: 0.02 * G.W * t - lx * t, py: -ly * t }; })(),             // 3: and settles back onto the photograph
        mode: p < 0.3 ? 0 : 1,
        bars: sm(0.05, 0.17),                                                    // 2: the bars let go,
        flood: sm(0.08, 0.29),                                                   //    the blue spreads from the drawing
        recede: sm(0.31, 0.45),                                                  // 3: and draws back to the two of them
        oliveOn: sm(0.36, 0.46),                                                 //    the olive drawn in beside them
        morph: sm(0.46, 0.57),                                                   // 4: the drawn embrace settles on the real one,
        skin: sm(0.49, 0.6),                                                    //    the photograph fills it,
        ghost: sm(0.47, 0.6) * 0.45,                                             //    the courtyard already showing through,
        scene: sm(0.55, 0.71),                                                    //    then opening out around them
        out: p > 0.75 ? 1 : 0,
        hand: 0,
      });
      document.body.classList.toggle('is-story-navy', p > 0.275 && p < 0.335);  // the header turns navy with the page
      next?.style.setProperty('--enter', String(ease((p - 0.92) / 0.08)));         // section 2's words rise as they are uncovered
      next?.style.setProperty('--dock', String(ease((p - 0.9) / 0.08)));
    };
    import('./story.js').then((m) => {
      const base = poster.getAttribute('src');
      const at = (name) => base.replace('prison.webp', name);
      story = m.createStory(view, {
        room: at('prison-room.webp'), man: at('prison-man.webp'), bars: at('prison-bars.webp'), prisonField: at('prison-field.webp'),
        photo: still.getAttribute('src'), photoField: at('hug-photo-field.webp'), hug: at('hug-scene.webp'), hugMasks: at('hug-masks.webp'),
      });
      lib = m;
      if (!story) { el.classList.add('no-gl'); return; }                          // no WebGL: the drawing stays still
      story.ready.then(() => {
        view.classList.add('is-live');                                           // turns on the overlap with section 2
        dispatchEvent(new Event('resize'));
        size();
        fn(lastP);
      });
    });
    return { el, size, fn };
  };

  /* ---------- the pinned scenes: progress through each section, eased (a lerp) ---------- */
  const scenes = [arcHero(), deskHero(), storyHero(), trace(), stats(), deptsScene(), letter()].filter(Boolean).map((s) => ({ ...s, top: 0, len: 1, p: -1, t: 0, on: true }));

  const measure = () => {
    vh = innerHeight;
    scenes.forEach((s) => {
      s.size?.();
      const lead = Math.max(0, -parseFloat(getComputedStyle(s.el).marginTop) - vh);  // a section overlapped by the one before (/opcion-3/historia/) starts once uncovered
      s.top = s.el.getBoundingClientRect().top + scrollY + lead;
      s.len = Math.max(1, s.el.offsetHeight - vh - lead);
      s.p = -1;
    });
  };
  let raf = 0;
  const frame = () => {
    raf = 0;
    let moving = false;
    scenes.forEach((s) => {
      if (!s.on && s.p >= 0) return;
      s.t = clamp((scrollY - s.top) / s.len);
      const next = s.p < 0 ? s.t : s.p + (s.t - s.p) * 0.12;
      const p = Math.abs(s.t - next) < 0.0004 ? s.t : next;
      if (p !== s.p) { s.p = p; s.fn(p); }
      if (p !== s.t) moving = true;
    });
    if (moving) raf = requestAnimationFrame(frame);
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
  const seen = new IntersectionObserver((entries) => {
    entries.forEach((e) => { const s = scenes.find((x) => x.el === e.target); if (s) s.on = e.isIntersecting; });
    kick();
  }, { rootMargin: '25% 0px' });
  scenes.forEach((s) => seen.observe(s.el));

  measure();
  frame();
  addEventListener('scroll', kick, { passive: true });
  let rt;
  addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { measure(); kick(); }, 120); });
  addEventListener('load', () => { measure(); kick(); });
  document.fonts?.ready.then(() => { measure(); kick(); });
}
