/* Option 3 prototype "Historia" (/opcion-3/historia/, src/site/pages/home-trace-story.js): the hero's story
   in one WebGL canvas and one fragment shader, no library. Loaded only on that page (dynamic import from
   src/trace.js, storyHero), which drives it with the scroll.

   Every transition is a threshold on a field made from the pictures themselves (offline, kept in
   public/img/story/): nothing is a generic wipe.
   - prison-field.webp, over the drawing of the man alone: how early each point turns navy (his figure
     first, then his shadows and the bars, then the floor, then the paper, spreading out from the drawing's
     own blues; ranked, so the blue covers the page at an even pace), at 16 bits in R (high) and G (low); B, the
     bars' tone.
   - people-field.webp, over the photograph (half its size): G, the people of the photograph, softened; the
     distance from them, ranked, at 16 bits in B (high) and R (low). As the blue draws back it uncovers the
     approved watercolour of the father and son (hug-scene.webp, as supplied), shown through masks of its own
     layers (hug-masks.webp), fitted onto the photograph at one uniform scale (its pair on the people), so the
     real people dissolve in through their own outline (G) with no morph, and the courtyard opens from them.

   The drawing is taken apart into planes, so the camera can move among them: the room (its soft light and
   shadows, prison-room.webp, a picture since soft light has no edges to keep), the bars and the man
   (prison-bars.svg, prison-man.webp). Vectors are drawn at the size they appear (crisp at any width); each plane has a depth, and near ones grow
   and travel more as the camera moves (plane()), until all settle exactly on the photograph.

   createStory(host, urls) puts a canvas in host and returns { frame(state), size(), ready } or null without
   WebGL. ready resolves once every picture is on the GPU. */

const VS = `attribute vec2 aPos; void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FS = `
#ifdef GL_OES_standard_derivatives
#extension GL_OES_standard_derivatives : enable
#endif
precision highp float;
uniform vec2 uPrFS, uPhFS;         // the two fields' sizes in texels
uniform sampler2D tRoom, tMan, tBars, tPrF, tPh, tPhF, tWc, tWcM;
uniform vec2 uRes;
uniform vec4 uRoom, uBarsR, uMan, uManB;  // the three planes of the drawing, each where the camera puts it (device px, top left)
uniform vec4 uPh, uWc;            // the photograph, and the watercolour of the father and son fitted onto it
uniform vec4 uClip;                // the frame it ends in: x, y, w, h
uniform float uRad, uMode, uFlood, uBars, uRecede, uMorph, uSkin, uGhost, uScene, uOut, uHand, uOliveOn;
const vec3 PAPER = vec3(0.984, 0.980, 0.969);
const vec3 NAVY = vec3(0.051, 0.129, 0.282);
const vec3 IVORY2PAPER = vec3(251.0 / 248.0, 250.0 / 247.0, 247.0 / 243.0);   // the watercolour's ivory is the page's paper

float box(vec2 p, vec4 r, float rad) {
  vec2 c = r.xy + r.zw * 0.5;
  vec2 q = abs(p - c) - (r.zw * 0.5 - rad);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - rad;
}
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), u = fract(p); u = u * u * (3.0 - 2.0 * u);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + 1.0), u.x), u.y);
}
/* the fields are stored at 16 bits, split over two channels, so their contours are smooth curves rather
   than steps of 1/256: read four texels as they are (NEAREST), decode, then interpolate */
float dec(float hi, float lo) { return (hi * 65280.0 + lo * 255.0) / 65535.0; }
vec2 fieldPr(vec2 uv) {             // x: how early the point turns navy; y: his shadow
  vec2 p = clamp(uv, 0.0, 1.0) * uPrFS - 0.5, i = floor(p), t = p - i, a = (i + 0.5) / uPrFS, e = 1.0 / uPrFS;
  vec3 c00 = texture2D(tPrF, a).rgb, c10 = texture2D(tPrF, a + vec2(e.x, 0.0)).rgb;
  vec3 c01 = texture2D(tPrF, a + vec2(0.0, e.y)).rgb, c11 = texture2D(tPrF, a + e).rgb;
  vec2 v00 = vec2(dec(c00.r, c00.g), c00.b), v10 = vec2(dec(c10.r, c10.g), c10.b);
  vec2 v01 = vec2(dec(c01.r, c01.g), c01.b), v11 = vec2(dec(c11.r, c11.g), c11.b);
  return mix(mix(v00, v10, t.x), mix(v01, v11, t.x), t.y);
}
vec2 fieldPh(vec2 uv) {             // x: the distance from the father and son, ranked; y: their soft outline in the photo
  vec2 p = clamp(uv, 0.0, 1.0) * uPhFS - 0.5, i = floor(p), t = p - i, a = (i + 0.5) / uPhFS, e = 1.0 / uPhFS;
  vec3 c00 = texture2D(tPhF, a).rgb, c10 = texture2D(tPhF, a + vec2(e.x, 0.0)).rgb;
  vec3 c01 = texture2D(tPhF, a + vec2(0.0, e.y)).rgb, c11 = texture2D(tPhF, a + e).rgb;
  vec2 v00 = vec2(dec(c00.b, c00.r), c00.g), v10 = vec2(dec(c10.b, c10.r), c10.g);
  vec2 v01 = vec2(dec(c01.b, c01.r), c01.g), v11 = vec2(dec(c11.b, c11.r), c11.g);
  return mix(mix(v00, v10, t.x), mix(v01, v11, t.x), t.y);
}
/* a clean edge where v crosses th: one screen pixel of antialiasing, whatever the field's slope */
float cut(float th, float v) {
#ifdef GL_OES_standard_derivatives
  float w = max(fwidth(v) * 0.7, 1e-4);
#else
  float w = 0.006;
#endif
  return smoothstep(th - w, th + w, v);
}
vec2 uvOf(vec2 f, vec4 r) { return (f - r.xy) / r.zw; }
float inside(vec2 uv) { return step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0); }
float mask(sampler2D t, vec2 uv) { return texture2D(t, clamp(uv, 0.0, 1.0)).a * inside(uv); }

void main() {
  vec2 f = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec3 col;
  float a = 1.0;
  if (uMode < 0.5) {
    /* 1-2: the man alone, three planes: the room (soft light, a picture), the bars and him (vectors) */
    vec2 ur = uvOf(f, uRoom), ub = uvOf(f, uBarsR), um = uvOf(f, uMan);
    vec3 img = mix(PAPER, texture2D(tRoom, clamp(ur, 0.0, 1.0)).rgb, inside(ur));
    vec2 fm = fieldPr(um);                                                     // y: his shadow on the floor, baked from his outline
    img = mix(img, img * vec3(0.10, 0.16, 0.29), fm.y * inside(um));             //    it rides on his plane, so it never slides off him
    vec4 bar = texture2D(tBars, clamp(ub, 0.0, 1.0));                          // each bar carries its own fade (an SVG gradient)
    float top = smoothstep(0.0, 0.34 * uRes.y, f.y);                           // their tops fade to the paper, clear of the nav
    img = mix(img, bar.rgb, bar.a * inside(ub) * (1.0 - uBars) * top);         // the bars let go first
    vec2 uk = (um - uManB.xy) / uManB.zw;                                     // his picture: a square in the frame
    vec4 mt = texture2D(tMan, clamp(uk, 0.0, 1.0)) * inside(uk) * inside(um);
    img = mix(img, mt.rgb, mt.a);
    /* the blue spreads from him: the field rides on his plane */
    float fl = fm.x;
    vec2 o = max(max(-um, um - 1.0), 0.0) * uMan.zw / max(uMan.z, uMan.w);   // past the drawing's edge: paper the blue reaches last
    vec2 e2 = min(um, 1.0 - um) * uMan.zw / max(uMan.z, uMan.w);
    float edge = smoothstep(0.0, 0.12, min(e2.x, e2.y));                       // near the drawing's edge the field eases down to
    vec2 q = f / max(uRes.x, uRes.y);
    float paper = 0.12 - 0.6 * length(o) + 0.16 * (noise(q * 5.0) + 0.5 * noise(q * 11.0) - 0.75);   // in uneven tongues, like the rest
    fl = mix(paper, fl, edge * inside(um));                                   //    the paper's, so the blue never meets a straight cut
    float th = 1.03 - uFlood * 1.09;                                           // above the field at the start: no blue yet
    col = mix(img, NAVY, cut(th, fl));
  } else {
    /* 3-5: on the photograph's ground */
    vec2 uv = uvOf(f, uPh);
    vec2 ff = fieldPh(uv);
    vec3 ph = texture2D(tPh, uv).rgb;
    float th = mix(-0.03, 1.03, uRecede);
    float field = cut(th, ff.x);                     // the blue draws back toward them
    /* the watercolour (hug-scene.webp, the approved picture as it is) shown through its own layers' masks
       (hug-masks.webp: r father and son, g olive, b floor), on one rectangle fitted to the photograph */
    vec2 uw = uvOf(f, uWc), uk = clamp(uw, 0.0, 1.0);
    vec3 wcol = texture2D(tWc, uk).rgb * IVORY2PAPER;
    wcol = mix(wcol, vec3(0.098, 0.211, 0.353), smoothstep(1.0, 1.06, uw.y));   // below its foot, the floor's own navy (no stretched rows)
    vec3 wm = texture2D(tWcM, uk).rgb;
    float iw = inside(uw);
    float pairM = wm.r * iw * (1.0 - uSkin);                                   // the drawn pair gives way as the real one comes in
    float crown = smoothstep(0.0, 0.3, uw.y) * smoothstep(1.0, 0.93, uw.x);   // the olive, cut by the picture's top and side, into the paper
    float oliveM = wm.g * iw * crown * uOliveOn;
    float floorM = wm.b * step(0.0, uw.y);                                     // the floor runs on past the picture's sides and foot
    vec3 c = mix(PAPER, wcol, floorM);
    c = mix(c, wcol, oliveM);
    c = mix(c, wcol, pairM);
    c = mix(c, NAVY, field);
    float th2 = mix(1.03, -0.03, uScene);
    float scene = cut(th2, ff.x);                 // the courtyard, from them outward
    /* into the photograph by dissolving, no morph: the drawn pair sits on the real one, so the real people
       come in through their own soft outline, then the courtyard opens out from them */
    float people = smoothstep(0.3, 0.7, ff.y);
    c = mix(c, ph, uGhost * (1.0 - pairM));
    c = mix(c, ph, max(people * uSkin, scene));                                //    then opens out from them
    /* 5: into the frame of section 2; outside it the canvas clears to show that section */
    float d = box(f, uClip, uRad);
    float inFrame = 1.0 - smoothstep(-0.75, 0.75, d);
    col = mix(PAPER, c, mix(1.0, inFrame, uOut));
    a = mix(1.0, inFrame, uOut) * (1.0 - uHand * inFrame);
  }
  gl_FragColor = vec4(col * a, a);
}`;

export const PHOTO = { w: 1717, h: 916, pairX: 1160 / 1717 };
export const PRISON = { w: 1536, h: 1024, manX: 0.623, manY: 0.63 };
/* where his picture (a 1024 square at twice the frame's resolution) sits in the frame, as fractions */
const MANBOX = [0.483073, 0.413086, 0.333333, 0.500000];
/* the silhouettes' boxes in the photograph's pixels: the pair fitted to the people at one uniform scale
   (as the 85% fit above), the olive where /opcion-3/hero-3d/ stands it by the wall */
const PAIR = [955, 299, 1122 * 0.3335, 1402 * 0.3335];
/* the watercolour of the father and son (1933 × 814) on the photograph: one uniform scale, its pair on the
   drawn silhouette above (83% of their outlines in common), its floor where the navy ground was (y 758) */
const WC = [138, 215, 1933 * 0.77576, 814 * 0.77576];

/* a plane at depth k (0 far, 1 near) seen by a camera that moved in by zoom and across by pan, about F:
   near planes grow and travel more, which is all the depth the eye needs */
const plane = (R, k, cam) => {
  const s = 1 + (cam.zoom - 1) * k;
  return { x: cam.fx + (R.x - cam.fx) * s + cam.px * k, y: cam.fy + (R.y - cam.fy) * s + cam.py * k, w: R.w * s, h: R.h * s };
};
const sub = (R, [x, y, w, h]) => ({ x: R.x + (x / PHOTO.w) * R.w, y: R.y + (y / PHOTO.h) * R.h, w: (w / PHOTO.w) * R.w, h: (h / PHOTO.h) * R.h });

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
    const w = W * 1.75, h = (w * PRISON.h) / PRISON.w;
    return { x: W * 0.5 - PRISON.manX * w, y: H - h * 0.97, w, h };
  }
  const h = H * 0.94, w = (h * PRISON.w) / PRISON.h;
  return { x: W * 0.665 - PRISON.manX * w, y: H - h, w, h };
}

export function createStory(host, urls) {
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
  if (!gl) return null;
  gl.getExtension('OES_standard_derivatives');                                // clean, one-pixel edges (fwidth)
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
  ['tRoom', 'tMan', 'tBars', 'tPrF', 'tPh', 'tPhF', 'tWc', 'tWcM', 'uRes', 'uRoom', 'uBarsR', 'uMan', 'uManB', 'uPh', 'uWc', 'uClip', 'uRad',
    'uMode', 'uFlood', 'uBars', 'uRecede', 'uMorph', 'uSkin', 'uGhost', 'uScene', 'uOut', 'uHand', 'uOliveOn', 'uPrFS', 'uPhFS']
    .forEach((k) => { U[k] = gl.getUniformLocation(prog, k); });

  const texture = (unit, name) => {
    const t = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.uniform1i(U[name], unit);
    return t;
  };
  const image = (url) => new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = url;
  });
  /* pictures and fields: uploaded once, as they are */
  const load = (url, unit, name, size) => image(url).then((img) => {
    texture(unit, name);
    if (size) {                                                                // a field: read texel by texel (see fieldPr)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
      gl.uniform2f(U[size], img.naturalWidth, img.naturalHeight);
    }
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);            // the fields are data, not colour
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
  });
  /* a picture with its own transparency (him), mipmapped so it stays smooth when drawn small */
  const picture = (url, unit, name) => image(url).then((img) => {
    texture(unit, name);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.BROWSER_DEFAULT_WEBGL);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.uniform4f(U.uManB, MANBOX[0], MANBOX[1], MANBOX[2], MANBOX[3]);
  });
  /* vectors (SVG): drawn at the size they appear on screen, again whenever they grow past it, so their
     edges stay sharp at any width and zoom */
  const vectors = [];
  const vector = (url, unit, name) => image(url).then((img) => {
    const v = { img, unit, t: texture(unit, name), w: 0, ratio: img.naturalHeight / img.naturalWidth || 1 };
    vectors.push(v);
    return v;
  });
  const paint = (v, px) => {
    if (!v) return;                                                             // not loaded yet
    const w = Math.min(4096, Math.ceil(px / 256) * 256);
    if (w <= v.w) return;
    v.w = w;
    const c = document.createElement('canvas');
    c.width = w; c.height = Math.max(1, Math.round(w * v.ratio));
    c.getContext('2d').drawImage(v.img, 0, 0, c.width, c.height);
    gl.activeTexture(gl.TEXTURE0 + v.unit);
    gl.bindTexture(gl.TEXTURE_2D, v.t);
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.BROWSER_DEFAULT_WEBGL);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
  };
  const V = {};
  const ready = Promise.all([
    load(urls.room, 0, 'tRoom'), load(urls.prisonField, 3, 'tPrF', 'uPrFS'), load(urls.photo, 4, 'tPh'), load(urls.photoField, 5, 'tPhF', 'uPhFS'),
    picture(urls.man, 1, 'tMan'), vector(urls.bars, 2, 'tBars').then((v) => { V.bars = v; }),
    load(urls.hug, 6, 'tWc'), load(urls.hugMasks, 7, 'tWcM'),
  ]);

  let W = 1, H = 1, dpr = 1;
  const size = () => {
    const r = host.getBoundingClientRect();
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = Math.max(1, Math.round(r.width * dpr)); H = Math.max(1, Math.round(r.height * dpr));
    canvas.width = W; canvas.height = H;
    gl.viewport(0, 0, W, H);
  };
  size();

  /* s: { prison, photo, clip: rects in CSS px; cam1, cam3: { zoom, px, py } for the drawing and the photograph;
     rad, mode, flood, bars, recede, morph, skin, ghost, scene, out, hand, oliveOn } */
  const frame = (s) => {
    const r4 = (k, R) => gl.uniform4f(U[k], R.x * dpr, R.y * dpr, R.w * dpr, R.h * dpr);
    gl.uniform2f(U.uRes, W, H);
    const P = s.prison, c1 = { ...s.cam1, fx: P.x + PRISON.manX * P.w, fy: P.y + PRISON.manY * P.h };
    /* while the blue spreads it climbs the bars and runs over the floor: its field rides on his plane, so the
       room and the bars come to his depth as it does, and its tongues stay on the bars the camera moves */
    const f = Math.min(1, Math.max(0, s.flood / 0.08)), j = f * f * (3 - 2 * f);
    const man = plane(P, 1, c1), bars = plane(P, 0.62 + 0.38 * j, c1);
    r4('uRoom', plane(P, 0.3 + 0.7 * j, c1)); r4('uBarsR', bars); r4('uMan', man);
    const Ph = s.photo, pairBox = sub(Ph, PAIR), c3 = { ...s.cam3, fx: pairBox.x + pairBox.w / 2, fy: pairBox.y + pairBox.h };
    r4('uPh', plane(Ph, 0.8, c3)); r4('uWc', plane(sub(Ph, WC), 0.8, c3)); r4('uClip', s.clip);   // on the photograph's plane: they stay on it
    if (s.mode < 0.5) paint(V.bars, bars.w * dpr);
    gl.uniform1f(U.uRad, s.rad * dpr);
    ['mode', 'flood', 'bars', 'recede', 'morph', 'skin', 'ghost', 'scene', 'out', 'hand', 'oliveOn'].forEach((k) => {
      gl.uniform1f(U[`u${k[0].toUpperCase()}${k.slice(1)}`], s[k]);
    });
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
  return { frame, size, ready };
}
