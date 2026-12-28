import * as THREE from 'three';
import { WORLD, NODES, CRATE_LOOT } from './config.js';
import { clamp, lerp, smoothstep, TAU } from './utils.js';
import {
  addBox, addCyl, addFireVisuals, buildBarricade, buildBillboard, buildCampfireBase, buildCar,
  buildContainer, buildCrate, buildFence, buildFireBarrel, buildPole, buildRadioTower, buildRoadSign,
  buildShelter, buildWaterBarrel,
} from './prop-builders.js';
import { buildBerryBush, buildDeadTree, buildPine, buildRockNode, buildScrapPile } from './node-builders.js';
import { pathZ, terrainHeightAt } from './terrain.js';
import { mergeGroup, mergeMeshesByMaterial } from './merge.js';

const eoc = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
const _smokeCol = new THREE.Color();
const _v = new THREE.Vector3();

const CRATE_PLACEMENTS = [
  { x: 3.0, z: -11.1, loot: 0 },
  { x: -9.4, z: -8.3, loot: 1 },
  { x: -16.0, z: 6.3, loot: 2 },
  { x: 17.6, z: 4.4, loot: 3 },
  { x: 25.8, z: 17.6, loot: 4 },
  { x: 11.0, z: -20.4, loot: 5 },
];
const BARREL_PLACEMENTS = [
  { x: 7.9, z: -6.9 },
  { x: -16.6, z: 14.4 },
  { x: 12.2, z: 4.9 },
];
const STARTERS = [
  ['tree', 7.6, 12.6, 1.04], ['tree', -5.6, 5.6, 1.1], ['tree', 9.4, -3.2, 0.96],
  ['deadtree', -11.8, 6.4, 1.0],
  ['rock', 5.2, 4.2, 1.0], ['rock', -8.4, 7.6, 0.96],
  ['scrap', 11.2, 4.8, 1.0], ['scrap', -9.8, -3.8, 1.0],
  ['bush', -8.6, 8.6, 1.0], ['bush', 12.4, 11.0, 1.0], ['bush', -15.6, 7.2, 1.0],
];

// ---------------------------------------------------------------------------
// Construction
// ---------------------------------------------------------------------------
export function buildWorldContent(world) {
  buildBase(world);
  buildLandmarks(world);
  buildNodes(world);
  buildInteractables(world);
  buildDecor(world);
}

function buildBase(world) {
  const { scene, M, tex } = world;

  // --- Shipping container home ---
  const container = buildContainer(M, tex.stencilA, tex.stencilB);
  container.position.set(WORLD.container.x, terrainHeightAt(WORLD.container.x, WORLD.container.z), WORLD.container.z);
  container.rotation.y = WORLD.container.rot;
  mergeGroup(container);
  scene.add(container);
  for (const lx of [-1.9, 0, 1.9]) world.addLocalCollider(container, lx, 0, 1.74, { kind: 'container' });

  // --- Lean-to workshop ---
  const shelter = buildShelter(M, tex.glow);
  shelter.position.set(WORLD.shelter.x, terrainHeightAt(WORLD.shelter.x, WORLD.shelter.z), WORLD.shelter.z);
  shelter.rotation.y = WORLD.shelter.rot;
  mergeGroup(shelter);
  scene.add(shelter);
  world.addLocalCollider(shelter, 0.25, -1.2, 1.38, { kind: 'shelter' });
  world.addLocalCollider(shelter, -2.85, 1.9, 0.26, { kind: 'post' });
  world.addLocalCollider(shelter, 2.85, 1.9, 0.26, { kind: 'post' });
  world.addLocalCollider(shelter, -2.1, 0.65, 0.5, { kind: 'shelter' });
  for (const lx of [-1.6, 0, 1.6]) world.addLocalCollider(shelter, lx, -1.95, 1.0, { kind: 'shelter' });
  world.addLocalCollider(shelter, -2.93, -0.7, 1.25, { kind: 'shelter' });
  world.addLocalCollider(shelter, -2.93, 0.8, 1.25, { kind: 'shelter' });
  shelter.updateMatrixWorld(true);
  const lp = shelter.localToWorld(shelter.userData.lanternLocal.clone());
  world.lanternPos = lp;
  world.lanternSprite = shelter.userData.lanternSprite;
  world.lanternLight.position.copy(lp);

  // --- Burning barrel at the heart of camp ---
  const barrel = buildFireBarrel(M);
  barrel.position.set(WORLD.fireBarrel.x, terrainHeightAt(WORLD.fireBarrel.x, WORLD.fireBarrel.z), WORLD.fireBarrel.z);
  barrel.rotation.y = 0.55;
  mergeGroup(barrel);
  scene.add(barrel);
  const fb = addFireVisuals(barrel, tex.flame, tex.glow, { baseY: 1.0, scale: 1.02, lightDistance: 17, lightIntensity: 32 });
  const barrelCol = world.addCollider(WORLD.fireBarrel.x, WORLD.fireBarrel.z, 0.66, { kind: 'firebarrel' });
  const fire = {
    kind: 'barrel', x: barrel.position.x, y: barrel.position.y, z: barrel.position.z, radius: 7.7,
    fuel: Infinity, maxFuel: Infinity, cook: true, permanent: true, group: barrel, visuals: fb,
    phase: 0.7, smokeTimer: 0, emberTimer: 0, active: true, collider: barrelCol,
  };
  world.fires.push(fire);
  world.baseFire = fire;
}

function mergeStatic(g) {
  mergeGroup(g, { keep: (m) => !m.userData.noMerge });
}

function buildLandmarks(world) {
  const { scene, M, tex } = world;

  // --- Radio beacon mast ---
  const tower = buildRadioTower(M, tex.towerSign);
  const tx = WORLD.radioTower.x, tz = WORLD.radioTower.z;
  tower.position.set(tx, terrainHeightAt(tx, tz), tz);
  tower.rotation.y = 0.1;
  const beaconMesh = tower.userData.beacon;
  if (beaconMesh) beaconMesh.userData.noMerge = true;
  mergeStatic(tower);
  scene.add(tower);
  const bgMat = new THREE.SpriteMaterial({
    map: tex.glow, color: 0xff3a24, transparent: true, opacity: 0.4, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
  });
  const bg = new THREE.Sprite(bgMat);
  bg.position.copy(beaconMesh.position);
  bg.scale.set(4.2, 4.2, 1);
  bg.renderOrder = 7;
  tower.add(bg);
  world.beacon = { mesh: beaconMesh, glow: bg, mat: bgMat };
  world.addLocalCollider(tower, 0, 0, 1.95, { kind: 'tower' });

  // --- Rusted car wreck ---
  const car = buildCar(M);
  car.position.set(WORLD.car.x, terrainHeightAt(WORLD.car.x, WORLD.car.z), WORLD.car.z);
  car.rotation.y = WORLD.car.rot;
  mergeStatic(car);
  scene.add(car);
  for (const lx of [-1.05, 1.05]) world.addLocalCollider(car, lx, 0, 1.18, { kind: 'car' });

  // --- Valley road sign near spawn ---
  const sign = buildRoadSign(M, tex.roadSign);
  const sx = 6.9, sz = 2.6;
  sign.position.set(sx, terrainHeightAt(sx, sz), sz);
  sign.rotation.y = -0.5;
  mergeStatic(sign);
  scene.add(sign);
  for (const lx of [-0.82, 0.82]) world.addLocalCollider(sign, lx, 0, 0.24, { kind: 'sign' });

  // --- Quarantine billboard across the road ---
  const billboard = buildBillboard(M, tex.billboard);
  const bx = -13.6, bz = -3.4;
  billboard.position.set(bx, terrainHeightAt(bx, bz), bz);
  billboard.rotation.y = 0.18;
  mergeStatic(billboard);
  scene.add(billboard);
  for (const lx of [-1.85, 1.85]) world.addLocalCollider(billboard, lx, -0.2, 0.42, { kind: 'billboard' });

  // --- Utility poles and sagging wires along the road ---
  const poleXs = [-46, -28, -10, 8, 26, 44];
  const wirePts = [];
  const wireMat = new THREE.MeshStandardMaterial({ color: 0x1a1816, roughness: 0.85, metalness: 0.2 });
  for (const x of poleXs) {
    const z = pathZ(x) + 4.7;
    const y = terrainHeightAt(x, z);
    const pole = buildPole(M);
    pole.position.set(x, y, z);
    mergeStatic(pole);
    scene.add(pole);
    world.addCollider(x, z, 0.32, { kind: 'pole' });
    wirePts.push({ x, y: y + 7.55, z, top: y + 7.45 });
  }
  for (let i = 0; i < wirePts.length - 1; i++) {
    for (const off of [-1.05, 1.05]) {
      const a = wirePts[i], b = wirePts[i + 1];
      const mid = new THREE.Vector3((a.x + b.x) / 2, (a.y + b.y) / 2 - 0.95, (a.z + b.z) / 2 + off);
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(a.x, a.y, a.z + off), mid, new THREE.Vector3(b.x, b.y, b.z + off),
      ]);
      const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 14, 0.019, 3, false), wireMat);
      tube.castShadow = false;
      scene.add(tube);
    }
  }

  // --- Broken fences around the settlement (set dressing) ---
  const fences = [
    [-11.6, 4.5, 0.4, 4.4], [11.9, -2.9, -0.5, 4.2], [-17.9, -1.2, 0.95, 3.6],
  ];
  for (const [x, z, rot, len] of fences) {
    const f = buildFence(M, len);
    f.position.set(x, terrainHeightAt(x, z), z);
    f.rotation.y = rot;
    mergeStatic(f);
    scene.add(f);
  }
}

function buildNodes(world) {
  const occupied = [];
  const block = (x, z, d) => occupied.push({ x, z, d });
  for (const c of CRATE_PLACEMENTS) block(c.x, c.z, 3.2);
  for (const b of BARREL_PLACEMENTS) block(b.x, b.z, 2.9);
  for (const [, x, z] of STARTERS) block(x, z, 2.6);
  block(WORLD.fireBarrel.x, WORLD.fireBarrel.z, 3.6);
  block(6.9, 2.6, 3.6);
  block(-13.6, -3.4, 4.8);
  block(WORLD.car.x, WORLD.car.z, 6.2);
  block(WORLD.radioTower.x, WORLD.radioTower.z, 5.6);
  block(2.5, -7.0, 2.6);

  for (const [kind, x, z, s] of STARTERS) {
    addNode(world, kind, x, z, { s });
  }

  const rng = world.rng;
  const free = (x, z, spacing) => {
    const r = Math.hypot(x, z);
    if (r > 56 || r < 14) return false;
    if (Math.hypot(x - WORLD.base.x, z - WORLD.base.z) < 15.5) return false;
    if (Math.hypot(x - WORLD.pond.x, z - WORLD.pond.z) < 9.2) return false;
    if (Math.abs(z - pathZ(x)) < 3.0) return false;
    const h = terrainHeightAt(x, z);
    if (h < world.waterLevel + 0.7) return false;
    const dx = terrainHeightAt(x + 0.9, z) - terrainHeightAt(x - 0.9, z);
    const dz = terrainHeightAt(x, z + 0.9) - terrainHeightAt(x, z - 0.9);
    if (Math.hypot(dx, dz) / 1.8 > 0.62) return false;
    for (const o of occupied) {
      if (Math.hypot(x - o.x, z - o.z) < Math.max(spacing, o.d)) return false;
    }
    return true;
  };

  const plan = [['tree', 18, 3.6], ['deadtree', 6, 3.6], ['rock', 12, 2.7], ['scrap', 8, 2.9], ['bush', 8, 2.7]];
  for (const [kind, count, spacing] of plan) {
    let placed = 0, tries = 0;
    while (placed < count && tries < 900) {
      tries++;
      const rr = 14 + Math.sqrt(rng()) * 42;
      const a = rng() * TAU;
      const x = Math.cos(a) * rr, z = Math.sin(a) * rr;
      if (!free(x, z, spacing)) continue;
      addNode(world, kind, x, z, {});
      block(x, z, spacing);
      placed++;
    }
  }
}

function buildInteractables(world) {
  const { scene, M, tex } = world;
  // Loot crates
  for (let i = 0; i < CRATE_PLACEMENTS.length; i++) {
    const p = CRATE_PLACEMENTS[i];
    const def = CRATE_LOOT[p.loot];
    const g = buildCrate(M, def.label === 'Medical Box' ? tex.crateLabelMed : tex.crateLabel);
    const y = terrainHeightAt(p.x, p.z);
    g.position.set(p.x, y, p.z);
    g.rotation.y = (i % 2 ? -1 : 1) * 0.22 + (i * 0.31);
    scene.add(g);
    const collider = world.addCollider(p.x, p.z, 0.76, { kind: 'crate' });
    const data = {
      type: 'crate', label: def.label, x: p.x, z: p.z, y, group: g, lid: g.userData.lid,
      opened: false, lidT: 0, lootDef: def.loot, collider, aimActive: true,
    };
    collider.ref = data;
    g.traverse((o) => { if (o.isMesh) world.registerAim(o, 'crate', data); });
    world.interactables.push(data);
  }
  // Water barrels
  for (const p of BARREL_PLACEMENTS) {
    const g = buildWaterBarrel(M);
    const y = terrainHeightAt(p.x, p.z);
    g.position.set(p.x, y, p.z);
    g.rotation.y = Math.atan2(WORLD.base.x - p.x, WORLD.base.z - p.z) + Math.PI;
    const waterMesh = g.children.find((c) => c.isMesh && c.material === M.waterDark);
    if (waterMesh) waterMesh.userData.noMerge = true;
    mergeStatic(g);
    scene.add(g);
    const collider = world.addCollider(p.x, p.z, 0.52, { kind: 'barrel' });
    const data = {
      type: 'water', label: 'Water Barrel', x: p.x, z: p.z, y, group: g, charges: 3, maxCharges: 3,
      collider, aimActive: true, waterMesh,
    };
    collider.ref = data;
    g.traverse((o) => { if (o.isMesh) world.registerAim(o, 'water', data); });
    world.interactables.push(data);
  }
}

function buildDecor(world) {
  const { scene, M } = world;
  // Firewood stack by the workshop
  const g = new THREE.Group();
  const y = terrainHeightAt(2.6, -7.0);
  g.position.set(2.6, y, -7.0);
  g.rotation.y = 0.5;
  const logGeo = new THREE.CylinderGeometry(0.115, 0.12, 1.45, 7);
  const rows = [[-0.48, 0.13], [-0.16, 0.13], [0.16, 0.13], [0.48, 0.13], [-0.32, 0.36], [0, 0.36], [0.32, 0.36], [-0.16, 0.58], [0.16, 0.58]];
  for (let i = 0; i < rows.length; i++) {
    const [z, yy] = rows[i];
    const log = new THREE.Mesh(logGeo, i % 3 === 0 ? M.barkDark : M.bark);
    log.rotation.z = Math.PI / 2;
    log.position.set((i % 2) * 0.08 - 0.04, yy, z);
    log.castShadow = true;
    log.receiveShadow = true;
    g.add(log);
  }
  mergeStatic(g);
  scene.add(g);
  world.addCollider(2.6, -7.0, 0.85, { kind: 'woodstack' });
}

// ---------------------------------------------------------------------------
// Harvest nodes
// ---------------------------------------------------------------------------
function addNode(world, kind, x, z, opts = {}) {
  const rng = world.rng;
  const cfg = NODES[kind];
  const baseYaw = rng() * TAU;
  let group, berryMeshes = [];
  const M = world.M;
  if (kind === 'tree') group = buildPine(M, rng);
  else if (kind === 'deadtree') group = buildDeadTree(M, rng);
  else if (kind === 'rock') group = buildRockNode(M, rng);
  else if (kind === 'scrap') group = buildScrapPile(M, rng);
  else if (kind === 'bush') {
    const r = buildBerryBush(M, rng);
    group = r.group;
  }
  mergeGroup(group);
  if (kind === 'bush') {
    berryMeshes = group.children.filter((m) => m.isMesh && m.material === M.berry);
    for (const m of berryMeshes) m.userData.noMerge = true;
  }

  const baseScale = opts.s ?? (kind === 'tree' ? 0.86 + rng() * 0.28 : kind === 'deadtree' ? 0.88 + rng() * 0.25
    : kind === 'rock' ? 0.88 + rng() * 0.26 : kind === 'scrap' ? 0.92 + rng() * 0.18 : 0.9 + rng() * 0.24);
  const y = terrainHeightAt(x, z);
  group.position.set(x, y, z);
  group.rotation.y = baseYaw;
  group.scale.setScalar(baseScale);
  world.scene.add(group);

  const rad = (kind === 'tree' ? 0.52 : kind === 'deadtree' ? 0.46 : kind === 'rock' ? 0.9 : kind === 'scrap' ? 0.82 : 0.62) * baseScale;
  const collider = world.addCollider(x, z, rad, { kind: 'node' });
  const node = {
    kind, cfg, x, z, y, baseY: y, baseYaw, baseScale, group, hp: cfg.hp, maxHp: cfg.hp,
    state: 'alive', active: true, shake: 0, animT: 0, respawn: 0, phase: rng() * TAU,
    berries: berryMeshes, collider,
  };
  collider.ref = node;
  node.hitMeshes = group.children.filter((c) => c.isMesh);
  for (const m of node.hitMeshes) world.registerAim(m, 'node', node);
  world.harvestNodes.push(node);
  return node;
}

function emitNodeHit(world, node, point, depleted) {
  const { debris, glow } = world;
  const px = point?.x ?? node.x, py = point?.y ?? (node.y + 1.2), pz = point?.z ?? node.z;
  if (node.kind === 'tree' || node.kind === 'deadtree') {
    debris.emit(px, py, pz, { count: 11, color: 0xb08454, speed: 3.6, up: 2.2, spread: 0.8, size: 0.095, life: 0.8, gravity: 10, radius: 0.3 });
    debris.emit(px, py + 0.4, pz, { count: 9, color: node.kind === 'tree' ? 0x6f7a4c : 0x79664f, speed: 2.6, up: 1.2, spread: 1.0, size: 0.15, life: 1.25, gravity: 3.5, drag: 1.6, radius: 0.7 });
    if (depleted) debris.emit(node.x, node.y + 1.2, node.z, { count: 22, color: 0x74804f, speed: 4.5, up: 2, spread: 1.3, size: 0.18, life: 1.5, gravity: 3.2, drag: 1.3, radius: 1.4 });
  } else if (node.kind === 'rock') {
    debris.emit(px, py, pz, { count: 12, color: 0x9b958b, speed: 3.8, up: 2.2, spread: 0.8, size: 0.085, life: 0.7, gravity: 11, radius: 0.25 });
    debris.emit(px, py, pz, { count: 5, color: 0x6f6a62, speed: 2.2, up: 1.5, spread: 0.7, size: 0.16, life: 1.1, gravity: 6, drag: 1.0, radius: 0.2 });
  } else if (node.kind === 'scrap') {
    debris.emit(px, py, pz, { count: 8, color: 0x9f6a43, speed: 3.4, up: 2.0, spread: 0.8, size: 0.085, life: 0.75, gravity: 10, radius: 0.3 });
    glow.emit(px, py, pz, { count: 12, color: 0xffb055, speed: 4.6, up: 2.4, spread: 0.9, size: 0.065, sizeEnd: 0.01, life: 0.55, gravity: 6, drag: 0.8, radius: 0.15, alpha: 1, alphaEnd: 0.1 });
  } else if (node.kind === 'bush') {
    debris.emit(px, py, pz, { count: 9, color: 0x6d7a4c, speed: 2.2, up: 1.5, spread: 0.9, size: 0.11, life: 0.9, gravity: 4.5, drag: 1.4, radius: 0.4 });
    debris.emit(px, py, pz, { count: 7, color: 0xb22a2e, speed: 2.8, up: 1.8, spread: 0.8, size: 0.075, life: 0.9, gravity: 10, radius: 0.3 });
  }
}

// ---------------------------------------------------------------------------
// Runtime content methods (mixed into World.prototype)
// ---------------------------------------------------------------------------
export const worldContentMethods = {
  hitNode(node, tool, game, hitPoint) {
    if (!node || !node.active || node.state !== 'alive') return null;
    const cfg = node.cfg;
    node.hp -= tool.nodeDamage;
    node.shake = 0.26;
    const count = Math.max(1, Math.round(cfg.baseYield * tool.nodeYield));
    let bonus = 0, depleted = false;
    if (node.hp <= 0) {
      depleted = true;
      bonus = cfg.bonus;
      node.active = false;
      node.collider.active = false;
      node.animT = 0;
      if (node.kind === 'tree' || node.kind === 'deadtree') {
        node.state = 'falling';
        node.fallYaw = Math.atan2(game.player.pos.x - node.x, game.player.pos.z - node.z);
        if (!Number.isFinite(node.fallYaw)) node.fallYaw = node.baseYaw;
        node.group.rotation.y = node.fallYaw;
      } else {
        node.state = 'depleted';
        if (node.kind === 'bush') for (const b of node.berries) b.visible = false;
      }
    }
    emitNodeHit(this, node, hitPoint, depleted);
    game.audio.harvest(node.kind, depleted);
    return { item: cfg.item, count, bonusItem: cfg.bonusItem, bonus, depleted, name: cfg.name };
  },

  updateNode(node, dt, playerPos) {
    const g = node.group;
    if (node.state === 'alive') {
      if (node.shake > 0) {
        node.shake = Math.max(0, node.shake - dt);
        g.rotation.z = Math.sin((0.26 - node.shake) * 68) * 0.04 * (node.shake / 0.26);
        if (node.shake === 0) g.rotation.z = 0;
      }
      return;
    }
    if (node.state === 'falling') {
      node.animT += dt;
      const p = clamp(node.animT / 0.95, 0, 1);
      g.rotation.x = 1.36 * (p * p);
      if (p >= 1) { node.state = 'fallen'; node.animT = 0; }
    } else if (node.state === 'fallen') {
      node.animT += dt;
      if (node.animT > 2.4) { node.state = 'sinking'; node.animT = 0; }
    } else if (node.state === 'sinking') {
      node.animT += dt;
      const p = clamp(node.animT / 0.7, 0, 1);
      g.scale.setScalar(Math.max(0.02, node.baseScale * (1 - p)));
      g.position.y = node.baseY - p * 1.0;
      if (p >= 1) { node.state = 'gone'; g.visible = false; node.respawn = node.cfg.respawn; }
    } else if (node.state === 'depleted') {
      node.animT += dt;
      const p = clamp(node.animT / 0.55, 0, 1);
      g.scale.setScalar(Math.max(0.02, node.baseScale * (1 - p)));
      g.position.y = node.baseY - p * 0.35;
      if (p >= 1) { node.state = 'gone'; g.visible = false; node.respawn = node.cfg.respawn; }
    } else if (node.state === 'gone') {
      node.respawn -= dt;
      if (node.respawn <= 0) {
        const d = Math.hypot(playerPos.x - node.x, playerPos.z - node.z);
        if (d > 6.5) {
          node.state = 'regrow';
          node.animT = 0;
          node.hp = node.maxHp;
          g.visible = true;
          g.position.set(node.x, node.baseY, node.z);
          g.rotation.set(0, node.baseYaw, 0);
          g.scale.setScalar(0.05);
          for (const b of node.berries) b.visible = true;
        }
      }
    } else if (node.state === 'regrow') {
      node.animT += dt;
      const p = clamp(node.animT / 1.25, 0, 1);
      const s = node.baseScale * (0.08 + 0.92 * smoothstep(0, 1, p));
      g.scale.setScalar(s);
      node.collider.active = p > 0.65;
      if (p >= 1) {
        g.scale.setScalar(node.baseScale);
        node.state = 'alive';
        node.active = true;
        node.collider.active = true;
      }
    }
  },

  openCrate(data) {
    if (!data || data.opened) return null;
    data.opened = true;
    data.aimActive = false;
    data.lidT = 0;
    const loot = {};
    for (const [item, amount] of Object.entries(data.lootDef.loot)) {
      const n = Array.isArray(amount) ? amount[0] + Math.floor(Math.random() * (amount[1] - amount[0] + 1)) : amount;
      if (n > 0) loot[item] = n;
    }
    const y = data.y + 0.55;
    this.debris.emit(data.x, y, data.z, { count: 12, color: 0xcbbd98, speed: 2.6, up: 2.3, spread: 0.7, size: 0.085, life: 0.95, gravity: 7.5, drag: 1.2, radius: 0.3 });
    this.glow.emit(data.x, y, data.z, { count: 10, color: 0xffcf7a, speed: 1.8, up: 2.2, spread: 0.7, size: 0.055, sizeEnd: 0.01, life: 0.8, gravity: -0.5, drag: 1.2, radius: 0.25, alpha: 0.9, alphaEnd: 0.05 });
    return loot;
  },

  useWaterBarrel(data) {
    if (!data || data.charges <= 0) return false;
    data.charges--;
    if (data.charges <= 0) data.aimActive = false;
    if (data.waterMesh) data.waterMesh.visible = data.charges > 0;
    this.debris.emit(data.x, data.y + 0.9, data.z, { count: 10, color: 0x8fb7bd, speed: 1.2, up: 1.6, spread: 0.5, size: 0.06, life: 0.6, gravity: 9, radius: 0.25 });
    return true;
  },

  placeCampfire(x, z) {
    const y = terrainHeightAt(x, z);
    const g = buildCampfireBase(this.M);
    g.position.set(x, y, z);
    g.rotation.y = Math.random() * TAU;
    mergeGroup(g);
    this.scene.add(g);
    const visuals = addFireVisuals(g, this.tex.flame, this.tex.glow, { baseY: 0.28, scale: 0.95, lightDistance: 16, lightIntensity: 30 });
    const collider = this.addCollider(x, z, 0.64, { kind: 'campfire' });
    const fire = {
      kind: 'campfire', x, y, z, radius: 6.6, fuel: 180, maxFuel: 180, cook: true, permanent: false,
      group: g, visuals, phase: Math.random() * TAU, smokeTimer: 0, emberTimer: 0, active: true, collider,
    };
    this.fires.push(fire);
    this.debris.emit(x, y + 0.25, z, { count: 14, color: 0xd9b27d, speed: 3.2, up: 1.8, spread: 0.9, size: 0.085, life: 0.7, gravity: 8.5, radius: 0.4 });
    return fire;
  },

  placeBarricade(x, z, rot) {
    const y = terrainHeightAt(x, z);
    const g = buildBarricade(this.M);
    g.position.set(x, y, z);
    g.rotation.y = rot;
    mergeGroup(g);
    this.scene.add(g);
    const collider = this.addCollider(x, z, 1.42, { kind: 'barricade' });
    const data = {
      type: 'barricade', kind: 'barricade', label: 'Barricade', x, z, y, rot,
      hp: 300, maxHp: 300, group: g, collider, aimActive: true, shake: 0, dead: false, deadT: 0, removed: false,
    };
    collider.ref = data;
    for (const m of g.children) if (m.isMesh) this.registerAim(m, 'barricade', data);
    this.barricades.push(data);
    return data;
  },

  damageBarricade(data, dmg, game) {
    if (!data || data.dead) return;
    data.hp = Math.max(0, data.hp - dmg);
    data.shake = 0.28;
    this.debris.emit(data.x + (Math.random() - 0.5) * 1.8, data.y + 1.1, data.z + (Math.random() - 0.5) * 0.3,
      { count: 10, color: 0xa77c52, speed: 3.2, up: 2.0, spread: 0.9, size: 0.09, life: 0.8, gravity: 9.5, radius: 0.3 });
    if (data.hp <= 0) {
      data.dead = true;
      data.aimActive = false;
      data.collider.active = false;
      data.deadT = 0;
      game?.onBarricadeDestroyed?.(data);
    }
  },

  updateContent(dt, elapsed, env, camera, renderer) {
    const world = this;
    // Harvest nodes
    const ppos = world.playerPos || { x: 0, z: 0 };
    for (const node of world.harvestNodes) world.updateNode(node, dt, ppos);

    // Fires: flicker, fuel, smoke and embers
    for (const f of world.fires) {
      if (f.fuel !== Infinity && f.fuel > 0) {
        f.fuel = Math.max(0, f.fuel - dt);
        if (f.fuel <= 0) {
          f.active = false;
          for (const fl of f.visuals.flames) fl.sprite.visible = false;
          f.visuals.glow.visible = false;
          f.visuals.light.intensity = 0;
          world.smoke.emit(f.x, f.y + 1.2, f.z, { count: 14, color: 0x6d6862, speed: 0.4, up: 2.0, spread: 0.35, size: 0.4, sizeEnd: 2.0, life: 2.6, gravity: -0.35, drag: 0.8, alpha: 0.4, alphaEnd: 0, radius: 0.3 });
          world.onFireOut?.(f);
        }
      }
      if (!f.active) continue;
      const phase = f.phase;
      const flick = 0.84 + 0.11 * Math.sin(elapsed * 11.3 + phase) + 0.07 * Math.sin(elapsed * 23.7 + phase * 2.1) + 0.05 * Math.sin(elapsed * 37.1 + phase * 0.7);
      const v = f.visuals;
      v.flames.forEach((fl, i) => {
        const s = fl.sprite;
        s.visible = true;
        const fx = 0.9 + 0.16 * Math.sin(elapsed * (9 + i * 1.7) + fl.phase + phase);
        const fy = 0.86 + 0.28 * Math.max(0, Math.sin(elapsed * (10.5 + i * 1.3) + fl.phase * 2.2 + phase));
        s.scale.set(fl.sx * fx, fl.sy * fy, 1);
        s.position.x = fl.x + Math.sin(elapsed * 7.3 + fl.phase + phase) * 0.035;
        s.position.y = fl.y + Math.sin(elapsed * 12.1 + fl.phase * 1.7 + phase) * 0.035;
        s.material.opacity = fl.op * (0.82 + 0.2 * flick);
      });
      v.glow.visible = true;
      v.glow.material.opacity = (0.2 + 0.14 * env.nightAmt) * (0.82 + 0.3 * flick);
      const gs = (f.kind === 'barrel' ? 3.7 : 3.2) * (0.92 + 0.14 * flick);
      v.glow.scale.set(gs, gs * 0.82, 1);
      v.light.intensity = (6 + 8 * env.dayFactor + 30 * env.nightAmt) * (0.82 + 0.24 * flick) * (f.kind === 'barrel' ? 1.05 : 0.95);

      f.smokeTimer -= dt;
      if (f.smokeTimer <= 0) {
        f.smokeTimer = 0.15 + Math.random() * 0.07;
        _smokeCol.setHex(0x9b958c).multiplyScalar(0.38 + 0.62 * env.dayFactor);
        world.smoke.emit(f.x + (Math.random() - 0.5) * 0.22, f.y + (f.kind === 'barrel' ? 1.25 : 0.66), f.z + (Math.random() - 0.5) * 0.22, {
          count: 1, color: _smokeCol.getHex(), colorJitter: 0.04, speed: 0.25, up: 0.8 * (0.7 + Math.random() * 0.6), spread: 0.35,
          size: 0.3, sizeEnd: 1.5, life: 2.5, lifeJitter: 0.25, gravity: -0.22, drag: 0.85, alpha: 0.34 + 0.08 * env.nightAmt, alphaEnd: 0, radius: 0.1,
        });
      }
      f.emberTimer -= dt;
      if (f.emberTimer <= 0) {
        f.emberTimer = 0.065 + Math.random() * 0.05;
        world.glow.emit(f.x + (Math.random() - 0.5) * 0.35, f.y + (f.kind === 'barrel' ? 1.15 : 0.55), f.z + (Math.random() - 0.5) * 0.35, {
          count: 1, color: 0xff8e36, speed: 1.6, up: 1.8, spread: 0.45, size: 0.06, sizeEnd: 0.012, life: 0.95, lifeJitter: 0.35,
          gravity: -0.35, drag: 0.7, alpha: 1, alphaEnd: 0.05, radius: 0.16,
        });
      }
    }

    // Beacon blink
    const b = world.beacon;
    if (b) {
      const blink = Math.pow(Math.max(0, Math.sin(elapsed * 2.5 + 0.5)), 6);
      b.mat.opacity = (0.16 + env.nightAmt * 0.84) * (0.22 + blink * 0.9);
      const bs = 3.6 + blink * 1.1;
      b.glow.scale.set(bs, bs, 1);
      b.mesh.material.emissiveIntensity = 1.2 + blink * 5.5;
    }

    // Lantern
    if (world.lanternLight) {
      const lf = 0.9 + 0.1 * Math.sin(elapsed * 15.3) + 0.04 * Math.sin(elapsed * 31.7);
      world.lanternLight.intensity = (1.2 + env.nightAmt * 9.5) * lf;
      if (world.lanternSprite) {
        world.lanternSprite.material.opacity = 0.1 + env.nightAmt * 0.55 * lf;
        const s = 1.0 + env.nightAmt * 0.5;
        world.lanternSprite.scale.set(s, s, 1);
      }
    }

    // Crates (lid opening)
    for (const c of world.interactables) {
      if (c.type !== 'crate') continue;
      if (c.opened && c.lidT < 1) {
        c.lidT = Math.min(1, c.lidT + dt * 2.8);
        if (c.lid) c.lid.rotation.x = -eoc(c.lidT) * 1.95;
      } else if (!c.opened && c.lid) {
        c.lid.rotation.x = 0;
        c.lidT = 0;
      }
    }

    // Barricades (hit shake + collapse)
    for (const bar of world.barricades) {
      if (bar.removed) continue;
      const g = bar.group;
      if (bar.shake > 0) {
        bar.shake = Math.max(0, bar.shake - dt);
        g.rotation.z = Math.sin((0.28 - bar.shake) * 64) * 0.035 * (bar.shake / 0.28);
        if (bar.shake === 0) g.rotation.z = 0;
      }
      if (bar.dead) {
        bar.deadT += dt;
        const p = clamp(bar.deadT / 0.65, 0, 1);
        g.rotation.x = -eoc(p) * 1.35;
        g.position.y = bar.y - p * 0.18;
        if (bar.deadT > 2.6) {
          g.visible = false;
          bar.removed = true;
        }
      }
    }
    if (world.barricades.length > 16) world.barricades = world.barricades.filter((b) => !b.removed);
  },

  resetContent() {
    const world = this;
    // Deployed fires
    for (const f of world.fires) {
      if (f.permanent) {
        f.fuel = Infinity;
        f.active = true;
        continue;
      }
      world.scene.remove(f.group);
      f.collider.active = false;
    }
    world.fires = world.fires.filter((f) => f.permanent);
    // Barricades
    for (const b of world.barricades) {
      world.scene.remove(b.group);
      b.collider.active = false;
    }
    world.barricades = [];
    world.aimMeshes = world.aimMeshes.filter((m) => m.userData.aim && m.userData.aim.type !== 'barricade');
    // Nodes
    for (const n of world.harvestNodes) {
      n.state = 'alive';
      n.active = true;
      n.hp = n.maxHp;
      n.shake = 0;
      n.respawn = 0;
      n.group.visible = true;
      n.group.position.set(n.x, n.baseY, n.z);
      n.group.rotation.set(0, n.baseYaw, 0);
      n.group.scale.setScalar(n.baseScale);
      n.collider.active = true;
      for (const b of n.berries) b.visible = true;
    }
    // Crates and barrels
    for (const c of world.interactables) {
      if (c.type === 'crate') {
        c.opened = false;
        c.lidT = 0;
        c.aimActive = true;
        c.collider.active = true;
        if (c.lid) c.lid.rotation.x = 0;
      } else if (c.type === 'water') {
        c.charges = c.maxCharges;
        c.aimActive = true;
        c.collider.active = true;
        if (c.waterMesh) c.waterMesh.visible = true;
      }
    }
  },
};
