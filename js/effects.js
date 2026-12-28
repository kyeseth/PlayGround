// FRENZY — particles, ground fires, explosive barrels, shockwave rings
import { TAU, clamp, lerp, rgba } from './world-data.js';

const rnd = (a, b) => a + Math.random() * (b - a);

export class Effects {
  constructor(game) {
    this.game = game;
    this.particles = [];
    this.rings = [];
    this.fires = [];
    this.ambientT = 0;
  }

  clear() {
    this.particles.length = 0;
    this.rings.length = 0;
    this.fires.length = 0;
    this.ambientT = 0;
  }

  addParticle(p) {
    if (this.particles.length > 560) this.particles.shift();
    this.particles.push(p);
  }

  blood(x, y, dx, dy, count = 6, power = 1) {
    const base = Math.atan2(dy, dx);
    for (let i = 0; i < count; i++) {
      const a = base + rnd(-0.75, 0.75);
      const sp = rnd(60, 290) * power;
      const life = rnd(0.28, 0.62);
      this.addParticle({
        kind: 'blood', x: x + rnd(-4, 4), y: y + rnd(-4, 4),
        vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
        life, maxLife: life, size: rnd(1.4, 3.4) * power,
        color: [128 + rnd(-18, 22), 18, 24], drag: 3.6, grav: 30, add: false,
      });
    }
    // a few dark droplets that fall slower
    for (let i = 0; i < Math.ceil(count * 0.3); i++) {
      const a = base + rnd(-1.1, 1.1), sp = rnd(25, 110) * power;
      const life = rnd(0.4, 0.8);
      this.addParticle({
        kind: 'blood', x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
        life, maxLife: life, size: rnd(2.2, 4.4) * power,
        color: [88, 12, 20], drag: 4.5, grav: 0, add: false,
      });
    }
  }

  sparks(x, y, dx, dy, count = 5, color = [255, 190, 95], speed = 230) {
    const base = Math.atan2(dy, dx);
    for (let i = 0; i < count; i++) {
      const a = base + rnd(-1.25, 1.25), sp = rnd(0.3, 1.15) * speed;
      const life = rnd(0.14, 0.38);
      this.addParticle({
        kind: 'spark', x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
        life, maxLife: life, size: rnd(1.1, 2.2),
        color, drag: 3.2, add: true,
      });
    }
  }

  dust(x, y, count = 4, color = [148, 138, 122], spread = 55) {
    for (let i = 0; i < count; i++) {
      const a = rnd(0, TAU), sp = rnd(0.2, 1) * spread;
      const life = rnd(0.3, 0.72);
      this.addParticle({
        kind: 'dust', x: x + rnd(-5, 5), y: y + rnd(-5, 5),
        vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
        life, maxLife: life, size: rnd(5, 12), color, drag: 3.6, add: false,
        grow: true,
      });
    }
  }

  smoke(x, y, count = 3, scale = 1, color = [55, 60, 68]) {
    for (let i = 0; i < count; i++) {
      const a = rnd(0, TAU), sp = rnd(8, 46) * scale;
      const life = rnd(0.45, 1.25);
      this.addParticle({
        kind: 'smoke', x: x + rnd(-6, 6) * scale, y: y + rnd(-6, 6) * scale,
        vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 12,
        life, maxLife: life, size: rnd(8, 18) * scale, color, drag: 2.1, add: false, grow: true,
      });
    }
  }

  ember(x, y, power = 1, color = [255, 170, 70]) {
    const a = rnd(0, TAU), sp = rnd(12, 85) * power;
    const life = rnd(0.45, 1.15);
    this.addParticle({
      kind: 'ember', x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - rnd(10, 44),
      life, maxLife: life, size: rnd(1.1, 2.5), color, drag: 1.7, add: true, wob: rnd(0, 6),
    });
  }

  casing(x, y, angle, shotgun = false) {
    const a = angle + Math.PI / 2 + rnd(-0.35, 0.35);
    const sp = rnd(110, 190);
    const life = rnd(0.55, 0.85);
    this.addParticle({
      kind: 'casing', x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
      life, maxLife: life, size: shotgun ? 3.6 : 2.8, rot: rnd(0, TAU), vr: rnd(-16, 16),
      color: shotgun ? [190, 70, 52] : [226, 178, 86], drag: 3.8, add: false,
    });
  }

  ring(x, y, r0, r1, life, color = [255, 180, 80], width = 3) {
    this.rings.push({ x, y, r0, r1, life, maxLife: life, color, width });
  }

  addFire(x, y, r, life, seed = Math.random() * 10) {
    const flames = [];
    const n = Math.max(14, Math.round(r * 0.2));
    for (let i = 0; i < n; i++) {
      const a = rnd(0, TAU), d = Math.sqrt(Math.random()) * r * 0.72;
      flames.push({ a, d, s: rnd(11, 23) * (r / 94), ph: rnd(0, TAU), sp: rnd(4.4, 9), ox: rnd(-0.35, 0.35) });
    }
    this.fires.push({ x, y, r, life, maxLife: life, seed, acc: 0, flames });
  }

  explodeAt(x, y, radius = 120) {
    this.ring(x, y, 18, radius * 2.15, 0.5, [255, 176, 90], 5);
    this.ring(x, y, 8, radius * 1.45, 0.36, [255, 236, 190], 3);
    for (let i = 0; i < 26; i++) {
      const a = rnd(0, TAU), sp = rnd(120, 440);
      const life = rnd(0.28, 0.62);
      this.addParticle({
        kind: 'spark', x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
        life, maxLife: life, size: rnd(1.4, 3.2), color: [255, 168 + rnd(0, 60), 80], drag: 3.4, add: true,
      });
    }
    this.smoke(x, y, 9, 1.6, [42, 42, 46]);
    this.dust(x, y, 8, [120, 98, 80], 200);
  }

  update(dt) {
    const P = this.particles;
    for (let i = P.length - 1; i >= 0; i--) {
      const p = P[i];
      p.life -= dt;
      if (p.life <= 0) { P.splice(i, 1); continue; }
      const k = Math.exp(-(p.drag || 2) * dt);
      p.vx *= k; p.vy *= k;
      if (p.grav) p.vy += p.grav * dt;
      if (p.wob) p.x += Math.sin((p.life + p.wob) * 9) * 16 * dt;
      p.x += p.vx * dt; p.y += p.vy * dt;
      if (p.vr) p.rot += p.vr * dt;
    }
    for (let i = this.rings.length - 1; i >= 0; i--) {
      this.rings[i].life -= dt;
      if (this.rings[i].life <= 0) this.rings.splice(i, 1);
    }
    for (let i = this.fires.length - 1; i >= 0; i--) {
      const f = this.fires[i];
      f.life -= dt;
      if (f.life <= 0) { this.fires.splice(i, 1); continue; }
      // embers & thin smoke off the flames
      f.acc += dt * (rnd(9, 15) * (f.life < 0.8 ? f.life / 0.8 : 1));
      while (f.acc > 1) {
        f.acc -= 1;
        const a = rnd(0, TAU), d = Math.sqrt(Math.random()) * f.r * 0.72;
        this.ember(f.x + Math.cos(a) * d, f.y + Math.sin(a) * d, 1);
      }
      if (Math.random() < dt * 3.2) this.smoke(f.x + rnd(-f.r * 0.4, f.r * 0.4), f.y + rnd(-f.r * 0.4, f.r * 0.4), 1, 0.85, [40, 36, 36]);
    }
    // ambient sparks drifting off burning barrels & wreck lights
    this.ambientT += dt;
    const barrels = this.game.barrels;
    if (this.ambientT > 0.11) {
      this.ambientT = 0;
      if (barrels) {
        const alive = barrels.filter(b => b.alive);
        if (alive.length) {
          const b = alive[(Math.random() * alive.length) | 0];
          this.ember(b.x + rnd(-9, 9), b.y - 8 + rnd(-4, 4), 0.85);
          if (Math.random() < 0.35) this.smoke(b.x + rnd(-4, 4), b.y - 12, 1, 0.55, [46, 40, 38]);
        }
      }
    }
  }

  /* ------------------------------ drawing ------------------------------ */
  drawFires(ctx, t) {
    if (!this.fires.length) return;
    ctx.save();
    for (const f of this.fires) {
      const fade = f.life < 0.75 ? clamp(f.life / 0.75, 0, 1) : 1;
      ctx.save();
      ctx.translate(f.x, f.y);
      // scorched tarmac
      const base = ctx.createRadialGradient(0, 0, f.r * 0.1, 0, 0, f.r * 1.04);
      base.addColorStop(0, `rgba(8, 5, 4, ${0.72 * fade})`);
      base.addColorStop(0.62, `rgba(12, 8, 6, ${0.44 * fade})`);
      base.addColorStop(1, 'rgba(12, 8, 6, 0)');
      ctx.fillStyle = base;
      ctx.beginPath(); ctx.arc(0, 0, f.r * 1.04, 0, TAU); ctx.fill();
      // glowing coals under the flames
      ctx.globalCompositeOperation = 'lighter';
      const coal = ctx.createRadialGradient(0, 0, 2, 0, 0, f.r * 0.66);
      coal.addColorStop(0, `rgba(255, 116, 36, ${0.34 * fade})`);
      coal.addColorStop(0.55, `rgba(210, 62, 16, ${0.18 * fade})`);
      coal.addColorStop(1, 'rgba(160, 40, 8, 0)');
      ctx.fillStyle = coal;
      ctx.beginPath(); ctx.arc(0, 0, f.r * 0.66, 0, TAU); ctx.fill();
      // flame blobs
      for (let i = 0; i < f.flames.length; i++) {
        const fl = f.flames[i];
        const flick = 0.7 + 0.3 * Math.sin(t * fl.sp + fl.ph);
        const x = Math.cos(fl.a) * fl.d, y = Math.sin(fl.a) * fl.d;
        const s = fl.s * flick * (0.55 + 0.45 * fade) * (0.72 + 0.28 * Math.sin(t * fl.sp * 1.7 + fl.ph * 2));
        // outer red-orange
        ctx.fillStyle = `rgba(240, 74, 20, ${0.34 * fade})`;
        ctx.beginPath(); ctx.ellipse(x, y, s, s * 1.22, 0.5 + fl.ox, 0, TAU); ctx.fill();
        // mid orange
        ctx.fillStyle = `rgba(255, 132, 34, ${0.52 * fade})`;
        ctx.beginPath(); ctx.ellipse(x - 1, y - 1, s * 0.68, s * 0.8, 0.5 + fl.ox, 0, TAU); ctx.fill();
        // hot core
        ctx.fillStyle = `rgba(255, 224, 140, ${0.66 * fade})`;
        ctx.beginPath(); ctx.ellipse(x - 2, y - 2, s * 0.34, s * 0.42, 0.4, 0, TAU); ctx.fill();
      }
      ctx.restore();
    }
    ctx.restore();
  }

  drawFireGlow(ctx, t) {
    if (!this.fires.length) return;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const f of this.fires) {
      const fade = f.life < 0.75 ? clamp(f.life / 0.75, 0, 1) : 1;
      const flick = 0.88 + 0.12 * Math.sin(t * 9 + f.seed * 3);
      const R = f.r * 1.95;
      const g = ctx.createRadialGradient(f.x, f.y, 6, f.x, f.y, R);
      g.addColorStop(0, `rgba(255, 148, 60, ${0.34 * fade * flick})`);
      g.addColorStop(0.4, `rgba(255, 96, 30, ${0.15 * fade * flick})`);
      g.addColorStop(1, 'rgba(255, 70, 20, 0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(f.x, f.y, R, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }

  drawBarrels(ctx, t, barrels) {
    if (!barrels) return;
    for (const b of barrels) {
      if (!b.alive) continue;
      const wr = 1 + 0.03 * Math.sin(t * 8 + b.seed);
      ctx.save();
      ctx.translate(b.x, b.y);
      // shadow
      ctx.fillStyle = 'rgba(0,0,0,0.5)';
      ctx.beginPath(); ctx.ellipse(4, 6, 22 * wr, 17 * wr, 0, 0, TAU); ctx.fill();
      // drum body
      const g = ctx.createRadialGradient(-7, -8, 2, 0, 0, 21);
      g.addColorStop(0, b.flash > 0 ? '#ffe4c4' : '#b74230');
      g.addColorStop(0.5, '#8a2c22');
      g.addColorStop(1, '#3a1614');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(0, 0, 19, 0, TAU); ctx.fill();
      ctx.strokeStyle = '#1c0d0c'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(0, 0, 19, 0, TAU); ctx.stroke();
      // ribs
      ctx.strokeStyle = 'rgba(255, 170, 120, 0.22)'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(0, 0, 15.6, 0, TAU); ctx.stroke();
      ctx.strokeStyle = 'rgba(18, 8, 8, 0.6)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(0, 0, 12.2, 0, TAU); ctx.stroke();
      // hazard wedge
      ctx.save(); ctx.rotate(0.6 + b.seed);
      ctx.fillStyle = 'rgba(245, 192, 74, 0.85)';
      ctx.beginPath(); ctx.moveTo(-16, -4.5); ctx.lineTo(16, -8.5); ctx.lineTo(16, -3.5); ctx.lineTo(-16, 0.5); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(20, 14, 12, 0.85)';
      for (let i = -2; i <= 2; i++) { ctx.save(); ctx.translate(i * 7, -6); ctx.rotate(-0.55); ctx.fillRect(-1.3, -6, 2.6, 11); ctx.restore(); }
      ctx.restore();
      // lid + fire hole
      const lid = ctx.createRadialGradient(-3, -3, 1, 0, 0, 11.5);
      lid.addColorStop(0, '#67362b'); lid.addColorStop(1, '#2a1412');
      ctx.fillStyle = lid; ctx.beginPath(); ctx.arc(0, 0, 11.2, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgba(10, 5, 5, 0.7)'; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.fillStyle = '#120807'; ctx.beginPath(); ctx.arc(0, 0, 6.6, 0, TAU); ctx.fill();
      ctx.restore();
    }
  }

  drawBarrelGlow(ctx, t, barrels) {
    if (!barrels) return;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const b of barrels) {
      if (!b.alive) continue;
      const flick = 0.8 + 0.2 * Math.sin(t * 11 + b.seed) * Math.sin(t * 3.7 + b.seed * 2);
      const g = ctx.createRadialGradient(b.x, b.y, 4, b.x, b.y, 94);
      g.addColorStop(0, `rgba(255, 140, 56, ${0.34 * flick})`);
      g.addColorStop(0.45, `rgba(255, 92, 30, ${0.13 * flick})`);
      g.addColorStop(1, 'rgba(255, 70, 20, 0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(b.x, b.y, 94, 0, TAU); ctx.fill();
      // loose flames licking out of the top
      ctx.save(); ctx.translate(b.x, b.y);
      for (let i = 0; i < 4; i++) {
        const a = i * 1.7 + b.seed + Math.sin(t * 5 + i) * 0.35;
        const r = 3.4 + Math.sin(t * 8 + i * 2.1) * 1.5;
        const fx = Math.cos(a) * 3.2, fy = Math.sin(a) * 3.2 - 2.5;
        ctx.fillStyle = `rgba(255, 116, 32, ${0.62 * flick})`;
        ctx.beginPath(); ctx.ellipse(fx, fy - 3, r, r * 1.6, a * 0.3, 0, TAU); ctx.fill();
        ctx.fillStyle = `rgba(255, 224, 130, ${0.72 * flick})`;
        ctx.beginPath(); ctx.ellipse(fx, fy - 4, r * 0.5, r * 0.9, 0, 0, TAU); ctx.fill();
      }
      ctx.restore();
    }
    ctx.restore();
  }

  drawParticles(ctx) {
    const P = this.particles;
    if (!P.length) return;
    ctx.save();
    for (let i = 0; i < P.length; i++) {
      const p = P[i];
      if (p.add) continue;
      const a = clamp(p.life / p.maxLife, 0, 1);
      if (p.kind === 'blood') {
        ctx.fillStyle = rgba(p.color, 0.82 * Math.min(1, a * 2.4));
        const sp = Math.hypot(p.vx, p.vy);
        const st = Math.min(0.03, sp * 0.00012);
        ctx.beginPath();
        ctx.ellipse(p.x, p.y, p.size * (0.7 + a * 0.5) + sp * st * 0.3, p.size * (0.7 + a * 0.3), Math.atan2(p.vy, p.vx), 0, TAU);
        ctx.fill();
      } else if (p.kind === 'dust' || p.kind === 'smoke') {
        const s = p.size * (p.grow ? (1.6 - a * 0.6) : 1);
        const alpha = (p.kind === 'smoke' ? 0.3 : 0.2) * a;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, s);
        g.addColorStop(0, rgba(p.color, alpha)); g.addColorStop(1, rgba(p.color, 0));
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, s, 0, TAU); ctx.fill();
      } else if (p.kind === 'casing') {
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.globalAlpha = Math.min(1, a * 2);
        ctx.fillStyle = rgba(p.color, 0.95);
        ctx.fillRect(-p.size, -p.size * 0.35, p.size * 2, p.size * 0.7);
        ctx.fillStyle = 'rgba(255,255,255,0.32)';
        ctx.fillRect(-p.size * 0.8, -p.size * 0.35, p.size * 0.6, p.size * 0.25);
        ctx.restore();
      }
    }
    ctx.restore();
  }

  drawGlow(ctx, t) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    // shockwave rings
    for (let i = 0; i < this.rings.length; i++) {
      const r = this.rings[i];
      const k = 1 - r.life / r.maxLife;
      const ease = 1 - Math.pow(1 - k, 2.2);
      const rad = lerp(r.r0, r.r1, ease);
      const a = Math.pow(1 - k, 1.35);
      ctx.strokeStyle = rgba(r.color, 0.85 * a);
      ctx.lineWidth = r.width * (0.35 + 0.65 * (1 - k));
      ctx.beginPath(); ctx.arc(r.x, r.y, rad, 0, TAU); ctx.stroke();
    }
    // sparks & embers
    const P = this.particles;
    for (let i = 0; i < P.length; i++) {
      const p = P[i];
      if (!p.add) continue;
      const a = clamp(p.life / p.maxLife, 0, 1);
      if (p.kind === 'spark') {
        const len = clamp(Math.hypot(p.vx, p.vy) * 0.03, 2, 16);
        const l = Math.hypot(p.vx, p.vy) || 1;
        ctx.strokeStyle = rgba(p.color, Math.min(1, a * 1.8));
        ctx.lineWidth = p.size;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - (p.vx / l) * len, p.y - (p.vy / l) * len);
        ctx.stroke();
      } else if (p.kind === 'ember') {
        const fl = 0.72 + 0.28 * Math.sin(p.life * 18 + p.x);
        ctx.fillStyle = rgba(p.color, Math.min(1, a * 1.5) * fl);
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size * (0.6 + a * 0.6), 0, TAU); ctx.fill();
      }
    }
    ctx.restore();
  }
}
