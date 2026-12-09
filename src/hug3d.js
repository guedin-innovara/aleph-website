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
  const ball = (r, m, p, s = [1, 1, 1]) => {
    const o = add(new THREE.SphereGeometry(r, 18, 12), m, ...p);
    o.scale.set(...s);
    return o;
  };
  const kippah = (r, p, tilt) => add(new THREE.SphereGeometry(r, 16, 6, 0, Math.PI * 2, 0, Math.PI * 0.32), M.figure, ...p, tilt);

  /* ---- the courtyard: paving, a wall of stone courses with merlons ---- */
  add(box(22, 0.1, 18), M.paper, 0, -0.05, 0);
  const pave = [];
  for (let x = -7; x <= 7; x += 1.1) pave.push(x, 0.002, -3.9, x + 0.35, 0.002, 7);
  for (let z = -3.5, i = 0; z < 7; z += 0.75, i++) pave.push(-8, 0.002, z, 8, 0.002, z);
  joints(pave);
  const WZ = -4, WH = 3.1;
  add(box(18, WH, 0.6), M.paper, 0, WH / 2, WZ);
  const course = [];
  for (let y = 0.45, i = 0; y < WH; y += 0.45, i++) {
    course.push(-9, y, WZ + 0.302, 9, y, WZ + 0.302);
    for (let x = -9 + (i % 2) * 0.55; x < 9; x += 1.1) course.push(x, y - 0.45, WZ + 0.302, x, y, WZ + 0.302);
  }
  joints(course);
  for (let x = -8.6; x < 9; x += 1.2) add(box(0.6, 0.45, 0.6), M.paper, x, WH + 0.22, WZ);

  /* ---- cypresses over the wall, an olive tree in the courtyard ---- */
  [[-1.6, 5.6, -5.6], [-0.4, 6.4, -6.2], [0.9, 5.2, -5.4], [3.6, 6, -6], [5.2, 5, -5.5]].forEach(([x, h, z]) => {
    const t = add(new THREE.SphereGeometry(1, 10, 9), M.blue, x, h / 2 + 0.6, z);
    t.scale.set(0.5, h / 2, 0.5);
  });
  limb([-3.4, 0, -2.2], [-3.2, 1.1, -2.1], 0.14);                                // the olive: trunk and limbs
  limb([-3.2, 1.1, -2.1], [-3.8, 2.0, -2.3], 0.1);
  limb([-3.2, 1.1, -2.1], [-2.6, 2.1, -1.8], 0.09);
  [[-3.9, 2.4, -2.4, 0.75], [-2.6, 2.5, -1.8, 0.7], [-3.2, 2.9, -2.2, 0.8], [-4.3, 2.0, -1.8, 0.5], [-2.2, 2.1, -1.3, 0.45]].forEach(([x, y, z, r]) => {
    const c = add(new THREE.IcosahedronGeometry(r, 1), M.blue, x, y, z);
    c.scale.set(1.15, 0.7, 1);
  });

  /* ---- the father and the boy, built facing the wall, then turned to show us their profile ---- */
  const n0 = scene.children.length;
  /* the father, kneeling on his right knee */
  limb([-0.13, 0.56, 0.05], [-0.15, 0.53, -0.36], 0.085);                         // left thigh, forward
  limb([-0.15, 0.53, -0.36], [-0.15, 0.08, -0.36], 0.07);                          // left shin, down
  add(box(0.12, 0.08, 0.27), M.figure, -0.15, 0.04, -0.42);
  limb([0.13, 0.56, 0.05], [0.15, 0.1, -0.04], 0.085);                            // right thigh, to the knee on the stone
  limb([0.15, 0.1, -0.04], [0.15, 0.08, 0.4], 0.07);                              // right shin, back along the ground
  add(box(0.12, 0.2, 0.08), M.figure, 0.15, 0.1, 0.48, [0.6, 0, 0]);
  const torso = add(new THREE.CapsuleGeometry(0.2, 0.36, 6, 14), M.figure, 0, 0.93, 0.0, [-0.18, 0, 0]);
  torso.scale.set(1.15, 1, 0.75);
  limb([0, 1.2, -0.05], [0, 1.3, -0.09], 0.055);                                  // neck
  ball(0.115, M.figure, [0.02, 1.42, -0.1], [0.92, 1.05, 1]);                     // head, turned toward the boy
  ball(0.028, M.figure, [0.03, 1.4, -0.215], [0.8, 1.2, 1.2]);                      // nose
  kippah(0.12, [0.02, 1.445, -0.1], [-0.35, 0, 0.1]);
  limb([-0.24, 1.18, 0.0], [-0.34, 1.0, -0.33], 0.058);                            // his left arm, around the boy's back
  limb([-0.34, 1.0, -0.33], [-0.04, 1.02, -0.58], 0.05);
  ball(0.055, M.figure, [0.0, 1.03, -0.6], [1.3, 1, 0.6]);
  limb([0.24, 1.18, 0.0], [0.32, 0.92, -0.32], 0.058);                             // his right arm, lower on the boy's back
  limb([0.32, 0.92, -0.32], [0.05, 0.86, -0.58], 0.05);
  ball(0.055, M.figure, [0.02, 0.87, -0.6], [1.3, 1, 0.6]);

  /* the boy, standing, his arms around his father's neck, his face over his father's left shoulder ---- */
  limb([-0.07, 0.56, -0.44], [-0.08, 0.05, -0.47], 0.055);                        // legs
  limb([0.07, 0.56, -0.44], [0.09, 0.05, -0.5], 0.055);
  add(box(0.08, 0.06, 0.17), M.figure, -0.08, 0.03, -0.44);
  add(box(0.08, 0.06, 0.17), M.figure, 0.09, 0.03, -0.47);
  const sweater = add(new THREE.CapsuleGeometry(0.135, 0.3, 6, 14), M.figure, -0.02, 0.83, -0.42, [0.22, 0, 0.12]);
  sweater.scale.set(1.1, 1, 0.8);
  limb([-0.06, 1.03, -0.36], [-0.11, 1.12, -0.3], 0.04, M.figure);                  // neck
  ball(0.1, M.figure, [-0.17, 1.22, -0.25], [0.95, 1.05, 1]);                     // head, cheek to his father's
  ball(0.022, M.figure, [-0.2, 1.2, -0.15], [0.8, 1.1, 1.2]);                       // nose
  kippah(0.1, [-0.17, 1.245, -0.27], [-0.45, 0, 0.25]);
  limb([-0.15, 1.04, -0.36], [-0.3, 1.2, -0.08], 0.045, M.figure);                 // one arm over the left shoulder
  limb([-0.3, 1.2, -0.08], [-0.06, 1.27, 0.08], 0.04, M.figure);
  limb([0.1, 1.04, -0.38], [0.26, 1.2, -0.12], 0.045, M.figure);                     // the other over the right
  limb([0.26, 1.2, -0.12], [0.05, 1.28, 0.06], 0.04, M.figure);
  const pair = new THREE.Group();
  scene.children.slice(n0).forEach((o) => pair.add(o));
  pair.rotation.y = Math.PI * 0.5;
  pair.position.set(0.25, 0, -0.6);
  scene.add(pair);

  /* ---- the camera: from the whole courtyard to the two of them, from the side ---- */
  const camera = new THREE.PerspectiveCamera(32, 1, 0.05, 60);
  const from = { pos: V([-2.7, 1.85, 4.6]), look: V([-0.45, 1.25, -1.9]) };
  const to = { pos: V([1.6, 1.0, 3.0]), look: V([-0.45, 0.92, -1.9]) };
  const look = new THREE.Vector3();
  let W = 1, H = 1, last = null;

  const size = (w, h) => {
    W = Math.max(1, w); H = Math.max(1, h);
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
    renderer.setSize(W, H, false);
    if (last) draw(...last);
  };

  function draw(R, q) {
    last = [R, q];
    camera.position.lerpVectors(from.pos, to.pos, q);
    look.lerpVectors(from.look, to.look, q);
    camera.lookAt(look);
    /* a frame narrower than 4:3 (a phone) widens the view upward rather than cropping the sides away */
    const tall = Math.pow(Math.max(1, (4 / 3) / (R.w / R.h)), 0.6);
    camera.fov = 2 * Math.atan(Math.tan(((32 - 6 * q) * Math.PI) / 360) * tall) * 180 / Math.PI;
    /* the frame R of the stage shows the whole composition: the stage is a window onto it */
    camera.aspect = R.w / R.h;
    camera.setViewOffset(R.w, R.h, -R.x, -R.y, W, H);
    camera.updateProjectionMatrix();
    /* a low sun in front and to the right throws the embrace onto the wall; it sinks as you scroll */
    const a = 1.3 - 0.08 * q;
    sun.position.set(8.8 * Math.cos(a), 1.75 - 0.25 * q, -1 + 8.8 * Math.sin(a));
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
