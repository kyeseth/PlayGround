import * as THREE from 'three';
import { ZOMBIES, ZOMBIE_SPAWNS, WORLD } from './config.js';
import { clamp, lerp, damp, dampAngle, TAU, pickWeighted } from './utils.js';
import { terrainHeightAt } from './terrain.js';

const SHIRTS = {
  walker: [0x9a8e76, 0x7a888c, 0x966a58, 0x828477, 0x8c7d8b],
  runner: [0xa85848, 0x9a4d3e, 0xb06048],
  brute: [0x6b6760, 0x5c5a56],
};

function capsule(r, len, cap = 2, rad = 6) {
  return new THREE.CapsuleGeometry(r, len, cap, rad);
}

export class ZombieManager {
  constructor(scene, world, game) {
    this.scene = scene;
    this.world = world;
    this.game = game;
    this.zombies = [];
    this.spawnTimer = 6;
    this.elapsed = 0;

    const std = (o) => new THREE.MeshStandardMaterial(o);
    this.baseSkin = std({ map: world.tex.skin, color: 0xffffff, roughness: 0.86 });
    this.baseShirt = std({ map: world.tex.clothTarp, color: 0xffffff, roughness: 0.95 });
    this.pants = std({ map: world.tex.clothTarp, color: 0x555b5e, roughness: 0.95 });
    this.boots = std({ color: 0x27231f, roughness: 0.9 });
    this.dark = std({ color: 0x2a1512, roughness: 0.85 });
    this.blood = std({ color: 0x53140f, roughness: 0.62 });
    this.eyeMats = {};
    for (const k of Object.keys(ZOMBIES)) {
      this.eyeMats[k] = new THREE.MeshBasicMaterial({ color: ZOMBIES[k].eye, toneMapped: false, fog: false });
    }
    this.geo = {
      torso: capsule(0.255, 0.38, 3, 8),
      pelvis: new THREE.BoxGeometry(0.43, 0.25, 0.27),
      neck: new THREE.CylinderGeometry(0.075, 0.09, 0.14, 7),
      head: new THREE.IcosahedronGeometry(0.212, 1),
      eye: new THREE.SphereGeometry(0.034, 6, 5),
      mouth: new THREE.BoxGeometry(0.11, 0.045, 0.05),
      upperArm: capsule(0.075, 0.23, 2, 6),
      lowerArm: capsule(0.062, 0.23, 2, 6),
      hand: new THREE.SphereGeometry(0.078, 6, 5),
      thigh: capsule(0.096, 0.23, 2, 6),
      shin: capsule(0.08, 0.24, 2, 6),
      foot: new THREE.BoxGeometry(0.16, 0.1, 0.29),
      rag: new THREE.BoxGeometry(0.17, 0.36, 0.035),
      bloodPatch: new THREE.SphereGeometry(0.09, 6, 5),
    };
    this.tmpV = new THREE.Vector3();
  }

  _part(geo, mat, parent, x, y, z, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0, part = null, hit = false) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.scale.set(sx, sy, sz);
    m.rotation.set(rx, ry, rz);
    m.castShadow = true;
    m.receiveShadow = true;
    if (part) m.userData.part = part;
    if (hit) m.userData.hitTarget = true;
    parent.add(m);
    return m;
  }

  spawn(type, x, z, opts = {}) {
    const cfg = ZOMBIES[type];
    const skinMat = this.baseSkin.clone();
    skinMat.color.setHex(opts.skinColor || (type === 'walker' ? 0xc5cfb2 : type === 'runner' ? 0xd8d6c2 : 0xaab39c));
    const shirtMat = this.baseShirt.clone();
    const palette = SHIRTS[type];
    shirtMat.color.setHex(palette[Math.floor(Math.random() * palette.length)]);
    const eyeMat = this.eyeMats[type];
    const g = this.geo;

    const root = new THREE.Group();
    const body = new THREE.Group();
    root.add(body);

    // torso, pelvis, rags
    const torso = this._part(g.torso, shirtMat, body, 0, 1.24, 0, 1.08, 1.0, 0.72, 0, 0, 0, 'torso', true);
    const pelvis = this._part(g.pelvis, this.pants, body, 0, 0.9, 0, 1, 1, 1, 0, 0, 0, 'pelvis', true);
    // torn cloth hanging from the waist
    this._part(g.rag, shirtMat, body, -0.14, 0.79, 0.12, 1, 0.9 + Math.random() * 0.5, 1, 0.12, 0.2, 0.1);
    this._part(g.rag, shirtMat, body, 0.15, 0.8, 0.1, 1, 0.8 + Math.random() * 0.5, 1, 0.1, -0.25, -0.08);
    this._part(g.rag, shirtMat, body, 0.02, 0.8, -0.14, 1.15, 0.85 + Math.random() * 0.4, 1, -0.12, 0, 0.04);
    this._part(g.rag, shirtMat, body, -0.2, 0.83, -0.04, 0.9, 0.8, 1, 0, 1.2, -0.15);
    // blood stain on the chest
    this._part(g.bloodPatch, this.blood, torso, 0.08, 0.02, 0.2, 0.9, 1.5, 0.25, 0, 0, 0.25);
    this._part(g.bloodPatch, this.blood, torso, -0.06, -0.2, 0.19, 0.65, 0.8, 0.22, 0, 0, -0.2);

    // neck + head group
    this._part(g.neck, skinMat, body, 0, 1.66, 0.01, 1, 1, 1);
    const head = new THREE.Group();
    head.position.set(0, 1.77, 0.03);
    body.add(head);
    const headMesh = this._part(g.head, skinMat, head, 0, 0.08, 0, 0.94, 1.12, 0.95, 0, 0, 0, 'head', true);
    headMesh.rotation.set(0.08, 0, 0.05);
    // brow ridge
    this._part(g.mouth, skinMat, head, 0, 0.19, 0.155, 1.35, 1.0, 1.4, 0.2, 0, 0);
    // mouth
    this._part(g.mouth, this.dark, head, 0, 0.015, 0.197, 1.0, 0.85, 0.5, 0.18, 0, 0);
    // eyes
    this._part(g.eye, eyeMat, head, -0.076, 0.115, 0.185, 1, 0.8, 0.6);
    this._part(g.eye, eyeMat, head, 0.076, 0.115, 0.185, 1, 0.8, 0.6);

    // arms
    const armL = new THREE.Group();
    armL.position.set(-0.335, 1.52, 0);
    body.add(armL);
    this._part(g.upperArm, shirtMat, armL, 0, -0.2, 0, 1.1, 1, 1, 0, 0, 0, null, true);
    const foreL = new THREE.Group();
    foreL.position.set(0, -0.39, 0);
    armL.add(foreL);
    this._part(g.lowerArm, skinMat, foreL, 0, -0.18, 0, 1, 1, 1, 0, 0, 0, null, true);
    this._part(g.hand, skinMat, foreL, 0, -0.385, 0.01, 0.95, 1.15, 0.8);

    const armR = new THREE.Group();
    armR.position.set(0.335, 1.52, 0);
    body.add(armR);
    this._part(g.upperArm, shirtMat, armR, 0, -0.2, 0, 1.1, 1, 1, 0, 0, 0, null, true);
    const foreR = new THREE.Group();
    foreR.position.set(0, -0.39, 0);
    armR.add(foreR);
    this._part(g.lowerArm, skinMat, foreR, 0, -0.18, 0, 1, 1, 1, 0, 0, 0, null, true);
    this._part(g.hand, skinMat, foreR, 0, -0.385, 0.01, 0.95, 1.15, 0.8);

    // legs
    const mkLeg = (side) => {
      const hip = new THREE.Group();
      hip.position.set(side * 0.145, 0.88, 0);
      body.add(hip);
      this._part(g.thigh, this.pants, hip, 0, -0.21, 0, 1.05, 1, 1, 0, 0, 0, 'leg', true);
      const knee = new THREE.Group();
      knee.position.set(0, -0.43, 0);
      hip.add(knee);
      this._part(g.shin, skinMat, knee, 0, -0.2, 0, 0.95, 1, 0.95, 0, 0, 0, 'leg', true);
      this._part(g.foot, this.boots, knee, 0, -0.42, 0.06, 1, 1, 1);
      return { hip, knee };
    };
    const legL = mkLeg(-1);
    const legR = mkLeg(1);

    const wide = type === 'brute' ? 1.14 : 1.0;
    root.scale.set(cfg.scale * wide, cfg.scale, cfg.scale * (type === 'brute' ? 1.08 : 1.0));
    const y = terrainHeightAt(x, z);
    root.position.set(x, y, z);
    root.rotation.y = opts.yaw ?? Math.random() * TAU;

    const z0 = {
      type, cfg, alive: true, removed: false, root, body, head, headMesh, torso,
      armL, armR, foreL, foreR, legL, legR,
      skinMat, shirtMat, eyeMat,
      x, z, y, yaw: root.rotation.y, radius: cfg.radius,
      hp: cfg.hp * (opts.hpMul || 1), maxHp: cfg.hp * (opts.hpMul || 1),
      state: 'wander', attackT: 0, attackHit: false, attackCd: 0, barAttackT: 0, blockBar: null,
      phase: Math.random() * TAU, chaseTimer: 0, wanderTarget: null, wanderTimer: 0, idleTimer: Math.random() * 2,
      hitFlash: 0, staggerT: 0, knock: new THREE.Vector3(), deadT: 0, groanTimer: 2 + Math.random() * 8,
      moving: false, moveAmt: 0, animAttack: 0,
      hitMeshes: [], homeX: x, homeZ: z, onFire: 0,
    };
    // collect hit targets
    body.traverse((o) => {
      if (o.isMesh && o.userData.hitTarget) {
        o.userData.zombie = z0;
        z0.hitMeshes.push(o);
      }
    });
    this.scene.add(root);
    this.zombies.push(z0);
    return z0;
  }

  reset() {
    for (const z of this.zombies) {
      this.scene.remove(z.root);
      z.skinMat.dispose();
      z.shirtMat.dispose();
    }
    this.zombies = [];
    this.spawnTimer = 7;
    for (const s of ZOMBIE_SPAWNS) this.spawn(s.type, s.x, s.z);
  }

  get aliveCount() {
    let c = 0;
    for (const z of this.zombies) if (z.alive) c++;
    return c;
  }

  getHitMeshes() {
    const out = [];
    for (const z of this.zombies) if (z.alive) for (const m of z.hitMeshes) out.push(m);
    return out;
  }

  alertNoise(x, z, radius) {
    for (const zb of this.zombies) {
      if (!zb.alive) continue;
      if (Math.hypot(zb.x - x, zb.z - z) < radius) zb.chaseTimer = Math.max(zb.chaseTimer, 10);
    }
  }

  pickType(env) {
    if (env.night) {
      if (env.day >= 2) return pickWeighted({ walker: 0.52, runner: 0.28, brute: 0.2 });
      return pickWeighted({ walker: 0.72, runner: 0.28 });
    }
    if (env.day >= 2) return pickWeighted({ walker: 0.7, runner: 0.2, brute: 0.1 });
    return pickWeighted({ walker: 0.82, runner: 0.18 });
  }

  findSpawnPoint(playerPos, minD, maxD) {
    for (let i = 0; i < 28; i++) {
      const a = Math.random() * TAU;
      const d = minD + Math.random() * (maxD - minD);
      const x = playerPos.x + Math.cos(a) * d;
      const z = playerPos.z + Math.sin(a) * d;
      if (Math.hypot(x, z) > WORLD.playRadius - 2) continue;
      if (Math.hypot(x - WORLD.pond.x, z - WORLD.pond.z) < 8.8) continue;
      if (Math.abs(z - (3.9 + Math.sin(x * 0.055 + 0.2) * 4.2 + Math.sin(x * 0.13 + 0.4) * 1.15)) < 1.8) continue;
      let blocked = false;
      for (const c of this.world.colliders) {
        if (!c.active) continue;
        if (Math.hypot(x - c.x, z - c.z) < c.r + 0.9) { blocked = true; break; }
      }
      if (blocked) continue;
      return { x, z };
    }
    return null;
  }

  spawnAtPlayerRing(type, playerPos, minD, maxD) {
    const p = this.findSpawnPoint(playerPos, minD, maxD);
    if (!p) return null;
    return this.spawn(type, p.x, p.z);
  }

  spawnWave(count, playerPos, env, minD = 17, maxD = 27) {
    let n = 0;
    for (let i = 0; i < count; i++) {
      const type = this.pickType(env);
      const z = this.spawnAtPlayerRing(type, playerPos, minD, maxD);
      if (z) { z.chaseTimer = 6; n++; }
    }
    return n;
  }

  removeZombie(z) {
    this.scene.remove(z.root);
    z.skinMat.dispose();
    z.shirtMat.dispose();
    const i = this.zombies.indexOf(z);
    if (i >= 0) this.zombies.splice(i, 1);
  }

  // -------------------------------------------------------------------------
  update(dt, elapsed, env, game) {
    this.elapsed = elapsed;
    const player = game.player;
    const ppos = player.pos;

    // Dynamic spawning
    if (game.state === 'playing') {
      this.spawnTimer -= dt;
      const nightCap = 13 + Math.min(3, (env.day - 1) * 2);
      const cap = env.night ? nightCap : 7;
      if (this.spawnTimer <= 0) {
        this.spawnTimer = env.night ? 4.2 + Math.random() * 1.8 : 9 + Math.random() * 3;
        if (this.aliveCount < cap) {
          const type = this.pickType(env);
          const z = this.spawnAtPlayerRing(type, ppos, 27, env.night ? 42 : 38);
          if (z && env.night) z.chaseTimer = 2;
        }
      }
    }

    const nightSpeed = 1 + env.nightAmt * 0.08;
    for (let i = this.zombies.length - 1; i >= 0; i--) {
      const z = this.zombies[i];
      this._updateZombie(z, dt, elapsed, env, game, nightSpeed);
      if (z.removed) {
        this.removeZombie(z);
      }
    }
  }

  _updateZombie(z, dt, elapsed, env, game, nightSpeed) {
    const cfg = z.cfg;
    const player = game.player;
    const root = z.root;

    // hit flash decay
    if (z.hitFlash > 0) {
      z.hitFlash = Math.max(0, z.hitFlash - dt * 4.2);
      const e = z.hitFlash * z.hitFlash;
      z.skinMat.emissive.setHex(0xff5a2a);
      z.shirtMat.emissive.setHex(0xff4a20);
      z.skinMat.emissiveIntensity = e * 2.3;
      z.shirtMat.emissiveIntensity = e * 1.6;
    }

    // ---- dead ----
    if (!z.alive) {
      z.deadT += dt;
      const p = clamp(z.deadT / 0.72, 0, 1);
      root.rotation.x = -1.48 * (p * p);
      const ground = terrainHeightAt(z.x, z.z);
      if (z.deadT > 2.7) {
        const op = clamp((z.deadT - 2.7) / 1.7, 0, 1);
        root.position.y = ground - op * op * 1.25;
        if (op >= 1) z.removed = true;
      }
      return;
    }

    const dx = player.pos.x - z.x, dz = player.pos.z - z.z;
    const dist = Math.hypot(dx, dz) || 0.0001;
    const nx = dx / dist, nz = dz / dist;

    // stagger pauses movement (bullets and heavy hits)
    if (z.staggerT > 0) {
      z.staggerT -= dt;
      this._applyMotion(z, dt, false, 0, 0, 0, game);
      this._animate(z, dt, elapsed, 0, 0, true);
      return;
    }

    z.attackCd = Math.max(0, z.attackCd - dt);

    // ---- senses ----
    const senseMul = env.night ? 1.28 : 0.72;
    const senseRange = cfg.detect * senseMul * (player.sprinting ? 1.3 : 1.0) * (player.crouching ? 0.7 : 1.0) * (player.torchLit ? 1.15 : 1.0);
    if (dist < senseRange) z.chaseTimer = 4.5;
    if (z.chaseTimer > 0) z.chaseTimer -= dt;
    const chasing = z.chaseTimer > 0;

    let moveSpeed = 0, moveX = 0, moveZ = 0, faceX = nx, faceZ = nz;
    let attacking = false, attackPhase = 0;
    z.blockBar = null;

    if (chasing) {
      // Is a barricade between us and dinner?
      if (dist > 1.8) {
        for (const bar of this.world.barricades) {
          if (bar.dead || bar.removed) continue;
          const bx = bar.x - z.x, bz = bar.z - z.z;
          const bd = Math.hypot(bx, bz) || 0.0001;
          if (bd < 2.75) {
            const dot = (bx / bd) * nx + (bz / bd) * nz;
            if (dot > 0.45) { z.blockBar = bar; break; }
          }
        }
      }

      if (z.blockBar) {
        // claw at the barricade
        const bar = z.blockBar;
        faceX = bar.x - z.x; faceZ = bar.z - z.z;
        z.barAttackT += dt;
        const cycle = 1.15;
        attackPhase = (z.barAttackT % cycle) / cycle;
        attacking = true;
        z.animAttack = 1;
        if (z.barAttackT >= cycle) {
          z.barAttackT -= cycle;
          this.world.damageBarricade(bar, cfg.damage * 1.25, game);
          game.audio.zAttack();
        }
        z.state = 'chase';
        this._applyMotion(z, dt, false, 0, 0, 0, game);
        this._animate(z, dt, elapsed, 0, attackPhase, false, true);
        return;
      }
      z.barAttackT = 0;

      if (z.state === 'attack') {
        // committed lunge
        z.attackT += dt;
        faceX = dx; faceZ = dz;
        attacking = true;
        attackPhase = clamp(z.attackT / (cfg.windup + 0.3), 0, 1);
        if (!z.attackHit && z.attackT >= cfg.windup) {
          z.attackHit = true;
          if (dist <= cfg.attackRange + 0.8) {
            game.hurtPlayer(cfg.damage, z);
          }
          game.audio.zAttack();
        }
        if (z.attackT >= cfg.windup + 0.34) {
          z.state = 'chase';
          z.attackT = 0;
          z.attackHit = false;
          z.attackCd = cfg.attackCooldown;
        }
      } else if (dist <= cfg.attackRange && z.attackCd <= 0) {
        z.state = 'attack';
        z.attackT = 0;
        z.attackHit = false;
        attacking = true;
        attackPhase = 0;
      } else {
        z.state = 'chase';
        if (dist > cfg.attackRange * 0.82) {
          moveSpeed = cfg.speed * nightSpeed * (z.type === 'runner' && env.night ? 1.04 : 1.0);
          moveX = nx; moveZ = nz;
        }
      }
    } else {
      // wander / idle around home territory
      z.state = 'wander';
      if (z.wanderTimer > 0) {
        z.wanderTimer -= dt;
        if (z.wanderTarget) {
          const tx = z.wanderTarget.x - z.x, tz = z.wanderTarget.z - z.z;
          const td = Math.hypot(tx, tz);
          if (td > 0.8) {
            moveX = tx / td; moveZ = tz / td;
            faceX = moveX; faceZ = moveZ;
            moveSpeed = cfg.speed * 0.28;
          } else {
            z.wanderTimer = 0;
          }
        }
      } else {
        z.idleTimer -= dt;
        if (z.idleTimer <= 0) {
          const a = Math.random() * TAU, r = 2.5 + Math.random() * 6;
          const wx = z.homeX + Math.cos(a) * r, wz = z.homeZ + Math.sin(a) * r;
          const dp = Math.hypot(wx - WORLD.pond.x, wz - WORLD.pond.z);
          z.wanderTarget = { x: wx, z: wz };
          z.wanderTimer = dp < 7 ? 0 : 4 + Math.random() * 4;
          z.idleTimer = 2.5 + Math.random() * 4.5;
        }
      }
    }

    const baseYaw = Math.atan2(faceX, faceZ);
    z.yaw = dampAngle(z.yaw, baseYaw, chasing ? 9 : 4, dt);
    root.rotation.y = z.yaw;

    // separation from other zombies
    if (moveSpeed > 0) {
      let sx = 0, sz = 0;
      for (const o of this.zombies) {
        if (o === z || !o.alive) continue;
        const ox = z.x - o.x, oz = z.z - o.z;
        const od = Math.hypot(ox, oz);
        const minD = z.radius + o.radius + 0.35;
        if (od < minD && od > 0.001) {
          const f = (minD - od) * 1.5;
          sx += (ox / od) * f; sz += (oz / od) * f;
        }
      }
      moveX += sx; moveZ += sz;
      const ml = Math.hypot(moveX, moveZ) || 1;
      moveX /= ml; moveZ /= ml;
    }

    this._applyMotion(z, dt, moveSpeed > 0, moveX * moveSpeed, moveZ * moveSpeed, 0, game);
    z.moving = moveSpeed > 0;
    z.moveAmt = damp(z.moveAmt, moveSpeed > 0 ? clamp(moveSpeed / cfg.speed, 0.35, 1.2) : 0, 8, dt);
    z.animAttack = attacking && !z.blockBar && z.state === 'attack' ? 1 : 0;

    this._animate(z, dt, elapsed, attackPhase, z.moveAmt, false, false, attacking && z.state === 'attack');

    // groans
    z.groanTimer -= dt;
    if (z.groanTimer <= 0) {
      z.groanTimer = 5 + Math.random() * 8;
      if (dist < 30) {
        const rx = Math.cos(player.yaw), rz = -Math.sin(player.yaw);
        const pan = clamp(((z.x - player.pos.x) * rx + (z.z - player.pos.z) * rz) / 15, -1, 1);
        game.audio.groan(z.type, pan, dist > 15);
      }
    }
  }

  // Movement + world collision + separation from player
  _applyMotion(z, dt, moving, vx, vz, extra, game) {
    const world = this.world;
    z.x += (vx + z.knock.x) * dt;
    z.z += (vz + z.knock.z) * dt;
    z.knock.multiplyScalar(Math.exp(-7 * dt));
    const zr = z.radius;

    // world colliders (circle push-out gives natural sliding)
    const cols = world.colliders;
    for (let i = 0; i < cols.length; i++) {
      const c = cols[i];
      if (!c.active) continue;
      const dx = z.x - c.x, dz = z.z - c.z;
      const minD = c.r + zr * 0.85;
      const d2 = dx * dx + dz * dz;
      if (d2 < minD * minD) {
        const d = Math.sqrt(d2) || 0.0001;
        z.x = c.x + (dx / d) * minD;
        z.z = c.z + (dz / d) * minD;
      }
    }
    // keep away from player's capsule a little
    const pdx = z.x - game.player.pos.x, pdz = z.z - game.player.pos.z;
    const pd = Math.hypot(pdx, pdz);
    const pmin = zr * 0.9 + 0.3;
    if (pd < pmin && pd > 0.0001) {
      z.x = game.player.pos.x + (pdx / pd) * pmin;
      z.z = game.player.pos.z + (pdz / pd) * pmin;
    }
    // world boundary
    const rr = Math.hypot(z.x, z.z);
    const lim = WORLD.playRadius + 3;
    if (rr > lim) { z.x = (z.x / rr) * lim; z.z = (z.z / rr) * lim; }

    const h = terrainHeightAt(z.x, z.z);
    z.y = damp(z.y, h, 14, dt);
    z.root.position.set(z.x, z.y, z.z);
  }

  _animate(z, dt, elapsed, attackPhase, moveAmt, stagger, blocking = false, playerAttack = false) {
    const cfg = z.cfg;
    const body = z.body;
    const phase = z.phase + (z._walkPhase = (z._walkPhase || 0) + dt * (2.6 + moveAmt * 5.4));
    const m = moveAmt;
    const sinP = Math.sin(phase), cosP = Math.cos(phase);

    // legs
    const legSwing = 0.62 * m;
    z.legL.hip.rotation.x = damp(z.legL.hip.rotation.x, sinP * legSwing + 0.04, 14, dt);
    z.legR.hip.rotation.x = damp(z.legR.hip.rotation.x, -sinP * legSwing + 0.04, 14, dt);
    z.legL.knee.rotation.x = damp(z.legL.knee.rotation.x, Math.max(0, -sinP * 0.78 * m) + 0.08 * m + 0.04, 14, dt);
    z.legR.knee.rotation.x = damp(z.legR.knee.rotation.x, Math.max(0, sinP * 0.78 * m) + 0.08 * m + 0.04, 14, dt);

    // body bob & lean
    const bob = Math.abs(Math.sin(phase)) * 0.045 * m;
    const leanBase = z.type === 'runner' ? 0.24 : z.type === 'brute' ? 0.12 : 0.09;
    let lunge = 0;
    if (z.state === 'attack') {
      lunge = Math.sin(clamp(attackPhase, 0, 1) * Math.PI) * 0.26;
    } else if (blocking) lunge = Math.sin(clamp(attackPhase, 0, 1) * Math.PI) * 0.14;
    body.position.y = damp(body.position.y, bob - (z.staggerT > 0 ? 0.03 : 0), 12, dt);
    body.rotation.x = damp(body.rotation.x, leanBase + lunge + (z.staggerT > 0 ? -0.2 : 0), 10, dt);
    body.rotation.z = damp(body.rotation.z, sinP * 0.055 * m + Math.sin(elapsed * 1.3 + z.phase) * 0.02, 8, dt);

    // arms — reaching forward, or raised and slammed when attacking
    let armPose = -1.13 + Math.sin(phase) * 0.08 * m;
    let armPoseR = -1.13 - Math.sin(phase) * 0.08 * m;
    if (playerAttack || blocking) {
      const p = clamp(attackPhase, 0, 1);
      const wind = z.type === 'brute' ? 0.42 : 0.34;
      if (p < wind) {
        const k = p / wind;
        armPose = armPoseR = lerp(-1.13, -2.5, k * k);
      } else {
        const k = clamp((p - wind) / (1 - wind), 0, 1);
        armPose = armPoseR = lerp(-2.5, -0.42, Math.min(1, k * 1.7));
      }
    } else if (stagger) {
      armPose = -0.7; armPoseR = -0.9;
    }
    if (z.type === 'brute') {
      // Brutes swing their arms wide and heavy
      z.armL.rotation.z = damp(z.armL.rotation.z, -0.28 + Math.sin(phase * 0.5) * 0.05, 8, dt);
      z.armR.rotation.z = damp(z.armR.rotation.z, 0.28 - Math.sin(phase * 0.5) * 0.05, 8, dt);
    } else {
      z.armL.rotation.z = damp(z.armL.rotation.z, -0.13, 8, dt);
      z.armR.rotation.z = damp(z.armR.rotation.z, 0.13, 8, dt);
    }
    z.armL.rotation.x = damp(z.armL.rotation.x, armPose + Math.sin(elapsed * 2.1 + z.phase) * 0.04, 16, dt);
    z.armR.rotation.x = damp(z.armR.rotation.x, armPoseR + Math.sin(elapsed * 2.4 + z.phase + 1.1) * 0.04, 16, dt);
    const foreBase = z.type === 'runner' ? -0.55 : -0.22;
    z.foreL.rotation.x = damp(z.foreL.rotation.x, foreBase + Math.sin(elapsed * 3 + z.phase) * 0.06, 10, dt);
    z.foreR.rotation.x = damp(z.foreR.rotation.x, foreBase + Math.sin(elapsed * 3.3 + z.phase + 0.7) * 0.06, 10, dt);
    z.foreL.rotation.z = -0.06; z.foreR.rotation.z = 0.06;

    // head twitches
    z.head.rotation.y = Math.sin(elapsed * 2.1 + z.phase * 1.7) * 0.16 + (z.type === 'runner' ? Math.sin(elapsed * 6.3 + z.phase) * 0.1 : 0);
    z.head.rotation.z = Math.sin(elapsed * 1.6 + z.phase * 0.6) * 0.09;
    z.head.rotation.x = Math.sin(elapsed * 2.9 + z.phase) * 0.05 + (z.type === 'runner' ? -0.12 : 0);
  }
}
