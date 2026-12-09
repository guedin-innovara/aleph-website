/* Option 3, hero variant "Abrazo" (/opcion-3/hero-3d/): the photo of the home's hero, a father who
   kneels to hold his young son in a stone courtyard at golden hour, modelled in 3D (three.js) and
   rendered as illoca's desk scene is: flat two-tone, paper where the low sun falls, brand blue in the
   shade, the father and the boy a flat vector illustration in the brand's blues. Behind them a wall of stone courses, cypresses over it and an olive
   tree; the low sun throws the shadow of the embrace onto the wall. The scene first appears as navy
   pen lines that draw themselves, then fills in.
   Loaded only on that page (dynamic import from src/trace.js), so no other page pays for three.js.

   createHug(host) puts a canvas in host and returns { frame(R, q), size(W, H), intro(), still(),
   camera }, or null without WebGL. frame() draws the scene so that it fills the rectangle R of the
   W×H stage (the window the page clips open), with the camera at q (0: the whole courtyard, 1: the two
   of them, close, from the side). */
import * as THREE from 'three';
import pairUrl from './hug-pair.svg?url';
import outline from './hug-pair-outline.js';

/* Colours are written as they should appear: no colour management, no tone mapping */
THREE.ColorManagement.enabled = false;
const PAPER = [0.984, 0.98, 0.969];
const BLUE = [0.216, 0.357, 0.514];
const NAVY = [0.051, 0.129, 0.282];

/* the photograph shown at the end (public/img/hero-hug-photo.jpg) and how object-fit: cover places it in
   the stage R: its crop (object-position, the pair kept in view on narrow screens), and the camera that
   sees exactly that crop: a vertical field of view and a sideways lens shift in pixels */
export const PHOTO = { w: 1717, h: 916, pairX: 1160 / 1717, fov: 30 };
export function photoFit(R) {
  const T = Math.tan((PHOTO.fov * Math.PI) / 360), pa = PHOTO.w / PHOTO.h, a = R.w / R.h;
  const s = Math.max(R.w / PHOTO.w, R.h / PHOTO.h), fw = PHOTO.w * s, fh = PHOTO.h * s;
  const wide = Math.min(1, Math.max(0, (a - 0.8) / 0.7));
  const centred = fw > R.w ? Math.min(1, Math.max(0, (PHOTO.pairX * fw - R.w / 2) / (fw - R.w))) : 0.5;
  const pos = centred + (0.5 - centred) * wide;
  return {
    pos,                                                                         // object-position x, 0..1
    dx: (fw - R.w) * (pos - 0.5),
    fov: a <= pa ? 2 * Math.atan(T) : 2 * Math.atan((T * pa) / a),
    fh,
  };
}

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
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.setClearColor(new THREE.Color(...PAPER), 1);

  const scene = new THREE.Scene();

  /* Two-tone light: the ambient light alone gives blue on paper (the shade); ambient + sun gives paper.
     The toon ramp has two steps, so every face is one tone or the other, and shadows fall in blue. */
  const amb = BLUE.map((c, i) => c / PAPER[i]);
  const ambient = new THREE.AmbientLight(new THREE.Color(...amb), Math.PI);
  const sun = new THREE.DirectionalLight(new THREE.Color(...amb.map((a) => 1 - a)), Math.PI);
  sun.castShadow = true;
  sun.shadow.mapSize.set(4096, 4096);
  Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 0.5, far: 30 });
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.03;
  scene.add(ambient, sun, sun.target);
  sun.target.position.set(0, 0.5, -1);

  const ramp = new THREE.DataTexture(new Uint8Array([0, 255]), 2, 1, THREE.RedFormat);
  ramp.minFilter = ramp.magFilter = THREE.NearestFilter;
  ramp.needsUpdate = true;
  const mat = (rgb) => new THREE.MeshToonMaterial({ color: new THREE.Color(...rgb), gradientMap: ramp, transparent: true, opacity: 0 });
  const M = {
    paper: mat(PAPER),
    figure: new THREE.MeshBasicMaterial({ color: new THREE.Color(...NAVY), transparent: true, opacity: 0 }),   // the two of them: a flat navy silhouette
    blue: mat(BLUE),                                                               // blue in the light, navy in the shade
  };
  const ink = new THREE.LineDashedMaterial({ color: new THREE.Color(...NAVY), dashSize: 0, gapSize: 1e3, transparent: true, opacity: 1 });

  const add = (geo, m, x, y, z, r = [0, 0, 0], parent = scene) => {
    const o = new THREE.Mesh(geo, m);
    o.position.set(x, y, z);
    o.rotation.set(...r);
    o.castShadow = o.receiveShadow = true;
    parent.add(o);
    const e = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 28), ink);
    e.computeLineDistances();
    o.add(e);
    return o;
  };
  /* joints (paving, stone courses): pen lines only, one geometry */
  const joints = (pts) => {
    const g = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    const l = new THREE.LineSegments(g, ink);
    l.computeLineDistances();
    scene.add(l);
  };
  const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  const V = (a) => new THREE.Vector3(...a);
  /* a limb: a capsule from a to b */
  const limb = (a, b, r, m = M.figure) => {
    const A = V(a), B = V(b);
    const o = add(new THREE.CapsuleGeometry(r, Math.max(0.001, A.distanceTo(B)), 4, 10), m, 0, 0, 0);
    o.position.copy(A).add(B).multiplyScalar(0.5);
    o.quaternion.setFromUnitVectors(V([0, 1, 0]), B.clone().sub(A).normalize());
    return o;
  };

  /* ---- the courtyard: paving, a wall of stone courses with merlons ---- */
  add(box(22, 0.1, 18), M.paper, 0, -0.05, 0);
  const pave = [];
  for (let x = -7; x <= 7; x += 1.1) pave.push(x, 0.002, -3.9, x + 0.35, 0.002, 7);
  for (let z = -3.5, i = 0; z < 7; z += 0.75, i++) pave.push(-8, 0.002, z, 8, 0.002, z);
  joints(pave);
  const WZ = -2.05, WH = 4.0;                                                   // its face 1.15 m behind the pair, as in the photograph
  add(box(18, WH, 0.6), M.paper, 0, WH / 2, WZ);
  const course = [];
  for (let y = 0.35, i = 0; y < WH; y += 0.35, i++) {                          // courses of the photograph's size
    course.push(-9, y, WZ + 0.302, 9, y, WZ + 0.302);
    for (let x = -9 + (i % 2) * 0.45 + (i % 3) * 0.17; x < 9; x += 0.9) course.push(x, y - 0.35, WZ + 0.302, x, y, WZ + 0.302);
  }
  joints(course);
  for (let x = -8.6; x < 9; x += 1.2) add(box(0.6, 0.45, 0.6), M.paper, x, WH + 0.22, WZ);

  /* ---- cypresses over the wall, an olive tree in the courtyard ---- */
  [[-1.6, 6.4, -5.6], [-0.4, 7.2, -6.2], [0.9, 6, -5.4], [3.6, 6.8, -6], [5.2, 5.8, -5.5]].forEach(([x, h, z]) => {
    const t = add(new THREE.SphereGeometry(1, 10, 9), M.blue, x, h / 2 + 0.6, z);
    t.scale.set(0.5, h / 2, 0.5);
  });
  limb([2.15, 0, -1.4], [2.05, 1.7, -1.35], 0.12);                             // the olive, close to the wall on the right: a tall trunk, a light crown
  limb([2.05, 1.7, -1.35], [2.6, 2.9, -1.45], 0.08);
  limb([2.05, 1.7, -1.35], [1.4, 2.8, -1.2], 0.07);
  limb([1.4, 2.8, -1.2], [0.9, 2.55, -1.1], 0.04);
  [[2.7, 3.1, -1.5, 0.5], [1.5, 3.0, -1.2, 0.45], [2.1, 3.4, -1.4, 0.5], [3.1, 2.7, -1.3, 0.35], [0.95, 2.6, -1.0, 0.28], [1.95, 2.7, -1.2, 0.3], [2.6, 2.45, -1.3, 0.25]].forEach(([x, y, z, r]) => {
    const c = add(new THREE.IcosahedronGeometry(r, 1), M.blue, x, y, z);
    c.scale.set(1.2, 0.65, 1);
  });

  /* ---- the father and the boy: a flat vector illustration (src/hug-pair.svg) drawn over the people of the
     final photograph, stood upright where they kneel, square to that photograph's camera, so that at the
     end of the scroll it lies exactly on them. Its pixels are the photograph's: 3.26 mm a pixel at their
     depth, the crop's corner at (972, 291) of 1717 x 916. The low sun throws it onto the wall. ---- */
  const K = 0.003259, CW = 373, CH = 493;
  const px = (x, y) => [-0.875 + (972 + x - 858.5) * K, 1 + (458 - 291 - y) * K];
  const art = document.createElement('canvas');
  art.width = 1024; art.height = Math.round((1024 * CH) / CW);
  const tex = new THREE.CanvasTexture(art);
  tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const card = new THREE.Mesh(
    new THREE.PlaneGeometry(CW * K, CH * K),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0, alphaTest: 0.02, shadowSide: THREE.DoubleSide }),
  );
  const [cx, cy] = px(CW / 2, CH / 2);
  card.position.set(cx, cy, -0.6);
  card.castShadow = true;
  card.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: 0.5 });
  card.visible = false;                                                         // until the drawing has loaded
  scene.add(card);
  const img = new Image();
  img.onload = () => {
    art.getContext('2d').drawImage(img, 0, 0, art.width, art.height);
    tex.needsUpdate = true;
    card.visible = true;
    if (last) draw(...last);
  };
  img.src = pairUrl;
  /* its outline, for the pen in the intro */
  const rim = [];
  for (let i = 0; i < outline.length; i += 2) rim.push(...px(outline[i], outline[i + 1]), -0.599);
  const pen = new THREE.Line(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(rim, 3)), ink);
  pen.computeLineDistances();
  scene.add(pen);

  /* ---- the camera: from the whole courtyard to the two of them, from the side ---- */
  const camera = new THREE.PerspectiveCamera(32, 1, 0.05, 60);
  const from = { pos: V([-0.6, 1.7, 6.4]), look: V([-0.1, 1.15, -1.9]) };
  /* the photograph's camera: 1 m up, level, square to the wall, a long lens (30° tall), the pair in its
     right third (centre at x 1160 of 1717) and their feet at y 766 of 916: 5.57 m from them */
  const to = { pos: V([-0.875, 1.0, 4.97]), look: V([-0.875, 1.0, -10]) };
  const look = new THREE.Vector3(), start = new THREE.Vector3(), aim = new THREE.Vector3();
  let W = 1, H = 1, last = null;

  const size = (w, h) => {
    W = Math.max(1, w); H = Math.max(1, h);
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
    renderer.setSize(W, H, false);
    if (last) draw(...last);
  };

  function draw(R, q) {
    last = [R, q];
    /* wide screens open with the pair in the right third, beside the words; tall ones, centred under them */
    const wide = Math.min(1, Math.max(0, (R.w / R.h - 0.8) / 0.7));
    start.copy(from.pos).x += -1.1 * wide;
    aim.copy(from.look).x += -1.25 * wide;
    aim.y += 1.1 * (1 - wide);                                                // tall: the pair low, under the words
    camera.position.lerpVectors(start, to.pos, q);
    look.lerpVectors(aim, to.look, q);
    camera.lookAt(look);
    /* a frame narrower than 4:3 (a phone) widens the view upward rather than cropping the sides away */
    const tall = Math.pow(Math.max(1, (4 / 3) / (R.w / R.h)), 0.6);
    const fov0 = 2 * Math.atan(Math.tan((32 * Math.PI) / 360) * tall);
    /* at the end, the photograph as object-fit: cover shows it, with its crop (photoFit) as a lens shift */
    const fit = photoFit(R);
    camera.fov = (fov0 + (fit.fov - fov0) * q) * 180 / Math.PI;
    camera.aspect = R.w / R.h;
    camera.setViewOffset(R.w, R.h, -R.x + fit.dx * q, -R.y, W, H);
    camera.updateProjectionMatrix();
    /* a low sun in front and to the right (behind the camera) throws the embrace onto the wall, where the
       photograph has it; it sinks as you scroll */
    sun.position.set(2.6 + 5.2 * q, 1.7 + 1.0 * q, 7 + q);
    renderer.render(scene, camera);
  }

  /* intro: the pen lines draw themselves (dashes that grow), then the tones fill in */
  const total = 24;                                                             // longer than any outline: each one draws from its first edge
  const intro = (now0) => {
    const step = (now) => {
      const t = (now - now0) / 1000;
      const d = Math.min(1, t / 1.5);
      ink.dashSize = d >= 1 ? 1e4 : (1 - Math.pow(1 - d, 3)) * total;
      ink.gapSize = d >= 1 ? 0 : 1e4;
      const reveal = Math.min(1, Math.max(0, (t - 1.1) / 0.7));
      Object.values(M).forEach((m) => { m.opacity = reveal; });
      card.material.opacity = reveal;
      ink.opacity = 1 - 0.65 * reveal;
      if (last) draw(...last);
      if (reveal < 1) requestAnimationFrame(step);
      else Object.values(M).forEach((m) => { m.transparent = false; m.needsUpdate = true; });
    };
    requestAnimationFrame(step);
  };
  const still = () => {                                                         // reduced motion: drawn and filled at once
    ink.dashSize = 1e4; ink.gapSize = 0; ink.opacity = 0.35;
    Object.values(M).forEach((m) => { m.opacity = 1; m.transparent = false; m.needsUpdate = true; });
    card.material.opacity = 1;
    if (last) draw(...last);
  };

  return { frame: draw, size, intro: () => intro(performance.now()), still, camera };
}
