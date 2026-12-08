/* Option 2 "Escena" hero (/opcion-2/): real photos drift through 3D space towards the viewer, in the
   manner of the premotio.com hero the client sent. Plain WebGL 1, no library: one textured quad per
   photo, drawn far to near. The fragment shader rounds the corners (--radius-media), blurs a card
   that is far away or very close (depth of field) and splits its colour channels sideways
   (chromatic aberration) inside the photo, never round its edge, more when the scroll speeds the field up. The title above blends with
   mix-blend-mode: difference, so it inverts where a photo passes behind it (home-scene.css).
   Runs only where [data-drift] is present, with WebGL, and not under reduced motion. It stops while
   the hero is off screen or the tab is hidden, and the Pause button stops it for good
   (WCAG 2.2.2). The textures are the hero wall's own first photos, already loaded by the page. */

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
const canvas = document.querySelector('[data-drift]');

if (canvas && !reduce.matches) start(canvas);

function start(canvas) {
  const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: true, powerPreference: 'low-power' });
  if (!gl) return;
  document.documentElement.classList.add('has-drift');

  const stage = canvas.closest('.s2-a__stage') || canvas.parentElement;
  const toggle = document.querySelector('[data-drift-toggle]');
  const phone = () => innerWidth <= 700;
  let raf = 0, last = 0, visible = true, paused = false;
  const t0 = performance.now();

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

  /* ---------- textures: the wall's first photos ---------- */
  const imgs = [...document.querySelectorAll('.s2-a__tile')].slice(0, 12);
  const textures = [];
  const CARD = 3 / 4; // card aspect, width / height
  imgs.forEach((img) => {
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
      textures.push({ t, crop, shift: [(1 - crop[0]) / 2, (1 - crop[1]) / 2] });
      kick();
    };
    if (img.complete) ready(); else img.addEventListener('load', ready, { once: true });
  });

  /* ---------- the field ---------- */
  const FAR = -3200, NEAR = -170;
  let W = 1, H = 1, D = 1000; // D: the depth at which one world unit is one CSS pixel
  const rnd = (a, b) => a + Math.random() * (b - a);
  const spawn = (c, z) => {
    let sx, sy;
    do { sx = rnd(-1, 1); sy = rnd(-1, 1); } while (Math.abs(sx) < 0.22 && Math.abs(sy) < 0.3); // keep the very centre clear-ish
    c.x = sx * W * 0.55; c.y = sy * H * 0.55; c.z = z;
    c.rz = rnd(-0.45, 0.45); c.ry = rnd(-0.6, 0.6); c.rx = rnd(-0.3, 0.3);
    c.vz = rnd(-0.06, 0.06); c.vy = rnd(-0.1, 0.1);
    c.tex = (c.tex ?? Math.floor(rnd(0, 12))) + 5;
    c.s = rnd(0.85, 1.2);
  };
  const cards = [];
  const build = () => {
    cards.length = 0;
    const n = phone() ? 8 : 16;
    for (let i = 0; i < n; i++) { const c = { tex: i }; spawn(c, FAR + ((NEAR - FAR) * i) / n); cards.push(c); }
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
  function frame(now) {
    raf = 0;
    if (!visible || paused || document.hidden || canvas.style.opacity === '0') { last = 0; return; }
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
    last = now;
    const intro = 6 * Math.exp(-(now - t0) / 900);          // the field rushes in on arrival, then settles
    boost *= Math.pow(0.04, dt);                              // scroll speed decays fast
    const speed = 150 * (1 + intro + boost);
    camx += (px * 70 - camx) * Math.min(1, dt * 3);
    camy += (-py * 45 - camy) * Math.min(1, dt * 3);

    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    if (textures.length) {
      cards.forEach((c) => {
        c.z += speed * dt;
        c.rz += c.vz * dt; c.ry += c.vy * dt;
        if (c.z > NEAR) spawn(c, FAR);
      });
      [...cards].sort((a, b) => a.z - b.z).forEach((c) => {
        const tx = textures[c.tex % textures.length];
        const near = Math.max(0, (c.z + 900) / 730);           // 0 until -900, 1 at the camera
        const far = Math.max(0, (-1700 - c.z) / 1500);          // 0 nearer than -1700, 1 at the back
        const alpha = Math.min(1, (c.z - FAR) / 500) * Math.min(1, (NEAR - c.z) / 480);
        gl.bindTexture(gl.TEXTURE_2D, tx.t);
        gl.uniformMatrix4fv(U.uMVP, false, model(c, camx, camy));
        const size = phone() ? 150 : 230;
        gl.uniform2f(U.uSize, size * c.s * CARD * 1.25, size * c.s * 1.25 * -1); // y flipped: textures are top-down
        gl.uniform2fv(U.uCrop, tx.crop);
        gl.uniform2fv(U.uShift, tx.shift);
        gl.uniform1f(U.uAspect, CARD);
        gl.uniform1f(U.uAb, 0.003 + near * 0.03 + far * 0.01 + Math.min(boost, 6) * 0.005);
        gl.uniform1f(U.uBlur, near * near * 0.022 + Math.max(0, far - 0.25) * 0.016 + Math.min(boost, 6) * 0.002);
        gl.uniform1f(U.uAlpha, alpha);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      });
    }
    raf = requestAnimationFrame(frame);
  }
  function kick() { if (!raf && visible && !paused) raf = requestAnimationFrame(frame); }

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
