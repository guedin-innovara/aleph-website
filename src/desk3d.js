/* Option 3, hero variant "Mesa" (/opcion-3/hero-3d/): a kitchen table modelled in 3D (three.js) and
   rendered as illoca's desk scene is: flat two-tone, paper where the window light falls, brand blue in
   the shade, a navy figure. Someone sits writing a letter at the table, a lamp, a mug, a phone, an
   envelope and a framed family photo beside them; the window throws its cross onto the floor and the
   wall. The scene first appears as navy pen lines that draw themselves, then fills in.
   Loaded only on that page (dynamic import from src/trace.js), so no other page pays for three.js.

   createDesk(host) puts a canvas in host and returns { frame(R, W, H, q), size(W, H) }, or null
   without WebGL. frame() draws the scene so that it fills the rectangle R of a W×H stage (the window
   the page clips open), with the camera at q (0: the whole room, 1: over the writer's shoulder). */
import * as THREE from 'three';

/* Colours are written as they should appear: no colour management, no tone mapping */
THREE.ColorManagement.enabled = false;
const PAPER = [0.984, 0.98, 0.969];
const BLUE = [0.216, 0.357, 0.514];
const NAVY = [0.051, 0.129, 0.282];

export function createDesk(host) {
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
  Object.assign(sun.shadow.camera, { left: -2.8, right: 2.8, top: 2.8, bottom: -2.8, near: 0.5, far: 16 });
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.02;
  scene.add(ambient, sun, sun.target);
  sun.target.position.set(0, 0.6, 0);

  const ramp = new THREE.DataTexture(new Uint8Array([0, 255]), 2, 1, THREE.RedFormat);
  ramp.minFilter = ramp.magFilter = THREE.NearestFilter;
  ramp.needsUpdate = true;
  const mat = (rgb) => new THREE.MeshToonMaterial({ color: new THREE.Color(...rgb), gradientMap: ramp, transparent: true, opacity: 0 });
  const M = {
    paper: mat(PAPER),
    figure: mat(NAVY.map((c, i) => c / amb[i])),                                     // navy in the shade, blue in the light
    blue: mat(BLUE),                                                               // blue in the light, navy in the shade
  };
  const ink = new THREE.LineDashedMaterial({ color: new THREE.Color(...NAVY), dashSize: 0, gapSize: 1e3, transparent: true, opacity: 1 });

  const meshes = [];
  const add = (geo, m, x, y, z, r = [0, 0, 0], parent = scene) => {
    const o = new THREE.Mesh(geo, m);
    o.position.set(x, y, z);
    o.rotation.set(...r);
    o.castShadow = o.receiveShadow = true;
    parent.add(o);
    const e = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 28), ink);
    e.computeLineDistances();
    o.add(e);
    meshes.push(o);
    return o;
  };
  const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  /* a limb: a capsule from a to b */
  const limb = (a, b, r, m = M.figure) => {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b);
    const len = A.distanceTo(B);
    const o = add(new THREE.CapsuleGeometry(r, Math.max(0.001, len), 4, 10), m, 0, 0, 0);
    o.position.copy(A).add(B).multiplyScalar(0.5);
    o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize());
    return o;
  };

  /* ---- the room: floor, back wall, a side wall with a window ---- */
  add(box(8, 0.1, 8), M.paper, 0, -0.05, 0);
  add(box(8, 3.2, 0.1), M.paper, 0, 1.6, -1.7);
  const WX = -2.3, wz0 = -1.0, wz1 = 0.5, wy0 = 1.0, wy1 = 2.3;                 // the window opening
  add(box(0.1, wy0, 6), M.paper, WX, wy0 / 2, 1.3);
  add(box(0.1, 3.2 - wy1, 6), M.paper, WX, (wy1 + 3.2) / 2, 1.3);
  add(box(0.1, wy1 - wy0, wz0 + 1.7), M.paper, WX, (wy0 + wy1) / 2, (wz0 - 1.7) / 2);
  add(box(0.1, wy1 - wy0, 4.3 - wz1), M.paper, WX, (wy0 + wy1) / 2, (wz1 + 4.3) / 2);
  add(box(0.06, wy1 - wy0, 0.05), M.paper, WX, (wy0 + wy1) / 2, (wz0 + wz1) / 2);   // the cross of the frame
  add(box(0.06, 0.05, wz1 - wz0), M.paper, WX, (wy0 + wy1) / 2, (wz0 + wz1) / 2);
  add(box(0.2, 0.04, wz1 - wz0 + 0.1), M.paper, WX + 0.08, wy0, (wz0 + wz1) / 2);   // the sill
  add(box(0.5, 0.7, 0.03), M.blue, 0.9, 1.75, -1.64);                           // a calendar on the wall
  add(box(0.42, 0.06, 0.03), M.paper, 0.9, 1.98, -1.62);

  /* ---- the table ---- */
  add(box(1.5, 0.045, 0.9), M.paper, 0, 0.74, -0.15);
  [[-0.7, -0.55], [0.7, -0.55], [-0.7, 0.25], [0.7, 0.25]].forEach(([x, z]) => add(box(0.05, 0.72, 0.05), M.paper, x, 0.36, z));

  /* ---- the chair ---- */
  add(box(0.46, 0.045, 0.44), M.paper, 0, 0.45, 0.62);
  [[-0.2, 0.43], [0.2, 0.43], [-0.2, 0.82], [0.2, 0.82]].forEach(([x, z]) => add(box(0.035, 0.45, 0.035), M.paper, x, 0.225, z));
  [[-0.2], [0.2]].forEach(([x]) => add(box(0.035, 0.5, 0.035), M.paper, x, 0.72, 0.84));
  add(box(0.44, 0.07, 0.03), M.paper, 0, 0.92, 0.85);
  add(box(0.44, 0.05, 0.03), M.paper, 0, 0.7, 0.85);

  /* ---- the writer, seated, leaning over the letter ---- */
  limb([-0.1, 0.52, 0.64], [-0.1, 0.52, 0.3], 0.075);                            // thighs
  limb([0.1, 0.52, 0.64], [0.1, 0.52, 0.3], 0.075);
  limb([-0.1, 0.5, 0.28], [-0.11, 0.07, 0.24], 0.06);                            // shins
  limb([0.1, 0.5, 0.28], [0.13, 0.07, 0.2], 0.06);
  add(box(0.1, 0.06, 0.22), M.figure, -0.11, 0.03, 0.18);                        // shoes
  add(box(0.1, 0.06, 0.22), M.figure, 0.13, 0.03, 0.14, [0, -0.15, 0]);
  const torso = add(new THREE.CapsuleGeometry(0.16, 0.34, 6, 14), M.figure, 0, 0.84, 0.62, [-0.3, 0, 0]);
  torso.scale.set(1.2, 1, 0.78);
  limb([0, 1.03, 0.56], [0, 1.13, 0.5], 0.045);                                   // neck
  const head = add(new THREE.SphereGeometry(0.1, 20, 14), M.figure, 0, 1.2, 0.47);
  head.scale.set(0.95, 1.05, 1);
  add(new THREE.SphereGeometry(0.06, 14, 10), M.figure, 0, 1.3, 0.55);           // hair in a bun
  limb([0.2, 1.0, 0.6], [0.26, 0.83, 0.38], 0.05);                               // right arm, writing
  limb([0.26, 0.83, 0.38], [0.1, 0.785, 0.06], 0.043);
  add(new THREE.SphereGeometry(0.045, 12, 8), M.figure, 0.08, 0.79, 0.03);
  limb([-0.2, 1.0, 0.6], [-0.28, 0.83, 0.36], 0.05);                             // left arm, holding the page
  limb([-0.28, 0.83, 0.36], [-0.14, 0.785, 0.02], 0.043);
  add(new THREE.SphereGeometry(0.045, 12, 8), M.figure, -0.13, 0.79, 0.0);
  limb([0.07, 0.8, 0.02], [0.02, 0.77, -0.08], 0.008, M.blue);                     // the pen

  /* ---- on the table ---- */
  add(box(0.24, 0.004, 0.32), M.paper, -0.02, 0.765, -0.08, [0, 0.12, 0]);       // the letter
  add(box(0.25, 0.008, 0.13), M.paper, 0.38, 0.766, -0.2, [0, -0.3, 0]);         // its envelope
  add(box(0.08, 0.012, 0.16), M.figure, -0.4, 0.768, 0.02, [0, 0.4, 0]);         // a phone
  add(new THREE.CylinderGeometry(0.045, 0.04, 0.11, 18), M.blue, -0.5, 0.82, -0.3); // a mug
  add(new THREE.TorusGeometry(0.03, 0.009, 8, 14), M.blue, -0.455, 0.82, -0.3, [0, 0, Math.PI / 2]);
  add(box(0.16, 0.2, 0.015), M.figure, 0.55, 0.86, -0.45, [-0.2, -0.45, 0]);     // a framed family photo
  add(box(0.12, 0.15, 0.004), M.paper, 0.553, 0.865, -0.442, [-0.2, -0.45, 0]);
  add(new THREE.CylinderGeometry(0.09, 0.1, 0.025, 20), M.figure, 0.62, 0.775, -0.08); // the lamp
  limb([0.62, 0.78, -0.08], [0.52, 1.18, -0.22], 0.014, M.figure);
  limb([0.52, 1.18, -0.22], [0.3, 1.25, -0.05], 0.014, M.figure);
  add(new THREE.ConeGeometry(0.1, 0.16, 20, 1, true), M.figure, 0.27, 1.2, -0.03, [0.35, 0, -0.5]);
  add(box(0.3, 0.05, 0.22), M.blue, -0.55, 0.787, -0.42, [0, 0.2, 0]);           // books
  add(box(0.28, 0.04, 0.2), M.paper, -0.55, 0.832, -0.42, [0, 0.05, 0]);

  /* ---- the camera: from the whole room to over the writer's shoulder ---- */
  const camera = new THREE.PerspectiveCamera(32, 1, 0.05, 40);
  const from = { pos: new THREE.Vector3(2.2, 2.5, 3.7), look: new THREE.Vector3(-0.55, 0.95, -0.55) };
  const to = { pos: new THREE.Vector3(-1.05, 1.78, 1.55), look: new THREE.Vector3(0.05, 0.8, -0.15) };
  const look = new THREE.Vector3();
  let W = 1, H = 1, last = null, reveal = 0;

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
    /* the sun turns a little as you scroll: the window's cross slides across the floor */
    const a = -0.5 + 0.35 * q;
    sun.position.set(-6 * Math.cos(a), 4.2, -6 * Math.sin(a) + 0.4);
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
      reveal = Math.min(1, Math.max(0, (t - 1.1) / 0.7));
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
