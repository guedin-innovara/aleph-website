/* Option 2 "Escena" hero (/opcion-2/): the centred title with eight real photos at its sides, where the
   previous Option 2 placed them, now floating in 3D in the manner of the premotio.com hero the client
   sent: they fly in from deep behind the page and settle there, then the whole field keeps travelling
   towards the viewer: new photos appear faint at the centre, grow as they come forward and fade out
   towards the corners. They follow the pointer a little, and the scroll speeds them and throws them
   past the viewer. Plain WebGL 1, no library: one textured quad per
   photo, drawn far to near. The fragment shader rounds the corners (--radius-media), blurs a card
   that is far away or very close (depth of field) and splits its colour channels sideways
   (chromatic aberration) inside the photo, never round its edge, more when the scroll speeds the field up. The title above blends with
   mix-blend-mode: difference, so it inverts where a photo passes behind it (home-scene.css).
   Runs only where [data-drift] is present, with WebGL, and not under reduced motion. It stops while
   the hero is off screen or the tab is hidden, and the Pause button stops it for good
   (WCAG 2.2.2). The textures are the hero's own photos (.s2-a__seeds), loaded by the page. */

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
const canvas = document.querySelector('[data-drift]');

if (canvas && !reduce.matches) start(canvas);

function start(canvas) {
  const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: true, powerPreference: 'low-power' });
  if (!gl) return;
  document.documentElement.classList.add('has-drift');

  const stage = canvas.closest('.s2-a__stage') || canvas.parentElement;
  const PAD = 14; // px of clear space kept around the words and buttons
  const rng = document.createRange();  // the words themselves, not their full-width blocks
  const box = (el) => (el.matches('.btn, .s2-a__pause, .site-header *') ? el.getBoundingClientRect() : (rng.selectNodeContents(el), rng.getBoundingClientRect()));
  const guards = [...stage.querySelectorAll('.s2-a__kicker, .s2-a__l, .s2-a__r, .s2-a__actions .btn, .s2-a__pause'),
    ...document.querySelectorAll('.site-header__bar > a, .site-header__actions > *')]; // the header floats over the photos too
  const toggle = document.querySelector('[data-drift-toggle]');
  const phone = () => innerWidth <= 700;
  let raf = 0, last = 0, visible = true, paused = false, clock = 0;

  /* ---------- shaders ---------- */
  const VS = `
    attribute vec2 aPos;
    uniform mat4 uMVP;
    uniform vec2 uSize;
    varying vec2 vUv;
    void main() {
      vUv = aPos * 1.16 + 0.5;                 // the quad is a little larger than the card: room for the colour fringe
      gl_Position = uMVP * vec4(aPos * 1.16 * uSize, 0.0, 1.0);
    }`;
  const FS = `
    precision mediump float;
    uniform sampler2D uTex;
    uniform vec2 uCrop;      // cover crop: scale and offset into the texture
    uniform vec2 uShift;
    uniform float uAspect;   // card width / height
    uniform float uAb;       // chromatic aberration, in card widths
    uniform float uBlur;     // blur radius, in card widths
    uniform float uAlpha;
    varying vec2 vUv;
    float mask(vec2 uv) {
      vec2 p = (uv - 0.5) * vec2(uAspect, 1.0);
      vec2 b = vec2(uAspect, 1.0) * 0.5 - 0.07;
      float d = length(max(abs(p) - b, 0.0)) - 0.07;
      return 1.0 - smoothstep(-0.006 - uBlur, 0.006 + uBlur, d);
    }
    vec3 tap(vec2 uv) { return texture2D(uTex, uShift + clamp(uv, 0.0, 1.0) * uCrop).rgb; }
    void main() {
      vec2 ab = vec2(uAb, uAb * 0.25);
      vec3 c;
      if (uBlur < 0.003) {                     // sharp card: three taps (one per channel)
        c = vec3(tap(vUv + ab).r, tap(vUv).g, tap(vUv - ab).b);
      } else {                                 // blurred card: five taps per channel along a diagonal
        c = vec3(0.0);
        for (int i = -2; i <= 2; i++) {
          vec2 o = vec2(float(i) * uBlur, float(i) * uBlur * 0.6);
          c.r += tap(vUv + ab + o).r;
          c.g += tap(vUv + o).g;
          c.b += tap(vUv - ab + o).b;
        }
        c /= 5.0;
      }
      float a = mask(vUv);                     // one shape for every channel: no coloured rim round the card
      vec3 col = c * a;
      gl_FragColor = vec4(col, a) * uAlpha;
    }`;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { document.documentElement.classList.remove('has-drift'); return; }
  gl.useProgram(prog);
  const U = Object.fromEntries(['uMVP', 'uSize', 'uTex', 'uCrop', 'uShift', 'uAspect', 'uAb', 'uBlur', 'uAlpha'].map((n) => [n, gl.getUniformLocation(prog, n)]));
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-0.5, -0.5, 0.5, -0.5, -0.5, 0.5, 0.5, 0.5]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(prog, 'aPos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.uniform1i(U.uTex, 0);

  /* ---------- textures: the hero's own photos (.s2-a__seeds), in order ---------- */
  const imgs = [...document.querySelectorAll('.s2-a__seeds img')];
  const textures = [];
  const CARD = 0.94; // card aspect, width / height (the previous hero's near-square prints)
  imgs.forEach((img, i) => {
    const ready = () => {
      if (!img.naturalWidth) return;
      const t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img); } catch { return; }
      const ia = img.naturalWidth / img.naturalHeight;
      const crop = ia > CARD ? [CARD / ia, 1] : [1, ia / CARD];
      textures[i] = { t, crop, shift: [(1 - crop[0]) / 2, (1 - crop[1]) / 2], born: performance.now(), ia, src: img.getAttribute('src') };
      kick();
    };
    if (img.complete) ready(); else img.addEventListener('load', ready, { once: true });
  });

  /* ---------- the wall below: each photo knows its slot(s) there ---------- */
  const tiles = [...document.querySelectorAll('.s2-a__tile')];
  const slotsOf = (src) => tiles.filter((el) => el.getAttribute('src') === src);
  const TILT_X = (-52 * Math.PI) / 180, TILT_Z = (36 * Math.PI) / 180; // the wall's rotateX(52deg) rotateZ(-36deg), in GL axes (y up)

  /* ---------- the cards: anchored where the previous hero put its photos ---------- */
  const SEEDS = JSON.parse(canvas.dataset.seeds || '[]'); // [x, y, tilt] as fractions of the stage
  /* phones: six photos, round the edges of a narrow screen, clear of the centred title */
  const PHONE = [[0.14, 0.14, -4], [0.88, 0.17, 4], [0.06, 0.72, 3], [0.94, 0.68, -3], [0.28, 0.9, -2], [0.72, 0.88, 2]];
  let W = 1, H = 1, D = 1000; // D: the depth at which one world unit is one CSS pixel
  const FAR = -3400, NEAR = -160, SPEED = 85; // world units per second, towards the viewer
  const rnd = (a, b) => a + Math.random() * (b - a);
  /* Where a card crosses depth -D (its resting size), as fractions of the stage: the sides and the
     band below the buttons, never the title. A card keeps its world x, y, so on screen it comes out
     of the centre, small and faint, and grows towards the corners as it nears (premotio's tunnel). */
  const zone = () => (phone()
    ? ((q) => (q < 0.45 ? [rnd(0.04, 0.96), rnd(0.72, 0.97)] : q < 0.75 ? [rnd(0.04, 0.96), rnd(0.07, 0.2)] : [Math.random() < 0.5 ? rnd(0.0, 0.16) : rnd(0.84, 1.0), rnd(0.2, 0.72)]))(Math.random()) // phones: above and below the title
    : (Math.random() < 0.7 ? [Math.random() < 0.5 ? rnd(0.02, 0.27) : rnd(0.73, 0.98), rnd(0.1, 0.94)] : [rnd(0.25, 0.75), Math.random() < 0.65 ? rnd(0.83, 0.96) : rnd(0.07, 0.15)]));
  const cards = [];
  let nextTex = 0;
  const place = (c, fx, fy, z) => {
    c.x = (fx - 0.5) * W; c.y = (0.5 - fy) * H; c.z = z;
    c.out = fx < 0.4 ? -1 : fx > 0.6 ? 1 : 0;
  };
  /* each card takes a photo no other card is showing */
  const freeTex = () => {
    const used = new Set(cards.map((k) => k.i));
    for (let n = 0; n < imgs.length; n++) { const i = nextTex++ % imgs.length; if (!used.has(i)) return i; }
    return nextTex++ % imgs.length;
  };
  const respawn = (c) => {
    const [fx, fy] = zone();
    place(c, fx, fy, FAR);
    c.tilt = rnd(-0.09, 0.09); c.anchor = false;
    c.i = -1;
    c.i = freeTex();
  };
  const build = () => {
    cards.length = 0;
    const list = phone() ? PHONE : SEEDS;
    /* first the photos at their places in the previous hero, then a stream already on its way */
    list.forEach(([fx, fy, turn], i) => {
      const c = { i, tilt: (turn * Math.PI) / 180, ph: i * 1.7 + 0.4, par: 0.6 + (i % 3) * 0.25, delay: 120 + i * 90, anchor: true };
      place(c, fx, fy, -D);
      cards.push(c);
    });
    nextTex = list.length;
    const extra = Math.min(imgs.length - list.length, phone() ? 20 : 22);
    for (let k = 0; k < extra; k++) {
      const c = { ph: 9 + k * 2.3, par: 0.5 + (k % 3) * 0.25, delay: 0 };
      respawn(c);
      cards.push(c);
      c.z = FAR + ((-D * 1.1 - FAR) * (k + 0.5)) / extra; // spread between the back and just behind the resting row
    }
  };

  /* ---------- tiny matrix helpers (column-major) ---------- */
  const mul = (a, b) => {
    const o = new Float32Array(16);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      o[j * 4 + i] = a[i] * b[j * 4] + a[4 + i] * b[j * 4 + 1] + a[8 + i] * b[j * 4 + 2] + a[12 + i] * b[j * 4 + 3];
    }
    return o;
  };
  let P = new Float32Array(16);
  const persp = () => {
    const f = D / (H / 2); // 1 / tan(fov / 2)
    const n = 10, fr = 6000;
    P = new Float32Array([f / (W / H), 0, 0, 0, 0, f, 0, 0, 0, 0, (fr + n) / (n - fr), -1, 0, 0, (2 * fr * n) / (n - fr), 0]);
  };
  const model = (c, camx, camy) => {
    const cz = Math.cos(c.rz), sz = Math.sin(c.rz), cy = Math.cos(c.ry), sy = Math.sin(c.ry), cx = Math.cos(c.rx), sx = Math.sin(c.rx);
    const Rz = [cz, sz, 0, 0, -sz, cz, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
    const Ry = [cy, 0, -sy, 0, 0, 1, 0, 0, sy, 0, cy, 0, 0, 0, 0, 1];
    const Rx = [1, 0, 0, 0, 0, cx, sx, 0, 0, -sx, cx, 0, 0, 0, 0, 1];
    const T = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, c.x - camx, c.y - camy, c.z, 1];
    return mul(P, mul(T, mul(Ry, mul(Rx, Rz))));
  };

  const resize = () => {
    const r = stage.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    const dpr = Math.min(devicePixelRatio || 1, 1.25); // soft, blurred photos: no need for full retina density
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    D = Math.max(700, W * 0.75);
    persp();
    build();
  };

  /* ---------- input: pointer parallax, scroll speed ---------- */
  let px = 0, py = 0, camx = 0, camy = 0, lastY = scrollY, boost = 0;
  addEventListener('pointermove', (e) => { px = (e.clientX / innerWidth - 0.5) * 2; py = (e.clientY / innerHeight - 0.5) * 2; }, { passive: true });
  addEventListener('scroll', () => { boost = Math.min(9, boost + Math.abs(scrollY - lastY) * 0.02); lastY = scrollY; kick(); }, { passive: true });

  /* ---------- loop ---------- */
  const ease = (t) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);
  function frame(now) {
    raf = 0;
    const go = canvas.__p || 0;                               // 0–1: the photos fly into their places in the wall (src/scene.js)
    if (!visible || (paused && go === 0) || document.hidden || canvas.style.opacity === '0') { last = 0; return; }
    const dt = paused ? 0 : last ? Math.min(0.05, (now - last) / 1000) : 0.016; // paused: held still, but the scroll still assembles the wall
    last = now;
    clock += dt;
    const t = clock;
    boost *= Math.pow(0.04, dt);                              // scroll speed decays fast
    camx += (px * 26 - camx) * Math.min(1, dt * 3);
    camy += (-py * 18 - camy) * Math.min(1, dt * 3);
    const size = phone() ? 100 : Math.min(210, Math.max(130, W * 0.12));

    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    const speed = SPEED * (1 + Math.min(boost, 8) * 1.5) * (1 - Math.min(1, go * 3)); // the stream holds still while they assemble
    const live = [];
    let order = 0;
    /* the words and buttons stay clear: a photo fades as it starts to cover them (contrast, WCAG 1.4.3) */
    const sr = stage.getBoundingClientRect();
    const keep = guards.map(box).filter((b) => b.width && b.height)
      .map((b) => [b.left - sr.left - PAD, b.top - sr.top - PAD, b.right - sr.left + PAD, b.bottom - sr.top + PAD]);
    cards.forEach((c) => {
      const tx = textures[c.i];
      if (!tx) return;
      /* the resting row waits for the fly-in to land before it moves on */
      const arrive = c.anchor ? ease((now - tx.born - c.delay) / 1500) : 1;
      if (arrive >= 1 || !c.anchor) c.z += speed * dt;
      if (c.z > NEAR && go === 0) respawn(c);
      const away = 1 - arrive;
      const bob = Math.sin(t * 0.55 + c.ph);
      let z = c.z + bob * 40 - away * 2600;
      let x = c.x + Math.sin(t * 0.37 + c.ph) * 7;
      let y = c.y + Math.cos(t * 0.43 + c.ph) * 9;
      /* screen position, -1…1 from the centre: fade in at the centre, out towards the edges */
      const sx = ((x - camx * c.par) * D) / -z / (W / 2);
      const sy = ((y - camy * c.par) * D) / -z / (H / 2);
      const r = Math.max(Math.abs(sx), Math.abs(sy));
      const edge = 1 - Math.min(1, Math.max(0, (r - 0.9) / 0.3));       // fades out past the resting places, gone by the corners
      const born = Math.min(1, Math.max(0, (z - FAR) / 900));           // grows out of nothing at the back
      const [ex, ey] = phone() ? [0.95, 0.42] : [0.56, 0.44];            // the title and buttons, roughly
      const centre = Math.min(1, Math.max(0, (Math.hypot(sx / ex, sy / ey) - 0.6) / 0.45)); // appears out of the centre, clear of the title
      const close = Math.min(1, Math.max(0, (NEAR - z) / 380));
      let alpha = Math.min(1, arrive * 2.5) * born * centre * edge * close;
      let rz = c.tilt + Math.sin(t * 0.3 + c.ph) * 0.035 + away * 0.7 * (c.i % 2 ? 1 : -1);
      let ry = Math.sin(t * 0.35 + c.ph * 1.3) * 0.16;
      let rx = Math.cos(t * 0.31 + c.ph) * 0.1;
      let w = size * CARD, h = size, m = 0;
      if (keep.length && z < 0) {
        const k = D / -z, cx = W / 2 + sx * W / 2, cy = H / 2 - sy * H / 2;
        const hw = (w * Math.abs(Math.cos(rz)) + h * Math.abs(Math.sin(rz))) * k / 2;
        const hh = (h * Math.abs(Math.cos(rz)) + w * Math.abs(Math.sin(rz))) * k / 2;
        let cover = 0;
        keep.forEach(([l, t, r2, b]) => {
          const ix = Math.min(cx + hw, r2) - Math.max(cx - hw, l), iy = Math.min(cy + hh, b) - Math.max(cy - hh, t);
          if (ix > 0 && iy > 0) cover += (ix * iy) / (4 * hw * hh);
        });
        alpha *= 1 - Math.min(1, cover / 0.15);             // gone before it covers a sixth of itself
      }

      /* ---- the scroll: a photo on screen flies to its own slot in the wall; the others fade ---- */
      if (go > 0) {
        if (c.slotFor !== c.i) { c.slotFor = c.i; c.slots = slotsOf(tx.src); }
        let best = null, bd = Infinity;
        if (c.slot || (born * close > 0.05 && arrive > 0.5)) {         // faded behind the title or not, a photo on screen flies to its slot
          c.slots.forEach((el) => {
            const b = el.getBoundingClientRect();
            const cx = b.left + b.width / 2, cy = b.top + b.height / 2;
            if (cx < -40 || cx > W + 40 || cy < -40 || cy > H + 40) return;  // only slots the reader will see
            const d = Math.hypot(cx - W / 2 - sx * W / 2, cy - H / 2 + sy * H / 2);
            if (d < bd) { bd = d; best = { el, cx, cy }; }
          });
        }
        if (best) {
          c.slot = true;
          c.lag = c.lag ?? (order++ % 8) * 0.035;                       // a short stagger, not a long journey
          m = ease((go - c.lag) / (1 - 0.28));
          const tw = best.el.offsetWidth, th = best.el.offsetHeight;      // the slot's own size (the wall is not scaled yet)
          x += ((best.cx - W / 2) + camx * c.par - x) * m;
          y += ((H / 2 - best.cy) + camy * c.par - y) * m;
          z += (-D - z) * m;
          rx += (TILT_X - rx) * m; rz += (TILT_Z - rz) * m; ry += (0 - ry) * m;
          w += (tw - w) * m; h += (th - h) * m;
          alpha += (1 - alpha) * Math.min(1, m * 2);
        } else {
          alpha *= 1 - Math.min(1, go * 2.2);
        }
      } else { c.slot = false; c.lag = undefined; }
      if (alpha <= 0.003) return;
      Object.assign(c, { dx: x, dy: y, dz: z, rz, ry, rx, alpha, w, h, m, away: away * (1 - m),
        near: Math.max(0, (z + D * 0.75) / (D * 0.6)) * (1 - m), far: Math.max(0, (-D * 1.6 - z) / 1600) * (1 - m) });
      live.push(c);
    });
    live.sort((a, b) => a.dz - b.dz).forEach((c) => {
      const tx = textures[c.i];
      const A = c.w / c.h;
      const crop = tx.ia > A ? [A / tx.ia, 1] : [1, tx.ia / A];
      gl.bindTexture(gl.TEXTURE_2D, tx.t);
      gl.uniformMatrix4fv(U.uMVP, false, model({ x: c.dx, y: c.dy, z: c.dz, rx: c.rx, ry: c.ry, rz: c.rz }, camx * c.par, camy * c.par));
      gl.uniform2f(U.uSize, c.w, -c.h); // y flipped: textures are top-down
      gl.uniform2fv(U.uCrop, crop);
      gl.uniform2f(U.uShift, (1 - crop[0]) / 2, (1 - crop[1]) / 2);
      gl.uniform1f(U.uAspect, A);
      const calm = 1 - c.m;
      gl.uniform1f(U.uAb, (0.002 + Math.min(1, c.near) * 0.03 + c.away * 0.03 + c.far * 0.008 + Math.min(boost, 6) * 0.004) * calm);
      gl.uniform1f(U.uBlur, (Math.min(1, c.near) ** 2 * 0.02 + c.away * c.away * 0.02 + Math.min(1, c.far) * 0.01 + Math.min(boost, 6) * 0.0015) * calm);
      gl.uniform1f(U.uAlpha, c.alpha);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    });
    if (paused && go === 0) { last = 0; return; }
    raf = requestAnimationFrame(frame);
  }
  function kick() { if (!raf && visible && (!paused || canvas.__p > 0)) raf = requestAnimationFrame(frame); }

  canvas.__kick = kick;                                       // src/scene.js wakes the loop as the scroll moves
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; kick(); }).observe(canvas);
  document.addEventListener('visibilitychange', kick);
  let rt;
  addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(resize, 150); });
  toggle?.addEventListener('click', () => {
    paused = !paused;
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.textContent = paused ? 'Play' : 'Pause';
    kick();
  });
  resize();
  kick();
}
