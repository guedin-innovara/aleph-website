/* Option 3, hero variant "Abrazo" (/opcion-3/hero-3d/): the photo of the home's hero, a father who
   kneels to hold his young son in a stone courtyard at golden hour, modelled in 3D (three.js) and
   rendered as illoca's desk scene is: flat two-tone, paper where the low sun falls, brand blue in the
   shade, the two figures in navy. Behind them a wall of stone courses, cypresses over it and an olive
   tree; the low sun throws the shadow of the embrace onto the wall. The scene first appears as navy
   pen lines that draw themselves, then fills in.
   Loaded only on that page (dynamic import from src/trace.js), so no other page pays for three.js.

   createHug(host) puts a canvas in host and returns { frame(R, q), size(W, H), intro(), still(),
   camera }, or null without WebGL. frame() draws the scene so that it fills the rectangle R of the
   W×H stage (the window the page clips open), with the camera at q (0: the whole courtyard, 1: the two
   of them, close, from the side). */
import * as THREE from 'three';

/* Colours are written as they should appear: no colour management, no tone mapping */
THREE.ColorManagement.enabled = false;
const PAPER = [0.984, 0.98, 0.969];
const BLUE = [0.216, 0.357, 0.514];
const NAVY = [0.051, 0.129, 0.282];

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
  const WZ = -4, WH = 4.0;
  add(box(18, WH, 0.6), M.paper, 0, WH / 2, WZ);
  const course = [];
  for (let y = 0.45, i = 0; y < WH; y += 0.45, i++) {
    course.push(-9, y, WZ + 0.302, 9, y, WZ + 0.302);
    for (let x = -9 + (i % 2) * 0.55; x < 9; x += 1.1) course.push(x, y - 0.45, WZ + 0.302, x, y, WZ + 0.302);
  }
  joints(course);
  for (let x = -8.6; x < 9; x += 1.2) add(box(0.6, 0.45, 0.6), M.paper, x, WH + 0.22, WZ);

  /* ---- cypresses over the wall, an olive tree in the courtyard ---- */
  [[-1.6, 6.4, -5.6], [-0.4, 7.2, -6.2], [0.9, 6, -5.4], [3.6, 6.8, -6], [5.2, 5.8, -5.5]].forEach(([x, h, z]) => {
    const t = add(new THREE.SphereGeometry(1, 10, 9), M.blue, x, h / 2 + 0.6, z);
    t.scale.set(0.5, h / 2, 0.5);
  });
  limb([3.4, 0, -2.2], [3.2, 1.1, -2.1], 0.14);                                // the olive: trunk and limbs
  limb([3.2, 1.1, -2.1], [3.8, 2.0, -2.3], 0.1);
  limb([3.2, 1.1, -2.1], [2.6, 2.1, -1.8], 0.09);
  [[3.9, 2.4, -2.4, 0.75], [2.6, 2.5, -1.8, 0.7], [3.2, 2.9, -2.2, 0.8], [4.3, 2.0, -1.8, 0.5], [2.2, 2.1, -1.3, 0.45]].forEach(([x, y, z, r]) => {
    const c = add(new THREE.IcosahedronGeometry(r, 1), M.blue, x, y, z);
    c.scale.set(1.15, 0.7, 1);
  });

  /* ---- the father and the boy, in profile against the wall (the pose of the final photograph) ----
     Built in the pair's own frame: x runs from the boy (left) to the father (right), z toward us.
     Every piece is navy and flat: what matters is the outline, which the photo replaces at the end. */
  const pair = new THREE.Group();
  pair.position.set(0, 0, -0.6);
  scene.add(pair);
  const P = (geo, p, s = [1, 1, 1], r = [0, 0, 0]) => {
    const o = add(geo, M.figure, ...p, r, pair);
    o.scale.set(...s);
    return o;
  };
  const blob = (p, s, r) => P(new THREE.SphereGeometry(1, 20, 14), p, s, r);
  /* a tapered limb from a (radius ra) to b (radius rb), rounded at both ends; flat = its depth in x */
  const seg = (a, b, ra, rb, flat = 1) => {
    const A = V(a), B = V(b);
    const o = P(new THREE.CylinderGeometry(rb, ra, A.distanceTo(B), 18), [0, 0, 0]);
    o.position.copy(A).add(B).multiplyScalar(0.5);
    o.quaternion.setFromUnitVectors(V([0, 1, 0]), B.clone().sub(A).normalize());
    o.scale.set(flat, 1, 1);
    blob(a, [ra * flat, ra, ra]);
    blob(b, [rb * flat, rb, rb]);
    return o;
  };

  /* the father: kneeling on his right knee (the far leg), his left knee up, facing the boy */
  blob([0.12, 0.56, 0], [0.14, 0.12, 0.19]);                                     // hips
  seg([0.08, 0.55, 0.1], [-0.32, 0.52, 0.12], 0.095, 0.066);                       // left thigh, forward
  seg([-0.32, 0.52, 0.12], [-0.3, 0.1, 0.12], 0.062, 0.046);                       // left shin, down
  blob([-0.37, 0.05, 0.12], [0.15, 0.05, 0.058]);                                 // left shoe, flat
  seg([0.14, 0.55, -0.1], [0.08, 0.08, -0.1], 0.095, 0.066);                       // right thigh, to the knee on the stone
  seg([0.08, 0.08, -0.1], [0.5, 0.1, -0.1], 0.062, 0.046);                         // right shin, back along the ground
  blob([0.57, 0.1, -0.1], [0.14, 0.05, 0.056], [0, 0, 1.1]);                       // right shoe, toes tucked
  seg([0.1, 0.62, 0], [0.0, 1.04, 0], 0.2, 0.215, 0.66);                          // the jacket
  blob([0.1, 0.66, 0], [0.14, 0.08, 0.21]);                                       // its hem
  blob([0.02, 1.05, 0.17], [0.1, 0.09, 0.1]);                                     // shoulders
  blob([0.02, 1.05, -0.17], [0.1, 0.09, 0.1]);
  seg([0.0, 1.08, 0], [0.0, 1.22, 0], 0.06, 0.055);                              // neck
  blob([0.0, 1.32, 0], [0.105, 0.122, 0.096], [0, 0, 0.3]);                        // head, bowed toward the boy
  blob([0.06, 1.35, 0], [0.09, 0.095, 0.1]);                                      // hair, at the back
  blob([-0.105, 1.3, 0], [0.032, 0.024, 0.02], [0, 0, -0.6]);                     // nose
  blob([-0.05, 1.23, 0], [0.07, 0.058, 0.08], [0, 0, 0.5]);                        // beard
  P(new THREE.SphereGeometry(0.128, 18, 6, 0, Math.PI * 2, 0, Math.PI * 0.28), [0.0, 1.32, 0], [1, 1, 1], [0, 0, -0.45]); // kippah, on the crown
  seg([0.03, 1.04, 0.2], [-0.22, 0.88, 0.24], 0.065, 0.052);                      // his near arm, around the boy
  seg([-0.22, 0.88, 0.24], [-0.44, 0.95, 0.12], 0.05, 0.036);
  blob([-0.485, 0.97, 0.08], [0.02, 0.08, 0.05], [0.3, 0, 0.15]);                    // his hand, open on the boy's back
  seg([0.03, 1.04, -0.2], [-0.2, 0.82, -0.24], 0.065, 0.052);                     // his far arm
  seg([-0.2, 0.82, -0.24], [-0.44, 0.8, -0.1], 0.05, 0.036);
  blob([-0.49, 0.82, -0.06], [0.02, 0.075, 0.05]);

  /* the boy: standing, a little on his toes, his arms around his father's neck, his cheek on his shoulder */
  blob([-0.41, 0.035, 0.07], [0.075, 0.032, 0.035], [0, 0, 0.15]);                // shoes
  blob([-0.41, 0.035, -0.07], [0.075, 0.032, 0.035], [0, 0, 0.15]);
  seg([-0.46, 0.6, 0.07], [-0.44, 0.33, 0.07], 0.058, 0.046);                     // legs
  seg([-0.44, 0.33, 0.07], [-0.45, 0.08, 0.07], 0.046, 0.036);
  seg([-0.46, 0.6, -0.07], [-0.45, 0.33, -0.07], 0.058, 0.046);
  seg([-0.45, 0.33, -0.07], [-0.46, 0.08, -0.07], 0.046, 0.036);
  blob([-0.46, 0.63, 0], [0.1, 0.09, 0.135]);                                     // hips
  seg([-0.46, 0.66, 0], [-0.36, 0.94, 0], 0.15, 0.14, 0.78);                      // the chunky sweater
  blob([-0.36, 0.93, 0.12], [0.07, 0.065, 0.07]);                                 // shoulders
  blob([-0.36, 0.93, -0.12], [0.07, 0.065, 0.07]);
  seg([-0.34, 0.97, 0], [-0.3, 1.02, 0.04], 0.045, 0.042);                        // neck, leaning in
  blob([-0.25, 1.09, 0.08], [0.098, 0.105, 0.09], [0, 0, -0.35]);                 // head, on his father's shoulder
  blob([-0.155, 1.085, 0.08], [0.02, 0.018, 0.016]);                              // nose
  [[-0.31, 1.16, 0.06], [-0.27, 1.19, 0.11], [-0.22, 1.2, 0.05], [-0.34, 1.1, 0.09], [-0.32, 1.04, 0.04], [-0.29, 1.15, -0.01]]
    .forEach((p) => blob(p, [0.045, 0.045, 0.045]));                              // curls
  P(new THREE.SphereGeometry(0.112, 16, 6, 0, Math.PI * 2, 0, Math.PI * 0.26), [-0.25, 1.09, 0.08], [1, 1, 1], [0, 0, 0.55]); // kippah, on the crown
  seg([-0.36, 0.93, 0.13], [-0.1, 1.1, 0.21], 0.055, 0.047);                      // arms, over his father's shoulders
  seg([-0.1, 1.1, 0.21], [0.07, 1.16, 0.08], 0.047, 0.034);
  seg([-0.36, 0.93, -0.13], [-0.1, 1.1, -0.21], 0.055, 0.047);
  seg([-0.1, 1.1, -0.21], [0.07, 1.16, -0.08], 0.047, 0.034);


  /* ---- the camera: from the whole courtyard to the two of them, from the side ---- */
  const camera = new THREE.PerspectiveCamera(32, 1, 0.05, 60);
  const from = { pos: V([-0.6, 1.7, 6.4]), look: V([-0.1, 1.15, -1.9]) };
  const to = { pos: V([0.0, 0.8, 4.3]), look: V([0.0, 0.74, -0.6]) };           // the photograph's camera: square to the wall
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
    camera.fov = 2 * Math.atan(Math.tan(((32 - 6 * q) * Math.PI) / 360) * tall) * 180 / Math.PI;
    /* the frame R of the stage shows the whole composition: the stage is a window onto it */
    camera.aspect = R.w / R.h;
    camera.setViewOffset(R.w, R.h, -R.x, -R.y, W, H);
    camera.updateProjectionMatrix();
    /* a low sun in front and to the right (behind the camera) throws the embrace onto the wall; it sinks as you scroll */
    sun.position.set(2.6 - 0.6 * q, 1.7 - 0.45 * q, 7);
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
    if (last) draw(...last);
  };

  return { frame: draw, size, intro: () => intro(performance.now()), still, camera };
}
