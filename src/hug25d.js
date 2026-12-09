/* Option 3, hero variant "Abrazo" (/opcion-3/hero-3d/): the hero's photograph in depth.
   A photograph (made for this page) of a father kneeling to hold his son against a stone wall at
   golden hour, split in two layers: the background (wall and paving, with the pair's shadow) and the
   pair, cut out. Each layer is projected, from the camera that took the photograph, onto simple
   geometry: the wall and the floor for the background, an upright plane at their feet for the pair.
   Seen from that camera it is the photograph exactly; seen from anywhere near it, the pair moves
   against the wall as real depth would. Over it, the drawing of Option 3 (src/trace.js): pen lines
   (a difference of Gaussians) and flat tones, paper, brand blue and navy, which give way to the
   photograph as the camera arrives.
   Loaded only on that page (dynamic import from src/trace.js), so no other page pays for three.js.

   createHug(host) puts a canvas in host and returns { frame(R, q), size(W, H), intro(), still(),
   camera }, or null without WebGL. frame() fills the W×H stage like object-fit: cover, with the
   camera at q (0: back and to the side, drawn; 1: the photograph's own camera, the photograph). */
import * as THREE from 'three';

THREE.ColorManagement.enabled = false;
const BASE = import.meta.env.BASE_URL;
const PW = 1717, PH = 916;                                                      // the photograph, in pixels
const FOV = 30;                                                                 // its vertical field of view (a long lens)
const T = Math.tan((FOV * Math.PI) / 360);
const EYE = 1.0;                                                                // its camera: 1 m up, level, facing the wall
const ndc = (py) => 1 - (2 * py) / PH;
const WALL = EYE / (-ndc(712) * T);                                             // the foot of the wall is at y 712 in the photograph
const FEET = EYE / (-ndc(766) * T);                                             // their feet, at y 766
const PAIR_X = 1160 / PW;                                                       // the centre of the pair, across the photograph

const VS = `varying vec3 vWorld;
  void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vWorld = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
const FS = `precision highp float;
  uniform sampler2D uTex; uniform mat4 uVP; uniform vec2 uTexel, uRes; uniform float uDraw, uFill, uReal, uCut, uDpr, uDetail;
  varying vec3 vWorld;
  const vec3 PAPER = vec3(0.984, 0.980, 0.969);
  const vec3 NAVY = vec3(0.051, 0.129, 0.282);
  const vec3 BLUE = vec3(0.216, 0.357, 0.514);
  float lum(vec2 uv){ return dot(texture2D(uTex, uv).rgb, vec3(0.299, 0.587, 0.114)); }
  float blur(vec2 uv, vec2 r){
    float c = lum(uv) * 0.25;
    c += (lum(uv + vec2(r.x, 0.0)) + lum(uv - vec2(r.x, 0.0)) + lum(uv + vec2(0.0, r.y)) + lum(uv - vec2(0.0, r.y))) * 0.125;
    c += (lum(uv + r) + lum(uv - r) + lum(uv + vec2(r.x, -r.y)) + lum(uv + vec2(-r.x, r.y))) * 0.0625;
    return c; }
  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + 1.0), f.x), f.y); }
  void main(){
    vec4 c = uVP * vec4(vWorld, 1.0);
    vec2 uv = c.xy / c.w * 0.5 + 0.5;                                           // where this point is in the photograph
    vec2 inside = smoothstep(vec2(0.0), vec2(0.025), uv) * smoothstep(vec2(1.0), vec2(0.975), uv);
    float inPhoto = inside.x * inside.y;                                        // soft at the photograph's edges
    vec4 tex = texture2D(uTex, uv);
    float a = uCut > 0.5 ? tex.a * step(0.5, inPhoto) : 1.0;                               // the pair: its cut-out; the background: whole
    if (a < 0.02) discard;
    vec2 st = uTexel * uDetail;                                                 // the wall: its courses, not its pores; the pair: faces and hands
    float g1 = blur(uv, st), g2 = blur(uv, st * 2.6), l = blur(uv, st * 1.8);
    float edge = smoothstep(0.02 * uDetail * 0.77, 0.055 * uDetail * 0.6, g2 - g1) * inPhoto;   // the wall needs a firmer line to count                   // the pen line (a difference of Gaussians)
    vec3 tone = mix(NAVY, BLUE, smoothstep(0.2, 0.235, l));
    tone = mix(tone, PAPER, smoothstep(0.5, 0.535, l));
    tone = mix(PAPER, tone, inPhoto);                                           // past the photograph's edge: plain paper
    vec2 px = gl_FragCoord.xy / uRes;
    float nz = noise(gl_FragCoord.xy / (34.0 * uDpr));
    float drawM = smoothstep(0.0, 0.05, uDraw * 1.4 - (px.x * 0.6 + (1.0 - px.y) * 0.4) - nz * 0.22);
    float fillM = smoothstep(0.0, 0.12, uFill * 1.55 - px.y * 0.15 - (1.0 - px.y) * 0.75 - nz * 0.4);
    vec3 drawn = mix(PAPER, tone, fillM);
    drawn = mix(drawn, NAVY, edge * drawM * (1.0 - fillM * 0.7));
    float real = smoothstep(0.0, 0.08, uReal * 1.3 - (1.0 - px.x) * 0.2 - nz * 0.1);  // the photograph comes through
    vec3 col = mix(drawn, mix(PAPER, tex.rgb, inPhoto), real);
    gl_FragColor = vec4(col, uCut > 0.5 ? (real > 0.5 ? a : step(0.5, a)) : 1.0);
  }`;

export function createHug(host) {
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  } catch {
    return null;
  }
  host.appendChild(canvas);
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.setClearColor(new THREE.Color(0.984, 0.98, 0.969), 1);

  /* the photograph's camera, whose projection maps the world back into the photograph */
  const shot = new THREE.PerspectiveCamera(FOV, PW / PH, 0.05, 100);
  shot.position.set(0, EYE, 0);
  shot.lookAt(0, EYE, -1);
  shot.updateMatrixWorld();
  const VP = new THREE.Matrix4().multiplyMatrices(shot.projectionMatrix, shot.matrixWorldInverse);

  const common = { uVP: { value: VP }, uTexel: { value: new THREE.Vector2(1 / PW, 1 / PH) }, uRes: { value: new THREE.Vector2(1, 1) },
    uDraw: { value: 0 }, uFill: { value: 0 }, uReal: { value: 0 }, uDpr: { value: 1 } };
  const layer = (cut) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, transparent: !!cut, depthWrite: !cut,
    uniforms: { ...common, uTex: { value: null }, uCut: { value: cut }, uDetail: { value: cut ? 1.3 : 2.8 } } });
  const back = layer(0), front = layer(1);

  const scene = new THREE.Scene();
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(80, 40), back);          // the wall, standing on the floor
  wall.position.set(0, 20, -WALL);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 40), back);         // the paving, from the wall toward us
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, 0, -WALL + 20);
  const H = 2 * FEET * T;                                                       // the pair: a plane at their feet that fills the photograph's frame
  const pair = new THREE.Mesh(new THREE.PlaneGeometry(H * (PW / PH), H), front);
  pair.position.set(0, EYE, -FEET);
  pair.renderOrder = 1;
  scene.add(wall, floor, pair);

  const load = (url) => new Promise((ok) => new THREE.TextureLoader().load(url, (t) => {
    t.colorSpace = THREE.NoColorSpace;
    t.anisotropy = renderer.capabilities.getMaxAnisotropy();
    ok(t);
  }, undefined, () => ok(null)));
  const ready = Promise.all([load(`${BASE}img/hug/bg.jpg`), load(`${BASE}img/hug/pair.webp`)]).then(([b, p]) => {
    back.uniforms.uTex.value = b;
    front.uniforms.uTex.value = p;
    return !!(b && p);
  });

  /* the camera: from back and to the side, with a longer lens that keeps the pair the same size (a dolly
     zoom: the wall seems to come forward as we come in), to the photograph's own camera */
  const camera = new THREE.PerspectiveCamera(FOV, PW / PH, 0.05, 100);
  const from = new THREE.Vector3(-0.7, 1.1, 1.5), fromTall = new THREE.Vector3(-0.15, EYE, 5.5), to = new THREE.Vector3(0, EYE, 0), start = new THREE.Vector3();
  let W = 1, H2 = 1, last = null, live = false;

  const size = (w, h) => {
    W = Math.max(1, w); H2 = Math.max(1, h);
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(W, H2, false);
    common.uRes.value.set(W * dpr, H2 * dpr);
    common.uDpr.value = dpr;
    if (last) draw(...last);
  };

  function draw(R, q) {
    last = [R, q];
    if (!live) return;
    /* wide screens: a dolly zoom beside the words. Tall ones: further back, the drawing small and low on
       the paper under the words, until it fills the screen */
    const wide = Math.min(1, Math.max(0, (R.w / R.h - 0.8) / 0.7));
    start.copy(from).lerp(fromTall, 1 - wide);
    camera.position.lerpVectors(start, to, q);
    const dist = FEET + camera.position.z;                                      // to the pair's plane
    const keep = (2 * Math.atan((T * FEET) / dist) * 180) / Math.PI;           // the lens that keeps the pair its size
    camera.fov = keep + (FOV - keep) * (1 - wide);
    camera.lookAt(camera.position.x * (1 - q) * 0.35, camera.position.y - 0.04 * (1 - q) + 1.05 * (1 - wide) * (1 - q), -FEET);
    /* object-fit: cover over the stage, the pair kept in view on narrow screens */
    const s = Math.max(R.w / PW, R.h / PH), fw = PW * s, fh = PH * s;
    const k = Math.tan((keep * Math.PI) / 360) / Math.tan((camera.fov * Math.PI) / 360);   // how much of the frame the photograph fills
    const px = 0.5 + (PAIR_X - 0.5) * k;
    const centred = fw > R.w ? Math.min(1, Math.max(0, (px * fw - R.w / 2) / (fw - R.w))) : 0.5;
    const ox = (fw - R.w) * (centred + (0.5 - centred) * wide), oy = (fh - R.h) * 0.5;
    camera.aspect = PW / PH;
    camera.setViewOffset(fw, fh, ox, oy, R.w, R.h);
    camera.updateProjectionMatrix();
    common.uReal.value = Math.min(1, Math.max(0, (q - 0.72) / 0.28));
    renderer.render(scene, camera);
  }

  /* intro: the pen lines draw themselves, then the tones fill in */
  const intro = () => ready.then((ok) => {
    if (!ok) return;
    live = true;
    const t0 = performance.now();
    const step = (now) => {
      const t = (now - t0) / 1000;
      common.uDraw.value = Math.min(1, t / 1.6);
      common.uFill.value = Math.min(1, Math.max(0, (t - 0.9) / 1.2));
      if (last) draw(...last);
      if (t < 2.2) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
  const still = () => ready.then((ok) => {
    if (!ok) return;
    live = true;
    common.uDraw.value = common.uFill.value = 1;
    if (last) draw(...last);
  });

  return { frame: draw, size, intro, still, camera, ready };
}
