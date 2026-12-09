/* Option 3 prototype "Historia" (/opcion-3/historia/, src/site/pages/home-trace-story.js): the hero's story
   in one WebGL canvas and one fragment shader, no library. Loaded only on that page (dynamic import from
   src/trace.js, storyHero), which drives it with the scroll.

   Every transition is a threshold on a field made from the pictures themselves (offline, kept in
   public/img/story/): nothing is a generic wipe.
   - prison-field.png, over the drawing of the man alone: R, how early each point turns navy (his figure
     first, then his shadows and the bars, then the floor, then the paper, spreading out from the drawing's
     own blues; ranked, so the blue covers the page at an even pace); G, the bars.
   - people-field.png, over the photograph: R, the drawn silhouette of the father and son (src/hug-pair.webp,
     fitted to the people of the photograph at one uniform scale, 85% of their outline in common), softened;
     G, the people of the photograph, softened; B, the distance from them, ranked. Mixing R into G and
     thresholding at the middle settles the drawn outline onto the real people without distorting either.
     As the blue draws back it keeps a ground under them (below their shoes, y 755 of 916), which the
     courtyard's paving then takes over.

   createStory(host) puts a canvas in host and returns { frame(state), size(), ready } or null without WebGL.
   ready resolves once the four pictures are on the GPU. */

const VS = `attribute vec2 aPos; void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FS = `
precision highp float;
uniform sampler2D tPr, tPrF, tPh, tPhF;
uniform vec2 uRes;
uniform vec4 uPr;                 // the drawing's rectangle on the stage, device pixels, from the top left
uniform vec4 uPh;                 // the photograph's rectangle (as object-fit: cover lays it out)
uniform vec4 uClip;               // the frame it ends in: x, y, w, h
uniform float uRad, uMode, uFlood, uBars, uRecede, uMorph, uSkin, uGhost, uScene, uOut, uHand;
const vec3 PAPER = vec3(0.984, 0.980, 0.969);
const vec3 NAVY = vec3(0.051, 0.129, 0.282);

float box(vec2 p, vec4 r, float rad) {
  vec2 c = r.xy + r.zw * 0.5;
  vec2 q = abs(p - c) - (r.zw * 0.5 - rad);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - rad;
}

void main() {
  vec2 f = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec3 col;
  float a = 1.0;
  if (uMode < 0.5) {
    /* 1-2: the man alone; his blue spreads over everything */
    vec2 uv = (f - uPr.xy) / uPr.zw;
    float inside = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
    vec3 img = mix(PAPER, texture2D(tPr, clamp(uv, 0.0, 1.0)).rgb, inside);
    vec2 fl = texture2D(tPrF, clamp(uv, 0.0, 1.0)).rg;
    vec2 o = max(max(-uv, uv - 1.0), 0.0) * uPr.zw / max(uPr.z, uPr.w);    // past the drawing's edge: paper the blue reaches last
    fl = mix(vec2(0.12 - 0.6 * length(o), 0.0), fl, inside);
    img = mix(img, PAPER, fl.g * uBars);                                       // the bars let go first
    float th = 1.0 - uFlood * 1.06;
    col = mix(img, NAVY, smoothstep(th - 0.012, th + 0.012, fl.r));
  } else {
    /* 3-5: on the photograph's ground */
    vec2 uv = (f - uPh.xy) / uPh.zw;
    vec3 ff = texture2D(tPhF, uv).rgb;
    vec3 ph = texture2D(tPh, uv).rgb;
    float th = mix(-0.03, 1.03, uRecede);
    float field = smoothstep(th - 0.01, th + 0.01, ff.b);                     // the blue draws back toward them
    float shape = smoothstep(0.44, 0.56, mix(ff.r, ff.g, uMorph));            // the drawn embrace, settling on the real one
    float floorY = (uv.y * 916.0 - 755.0) / 6.0;                               // a navy ground under them, up to their shoes
    float ground = smoothstep(-1.0, 1.0, floorY) * step(0.0, uv.x) * step(uv.x, 1.0);
    vec3 c = mix(PAPER, NAVY, max(max(field, shape), ground));
    float th2 = mix(1.03, -0.03, uScene);
    float scene = smoothstep(th2 - 0.015, th2 + 0.015, ff.b);                 // the courtyard, from them outward
    c = mix(c, ph, uGhost * (1.0 - shape));                                  // the courtyard shows through faintly while they turn real,
    c = mix(c, ph, max(shape * uSkin, scene));                                //    then opens out from them
    /* 5: into the frame of section 2; outside it the canvas clears to show that section */
    float rad = uRad;
    float d = box(f, uClip, rad);
    float inFrame = 1.0 - smoothstep(-0.75, 0.75, d);
    col = mix(PAPER, c, mix(1.0, inFrame, uOut));
    a = mix(1.0, inFrame, uOut) * (1.0 - uHand * inFrame);
  }
  gl_FragColor = vec4(col * a, a);
}`;

export const PHOTO = { w: 1717, h: 916, pairX: 1160 / 1717 };
export const PRISON = { w: 1672, h: 941, manX: 0.43 };

/* where the photograph sits in a rectangle R as object-fit: cover, kept on the pair on narrow screens */
export function coverPhoto(R) {
  const s = Math.max(R.w / PHOTO.w, R.h / PHOTO.h), w = PHOTO.w * s, h = PHOTO.h * s;
  const wide = Math.min(1, Math.max(0, (R.w / R.h - 0.8) / 0.7));
  const centred = w > R.w ? Math.min(1, Math.max(0, (PHOTO.pairX * w - R.w / 2) / (w - R.w))) : 0.5;
  const pos = centred + (0.5 - centred) * wide;
  return { x: R.x + (R.w - w) * pos, y: R.y + (R.h - h) / 2, w, h };
}

/* where the drawing of the man sits on the stage: it has no background of its own (it is drawn on paper),
   so it is placed, not cropped: on wide screens full height with the man two thirds across, beside the
   words; on tall ones twice the width, the man centred, low, under the words */
export function placePrison(W, H) {
  const tall = W / H < 0.9;
  if (tall) {
    const w = W * 2.05, h = (w * PRISON.h) / PRISON.w;
    return { x: W * 0.5 - PRISON.manX * w, y: H - h * 0.97, w, h };
  }
  const h = H * 1.02, w = (h * PRISON.w) / PRISON.h;
  return { x: W * 0.665 - PRISON.manX * w, y: H - h, w, h };
}

export function createStory(host, urls) {
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
  if (!gl) return null;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  host.appendChild(canvas);
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(prog, 'aPos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
  const U = {};
  ['tPr', 'tPrF', 'tPh', 'tPhF', 'uRes', 'uPr', 'uPh', 'uClip', 'uRad', 'uMode', 'uFlood', 'uBars', 'uRecede', 'uMorph', 'uSkin', 'uGhost', 'uScene', 'uOut', 'uHand']
    .forEach((k) => { U[k] = gl.getUniformLocation(prog, k); });

  const load = (url, unit, name) => new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      const t = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);          // the fields are data, not colour
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      gl.uniform1i(U[name], unit);
      resolve();
    };
    img.onerror = reject;
    img.src = url;
  });
  const ready = Promise.all([load(urls.prison, 0, 'tPr'), load(urls.prisonField, 1, 'tPrF'), load(urls.photo, 2, 'tPh'), load(urls.photoField, 3, 'tPhF')]);

  let W = 1, H = 1, dpr = 1;
  const size = () => {
    const r = host.getBoundingClientRect();
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = Math.max(1, Math.round(r.width * dpr)); H = Math.max(1, Math.round(r.height * dpr));
    canvas.width = W; canvas.height = H;
    gl.viewport(0, 0, W, H);
  };
  size();

  /* s: { prison: rect, photo: rect, clip: rect, rad, mode, flood, bars, recede, morph, skin, ghost, scene, out, hand }, rects in CSS px */
  const frame = (s) => {
    const r4 = (k, R) => gl.uniform4f(U[k], R.x * dpr, R.y * dpr, R.w * dpr, R.h * dpr);
    gl.uniform2f(U.uRes, W, H);
    r4('uPr', s.prison); r4('uPh', s.photo); r4('uClip', s.clip);
    gl.uniform1f(U.uRad, s.rad * dpr);
    ['mode', 'flood', 'bars', 'recede', 'morph', 'skin', 'ghost', 'scene', 'out', 'hand'].forEach((k) => {
      gl.uniform1f(U[`u${k[0].toUpperCase()}${k.slice(1)}`], s[k]);
    });
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
  return { frame, size, ready };
}
