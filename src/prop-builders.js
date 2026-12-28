import * as THREE from 'three';
import { mulberry32, TAU } from './utils.js';

const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const _d = new THREE.Vector3();
const UP = new THREE.Vector3(0, 1, 0);

export function addMesh(parent, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, cast = true, receive = true) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  m.castShadow = cast;
  m.receiveShadow = receive;
  parent.add(m);
  return m;
}

export function addBox(parent, w, h, d, mat, x, y, z, rx = 0, ry = 0, rz = 0, cast = true, receive = true) {
  return addMesh(parent, new THREE.BoxGeometry(w, h, d), mat, x, y, z, rx, ry, rz, cast, receive);
}

export function addCyl(parent, rt, rb, h, mat, x, y, z, rx = 0, ry = 0, rz = 0, seg = 10, cast = true, receive = true) {
  return addMesh(parent, new THREE.CylinderGeometry(rt, rb, h, seg), mat, x, y, z, rx, ry, rz, cast, receive);
}

export function addBeam(parent, a, b, radius, mat, seg = 6, cast = true) {
  _d.subVectors(b, a);
  const len = _d.length();
  const m = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, seg), mat);
  m.position.copy(a).addScaledVector(_d, 0.5);
  m.quaternion.setFromUnitVectors(UP, _d.normalize());
  m.castShadow = cast;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

export function addPlane(parent, w, h, mat, x, y, z, rx = 0, ry = 0, rz = 0, cast = false, receive = false) {
  return addMesh(parent, new THREE.PlaneGeometry(w, h), mat, x, y, z, rx, ry, rz, cast, receive);
}

function makeFlameSprite(tex, scaleX, scaleY, opacity = 0.95) {
  const mat = new THREE.SpriteMaterial({
    map: tex, color: 0xffffff, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
  });
  const s = new THREE.Sprite(mat);
  s.scale.set(scaleX, scaleY, 1);
  s.renderOrder = 6;
  return s;
}

// ---------------------------------------------------------------------------
// Shipping container home
// ---------------------------------------------------------------------------
export function buildContainer(M, stencilA, stencilB) {
  const g = new THREE.Group();
  const L = 6.4, H = 2.62, D = 2.6;
  addBox(g, L, H, D, M.container, 0, H / 2 + 0.08, 0);
  // door panels facing +z
  addBox(g, 2.98, H - 0.24, 0.07, M.containerDoor, -1.52, H / 2 + 0.08, D / 2 + 0.035);
  addBox(g, 2.98, H - 0.24, 0.07, M.containerDoor, 1.52, H / 2 + 0.08, D / 2 + 0.035);
  // lock bars
  for (const x of [-2.76, -0.62, 0.62, 2.76]) {
    addCyl(g, 0.035, 0.035, H - 0.22, M.metalDark, x, H / 2 + 0.08, D / 2 + 0.085, 0, 0, 0, 6);
  }
  for (const x of [-1.0, 1.0]) {
    addBox(g, 0.34, 0.06, 0.07, M.metalDark, x, 1.28, D / 2 + 0.095);
    addBox(g, 0.34, 0.06, 0.07, M.metalDark, x, 1.5, D / 2 + 0.095);
  }
  // frame rails and corner castings
  for (const sx of [-1, 1]) {
    addBox(g, 0.18, H + 0.2, 0.2, M.metalDark, sx * (L / 2 + 0.02), H / 2 + 0.1, D / 2 + 0.02);
    addBox(g, 0.18, H + 0.2, 0.2, M.metalDark, sx * (L / 2 + 0.02), H / 2 + 0.1, -D / 2 - 0.02);
    addBox(g, 0.16, 0.16, D + 0.16, M.metalDark, sx * (L / 2 + 0.02), 0.12, 0);
    addBox(g, 0.16, 0.16, D + 0.16, M.metalDark, sx * (L / 2 + 0.02), H + 0.1, 0);
  }
  for (const z of [-1, 1]) {
    addBox(g, L + 0.28, 0.17, 0.17, M.metalDark, 0, 0.11, z * (D / 2 + 0.03));
  }
  addBox(g, L + 0.3, 0.11, D + 0.3, M.roof, 0, H + 0.22, 0);
  // roof dressing
  addBox(g, 1.1, 0.52, 0.8, M.woodDark, 1.7, H + 0.52, 0.35, 0, 0.25, 0);
  addBox(g, 0.8, 0.4, 0.65, M.wood, 0.55, H + 0.46, 0.3, 0, -0.15, 0);
  addCyl(g, 0.2, 0.2, 1.5, M.clothTarp, -1.4, H + 0.42, -0.45, 0, 0, Math.PI / 2, 10);
  // stencils
  if (stencilA) {
    addPlane(g, 2.5, 0.52, new THREE.MeshBasicMaterial({ map: stencilA, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), 0.3, 2.32, D / 2 + 0.075);
  }
  if (stencilB) {
    addPlane(g, 2.4, 0.95, new THREE.MeshBasicMaterial({ map: stencilB, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), -L / 2 - 0.07, 1.45, 0.1, 0, -Math.PI / 2, 0);
  }
  // a leaning pallet and loose boards by the front
  addBox(g, 1.25, 1.35, 0.08, M.woodDark, 2.7, 0.72, D / 2 + 0.42, -0.24, 0.1, 0.02);
  addBox(g, 0.22, 1.7, 0.06, M.wood, -3.05, 0.82, D / 2 + 0.34, -0.18, 0.2, 0.1);
  return g;
}

// ---------------------------------------------------------------------------
// Lean-to workshop
// ---------------------------------------------------------------------------
export function buildShelter(M, lanternTex) {
  const g = new THREE.Group();
  const postPositions = [
    [-2.85, 3.22, -1.9, 0.2], [2.85, 3.22, -1.9, 0.2],
    [-2.85, 2.66, 1.9, 0.2], [2.85, 2.66, 1.9, 0.2],
  ];
  for (const [x, h, z, w] of postPositions) {
    addBox(g, w, h, w, M.woodDark, x, h / 2, z, 0.015, 0.05, 0.012);
    // cross braces
  }
  // top beams
  addBox(g, 6.3, 0.16, 0.18, M.woodDark, 0, 3.12, -1.9);
  addBox(g, 6.3, 0.16, 0.18, M.woodDark, 0, 2.56, 1.9);
  addBox(g, 0.16, 0.16, 4.25, M.woodDark, -2.85, 2.92, 0, 0.165, 0, 0);
  addBox(g, 0.16, 0.16, 4.25, M.woodDark, 2.85, 2.92, 0, 0.165, 0, 0);
  // corrugated roof
  addBox(g, 6.7, 0.075, 4.75, M.roof, 0, 2.98, 0.08, 0.165, 0, 0);
  // overlapping sheet patch
  addBox(g, 2.2, 0.05, 4.8, M.metalRust, -1.65, 3.04, 0.08, 0.165, 0, 0.01);
  // back wall
  addBox(g, 5.7, 2.55, 0.07, M.metalGrey, 0, 1.5, -1.96);
  addBox(g, 0.14, 2.8, 0.14, M.woodDark, 0.1, 1.4, -1.9);
  // tarp on the side facing away from the entrance
  const tarpMat = M.clothTarp;
  const tarp = addPlane(g, 3.9, 2.35, tarpMat, -2.93, 1.56, -0.02, 0, Math.PI / 2, 0.02, true, true);
  // ragged tarp flap near the front-right post
  addPlane(g, 1.5, 1.35, M.clothTarp, 2.87, 1.92, -1.2, 0, -Math.PI / 2, 0.05, true, true);
  // small nail / grommet details
  for (let i = 0; i < 5; i++) addBox(g, 0.05, 0.05, 0.06, M.metalDark, -2.9, 0.62 + i * 0.48, -1.75 + i * 0.86);

  // Workbench
  addBox(g, 3.1, 0.11, 1.02, M.wood, 0.25, 1.02, -1.2);
  addBox(g, 2.95, 0.07, 0.86, M.woodDark, 0.25, 0.36, -1.2);
  for (const sx of [-1.33, 1.33]) {
    for (const sz of [-0.38, 0.38]) addBox(g, 0.11, 1.0, 0.11, M.woodDark, 0.25 + sx, 0.5, -1.2 + sz);
  }
  // back pegboard
  addBox(g, 3.1, 0.8, 0.06, M.woodDark, 0.25, 1.5, -1.76);
  // tools on pegboard: wrench, saw, hammer
  addBox(g, 0.06, 0.5, 0.04, M.metalGrey, -0.75, 1.52, -1.71);
  addCyl(g, 0.11, 0.11, 0.04, M.metalGrey, -0.75, 1.82, -1.7, Math.PI / 2, 0, 0, 8);
  addBox(g, 0.42, 0.2, 0.045, M.metalGrey, -0.15, 1.55, -1.71, 0, 0, 0.55);
  addBox(g, 0.07, 0.36, 0.045, M.wood, -0.15, 1.38, -1.70, 0, 0, 0.55);
  addBox(g, 0.5, 0.07, 0.04, M.wood, 0.65, 1.64, -1.71);
  addBox(g, 0.24, 0.11, 0.07, M.metalDark, 0.65, 1.65, -1.69);
  // toolbox
  addBox(g, 0.72, 0.28, 0.34, M.rustRed, -0.85, 1.22, -1.32);
  addBox(g, 0.76, 0.05, 0.37, M.metalDark, -0.85, 1.38, -1.32);
  addBox(g, 0.3, 0.05, 0.07, M.metalDark, -0.85, 1.43, -1.32);
  // vise
  addBox(g, 0.24, 0.2, 0.22, M.metalDark, 0.82, 1.18, -1.22);
  addBox(g, 0.44, 0.07, 0.1, M.metalGrey, 0.82, 1.22, -1.08);
  addCyl(g, 0.03, 0.03, 0.38, M.metalGrey, 0.82, 1.24, -0.92, 0, 0, Math.PI / 2, 6);
  // cloth roll + bottle + scattered scrap
  addCyl(g, 0.09, 0.09, 0.55, M.clothRed, 0.05, 1.13, -1.36, 0, 0, Math.PI / 2, 8);
  addCyl(g, 0.055, 0.075, 0.3, M.bottle, 1.32, 1.23, -1.28, 0, 0, 0, 8);
  addBox(g, 0.5, 0.035, 0.16, M.metalRust, 0.1, 1.1, -0.98, 0, 0.4, 0);
  addBox(g, 0.28, 0.035, 0.12, M.metalGrey, 0.42, 1.08, -1.06, 0, -0.3, 0);
  // stool
  addCyl(g, 0.25, 0.23, 0.08, M.wood, 1.72, 0.56, 0.35, 0, 0, 0, 12);
  for (const [sx, sz] of [[-0.17, -0.15], [0.17, -0.15], [-0.17, 0.15], [0.17, 0.15]]) {
    addBox(g, 0.055, 0.56, 0.055, M.woodDark, 1.72 + sx, 0.28, 0.35 + sz, sx * 0.22, 0, -sx * 0.2);
  }
  // barrel by the post
  addCyl(g, 0.35, 0.35, 0.9, M.woodDark, -2.1, 0.45, 0.65, 0, 0, 0, 12);
  addCyl(g, 0.365, 0.365, 0.07, M.metalDark, -2.1, 0.25, 0.65, 0, 0, 0, 12);
  addCyl(g, 0.365, 0.365, 0.07, M.metalDark, -2.1, 0.72, 0.65, 0, 0, 0, 12);

  // hanging lantern (chain + warm glass)
  addBox(g, 0.025, 0.46, 0.025, M.metalDark, 0.9, 2.4, 1.45, 0, 0, 0, false);
  addBox(g, 0.2, 0.05, 0.2, M.metalDark, 0.9, 2.17, 1.45);
  addBox(g, 0.17, 0.24, 0.17, M.lanternGlass, 0.9, 2.03, 1.45, 0, 0, 0, false);
  addBox(g, 0.2, 0.05, 0.2, M.metalDark, 0.9, 1.89, 1.45);
  g.userData.lanternLocal = V3(0.9, 2.02, 1.45);
  g.userData.lanternSprite = (() => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({
      map: lanternTex, color: 0xffb45e, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    }));
    s.position.set(0.9, 2.02, 1.45);
    s.scale.set(1.3, 1.3, 1);
    g.add(s);
    return s;
  })();
  return g;
}

// ---------------------------------------------------------------------------
// Burning barrel (permanent fire source at the camp)
// ---------------------------------------------------------------------------
export function buildFireBarrel(M) {
  const g = new THREE.Group();
  addCyl(g, 0.43, 0.43, 1.0, M.drum, 0, 0.5, 0, 0, 0, 0, 18);
  addMesh(g, new THREE.TorusGeometry(0.435, 0.035, 6, 20), M.metalDark, 0, 1.0, 0, Math.PI / 2, 0, 0);
  addMesh(g, new THREE.TorusGeometry(0.44, 0.03, 6, 20), M.metalDark, 0, 0.28, 0, Math.PI / 2, 0, 0);
  addMesh(g, new THREE.TorusGeometry(0.44, 0.03, 6, 20), M.metalDark, 0, 0.72, 0, Math.PI / 2, 0, 0);
  // glowing coal bed inside
  addMesh(g, new THREE.CircleGeometry(0.39, 18), M.coalBed, 0, 0.955, 0, -Math.PI / 2, 0, 0, false, false);
  // air vents
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU + 0.2;
    addBox(g, 0.12, 0.07, 0.03, M.emberGlow, Math.cos(a) * 0.425, 0.27, Math.sin(a) * 0.425, 0, -a + Math.PI / 2, 0, false, false);
  }
  // ring of stones
  const stoneGeo = new THREE.DodecahedronGeometry(0.16, 0);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU + 0.3;
    const s = addMesh(g, stoneGeo, i % 2 ? M.rock : M.rockDark, Math.cos(a) * 0.68, 0.07, Math.sin(a) * 0.68, i * 0.7, i * 1.3, i * 0.4, true, true);
    s.scale.set(1.1, 0.65, 0.9);
  }
  // logs leaning against barrel
  addCyl(g, 0.07, 0.08, 1.25, M.bark, 0.72, 0.52, -0.25, 0.38, 0, -0.5, 7);
  addCyl(g, 0.065, 0.075, 1.1, M.barkDark, -0.68, 0.45, 0.32, 0.2, 0, 0.6, 7);
  // side handle
  addMesh(g, new THREE.TorusGeometry(0.1, 0.022, 5, 10, Math.PI), M.metalDark, 0.44, 0.66, 0, 0, Math.PI / 2, Math.PI / 2);
  return g;
}

// ---------------------------------------------------------------------------
// Radio mast with blinking beacon
// ---------------------------------------------------------------------------
export function buildRadioTower(M, signTex) {
  const g = new THREE.Group();
  addBox(g, 3.2, 0.28, 3.2, M.concrete, 0, 0.14, 0);
  addBox(g, 3.6, 1.8, 0.16, M.concrete, 0, 0.9, -1.5);
  const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  const levels = [0.35, 2.55, 4.75, 6.95, 9.1];
  const widthAt = (y) => 1.15 - ((y - 0.35) / 8.75) * 0.86;
  for (const [cx, cz] of corners) {
    addBeam(g, V3(cx * 1.15, 0.35, cz * 1.15), V3(cx * 0.29, 9.1, cz * 0.29), 0.055, M.metalDark);
  }
  for (let l = 0; l < levels.length; l++) {
    const y = levels[l];
    const w = widthAt(y);
    const pts = corners.map(([cx, cz]) => V3(cx * w, y, cz * w));
    for (let c = 0; c < 4; c++) addBeam(g, pts[c], pts[(c + 1) % 4], 0.032, M.metalGrey, 5);
    if (l < levels.length - 1) {
      const y2 = levels[l + 1];
      const w2 = widthAt(y2);
      for (let c = 0; c < 4; c++) {
        const a1 = V3(corners[c][0] * w, y, corners[c][1] * w);
        const b1 = V3(corners[(c + 1) % 4][0] * w2, y2, corners[(c + 1) % 4][1] * w2);
        addBeam(g, a1, b1, 0.022, M.metalDark, 4);
        const a2 = V3(corners[(c + 1) % 4][0] * w, y, corners[(c + 1) % 4][1] * w);
        const b2 = V3(corners[c][0] * w2, y2, corners[c][1] * w2);
        addBeam(g, a2, b2, 0.022, M.metalDark, 4);
      }
    }
  }
  addBox(g, 1.15, 0.09, 1.15, M.metalDark, 0, 9.15, 0);
  addCyl(g, 0.035, 0.05, 2.4, M.metalGrey, 0, 10.3, 0, 0, 0, 0, 7);
  // small dish
  const dish = addMesh(g, new THREE.SphereGeometry(0.44, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2.6), M.metalGrey, 0.55, 8.1, 0.35, 1.0, 0.4, 0.4);
  dish.material = M.metalGrey;
  addBeam(g, V3(0.25, 7.9, 0.15), V3(0.42, 8.05, 0.28), 0.035, M.metalDark, 5);
  // warning beacon
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), M.emissiveRed);
  beacon.position.set(0, 11.56, 0);
  g.add(beacon);
  g.userData.beacon = beacon;
  // sign
  const signMat = new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.8, metalness: 0.05 });
  addBox(g, 2.0, 0.92, 0.08, M.woodDark, 0, 2.5, 1.55, -0.08, 0, 0);
  addPlane(g, 1.95, 0.88, signMat, 0, 2.5, 1.6, -0.08, 0, 0);
  addBox(g, 0.1, 2.1, 0.1, M.woodDark, -0.7, 1.05, 1.52);
  addBox(g, 0.1, 2.1, 0.1, M.woodDark, 0.7, 1.05, 1.52);
  return g;
}

// ---------------------------------------------------------------------------
// Rusted car wreck
// ---------------------------------------------------------------------------
export function buildCar(M) {
  const g = new THREE.Group();
  addBox(g, 3.95, 0.55, 1.62, M.car, 0, 0.86, 0);
  addBox(g, 3.6, 0.3, 1.5, M.metalDark, 0, 0.52, 0);
  addBox(g, 1.3, 0.16, 1.5, M.car, 1.28, 1.2, 0, 0, 0, 0.025);
  addBox(g, 1.95, 0.72, 1.46, M.car, -0.28, 1.48, 0);
  addBox(g, 1.78, 0.09, 1.4, M.car, -0.28, 1.86, 0, 0, 0, -0.02);
  // windows
  addBox(g, 0.05, 0.78, 1.38, M.glass, 0.69, 1.48, 0, 0, 0, -0.5);
  addBox(g, 1.5, 0.46, 0.04, M.glass, -0.3, 1.54, 0.735);
  addBox(g, 1.5, 0.46, 0.04, M.glass, -0.3, 1.54, -0.735);
  addBox(g, 0.05, 0.46, 1.34, M.glass, -1.24, 1.54, 0);
  // pillars
  for (const z of [-1, 1]) {
    addBox(g, 0.09, 0.66, 0.07, M.car, 0.42, 1.5, z * 0.73, 0, 0, 0.2);
    addBox(g, 0.1, 0.68, 0.07, M.car, -0.32, 1.5, z * 0.74);
    addBox(g, 0.1, 0.68, 0.07, M.car, -1.04, 1.5, z * 0.74);
  }
  // bumpers & plates
  addBox(g, 0.14, 0.18, 1.7, M.metalGrey, 2.02, 0.64, 0);
  addBox(g, 0.14, 0.18, 1.7, M.metalGrey, -2.02, 0.64, 0);
  addBox(g, 0.03, 0.18, 0.45, M.woodLight, 2.1, 0.68, 0);
  // wheels
  const tireGeo = new THREE.CylinderGeometry(0.37, 0.37, 0.27, 14);
  const hubGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.285, 10);
  for (const [wx, wz] of [[-1.22, 0.82], [-1.22, -0.82], [1.25, 0.82], [1.25, -0.82]]) {
    addMesh(g, tireGeo, M.rubber, wx, 0.4, wz, Math.PI / 2, 0, 0);
    addMesh(g, hubGeo, M.metalRust, wx, 0.386, wz, Math.PI / 2, 0, 0);
  }
  // roof rack + luggage
  addBox(g, 1.5, 0.05, 0.08, M.metalDark, -0.28, 1.97, 0.52);
  addBox(g, 1.5, 0.05, 0.08, M.metalDark, -0.28, 1.97, -0.52);
  addBox(g, 0.75, 0.36, 0.55, M.woodDark, -0.4, 2.14, 0.05, 0, 0.2, 0.03);
  // hood dent & side trim
  addBox(g, 1.28, 0.03, 1.3, M.metalRust, 1.26, 1.29, 0, 0, 0, -0.02);
  addBox(g, 3.3, 0.05, 0.04, M.metalGrey, 0, 1.02, 0.82);
  return g;
}

// ---------------------------------------------------------------------------
// Signs
// ---------------------------------------------------------------------------
export function buildRoadSign(M, signTex) {
  const g = new THREE.Group();
  for (const x of [-0.82, 0.82]) {
    addCyl(g, 0.055, 0.065, 2.9, M.metalGrey, x, 1.45, 0, 0, 0, 0, 8);
    addCyl(g, 0.13, 0.16, 0.18, M.concrete, x, 0.09, 0);
  }
  addBox(g, 2.85, 1.45, 0.06, M.metalDark, 0, 2.18, 0.02, 0, 0, 0.02);
  const face = new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.72, metalness: 0.2 });
  addPlane(g, 2.8, 1.4, face, 0, 2.18, 0.065, 0, 0, 0.02);
  // bullet holes / rust patches
  for (const [x, y] of [[-0.7, 2.35], [0.9, 1.85], [0.35, 2.65]]) {
    addCyl(g, 0.045, 0.045, 0.02, M.metalDark, x, y, 0.08, Math.PI / 2, 0, 0, 8, false);
  }
  return g;
}

export function buildBillboard(M, signTex) {
  const g = new THREE.Group();
  for (const x of [-1.85, 1.85]) {
    addBox(g, 0.24, 3.9, 0.24, M.woodDark, x, 1.95, 0, 0, 0, 0.025);
    addBox(g, 0.16, 2.4, 0.16, M.woodDark, x, 1.15, 0.65, -0.5, 0, 0);
  }
  addBox(g, 4.8, 2.05, 0.14, M.woodDark, 0, 3.05, 0.02, 0, 0, -0.02);
  const face = new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.9, metalness: 0.02 });
  addPlane(g, 4.72, 1.98, face, 0, 3.05, 0.1, 0, 0, -0.02);
  // broken plank and cross brace
  addBox(g, 5.1, 0.16, 0.1, M.wood, 0, 3.82, 0.02, 0, 0, -0.02);
  addBox(g, 4.8, 0.14, 0.1, M.wood, 0, 2.25, 0.03, 0, 0, -0.02);
  addBox(g, 0.3, 1.1, 0.07, M.wood, 2.55, 2.8, 0.02, 0, 0, -0.35);
  return g;
}

// ---------------------------------------------------------------------------
// Utility pole (wires built by world)
// ---------------------------------------------------------------------------
export function buildPole(M) {
  const g = new THREE.Group();
  addCyl(g, 0.13, 0.19, 8.0, M.poleWood, 0, 4.0, 0, 0, 0, 0, 8);
  addBox(g, 0.14, 0.16, 2.6, M.poleWood, 0, 7.35, 0);
  addBox(g, 0.1, 0.7, 0.1, M.poleWood, 0, 7.0, 0, 0.65, 0, 0);
  for (const z of [-1.05, 0, 1.05]) {
    addCyl(g, 0.055, 0.075, 0.18, M.metalGrey, 0, 7.52, z, 0, 0, 0, 7);
  }
  // tattered poster
  addBox(g, 0.34, 0.46, 0.02, M.paper, 0.04, 2.5, 0.165, 0, 0, 0.06, false, false);
  addBox(g, 0.28, 0.1, 0.025, M.rustRed, 0.04, 2.62, 0.17, 0, 0, 0.06, false, false);
  return g;
}

// ---------------------------------------------------------------------------
// Small broken wooden fence (decoration)
// ---------------------------------------------------------------------------
export function buildFence(M, length = 4.2) {
  const g = new THREE.Group();
  const posts = Math.max(2, Math.round(length / 1.5) + 1);
  for (let i = 0; i < posts; i++) {
    const x = -length / 2 + (i / (posts - 1)) * length;
    const h = 1.0 + ((i * 37) % 5) * 0.06;
    addBox(g, 0.14, h, 0.14, M.woodDark, x, h / 2, 0, ((i * 13) % 3 - 1) * 0.05, 0, ((i * 7) % 3 - 1) * 0.06);
  }
  addBox(g, length + 0.2, 0.13, 0.07, M.wood, 0.1, 0.72, 0.08, 0, 0, 0.035 + ((Math.round(length) % 2) ? 0.01 : 0.02));
  addBox(g, length * 0.72, 0.12, 0.07, M.wood, -length * 0.1, 0.38, 0.085, 0, 0, -0.04);
  addBox(g, length * 0.6, 0.1, 0.06, M.woodDark, length * 0.24, 1.02, 0.09, 0, 0, 0.14);
  return g;
}

// ---------------------------------------------------------------------------
// Interactable loot crate
// ---------------------------------------------------------------------------
export function buildCrate(M, labelTex) {
  const g = new THREE.Group();
  addBox(g, 0.98, 0.6, 0.74, M.wood, 0, 0.33, 0);
  // frame slats
  for (const z of [-0.38, 0.38]) {
    addBox(g, 1.04, 0.09, 0.06, M.woodDark, 0, 0.07, z);
    addBox(g, 1.04, 0.09, 0.06, M.woodDark, 0, 0.6, z);
    for (const x of [-0.48, 0.48]) addBox(g, 0.08, 0.62, 0.06, M.woodDark, x, 0.34, z);
  }
  for (const x of [-0.44, 0.44]) {
    addBox(g, 0.06, 0.62, 0.8, M.metalRust, x, 0.34, 0, 0, 0, 0, true, true);
  }
  // diagonal brace
  addBox(g, 1.0, 0.07, 0.04, M.woodDark, 0, 0.35, 0.405, 0, 0, 0.52);
  // label
  addPlane(g, 0.5, 0.2, new THREE.MeshStandardMaterial({ map: labelTex, transparent: true, roughness: 0.9 }), 0, 0.36, 0.415);
  // lid pivots at back top edge
  const lid = new THREE.Group();
  lid.position.set(0, 0.64, -0.38);
  addBox(lid, 1.03, 0.09, 0.78, M.woodDark, 0, 0.045, 0.39);
  addBox(lid, 1.06, 0.045, 0.07, M.metalRust, 0, 0.1, 0.06);
  addBox(lid, 1.06, 0.045, 0.07, M.metalRust, 0, 0.1, 0.72);
  g.add(lid);
  g.userData.lid = lid;
  return g;
}

// ---------------------------------------------------------------------------
// Water barrel (interactable)
// ---------------------------------------------------------------------------
export function buildWaterBarrel(M) {
  const g = new THREE.Group();
  addCyl(g, 0.4, 0.4, 1.05, M.drumBlue, 0, 0.525, 0, 0, 0, 0, 16);
  addMesh(g, new THREE.TorusGeometry(0.4, 0.035, 6, 20), M.metalDark, 0, 1.05, 0, Math.PI / 2, 0, 0);
  addMesh(g, new THREE.TorusGeometry(0.405, 0.028, 6, 20), M.metalDark, 0, 0.3, 0, Math.PI / 2, 0, 0);
  addMesh(g, new THREE.TorusGeometry(0.405, 0.028, 6, 20), M.metalDark, 0, 0.75, 0, Math.PI / 2, 0, 0);
  addMesh(g, new THREE.CircleGeometry(0.34, 18), M.waterDark, 0, 1.045, 0, -Math.PI / 2, 0, 0, false, false);
  // spigot
  addCyl(g, 0.035, 0.035, 0.2, M.metalGrey, 0, 0.36, 0.44, Math.PI / 2, 0, 0, 7);
  addBox(g, 0.04, 0.14, 0.04, M.metalDark, 0, 0.44, 0.5);
  addBox(g, 0.13, 0.035, 0.04, M.metalDark, 0, 0.51, 0.5);
  // little puddle underneath
  addMesh(g, new THREE.CircleGeometry(0.36, 16), M.puddle, 0.05, 0.025, 0.35, -Math.PI / 2, 0, 0, false, false);
  return g;
}

// ---------------------------------------------------------------------------
// Campfire (placeable)
// ---------------------------------------------------------------------------
export function buildCampfireBase(M) {
  const g = new THREE.Group();
  addMesh(g, new THREE.CircleGeometry(0.78, 18), M.ash, 0, 0.025, 0, -Math.PI / 2, 0, 0, false, true);
  const stoneGeo = new THREE.DodecahedronGeometry(0.17, 0);
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * TAU;
    const s = addMesh(g, stoneGeo, i % 2 ? M.rock : M.rockDark, Math.cos(a) * 0.64, 0.085, Math.sin(a) * 0.64, a * 1.3, a * 0.7, i, true, true);
    s.scale.set(1.15, 0.68, 0.9);
  }
  // crossed logs
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI + 0.15;
    addCyl(g, 0.075, 0.085, 1.02, i % 2 ? M.bark : M.barkDark, Math.cos(a) * 0.1, 0.19 + i * 0.025, Math.sin(a) * 0.1, Math.PI / 2 - 0.3, a, 0, 7);
  }
  addMesh(g, new THREE.CircleGeometry(0.26, 12), M.coalBed, 0, 0.12, 0, -Math.PI / 2, 0, 0, false, false);
  return g;
}

// ---------------------------------------------------------------------------
// Barricade (placeable, destructible)
// ---------------------------------------------------------------------------
export function buildBarricade(M) {
  const g = new THREE.Group();
  const rand = mulberry32(9001);
  const xs = [-1.36, -0.82, -0.27, 0.27, 0.82, 1.36];
  for (let i = 0; i < xs.length; i++) {
    const h = 1.62 + (i % 2 ? 0.24 : 0.05) + rand() * 0.14;
    const w = 0.38 + rand() * 0.09;
    addBox(g, w, h, 0.13 + rand() * 0.04, i % 2 ? M.wood : M.woodDark, xs[i], h / 2, (rand() - 0.5) * 0.06, 0, 0, (rand() - 0.5) * 0.08);
  }
  // horizontal slats
  addBox(g, 3.24, 0.17, 0.11, M.woodDark, 0, 0.52, 0.16, 0, 0, 0.025);
  addBox(g, 3.22, 0.17, 0.11, M.wood, 0, 1.3, 0.17, 0, 0, -0.03);
  // rusted sheet reinforcement
  addBox(g, 1.55, 1.08, 0.045, M.metalRust, 0.72, 0.92, 0.215, 0, 0, 0.05);
  for (const [x, y] of [[0.08, 0.48], [1.36, 0.48], [0.08, 1.36], [1.36, 1.36], [0.72, 0.92]]) {
    addCyl(g, 0.035, 0.035, 0.03, M.metalDark, x, y, 0.25, Math.PI / 2, 0, 0, 6, false);
  }
  // diagonal brace on the back
  addBox(g, 3.4, 0.13, 0.1, M.woodDark, 0, 1.0, -0.16, 0, 0, 0.38);
  // sharpened stakes
  for (const x of [-1.22, -0.15, 1.15]) {
    addCyl(g, 0.015, 0.07, 0.55, M.metalGrey, x, 1.82, 0.02, 0, 0, x * 0.05, 6);
  }
  // tattered rag
  addPlane(g, 0.5, 0.62, M.clothRed, -1.05, 1.42, 0.225, 0, 0, 0.08, true, false);
  return g;
}

// ---------------------------------------------------------------------------
// Fire sprites helper (barrel + campfires)
// ---------------------------------------------------------------------------
export function addFireVisuals(group, flameTex, glowTex, { baseY = 1.0, scale = 1, lightDistance = 15, lightIntensity = 28 } = {}) {
  const glowMat = new THREE.SpriteMaterial({
    map: glowTex, color: 0xff8a3d, transparent: true, opacity: 0.42, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
  });
  const glow = new THREE.Sprite(glowMat);
  glow.position.set(0, baseY + 0.35 * scale, 0);
  glow.scale.set(3.6 * scale, 3.0 * scale, 1);
  glow.renderOrder = 5;
  group.add(glow);

  const flames = [];
  const defs = [
    [0.0, 0.52, 0.0, 0.74, 1.25, 0.96], [-0.16, 0.34, 0.06, 0.48, 0.86, 0.82],
    [0.17, 0.36, -0.04, 0.5, 0.92, 0.85], [0.02, 0.28, 0.16, 0.42, 0.74, 0.8],
  ];
  for (let i = 0; i < defs.length; i++) {
    const [fx, fy, fz, sx, sy, op] = defs[i];
    const s = makeFlameSprite(flameTex, sx * scale, sy * scale, op);
    s.position.set(fx * scale, baseY + fy * scale, fz * scale);
    group.add(s);
    flames.push({ sprite: s, x: fx * scale, y: baseY + fy * scale, z: fz * scale, sx: sx * scale, sy: sy * scale, op, phase: i * 1.93 });
  }
  const light = new THREE.PointLight(0xff8f45, lightIntensity, lightDistance, 1.8);
  light.position.set(0, baseY + 0.65 * scale, 0);
  group.add(light);
  return { glow, flames, light };
}
