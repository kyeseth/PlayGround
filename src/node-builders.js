import * as THREE from 'three';
import { TAU } from './utils.js';
import { addMesh } from './prop-builders.js';

const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const _d = new THREE.Vector3();
const UP = new THREE.Vector3(0, 1, 0);

function branch(parent, a, b, r1, r2, mat, seg = 5) {
  _d.subVectors(b, a);
  const len = _d.length();
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r2, r1, len, seg), mat);
  m.position.copy(a).addScaledVector(_d, 0.5);
  m.quaternion.setFromUnitVectors(UP, _d.clone().normalize());
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

// Tall, slightly ragged valley pine. Returns a group with its base at y=0.
export function buildPine(M, rng = Math.random) {
  const g = new THREE.Group();
  const lean = (rng() - 0.5) * 0.06;
  const h = 3.5 + rng() * 0.7;
  const trunk = addMesh(
    g, new THREE.CylinderGeometry(0.2, 0.42, h, 8), M.bark, lean * 3, h / 2, 0, lean, rng() * TAU, (rng() - 0.5) * 0.04,
  );
  trunk.receiveShadow = true;
  // exposed roots
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * TAU + rng() * 0.7;
    addMesh(g, new THREE.ConeGeometry(0.13, 0.55, 5), M.bark, Math.cos(a) * 0.3, 0.1, Math.sin(a) * 0.3, 0, -a, 1.15);
  }
  const layers = [
    { y: 3.05, r: 2.05, hgt: 2.2 },
    { y: 4.05, r: 1.74, hgt: 2.05 },
    { y: 5.0, r: 1.38, hgt: 1.92 },
    { y: 5.88, r: 1.0, hgt: 1.68 },
    { y: 6.62, r: 0.62, hgt: 1.4 },
  ];
  const mats = [M.pineA, M.pineB, M.pineC];
  layers.forEach((l, i) => {
    const m = addMesh(
      g, new THREE.ConeGeometry(l.r * (0.9 + rng() * 0.22), l.hgt * (0.9 + rng() * 0.2), 9, 1),
      mats[(i + Math.floor(rng() * 2)) % 3],
      (rng() - 0.5) * 0.24, l.y + (rng() - 0.5) * 0.18, (rng() - 0.5) * 0.24,
      0, rng() * TAU, (rng() - 0.5) * 0.06,
    );
    m.receiveShadow = true;
  });
  return g;
}

export function buildDeadTree(M, rng = Math.random) {
  const g = new THREE.Group();
  const h = 4.0 + rng() * 0.9;
  addMesh(g, new THREE.CylinderGeometry(0.15, 0.4, h, 7), M.barkDark, 0, h / 2, 0, 0.03, rng() * TAU, (rng() - 0.5) * 0.09);
  const mat = rng() > 0.5 ? M.barkDark : M.deadWood;
  const n = 4 + Math.floor(rng() * 2);
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU + rng() * 1.0;
    const y0 = h * (0.36 + i * 0.11);
    const len = 1.3 + rng() * 1.35;
    const rise = 0.45 + rng() * 0.85;
    const ex = Math.cos(a) * len, ez = Math.sin(a) * len;
    const start = V3(0, y0, 0);
    const end = V3(ex, y0 + rise, ez);
    branch(g, start, end, 0.12, 0.045, mat, 5);
    // twigs
    const tCount = 1 + Math.floor(rng() * 2);
    for (let t = 0; t < tCount; t++) {
      const f = 0.55 + rng() * 0.3;
      const base = V3(ex * f, y0 + rise * f, ez * f);
      const t2 = a + (rng() > 0.5 ? 1 : -1) * (0.5 + rng() * 0.6);
      const tl = 0.45 + rng() * 0.55;
      branch(g, base, V3(base.x + Math.cos(t2) * tl, base.y + 0.25 + rng() * 0.45, base.z + Math.sin(t2) * tl), 0.04, 0.012, mat, 4);
    }
  }
  // top broken stub
  branch(g, V3(0, h - 0.1, 0), V3((rng() - 0.5) * 0.5, h + 0.6, (rng() - 0.5) * 0.5), 0.1, 0.025, mat, 5);
  return g;
}

export function buildRockNode(M, rng = Math.random) {
  const g = new THREE.Group();
  const geo = new THREE.DodecahedronGeometry(1, 1);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const n = 0.86 + 0.26 * Math.sin(x * 5.3 + y * 3.1 + z * 7.7 + rng() * 2);
    pos.setXYZ(i, x * n, y * n, z * n);
  }
  geo.computeVertexNormals();
  const sx = 0.9 + rng() * 0.35, sy = 0.72 + rng() * 0.28, sz = 0.85 + rng() * 0.3;
  const main = addMesh(g, geo, M.rock, 0, sy * 0.52, 0, 0, rng() * TAU, 0);
  main.scale.set(sx, sy, sz);
  main.receiveShadow = true;
  // companion stones
  for (let i = 0; i < 2; i++) {
    const a = rng() * TAU;
    const s = 0.26 + rng() * 0.2;
    const m = addMesh(g, geo, i ? M.rock : M.rockDark, Math.cos(a) * (sx + 0.05), s * 0.42, Math.sin(a) * (sz - 0.05), rng(), rng() * TAU, 0);
    m.scale.set(s, s * 0.75, s * 0.9);
  }
  // patch of moss / dry grass at the base
  const moss = addMesh(g, new THREE.IcosahedronGeometry(0.34, 0), M.moss, -sx * 0.45, 0.05, sz * 0.35, 0, rng() * TAU, 0, false, true);
  moss.scale.set(1.3, 0.28, 1.0);
  return g;
}

export function buildScrapPile(M, rng = Math.random) {
  const g = new THREE.Group();
  const yaw = rng() * TAU;
  // bent sheet panels
  const s1 = addMesh(g, new THREE.BoxGeometry(1.55, 0.055, 1.05), M.metalRust, 0, 0.22, 0, 0.09, yaw, 0.06);
  const s2 = addMesh(g, new THREE.BoxGeometry(1.15, 0.05, 0.82), M.metalGrey, 0.18, 0.36, -0.08, -0.06, yaw + 0.7, 0.12);
  const s3 = addMesh(g, new THREE.BoxGeometry(0.9, 0.045, 0.62), M.rustRed, -0.3, 0.42, 0.22, 0.14, yaw - 0.5, -0.1);
  // pipes
  addMesh(g, new THREE.CylinderGeometry(0.055, 0.055, 1.55, 7), M.metalDark, -0.1, 0.5, 0.15, Math.PI / 2 - 0.22, yaw + 1.0, 0.2);
  addMesh(g, new THREE.CylinderGeometry(0.04, 0.04, 1.15, 7), M.metalGrey, 0.32, 0.4, -0.3, Math.PI / 2 + 0.15, yaw + 2.1, 0.1);
  // half buried tire
  addMesh(g, new THREE.TorusGeometry(0.31, 0.125, 7, 14), M.rubber, 0.42, 0.29, 0.32, Math.PI / 2 - 0.2, yaw, 0.15);
  // engine block chunk
  addMesh(g, new THREE.BoxGeometry(0.42, 0.32, 0.36), M.metalDark, -0.42, 0.4, -0.28, 0.15, yaw + 0.4, 0.1);
  addMesh(g, new THREE.CylinderGeometry(0.1, 0.1, 0.2, 8), M.metalRust, -0.42, 0.6, -0.25, 0, yaw, 0);
  // corrugated ribs
  for (let i = 0; i < 3; i++) {
    addMesh(g, new THREE.BoxGeometry(0.06, 0.07, 0.8), M.metalGrey, -0.6 + i * 0.15, 0.36 + i * 0.03, 0.02, 0, yaw + 0.3, 0.06);
  }
  return g;
}

export function buildBerryBush(M, rng = Math.random) {
  const g = new THREE.Group();
  const leafGeo = new THREE.IcosahedronGeometry(0.42, 1);
  const clusters = [];
  const n = 6;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU + rng() * 0.4;
    const rad = i === 0 ? 0 : 0.3 + rng() * 0.22;
    const sc = 0.72 + rng() * 0.45;
    const m = addMesh(
      g, leafGeo, i % 3 === 0 ? M.bushLeaf : (i % 3 === 1 ? M.pineB : M.pineC),
      Math.cos(a) * rad, 0.48 + (i === 0 ? 0.3 : rng() * 0.32), Math.sin(a) * rad,
      rng() * 0.6, rng() * TAU, rng() * 0.3,
    );
    m.scale.set(sc, sc * 0.86, sc);
    clusters.push({ m, x: m.position.x, y: m.position.y, z: m.position.z, r: 0.42 * sc });
  }
  // woody stems
  for (let i = 0; i < 3; i++) {
    const a = rng() * TAU;
    addMesh(g, new THREE.CylinderGeometry(0.028, 0.05, 0.55, 5), M.barkDark, Math.cos(a) * 0.14, 0.27, Math.sin(a) * 0.14, (rng() - 0.5) * 0.5, 0, (rng() - 0.5) * 0.5);
  }
  // berries
  const berries = [];
  const berryGeo = new THREE.SphereGeometry(0.072, 7, 6);
  for (let i = 0; i < 16; i++) {
    const c = clusters[i % clusters.length];
    const a = rng() * TAU;
    const el = (rng() - 0.2) * 0.9;
    const bx = c.x + Math.cos(a) * Math.cos(el) * c.r * 0.95;
    const by = c.y + Math.sin(el) * c.r * 0.85;
    const bz = c.z + Math.sin(a) * Math.cos(el) * c.r * 0.95;
    const b = addMesh(g, berryGeo, M.berry, bx, by, bz, 0, 0, 0, false, false);
    b.scale.setScalar(0.85 + rng() * 0.4);
    berries.push(b);
  }
  return { group: g, berries, leafGeo };
}
