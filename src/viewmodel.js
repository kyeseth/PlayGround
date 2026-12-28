import * as THREE from 'three';
import { clamp, damp } from './utils.js';

// First-person viewmodel: procedural bare hands and craftable tools attached to the camera.
export class ViewModel {
  constructor(camera, world) {
    this.world = world;
    this.root = new THREE.Group();
    this.root.name = 'viewmodel';
    camera.add(this.root);

    this.models = {};
    this.bases = {};
    this.current = 'fists';
    this.swingT = -1;
    this.swingDur = 0.38;
    this.recoil = 0;
    this.flashT = 0;
    this.equipT = 0;
    this.flameT = 0;
    this.swayX = 0;
    this.swayY = 0;

    this._build();
  }

  _mk(geo, mat, parent, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    m.castShadow = false;
    m.receiveShadow = false;
    m.frustumCulled = false;
    parent.add(m);
    return m;
  }

  _build() {
    const w = this.world;
    const M = w.M;
    const skin = new THREE.MeshStandardMaterial({ map: w.tex.skin, color: 0xd6c0a4, roughness: 0.88 });
    const sleeve = new THREE.MeshStandardMaterial({ map: w.tex.clothTarp, color: 0x8a8268, roughness: 0.96 });
    const wrap = new THREE.MeshStandardMaterial({ map: w.tex.clothRed, color: 0xa58d76, roughness: 0.95 });

    // ---- Bare hands -------------------------------------------------------
    {
      const g = new THREE.Group();
      const mkArm = (side) => {
        const arm = new THREE.Group();
        arm.position.set(side * 0.27, -0.37, -0.34);
        arm.rotation.set(-1.12, 0, side * 0.24);
        this._mk(new THREE.CapsuleGeometry(0.056, 0.3, 4, 10), skin, arm, 0, 0.06, 0);
        this._mk(new THREE.CylinderGeometry(0.067, 0.072, 0.16, 10), sleeve, arm, 0, -0.13, 0);
        this._mk(new THREE.CylinderGeometry(0.063, 0.065, 0.08, 10), wrap, arm, 0, 0.01, 0);
        const hand = this._mk(new THREE.SphereGeometry(0.078, 10, 8), skin, arm, 0, 0.265, 0.01);
        hand.scale.set(0.92, 1.04, 1.14);
        g.add(arm);
        return arm;
      };
      mkArm(1);
      mkArm(-1);
      this.models.fists = g;
      this.bases.fists = { pos: [0, 0, 0], rot: [0, 0, 0] };
      this.root.add(g);
    }

    // ---- Stone hatchet ----------------------------------------------------
    {
      const g = new THREE.Group();
      this._mk(new THREE.CylinderGeometry(0.026, 0.032, 0.76, 8), M.woodDark, g, 0, 0.06, 0);
      this._mk(new THREE.CylinderGeometry(0.034, 0.034, 0.2, 8), wrap, g, 0, -0.17, 0);
      this._mk(new THREE.BoxGeometry(0.13, 0.14, 0.052), M.metalGrey, g, -0.035, 0.38, 0);
      this._mk(new THREE.BoxGeometry(0.1, 0.2, 0.026), M.metalRust, g, -0.13, 0.385, 0);
      this._mk(new THREE.BoxGeometry(0.065, 0.07, 0.062), M.metalDark, g, 0.03, 0.33, 0);
      this._mk(new THREE.BoxGeometry(0.12, 0.035, 0.036), M.metalRust, g, -0.03, 0.26, 0);
      this.models.hatchet = g;
      this.bases.hatchet = { pos: [0.32, -0.46, -0.5], rot: [0.2, -0.38, 0.34] };
      this.root.add(g);
    }

    // ---- Wooden spear -----------------------------------------------------
    {
      const g = new THREE.Group();
      this._mk(new THREE.CylinderGeometry(0.024, 0.027, 1.78, 8), M.woodDark, g, 0, 0.05, -0.2, Math.PI / 2, 0, 0);
      this._mk(new THREE.CylinderGeometry(0.03, 0.032, 0.17, 8), wrap, g, 0, 0.05, -0.99, Math.PI / 2, 0, 0);
      this._mk(new THREE.ConeGeometry(0.056, 0.24, 8), M.metalGrey, g, 0, 0.05, -1.25, -Math.PI / 2, 0, 0);
      this._mk(new THREE.SphereGeometry(0.036, 8, 6), M.metalDark, g, 0, 0.05, -1.12);
      this.models.spear = g;
      this.bases.spear = { pos: [0.3, -0.37, -0.55], rot: [0.08, -0.08, 0.12] };
      this.root.add(g);
    }

    // ---- Pipe rifle -------------------------------------------------------
    {
      const g = new THREE.Group();
      this._mk(new THREE.BoxGeometry(0.07, 0.095, 0.52), M.metalDark, g, 0, 0, -0.3);
      this._mk(new THREE.BoxGeometry(0.062, 0.125, 0.36), M.woodDark, g, 0, -0.02, 0.11);
      this._mk(new THREE.BoxGeometry(0.06, 0.15, 0.09), M.wood, g, 0, -0.085, -0.02, 0.35, 0, 0);
      this._mk(new THREE.CylinderGeometry(0.022, 0.022, 0.7, 10), M.metalGrey, g, 0, 0.022, -0.86, Math.PI / 2, 0, 0);
      this._mk(new THREE.CylinderGeometry(0.037, 0.037, 0.22, 10), wrap, g, 0, 0.022, -0.56, Math.PI / 2, 0, 0);
      this._mk(new THREE.TorusGeometry(0.031, 0.012, 6, 14), M.metalRust, g, 0, 0.022, -1.19);
      this._mk(new THREE.BoxGeometry(0.02, 0.045, 0.03), M.metalDark, g, 0, 0.062, -1.08);
      this._mk(new THREE.BoxGeometry(0.04, 0.035, 0.26), M.metalRust, g, 0, 0.058, -0.45);
      this._mk(new THREE.SphereGeometry(0.035, 8, 6), M.metalDark, g, 0, 0.022, -0.03);

      const muzzle = new THREE.Object3D();
      muzzle.position.set(0, 0.022, -1.25);
      g.add(muzzle);
      const flashMat = new THREE.SpriteMaterial({
        map: w.tex.flame, color: 0xffd28a, transparent: true, opacity: 0.95, depthWrite: false,
        blending: THREE.AdditiveBlending, fog: false, rotation: Math.random() * 6.28,
      });
      const flash = new THREE.Sprite(flashMat);
      flash.position.copy(muzzle.position);
      flash.scale.set(0.36, 0.36, 1);
      flash.visible = false;
      flash.renderOrder = 12;
      g.add(flash);
      const light = new THREE.PointLight(0xffb662, 0, 12, 2);
      light.position.copy(muzzle.position);
      g.add(light);
      g.userData = { muzzle, flash, light };

      this.models.rifle = g;
      this.bases.rifle = { pos: [0.25, -0.3, -0.42], rot: [0.03, -0.05, 0.05] };
      this.root.add(g);
    }

    // ---- Torch ------------------------------------------------------------
    {
      const g = new THREE.Group();
      this._mk(new THREE.CylinderGeometry(0.024, 0.031, 0.58, 8), M.barkDark, g, 0, 0.05, 0);
      this._mk(new THREE.CylinderGeometry(0.05, 0.04, 0.18, 10), wrap, g, 0, 0.36, 0);
      this._mk(new THREE.CylinderGeometry(0.064, 0.052, 0.05, 10), M.coalBed, g, 0, 0.45, 0);
      const flames = [];
      const defs = [
        [0, 0.64, 0, 0.26, 0.46, 1],
        [-0.035, 0.59, 0.02, 0.18, 0.32, 0.9],
        [0.035, 0.6, -0.02, 0.17, 0.3, 0.85],
      ];
      for (const [x, y, z, sx, sy, op] of defs) {
        const s = new THREE.Sprite(new THREE.SpriteMaterial({
          map: w.tex.flame, color: 0xffffff, transparent: true, opacity: op, depthWrite: false,
          blending: THREE.AdditiveBlending, fog: false,
        }));
        s.position.set(x, y, z);
        s.scale.set(sx, sy, 1);
        s.renderOrder = 11;
        g.add(s);
        flames.push({ s, x, y, sx, sy, op, ph: Math.random() * 6.28 });
      }
      const glow = new THREE.Sprite(new THREE.SpriteMaterial({
        map: w.tex.glow, color: 0xff9a4a, transparent: true, opacity: 0.34, depthWrite: false,
        blending: THREE.AdditiveBlending, fog: false,
      }));
      glow.position.set(0, 0.62, 0);
      glow.scale.set(1.35, 1.25, 1);
      glow.renderOrder = 10;
      g.add(glow);
      const light = new THREE.PointLight(0xff9a4a, 12, 10, 2);
      light.position.set(0, 0.64, -0.05);
      g.add(light);
      g.userData = { flames, glow, light };

      this.models.torch = g;
      this.bases.torch = { pos: [0.3, -0.39, -0.52], rot: [0.2, -0.12, 0.22] };
      this.root.add(g);
    }

    this.root.traverse((o) => {
      if (o.isSprite) o.frustumCulled = false;
    });
    this.setTool('fists', true);
  }

  setTool(id, instant = false) {
    if (!this.models[id]) id = 'fists';
    if (id === this.current && !instant) return;
    this.current = id;
    for (const k of Object.keys(this.models)) this.models[k].visible = k === id;
    this.swingT = -1;
    this.recoil = 0;
    this.flashT = 0;
    this.equipT = instant ? 0 : 1;
    if (this.models.rifle) {
      this.models.rifle.userData.flash.visible = false;
      this.models.rifle.userData.light.intensity = 0;
    }
  }

  swing(dur = 0.38) {
    this.swingDur = Math.max(0.15, dur);
    this.swingT = 0;
  }

  fireRifle() {
    this.recoil = 1;
    this.flashT = 0.06;
    const u = this.models.rifle.userData;
    u.flash.material.rotation = Math.random() * 6.28;
    const s = 0.3 + Math.random() * 0.2;
    u.flash.scale.set(s, s * 0.86, 1);
    u.flash.visible = true;
    u.light.intensity = 24;
  }

  getMuzzleWorld(target) {
    this.root.updateMatrixWorld(true);
    return this.models.rifle.userData.muzzle.getWorldPosition(target);
  }

  update(dt, s) {
    const hide = !!s.hide;
    this.root.visible = !hide;
    if (hide) return;

    const id = this.current;
    const g = this.models[id];
    const base = this.bases[id];
    const t = s.time || 0;
    const move = clamp(s.moveAmt || 0, 0, 1.4);
    const phase = s.bobPhase || 0;
    const bobScale = (s.sprinting ? 1.5 : 1) * move;

    // Sway from mouse / touch look deltas
    const tsx = clamp(-(s.lookDX || 0) * 0.0006, -0.028, 0.028);
    const tsy = clamp(-(s.lookDY || 0) * 0.0006, -0.028, 0.028);
    this.swayX = damp(this.swayX, tsx, 9, dt);
    this.swayY = damp(this.swayY, tsy, 9, dt);

    this.equipT = Math.max(0, this.equipT - dt * 5.2);
    const eq = this.equipT * this.equipT;
    this.recoil = Math.max(0, this.recoil - dt * 6.5);
    this.flashT -= dt;

    const bobX = Math.sin(phase) * 0.011 * bobScale;
    const bobY = Math.abs(Math.cos(phase)) * 0.013 * bobScale + Math.sin(t * 1.6) * 0.0022;
    let ox = this.swayX + bobX;
    let oy = -eq * 0.3 + bobY - Math.abs(this.swayX) * 0.25 + (s.crouching ? 0.012 : 0);
    let oz = 0;
    let rx = this.swayY * 0.85 + Math.sin(t * 1.3) * 0.004;
    let ry = this.swayX * 1.3;
    let rz = this.swayX * 0.7;

    if (this.swingT >= 0) {
      this.swingT += dt;
      const p = clamp(this.swingT / this.swingDur, 0, 1);
      const e = Math.sin(Math.pow(p, 0.72) * Math.PI);
      if (id === 'fists') {
        ox -= e * 0.17; oy += e * 0.1; oz -= e * 0.36; rx -= e * 0.5; ry += e * 0.22;
      } else if (id === 'hatchet') {
        ox -= e * 0.24; oy += e * 0.06; oz -= e * 0.2; rx -= e * 0.95; ry += e * 0.35; rz += e * 0.6;
      } else if (id === 'spear') {
        ox -= e * 0.09; oy += e * 0.05; oz -= e * 0.64; rx -= e * 0.12; ry += e * 0.05;
      } else if (id === 'torch') {
        ox -= e * 0.09; oz -= e * 0.13; rx -= e * 0.8; rz += e * 0.35;
      }
      if (p >= 1) this.swingT = -1;
    }

    if (id === 'rifle') {
      const k = this.recoil;
      oz += k * 0.1; oy += k * 0.022; rx += k * 0.16; rz -= k * 0.045;
      const u = g.userData;
      u.flash.visible = this.flashT > 0;
      u.light.intensity = this.flashT > 0 ? 24 * clamp(this.flashT / 0.06, 0, 1) : 0;
    }

    if (id === 'torch') {
      this.flameT += dt;
      const u = g.userData;
      for (let i = 0; i < u.flames.length; i++) {
        const f = u.flames[i];
        const fx = 0.92 + 0.14 * Math.sin(this.flameT * (9 + i * 1.9) + f.ph);
        const fy = 0.88 + 0.24 * Math.max(0, Math.sin(this.flameT * (11 + i * 1.4) + f.ph * 2.1));
        f.s.scale.set(f.sx * fx, f.sy * fy, 1);
        f.s.material.opacity = f.op * (0.82 + 0.18 * Math.sin(this.flameT * 17 + f.ph));
        f.s.position.x = f.x + Math.sin(this.flameT * 6.5 + f.ph) * 0.01;
      }
      u.glow.material.opacity = 0.3 + 0.08 * Math.sin(this.flameT * 13.7);
      u.light.intensity = 11 + Math.sin(this.flameT * 15.3) * 1.8 + Math.sin(this.flameT * 31.7) * 0.9;
    }

    g.position.set(base.pos[0] + ox, base.pos[1] + oy, base.pos[2] + oz);
    g.rotation.set(base.rot[0] + rx, base.rot[1] + ry, base.rot[2] + rz);
  }
}
