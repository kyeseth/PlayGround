// FRENZY — vector-drawn survivors and the afflicted (top-down)
import { WEAPONS } from './config.js';
import { rr, rgba, rng, TAU, clamp, lerp } from './world-data.js';

/* ------------------------------ palette helpers ------------------------------ */
const SKINS = ['#c8a88e', '#b89880', '#d3b196', '#a88b77', '#c2a083'];
const HAIRS = ['#1d1613', '#2a1d16', '#3a2a1e', '#151110', '#4a3523', '#6e675f'];
const SHIRTS = ['#4c6172', '#6a5c4c', '#51604c', '#6e4d46', '#5d5768', '#7b6c55', '#3e5460', '#725a4c', '#566b63', '#83725c'];
const PANTS = ['#242c36', '#2f2a28', '#26323a', '#302b36', '#3b342c'];
const RUNNER_COLORS = ['#c93f32', '#d7642e', '#b73a4c', '#d08b2e', '#c9502e'];
const GOWN = ['#cfc9bb', '#d6d1c6', '#bfc4c0'];

function hashSeed(seed) { const r = rng((seed || 1) * 7919 + 13); return { a: r(), b: r(), c: r(), d: r(), e: r() }; }
function pick(arr, v) { return arr[Math.floor(v * arr.length) % arr.length]; }

/** Precompute a stable look for an enemy from its seed + type. */
export function enemyLook(e) {
  const h = hashSeed(e.seed + (e.type === 'runner' ? 100 : e.type === 'brute' ? 300 : e.type === 'screamer' ? 500 : e.type === 'warden' ? 900 : 0));
  const skin = pick(SKINS, h.a);
  if (e.type === 'runner') return { skin, hair: pick(HAIRS, h.b), hairStyle: h.c < 0.45 ? 1 : 0, shirt: pick(RUNNER_COLORS, h.d), pants: pick(PANTS, h.c), blood: h.e };
  if (e.type === 'screamer') return { skin: '#d7c4b3', hair: '#171312', hairStyle: 2, shirt: pick(GOWN, h.b), pants: '#b9b3a8', blood: 0.35 + h.e * 0.5 };
  if (e.type === 'brute') return { skin: pick(SKINS, h.b), hair: h.c < 0.3 ? pick(HAIRS, h.d) : '#2a211b', hairStyle: h.c < 0.3 ? 0 : 3, shirt: pick(['#3a3b38', '#423a32', '#34393f', '#4a3e35'], h.d), pants: '#25282d', blood: 0.5 + h.e * 0.5 };
  if (e.type === 'warden') return { skin: skin, hair: '#191512', hairStyle: 3, shirt: '#1d2c40', pants: '#131b28', blood: 0.6 };
  return { skin, hair: pick(HAIRS, h.b), hairStyle: h.c < 0.25 ? 1 : h.c < 0.5 ? 4 : 0, shirt: pick(SHIRTS, h.d), pants: pick(PANTS, h.c), blood: h.e };
}

/* ------------------------------ PLAYER ------------------------------ */
export function drawPlayer(ctx, p, t) {
  const W = WEAPONS[p.weapon];
  const recoil = clamp(p.recoil || 0, 0, 1);
  const speedNorm = clamp(p.speedNorm || 0, 0, 1);
  const walk = (p.moveT || 0) * (8.5 + speedNorm * 7);
  const swinging = (p.meleeT || 0) > 0;
  const reloading = (p.reloadT || 0) > 0;
  const dashing = (p.dashT || 0) > 0;

  // soft locator ring on the tarmac
  ctx.save();
  ctx.translate(p.x, p.y);
  const pulse = 0.5 + 0.5 * Math.sin(t * 3.2);
  ctx.strokeStyle = `rgba(255, 182, 72, ${0.2 + pulse * 0.1})`;
  ctx.lineWidth = 1.6; ctx.setLineDash([5, 7]); ctx.lineDashOffset = -t * 10;
  ctx.beginPath(); ctx.arc(0, 0, 26 + pulse * 2, 0, TAU); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = 'rgba(255, 182, 72, 0.55)';
  ctx.save(); ctx.rotate(p.angle); ctx.beginPath(); ctx.moveTo(31, 0); ctx.lineTo(24, -4); ctx.lineTo(24, 4); ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.restore();

  // dash afterimages
  if (dashing) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 1; i <= 3; i++) {
      const k = i / 4;
      ctx.strokeStyle = `rgba(71, 215, 193, ${0.2 * (1 - k)})`;
      ctx.lineWidth = 12 * (1 - k * 0.4); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(p.x - Math.cos(p.dashDir) * (16 + i * 15), p.y - Math.sin(p.dashDir) * (16 + i * 15));
      ctx.lineTo(p.x - Math.cos(p.dashDir) * (42 + i * 22), p.y - Math.sin(p.dashDir) * (42 + i * 22)); ctx.stroke();
    }
    ctx.restore();
  }

  ctx.save();
  ctx.translate(p.x, p.y);
  // shadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
  ctx.beginPath(); ctx.ellipse(3, 6, 19, 14, p.angle, 0, TAU); ctx.fill();
  ctx.rotate(p.angle);
  const rec = W.id === 'shotgun' ? 6 : 3.2;
  const bodyRecoil = -recoil * rec * 0.35;

  // legs / boots
  const stride = Math.sin(walk) * 5 * (0.4 + speedNorm * 0.6);
  ctx.fillStyle = '#142027';
  rr(ctx, -7 + stride, -9.5, 13, 6.5, 3); ctx.fill();
  rr(ctx, -7 - stride, 3, 13, 6.5, 3); ctx.fill();
  ctx.fillStyle = 'rgba(190, 170, 140, 0.2)';
  rr(ctx, 0 + stride, -9, 4, 5.2, 2); ctx.fill(); rr(ctx, 0 - stride, 3.4, 4, 5.2, 2); ctx.fill();

  // backpack
  ctx.fillStyle = '#0d2c32';
  rr(ctx, -17, -10.5, 14, 21, 5); ctx.fill();
  ctx.strokeStyle = '#07191d'; ctx.lineWidth = 2; rr(ctx, -16, -9.5, 12, 19, 4); ctx.stroke();
  ctx.fillStyle = '#1c5558'; rr(ctx, -14.5, -8, 8.5, 16, 3); ctx.fill();
  ctx.fillStyle = '#e0b25a'; ctx.fillRect(-12, -4.5, 4, 1.8); ctx.fillRect(-12, 2.5, 4, 1.8);
  ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-13, -7); ctx.lineTo(-8, -7); ctx.stroke();
  // rolled blanket on top of pack
  ctx.fillStyle = '#9a6a42'; rr(ctx, -17, -12.5, 8, 3.6, 2); ctx.fill(); rr(ctx, -17, 9, 8, 3.6, 2); ctx.fill();

  // torso / jacket
  ctx.save(); ctx.translate(bodyRecoil, 0);
  const jg = ctx.createLinearGradient(0, -15, 0, 15);
  jg.addColorStop(0, '#4a9da0'); jg.addColorStop(0.45, '#2c7479'); jg.addColorStop(1, '#153f45');
  ctx.fillStyle = jg; ctx.beginPath(); ctx.ellipse(0, 0, 11.8, 14.8, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#0a252a'; ctx.lineWidth = 2; ctx.stroke();
  // collar & zip
  ctx.strokeStyle = 'rgba(7, 30, 34, 0.65)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(5, 0); ctx.lineTo(-4, 0); ctx.stroke();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(-1, -5, 7, 3.2, 0.1, Math.PI * 1.05, Math.PI * 1.75); ctx.stroke();
  // cream shoulder stripes
  ctx.strokeStyle = 'rgba(236, 222, 198, 0.8)'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(1, -14); ctx.lineTo(6, -9); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(1, 14); ctx.lineTo(6, 9); ctx.stroke();
  // amber shoulder patch
  ctx.fillStyle = '#e3a33d'; rr(ctx, -4, -15.5, 7, 4, 1.5); ctx.fill();
  ctx.restore();

  // weapon + arms
  const gunOff = reloading ? -bodyRecoil + 2 : -recoil * rec; // weapon kicks back
  if (swinging) {
    // melee sweep: a bent steel pipe / machete
    const prog = 1 - (p.meleeT / (p.meleeDur || 0.22));
    const swingAng = lerp(-1.05, 1.0, clamp(prog, 0, 1));
    ctx.save(); ctx.rotate(swingAng);
    ctx.strokeStyle = '#c8d2d8'; ctx.lineWidth = 4.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(12, 0); ctx.lineTo(39, 0); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(15, -1); ctx.lineTo(37, -1); ctx.stroke();
    ctx.strokeStyle = '#5b3c24'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(7, 0); ctx.lineTo(14, 0); ctx.stroke();
    ctx.fillStyle = '#edb891'; ctx.beginPath(); ctx.arc(10, 0, 3.9, 0, TAU); ctx.fill();
    ctx.restore();
    // sleeve + lower hand
    ctx.strokeStyle = '#2c7479'; ctx.lineWidth = 5.4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(1, 11); ctx.lineTo(8, 6); ctx.stroke();
    ctx.fillStyle = '#edb891'; ctx.beginPath(); ctx.arc(10, 5, 3.3, 0, TAU); ctx.fill();
  } else if (W.id === 'pistol') {
    const gy = reloading ? 6 : 0;
    const gx = 9 + gunOff;
    ctx.strokeStyle = '#2c7479'; ctx.lineWidth = 5.6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(2, 11); ctx.lineTo(gx + 1, 5.5 + gy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(2, -11); ctx.lineTo(gx + 4, -3 + gy * 0.6); ctx.stroke();
    ctx.fillStyle = '#1b2128'; rr(ctx, gx, -3.2 + gy, 17, 6.2, 1.8); ctx.fill();
    ctx.fillStyle = '#2f3740'; rr(ctx, gx + 2, -2.2 + gy, 12.5, 2.2, 1); ctx.fill();
    ctx.fillStyle = '#0e1318'; rr(ctx, gx - 1, 1.3 + gy, 6, 4.4, 1.3); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(gx + 14, -2.7 + gy, 2.2, 1.2);
    ctx.fillStyle = '#edb891';
    ctx.beginPath(); ctx.arc(gx + 6, 3.2 + gy, 3.5, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(gx + 2.5, -1.4 + gy * 0.8, 3.2, 0, TAU); ctx.fill();
  } else {
    const gy = reloading ? 6.5 : 0;
    const gx = 5 + gunOff;
    ctx.strokeStyle = '#2c7479'; ctx.lineWidth = 5.8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(2, 11); ctx.lineTo(gx + 4, 6.5 + gy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(2, -11); ctx.lineTo(gx + 18, -2 + gy); ctx.stroke();
    // stock & barrel
    ctx.fillStyle = '#5f3d22'; rr(ctx, gx, 1.8 + gy, 16, 5.2, 2); ctx.fill();
    ctx.fillStyle = '#171d23'; rr(ctx, gx + 12, -2.8 + gy, 29, 5.6, 1.6); ctx.fill();
    ctx.fillStyle = '#303a44'; rr(ctx, gx + 14, 0.8 + gy, 14, 3.4, 1.6); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.28)'; ctx.fillRect(gx + 16, -2.3 + gy, 21, 1.1);
    ctx.fillStyle = '#10151b'; ctx.fillRect(gx + 39, -3.2 + gy, 3, 6.4);
    ctx.fillStyle = '#edb891';
    ctx.beginPath(); ctx.arc(gx + 8, 5 + gy, 3.6, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(gx + 24, 2.6 + gy, 3.6, 0, TAU); ctx.fill();
  }

  // muzzle flash
  const muzzleX = W.id === 'pistol' ? 28 + gunOff : 30 + gunOff;
  if ((p.muzzleT || 0) > 0) {
    const k = clamp(p.muzzleT / (p.muzzleLife || 0.075), 0, 1);
    ctx.save(); ctx.translate(muzzleX, 0); ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 44 * k + 10);
    g.addColorStop(0, `rgba(255, 250, 225, ${0.95 * k})`); g.addColorStop(0.25, `rgba(255, 200, 110, ${0.75 * k})`); g.addColorStop(1, 'rgba(255, 120, 40, 0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 44 * k + 10, 0, TAU); ctx.fill();
    ctx.fillStyle = `rgba(255, 240, 205, ${0.95 * k})`;
    const len = (W.id === 'shotgun' ? 30 : 20) * (0.65 + k * 0.35);
    ctx.beginPath(); ctx.moveTo(0, -4.3 * k); ctx.lineTo(len, -1); ctx.lineTo(len * 0.65, 0); ctx.lineTo(len, 1); ctx.lineTo(0, 4.3 * k); ctx.lineTo(5, 0); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(2, 0); ctx.lineTo(len * 0.45, -len * 0.36); ctx.lineTo(8, 0); ctx.lineTo(len * 0.45, len * 0.36); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  // head (top-down: hair mass with brow/face sliver at the front)
  const hy = reloading ? 1.2 : 0;
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.arc(0.5, 1.2 + hy, 7.9, 0, TAU); ctx.fill();
  ctx.fillStyle = '#edb891'; ctx.beginPath(); ctx.arc(1.4, hy, 7.0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#2b1d17'; ctx.beginPath(); ctx.arc(0, hy, 6.9, 0, TAU); ctx.fill();
  ctx.fillStyle = '#3b281e'; ctx.beginPath(); ctx.arc(-0.8, hy - 1.2, 5.2, Math.PI * 0.9, Math.PI * 1.9); ctx.fill();
  ctx.fillStyle = 'rgba(190, 130, 100, 0.5)'; ctx.beginPath(); ctx.ellipse(2.2, 2.2 + hy, 3.2, 2.1, 0.4, 0, TAU); ctx.fill();
  // cream headband
  ctx.strokeStyle = '#e9dcc2'; ctx.lineWidth = 1.7; ctx.beginPath(); ctx.arc(0.5, hy, 6.5, -0.95, 0.95); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.16)'; ctx.beginPath(); ctx.arc(-2.5, -2.4 + hy, 2.1, 0, TAU); ctx.fill();

  // reload progress ring
  if (reloading) {
    const prog = 1 - p.reloadT / (p.reloadDur || 1);
    ctx.strokeStyle = 'rgba(8, 12, 18, 0.6)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 27, 0, TAU); ctx.stroke();
    ctx.strokeStyle = '#ffb648'; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, 27, -Math.PI / 2, -Math.PI / 2 + TAU * prog); ctx.stroke();
  }
  ctx.restore();
}

/* ------------------------------ ENEMIES ------------------------------ */
function windupArc(ctx, e, color = 'rgba(255, 74, 61, ') {
  if (e.state !== 'windup') return;
  const dur = e.windupDur || 0.4;
  const prog = clamp(1 - e.stateT / dur, 0, 1);
  ctx.save();
  ctx.translate(e.x, e.y);
  ctx.strokeStyle = color + (0.18 + prog * 0.5) + ')';
  ctx.lineWidth = 2 + prog * 2.4; ctx.lineCap = 'round';
  const rr0 = e.radius + 15;
  ctx.beginPath(); ctx.arc(0, 0, rr0, e.angle - 0.72, e.angle + 0.72); ctx.stroke();
  // glint of incoming contact
  ctx.strokeStyle = color + (0.1 + prog * 0.42) + ')'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(0, 0, rr0, e.angle - 0.36, e.angle + 0.36); ctx.stroke();
  ctx.restore();
}

function feet(ctx, walk, sep, color = '#14181e', w = 11, h = 6.4) {
  const stride = Math.sin(walk) * 5.2;
  ctx.fillStyle = color;
  rr(ctx, -5 + stride, -sep - h / 2, w, h, 3); ctx.fill();
  rr(ctx, -5 - stride, sep - h / 2, w, h, 3); ctx.fill();
}

export function drawEnemy(ctx, e, t) {
  const look = enemyLook(e);
  const spawn = e.spawnT > 0 ? clamp(1 - e.spawnT / 0.6, 0, 1) : 1;
  const walk = (e.walkT || 0) * (e.type === 'runner' ? 13 : e.type === 'brute' || e.type === 'warden' ? 6 : 8.5);
  const haste = (e.hasteT || 0) > 0;

  // telegraph / aura drawn flat on the ground first
  windupArc(ctx, e, e.type === 'brute' || e.type === 'warden' ? 'rgba(255, 98, 42, ' : 'rgba(255, 74, 61, ');
  if (haste && e.state !== 'spawn') {
    ctx.save(); ctx.translate(e.x, e.y);
    ctx.strokeStyle = `rgba(255, 72, 56, ${0.28 + 0.15 * Math.sin(t * 12 + e.seed)})`;
    ctx.lineWidth = 2.2; ctx.setLineDash([4, 5]);
    ctx.beginPath(); ctx.arc(0, 0, e.radius + 10, 0, TAU); ctx.stroke(); ctx.restore();
  }

  ctx.save();
  ctx.translate(e.x, e.y);
  // contact shadow
  ctx.fillStyle = 'rgba(0,0,0,0.46)';
  ctx.beginPath(); ctx.ellipse(3, 6, e.radius * 1.16, e.radius * 0.92, e.angle, 0, TAU); ctx.fill();

  ctx.globalAlpha = spawn;
  const sc = 0.62 + 0.38 * spawn;
  ctx.scale(sc, sc);
  ctx.rotate(e.angle);
  if (e.hitFlash > 0) ctx.filter = 'brightness(2.35) saturate(0.55)';

  if (e.type === 'brawler') drawBrawler(ctx, e, look, walk, t);
  else if (e.type === 'runner') drawRunner(ctx, e, look, walk, t);
  else if (e.type === 'screamer') drawScreamer(ctx, e, look, walk, t);
  else if (e.type === 'brute') drawBrute(ctx, e, look, walk, t);
  else if (e.type === 'warden') drawWarden(ctx, e, look, walk, t);

  ctx.filter = 'none';
  ctx.restore();
}

function eyes(ctx, x, sep, r, color = '#ff5a3c') {
  ctx.save(); ctx.fillStyle = color; ctx.shadowColor = '#ff3b22'; ctx.shadowBlur = 9;
  ctx.beginPath(); ctx.arc(x, -sep, r, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.arc(x, sep, r, 0, TAU); ctx.fill(); ctx.restore();
}

function arm(ctx, x0, y0, x1, y1, sleeve, skin, thick = 5.2, hand = 3.6) {
  ctx.lineCap = 'round';
  const mx = lerp(x0, x1, 0.56), my = lerp(y0, y1, 0.56);
  ctx.strokeStyle = sleeve; ctx.lineWidth = thick;
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(mx, my); ctx.stroke();
  ctx.strokeStyle = skin; ctx.lineWidth = thick * 0.88;
  ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(x1, y1); ctx.stroke();
  ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(x1, y1, hand, 0, TAU); ctx.fill();
  // blood on the knuckles
  ctx.fillStyle = 'rgba(116, 20, 24, 0.62)'; ctx.beginPath(); ctx.arc(x1 + 1, y1 + 0.5, hand * 0.48, 0, TAU); ctx.fill();
}

function bodyPath(ctx, rx, ry) { ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, TAU); }

function drawBrawler(ctx, e, look, walk, t) {
  feet(ctx, walk, 6.6);
  const windup = e.state === 'windup';
  const recover = e.state === 'recover';
  const prog = windup ? clamp(1 - e.stateT / (e.windupDur || 0.34), 0, 1) : 0;
  const reach = windup ? 11 + prog * 12 : recover ? 20 : 11 + Math.sin(walk * 0.6) * 2.5 + (e.state === 'chase' ? 3 : 0);
  const spread = windup ? 6.5 - prog * 2 : 7.5;

  // arms (behind torso front edge)
  arm(ctx, 2, -11, reach, -spread, look.shirt, look.skin, 6.1, 3.9);
  arm(ctx, 2, 11, reach + (recover ? 2 : 0), spread, look.shirt, look.skin, 6.1, 3.9);

  // torso
  const tg = ctx.createLinearGradient(0, -14, 0, 14);
  tg.addColorStop(0, shade(look.shirt, 0.22)); tg.addColorStop(0.5, look.shirt); tg.addColorStop(1, shade(look.shirt, -0.32));
  ctx.fillStyle = tg; bodyPath(ctx, 11.7, 14.2); ctx.fill();
  ctx.strokeStyle = 'rgba(6, 10, 14, 0.8)'; ctx.lineWidth = 2; ctx.stroke();
  // torn cloth & stains
  ctx.save(); bodyPath(ctx, 11.7, 14.2); ctx.clip();
  ctx.fillStyle = 'rgba(0,0,0,0.24)';
  ctx.beginPath(); ctx.moveTo(-11, 5); ctx.lineTo(-3, 8); ctx.lineTo(-6, 14); ctx.closePath(); ctx.fill();
  ctx.fillStyle = `rgba(112, 17, 24, ${0.35 + look.blood * 0.42})`;
  ctx.beginPath(); ctx.ellipse(4, (look.blood - 0.5) * 12, 6.8, 4.6, look.blood * 2, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(-2, -look.blood * 8, 3.4, 5, -0.5, 0, TAU); ctx.fill();
  // grime & a ripped sleeve seam
  ctx.strokeStyle = 'rgba(230, 215, 190, 0.18)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(-8, 3); ctx.lineTo(-2, 1); ctx.stroke();
  ctx.restore();
  // collar
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(5.6, 0, 3.6, 6.6, 0, 0, TAU); ctx.fill();

  // head
  ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.beginPath(); ctx.arc(1.5, 1.2, 7.8, 0, TAU); ctx.fill();
  ctx.fillStyle = look.skin; ctx.beginPath(); ctx.arc(2.2, 0, 7.3, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(8, 12, 16, 0.55)'; ctx.lineWidth = 1.6; ctx.stroke();
  // matted hair
  ctx.fillStyle = look.hair;
  ctx.beginPath(); ctx.arc(0.2, 0, 6.7, Math.PI * 0.42, Math.PI * 1.58); ctx.quadraticCurveTo(-4.8, -4.8, -3.8, 0); ctx.quadraticCurveTo(-4.8, 4.8, 0.2, 6.4); ctx.closePath(); ctx.fill();
  if (look.hairStyle === 1) { ctx.beginPath(); ctx.arc(-4, -4, 3.3, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(-2.5, 4.5, 2.8, 0, TAU); ctx.fill(); }
  if (look.hairStyle === 4) { ctx.beginPath(); ctx.ellipse(-3.5, 0, 4.6, 6.4, 0, 0, TAU); ctx.fill(); }
  // blood around mouth, wide jaw
  ctx.fillStyle = 'rgba(104, 15, 22, 0.78)'; ctx.beginPath(); ctx.ellipse(7.0, 0.6, 2.6, 3.2, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(190, 56, 48, 0.7)'; ctx.beginPath(); ctx.ellipse(7.8, 0.8, 1.5, 1.9, 0, 0, TAU); ctx.fill();
  eyes(ctx, 4.9, 2.6, 1.15, windup ? '#ffd0a0' : '#ff5a3c');
  // veins on scalp
  ctx.strokeStyle = 'rgba(74, 24, 28, 0.5)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(-2, -3); ctx.lineTo(-5.5, -1.2); ctx.moveTo(-1, 3); ctx.lineTo(-4.2, 4.8); ctx.stroke();
}

function drawRunner(ctx, e, look, walk, t) {
  // motion streaks
  if (e.state === 'chase' || e.state === 'windup') {
    ctx.strokeStyle = 'rgba(255, 120, 80, 0.2)'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
    const s = Math.sin(walk * 0.5) * 3;
    ctx.beginPath(); ctx.moveTo(-16, -6 + s); ctx.lineTo(-27, -7 + s); ctx.moveTo(-17, 5 - s); ctx.lineTo(-30, 7 - s); ctx.stroke();
  }
  feet(ctx, walk, 5.2, '#16191e', 10, 5.5);
  const windup = e.state === 'windup';
  const prog = windup ? clamp(1 - e.stateT / (e.windupDur || 0.22), 0, 1) : 0;
  const reach = windup ? 10 + prog * 14 : e.state === 'recover' ? 19 : 12 + Math.sin(walk) * 3.6;
  const bob = Math.sin(walk) * 1.2;
  // arms
  arm(ctx, 2, -9, reach + 2, -5.2 - (windup ? prog * 1.5 : 0), look.shirt, look.skin, 4.9, 3.3);
  arm(ctx, 2, 9, reach - 2, 5.2 + (windup ? prog * 1.5 : 0), look.shirt, look.skin, 4.9, 3.3);

  // lean torso
  ctx.save(); ctx.translate(bob * 0.4, 0);
  const tg = ctx.createLinearGradient(0, -12, 0, 12);
  tg.addColorStop(0, shade(look.shirt, 0.26)); tg.addColorStop(0.5, look.shirt); tg.addColorStop(1, shade(look.shirt, -0.34));
  ctx.fillStyle = tg; bodyPath(ctx, 13.2, 11.0); ctx.fill();
  ctx.strokeStyle = 'rgba(8, 8, 12, 0.82)'; ctx.lineWidth = 2; ctx.stroke();
  // windbreaker stripe
  ctx.save(); bodyPath(ctx, 13.2, 11); ctx.clip();
  ctx.fillStyle = 'rgba(240, 230, 212, 0.62)'; ctx.fillRect(-2.5, -11, 2.6, 22);
  ctx.fillStyle = `rgba(110, 16, 22, ${0.4 + look.blood * 0.3})`; ctx.beginPath(); ctx.ellipse(4, 3, 5.4, 4, 0.5, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.restore();

  // head
  ctx.fillStyle = 'rgba(0,0,0,0.38)'; ctx.beginPath(); ctx.arc(2, 1.2, 7.2, 0, TAU); ctx.fill();
  ctx.fillStyle = look.skin; ctx.beginPath(); ctx.arc(3, 0, 6.6, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(8, 10, 14, 0.55)'; ctx.lineWidth = 1.5; ctx.stroke();
  // wild hair streaming back
  ctx.fillStyle = look.hair;
  ctx.beginPath(); ctx.moveTo(1, -6.3); ctx.quadraticCurveTo(-7, -7.5 + Math.sin(t * 7 + e.seed) * 1.5, -10, -2.5); ctx.quadraticCurveTo(-5.6, -2, -4.2, 0); ctx.quadraticCurveTo(-6, 2.5, -9.5, 3); ctx.quadraticCurveTo(-5.5, 7.5 + Math.sin(t * 6 + e.seed) * 1.4, 1, 6.2); ctx.quadraticCurveTo(3, 0, 1, -6.3); ctx.fill();
  ctx.fillStyle = 'rgba(108, 16, 22, 0.76)'; ctx.beginPath(); ctx.ellipse(7.6, 0.4, 2.2, 2.8, 0, 0, TAU); ctx.fill();
  eyes(ctx, 5.2, 2.5, 1.1, '#ff8a4d');
  // long thin neck / tendons
  ctx.strokeStyle = 'rgba(120, 40, 34, 0.55)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, -2.5); ctx.lineTo(-3.5, -1); ctx.moveTo(0, 2.5); ctx.lineTo(-3.5, 1); ctx.stroke();
}

function drawScreamer(ctx, e, look, walk, t) {
  const screaming = e.state === 'scream';
  const windup = e.state === 'windup';
  const prog = windup ? clamp(1 - e.stateT / (e.windupDur || 0.3), 0, 1) : 0;
  feet(ctx, walk, 5.6, '#1a1b1f', 10, 5.4);
  // streaming black hair
  ctx.save();
  ctx.fillStyle = look.hair;
  const sway = Math.sin(t * 3.6 + e.seed) * 3;
  ctx.beginPath();
  ctx.moveTo(0, -6.4);
  ctx.quadraticCurveTo(-12, -11 - sway, -25, -6 + sway * 0.6);
  ctx.quadraticCurveTo(-19, -1, -27, 3 + sway);
  ctx.quadraticCurveTo(-17, 5, -20, 9 + sway * 0.5);
  ctx.quadraticCurveTo(-10, 9, 0, 6.4);
  ctx.quadraticCurveTo(3.5, 0, 0, -6.4);
  ctx.fill();
  ctx.strokeStyle = 'rgba(120, 110, 140, 0.22)'; ctx.lineWidth = 1.1;
  ctx.beginPath(); ctx.moveTo(-4, -3); ctx.quadraticCurveTo(-12, -6 - sway, -20, -4 + sway); ctx.moveTo(-5, 2); ctx.quadraticCurveTo(-13, 4, -21, 5 + sway); ctx.stroke();
  ctx.restore();

  // arms: spread wide while screaming, reaching while stalking
  if (screaming) {
    const lift = Math.sin(clamp(1 - e.stateT / (e.windupDur || 1.2), 0, 1) * Math.PI) * 3;
    arm(ctx, 0, -10, 3, -25 - lift, look.shirt, look.skin, 5.2, 3.6);
    arm(ctx, 0, 10, 3, 25 + lift, look.shirt, look.skin, 5.2, 3.6);
  } else {
    const reach = windup ? 11 + prog * 10 : 9 + Math.sin(walk * 0.5) * 2;
    arm(ctx, 1, -10, reach, -7, look.shirt, look.skin, 5.2, 3.6);
    arm(ctx, 1, 10, reach, 7, look.shirt, look.skin, 5.2, 3.6);
  }

  // hospital gown torso
  const tg = ctx.createLinearGradient(0, -13, 0, 13);
  tg.addColorStop(0, '#e4dfd3'); tg.addColorStop(0.5, look.shirt); tg.addColorStop(1, '#827f79');
  ctx.fillStyle = tg; bodyPath(ctx, 11.2, 12.8); ctx.fill();
  ctx.strokeStyle = 'rgba(18, 20, 26, 0.72)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.save(); bodyPath(ctx, 11.2, 12.8); ctx.clip();
  // gown folds and ties
  ctx.strokeStyle = 'rgba(46, 54, 62, 0.34)'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(-8, -6); ctx.lineTo(2, -2); ctx.moveTo(-9, 4); ctx.lineTo(3, 2); ctx.moveTo(-5, 9); ctx.lineTo(1, 5); ctx.stroke();
  ctx.fillStyle = 'rgba(106, 16, 23, 0.68)'; ctx.beginPath(); ctx.ellipse(6, 0, 5, 5.6, 0.3, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(-4, 6, 4.2, 2.6, -0.4, 0, TAU); ctx.fill();
  ctx.restore();

  // neck
  ctx.fillStyle = '#b99e8c'; ctx.beginPath(); ctx.ellipse(6.4, 0, 2.8, 3.2, 0, 0, TAU); ctx.fill();

  // pale head
  ctx.fillStyle = 'rgba(0,0,0,0.38)'; ctx.beginPath(); ctx.arc(2.4, 1.2, 8, 0, TAU); ctx.fill();
  ctx.fillStyle = '#dccabb'; ctx.beginPath(); ctx.arc(3.2, 0, 7.5, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(16, 14, 18, 0.65)'; ctx.lineWidth = 1.6; ctx.stroke();
  // hair cap covering crown and sides
  ctx.fillStyle = look.hair;
  ctx.beginPath(); ctx.arc(1.4, 0, 7.3, Math.PI * 0.5, Math.PI * 1.5); ctx.quadraticCurveTo(-2.2, 0, 1.4, 7.3); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(2.2, -7.1); ctx.quadraticCurveTo(4.4, -6.4, 4.2, -3.4); ctx.lineTo(1.2, -4.5); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(2.2, 7.1); ctx.quadraticCurveTo(4.4, 6.4, 4.2, 3.4); ctx.lineTo(1.2, 4.5); ctx.closePath(); ctx.fill();
  // gaping mouth (wider and darker while screaming)
  const mw = screaming ? 1.6 + 0.7 * Math.abs(Math.sin(t * 18)) : 1.2;
  ctx.fillStyle = '#3a0d14'; ctx.beginPath(); ctx.ellipse(8.3, 0.3, mw + 1.7, mw + 0.4, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#120509'; ctx.beginPath(); ctx.ellipse(8.9, 0.3, mw * 0.8, mw * 0.5, 0, 0, TAU); ctx.fill();
  eyes(ctx, 5.6, 3.1, 1.35, screaming ? '#fff0e4' : '#ff5d7e');
  // eye shadow / hollows
  ctx.fillStyle = 'rgba(40, 24, 36, 0.55)'; ctx.beginPath(); ctx.ellipse(4.9, -3.2, 2.8, 2.2, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(4.9, 3.2, 2.8, 2.2, 0, 0, TAU); ctx.fill();
  eyes(ctx, 5.3, 3.1, 1.25, screaming ? '#ffffff' : '#ff7592');
}

function drawBrute(ctx, e, look, walk, t) {
  feet(ctx, walk * 0.7, 12.5, '#111418', 17, 9.5);
  const windup = e.state === 'windup';
  const recover = e.state === 'recover';
  const prog = windup ? clamp(1 - e.stateT / (e.windupDur || 0.58), 0, 1) : 0;
  const swing = windup ? lerp(-0.95, 0.38, prog * prog) : recover ? 0.55 : Math.sin(walk * 0.4) * 0.1;

  // huge torso: dark work apron over a filthy shirt
  const tg = ctx.createLinearGradient(0, -25, 0, 25);
  tg.addColorStop(0, '#5b554d'); tg.addColorStop(0.4, '#3c3833'); tg.addColorStop(1, '#1d1c1c');
  ctx.fillStyle = tg; bodyPath(ctx, 19.5, 24.0); ctx.fill();
  ctx.strokeStyle = '#090a0c'; ctx.lineWidth = 3; ctx.stroke();
  // overall straps & apron bib
  ctx.strokeStyle = '#6c5e4c'; ctx.lineWidth = 4.2; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-12, -15); ctx.lineTo(5, -10); ctx.moveTo(-12, 15); ctx.lineTo(5, 10); ctx.stroke();
  ctx.fillStyle = 'rgba(28, 28, 30, 0.9)'; rr(ctx, 2, -14.5, 12.5, 29, 4); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.09)'; ctx.lineWidth = 1.4; rr(ctx, 4, -12.5, 8.5, 25, 2.5); ctx.stroke();
  // blood on the apron, grime
  ctx.save(); bodyPath(ctx, 19.5, 24); ctx.clip();
  ctx.fillStyle = `rgba(108, 15, 22, ${0.45 + look.blood * 0.35})`;
  ctx.beginPath(); ctx.ellipse(8, 7, 8, 6, 0.6, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(4, -11, 4.6, 6, -0.4, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(-10, -14, 10, 5, 0.5, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.28)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-17, 20); ctx.lineTo(5, 18); ctx.moveTo(0, -24); ctx.lineTo(4, -14); ctx.stroke();
  ctx.restore();

  // head (small atop the mountain)
  ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.beginPath(); ctx.arc(4, 2.5, 10.4, 0, TAU); ctx.fill();
  ctx.fillStyle = look.skin; ctx.beginPath(); ctx.arc(5.2, 0, 9.6, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(10, 10, 13, 0.6)'; ctx.lineWidth = 2; ctx.stroke();
  // scalp scar / stubble
  ctx.fillStyle = 'rgba(90, 32, 30, 0.48)'; ctx.beginPath(); ctx.ellipse(-1, 2, 4, 7, 0.2, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(70, 18, 20, 0.7)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-4, -5); ctx.lineTo(1.5, -1.5); ctx.lineTo(-1, 3); ctx.lineTo(3, 6); ctx.stroke();
  // jaw / mouth
  ctx.fillStyle = 'rgba(92, 16, 22, 0.8)'; ctx.beginPath(); ctx.ellipse(11.6, 0.5, 3.4, 4.5, 0, 0, TAU); ctx.fill();
  eyes(ctx, 8.8, 3.6, 1.4, windup ? '#ffe0b0' : '#ff5a32');

  // massive arms + sledgehammer in a swinging sub-transform
  ctx.save();
  ctx.translate(8, 5);
  ctx.rotate(swing);
  // shaft
  ctx.strokeStyle = '#15110e'; ctx.lineWidth = 8.4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 6); ctx.lineTo(46, -10); ctx.stroke();
  ctx.strokeStyle = '#5a3c27'; ctx.lineWidth = 5.2; ctx.beginPath(); ctx.moveTo(0, 6); ctx.lineTo(46, -10); ctx.stroke();
  ctx.strokeStyle = 'rgba(200, 200, 200, 0.45)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(17, 0.1); ctx.lineTo(23, -2.1); ctx.stroke();
  // hammer head
  ctx.save(); ctx.translate(46, -10); ctx.rotate(-0.26);
  ctx.fillStyle = 'rgba(0,0,0,0.5)'; rr(ctx, -6, -11, 16, 27, 3); ctx.fill();
  const hg = ctx.createLinearGradient(-8, -14, 10, 14); hg.addColorStop(0, '#8793a0'); hg.addColorStop(0.45, '#4c5660'); hg.addColorStop(1, '#242b32');
  ctx.fillStyle = hg; rr(ctx, -9, -15, 18, 29, 3.5); ctx.fill();
  ctx.strokeStyle = '#11161b'; ctx.lineWidth = 2.4; rr(ctx, -9, -15, 18, 29, 3.5); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.28)'; ctx.fillRect(-5.5, -12.5, 2.2, 20);
  ctx.fillStyle = 'rgba(101, 18, 23, 0.62)'; ctx.beginPath(); ctx.ellipse(4, 8, 4.4, 3.2, 0.4, 0, TAU); ctx.fill();
  ctx.restore();
  // forearms gripping the shaft
  arm(ctx, -8, 18, 10, 8, '#4a433b', look.skin, 9.5, 6.2);
  arm(ctx, -2, -15, 26, -6, '#4a433b', look.skin, 9.5, 6.2);
  ctx.restore();
}

function drawWarden(ctx, e, look, walk, t) {
  const enr = e.enraged;
  const windup = e.state === 'windup';
  const charging = e.state === 'charge_windup' || e.state === 'charge';
  const recover = e.state === 'recover';
  const prog = windup ? clamp(1 - e.stateT / (e.windupDur || 0.5), 0, 1) : 0;
  const swing = windup ? lerp(-1.0, 0.42, prog * prog) : recover ? 0.55 : charging ? -0.55 : Math.sin(walk * 0.4) * 0.07;

  // tattered hazard cape/sash trailing behind
  const flut = Math.sin(t * 7 + e.seed) * 3;
  ctx.fillStyle = enr ? '#7a231f' : '#2b3c52';
  ctx.beginPath(); ctx.moveTo(-8, -16); ctx.quadraticCurveTo(-36, -22 + flut, -52, -9 + flut * 0.6);
  ctx.lineTo(-42, -2); ctx.lineTo(-50, 7 + flut * 0.5); ctx.lineTo(-37, 11); ctx.lineTo(-40, 19 - flut * 0.4); ctx.quadraticCurveTo(-24, 20, -6, 15); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255, 154, 61, 0.55)'; ctx.lineWidth = 2.2; ctx.setLineDash([7, 6]);
  ctx.beginPath(); ctx.moveTo(-9, -14); ctx.quadraticCurveTo(-32, -17 + flut, -46, -8 + flut * 0.6); ctx.stroke(); ctx.setLineDash([]);

  feet(ctx, walk * 0.75, 15.5, '#0f131a', 20, 11.5);

  // armored torso
  const tg = ctx.createLinearGradient(0, -30, 0, 30);
  tg.addColorStop(0, '#3e5676'); tg.addColorStop(0.42, '#213550'); tg.addColorStop(1, '#0f1a2a');
  ctx.fillStyle = tg; bodyPath(ctx, 24.5, 29.5); ctx.fill();
  ctx.strokeStyle = '#070b11'; ctx.lineWidth = 3.4; ctx.stroke();
  // shoulder plates
  for (const s of [-1, 1]) {
    ctx.save(); ctx.translate(-2, s * 23); ctx.rotate(s * -0.25);
    const sg = ctx.createLinearGradient(0, -8, 0, 8); sg.addColorStop(0, '#58718f'); sg.addColorStop(0.5, '#2b415e'); sg.addColorStop(1, '#152337');
    ctx.fillStyle = sg; rr(ctx, -12, -8, 24, 16, 5); ctx.fill(); ctx.strokeStyle = '#070b11'; ctx.lineWidth = 2.2; rr(ctx, -12, -8, 24, 16, 5); ctx.stroke();
    ctx.fillStyle = '#ff9a3d'; ctx.fillRect(-11, s > 0 ? 4 : -6.6, 22, 2.4);
    ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(-8, -5, 12, 2);
    ctx.restore();
  }
  // chest plate details + hazard chevrons
  ctx.save(); bodyPath(ctx, 24.5, 29.5); ctx.clip();
  ctx.strokeStyle = 'rgba(8, 12, 18, 0.62)'; ctx.lineWidth = 2; rr(ctx, -6, -19, 20, 38, 5); ctx.stroke();
  for (let i = -1; i <= 1; i++) {
    ctx.strokeStyle = enr ? 'rgba(255, 96, 66, 0.8)' : 'rgba(255, 160, 66, 0.8)'; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.moveTo(2, i * 9 + 2); ctx.lineTo(10, i * 9 - 2); ctx.stroke();
  }
  ctx.fillStyle = 'rgba(255,255,255,0.1)'; ctx.font = '800 10px "Barlow Condensed", sans-serif'; ctx.textAlign = 'center'; ctx.save(); ctx.translate(-12, 0); ctx.rotate(-Math.PI / 2); ctx.fillText('WARDEN', 0, 3.5); ctx.restore();
  // battle damage & blood
  ctx.fillStyle = 'rgba(100, 16, 22, 0.55)'; ctx.beginPath(); ctx.ellipse(12, -16, 8, 5, -0.4, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(-10, 15, 7, 4, 0.6, 0, TAU); ctx.fill();
  if (enr) { ctx.strokeStyle = 'rgba(255, 90, 62, 0.72)'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(-4, -10); ctx.lineTo(6, -5); ctx.lineTo(1, 2); ctx.lineTo(11, 8); ctx.lineTo(4, 15); ctx.stroke(); }
  ctx.restore();

  // helmet
  ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.beginPath(); ctx.arc(7, 2.5, 11.6, 0, TAU); ctx.fill();
  const hg = ctx.createRadialGradient(2, -4, 2, 6.2, 0, 12); hg.addColorStop(0, '#5e7894'); hg.addColorStop(0.55, '#273c56'); hg.addColorStop(1, '#0f1a29');
  ctx.fillStyle = hg; ctx.beginPath(); ctx.arc(6.2, 0, 11.0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#060a10'; ctx.lineWidth = 2.4; ctx.stroke();
  // visor slit
  ctx.save(); ctx.shadowColor = enr ? '#ff3b24' : '#ff5a32'; ctx.shadowBlur = 12;
  ctx.strokeStyle = enr ? '#ffd0a8' : '#ff9a62'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(11.2, -5.5); ctx.lineTo(13.2, 0); ctx.lineTo(11.2, 5.5); ctx.stroke(); ctx.restore();
  eyes(ctx, 13.2, 4.2, 1.7, enr ? '#fff0dc' : '#ff8d5a');
  // helmet cracks
  ctx.strokeStyle = 'rgba(6, 10, 16, 0.8)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-3, -6); ctx.lineTo(1, -3); ctx.lineTo(-2, 0); ctx.moveTo(3, 8); ctx.lineTo(0, 5); ctx.stroke();

  // breaching maul + arms (right side) in swing transform
  ctx.save(); ctx.translate(6, 6); ctx.rotate(swing);
  ctx.strokeStyle = '#0b0f14'; ctx.lineWidth = 11; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-4, 4); ctx.lineTo(60, -8); ctx.stroke();
  ctx.strokeStyle = '#455467'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-4, 4); ctx.lineTo(60, -8); ctx.stroke();
  ctx.strokeStyle = '#ff9a3d'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(20, 1); ctx.lineTo(28, -0.8); ctx.moveTo(32, -1.6); ctx.lineTo(40, -3.4); ctx.stroke();
  ctx.save(); ctx.translate(62, -9); ctx.rotate(-0.18);
  ctx.fillStyle = 'rgba(0,0,0,0.5)'; rr(ctx, -10, -17, 25, 39, 4); ctx.fill();
  const mg = ctx.createLinearGradient(-13, -20, 14, 20); mg.addColorStop(0, '#9ba8b4'); mg.addColorStop(0.45, '#586572'); mg.addColorStop(1, '#232c35');
  ctx.fillStyle = mg; rr(ctx, -13, -21, 26, 42, 4); ctx.fill();
  ctx.strokeStyle = '#0a0f14'; ctx.lineWidth = 3; rr(ctx, -13, -21, 26, 42, 4); ctx.stroke();
  ctx.fillStyle = 'rgba(255, 154, 61, 0.85)'; ctx.fillRect(-12, -4, 24, 4); ctx.fillRect(-12, 5, 24, 4);
  ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fillRect(-8, -17, 3, 28);
  ctx.fillStyle = 'rgba(100, 16, 22, 0.62)'; ctx.beginPath(); ctx.ellipse(4, 14, 7, 4.5, 0.3, 0, TAU); ctx.fill();
  ctx.restore();
  arm(ctx, -10, 22, 14, 10, '#2a3f5a', '#bfa48e', 11.5, 7);
  arm(ctx, 0, -18, 34, -6, '#2a3f5a', '#bfa48e', 11.5, 7);
  ctx.restore();

  // riot shield strapped to the left arm (kept outside the swing group)
  ctx.save();
  ctx.translate(16, 21); ctx.rotate(0.22);
  ctx.fillStyle = 'rgba(0,0,0,0.45)'; rr(ctx, -7, -11, 16, 35, 5); ctx.fill();
  const shg = ctx.createLinearGradient(-8, -15, 8, 15); shg.addColorStop(0, 'rgba(130, 190, 225, 0.75)'); shg.addColorStop(0.5, 'rgba(45, 82, 112, 0.82)'); shg.addColorStop(1, 'rgba(18, 38, 58, 0.9)');
  ctx.fillStyle = shg; rr(ctx, -8, -16, 16, 32, 5); ctx.fill();
  ctx.strokeStyle = '#0a1119'; ctx.lineWidth = 2.6; rr(ctx, -8, -16, 16, 32, 5); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.font = '800 10px "Barlow Condensed", sans-serif'; ctx.textAlign = 'center'; ctx.save(); ctx.rotate(-Math.PI / 2); ctx.fillText('PD', 0, 3.5); ctx.restore();
  ctx.strokeStyle = 'rgba(200, 235, 255, 0.38)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-4.5, -11); ctx.lineTo(-4.5, 4); ctx.stroke();
  ctx.strokeStyle = 'rgba(8, 14, 20, 0.7)'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(2, -12); ctx.lineTo(-2, -4); ctx.lineTo(3, 2); ctx.lineTo(0, 8); ctx.stroke();
  ctx.restore();
}

/** Warm additive glow drawn over the darkness layer. */
export function drawEnemyGlow(ctx, e, t) {
  if (e.spawnT > 0) return;
  let fx = 4.9, sep = 2.6, size = 18, alpha = 0.55, color = [255, 86, 54];
  if (e.type === 'runner') { fx = 5.2; sep = 2.5; size = 16; alpha = 0.48; color = [255, 130, 70]; }
  else if (e.type === 'screamer') { fx = 5.3; size = e.state === 'scream' ? 42 : 17; alpha = e.state === 'scream' ? 0.75 : 0.5; color = e.state === 'scream' ? [255, 235, 235] : [255, 112, 140]; sep = 3.1; }
  else if (e.type === 'brute') { fx = 8.6; sep = 3.6; size = 27; alpha = 0.6; color = [255, 98, 52]; }
  else if (e.type === 'warden') { fx = 13.2; sep = 4.2; size = e.enraged ? 64 : 44; alpha = 0.8; color = e.enraged ? [255, 96, 70] : [255, 138, 84]; }
  const c = Math.cos(e.angle), s = Math.sin(e.angle);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (const side of [-1, 1]) {
    const lx = fx, ly = side * sep;
    const wx = e.x + lx * c - ly * s, wy = e.y + lx * s + ly * c;
    const g = ctx.createRadialGradient(wx, wy, 0, wx, wy, size);
    g.addColorStop(0, rgba(color, alpha)); g.addColorStop(0.35, rgba(color, alpha * 0.45)); g.addColorStop(1, rgba(color, 0));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(wx, wy, size, 0, TAU); ctx.fill();
  }
  // haste halo
  if ((e.hasteT || 0) > 0) {
    ctx.strokeStyle = `rgba(255, 86, 60, ${0.25 + 0.15 * Math.sin(t * 10 + e.seed)})`; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(e.x, e.y, e.radius + 11, 0, TAU); ctx.stroke();
  }
  ctx.restore();
}

/* ------------------------------ CORPSES ------------------------------ */
export function drawCorpse(ctx, c, t) {
  const look = enemyLook({ type: c.type, seed: c.seed });
  const r = c.type === 'warden' ? 33 : c.type === 'brute' ? 27 : c.type === 'runner' ? 12.5 : 15;
  ctx.save();
  ctx.translate(c.x, c.y);
  // blood pool
  ctx.fillStyle = 'rgba(84, 12, 20, 0.6)';
  ctx.beginPath(); ctx.ellipse(0, 3, r * 1.55, r * 1.1, c.angle + 0.4, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(54, 8, 15, 0.5)';
  ctx.beginPath(); ctx.ellipse(4, 4, r * 1.1, r * 0.76, c.angle, 0, TAU); ctx.fill();
  ctx.rotate(c.angle);
  if (c.type === 'screamer') {
    // fan of black hair
    ctx.fillStyle = look.hair;
    ctx.beginPath(); ctx.ellipse(-12, 0, 20, 13, 0.1, 0, TAU); ctx.fill();
  }
  // limbs splayed
  ctx.strokeStyle = look.skin; ctx.lineWidth = r * 0.34; ctx.lineCap = 'round';
  const s = 1 + r * 0.025;
  ctx.beginPath(); ctx.moveTo(1, -r * 0.5); ctx.lineTo(r * 0.7, -r * 1.35 * s); ctx.moveTo(1, r * 0.5); ctx.lineTo(-r * 0.2, r * 1.5 * s); ctx.stroke();
  ctx.strokeStyle = look.shirt; ctx.lineWidth = r * 0.42;
  ctx.beginPath(); ctx.moveTo(0, -r * 0.4); ctx.lineTo(r * 0.35, -r * 0.85); ctx.stroke();
  // torso
  const g = ctx.createLinearGradient(0, -r, 0, r); g.addColorStop(0, shade(look.shirt, 0.1)); g.addColorStop(1, shade(look.shirt, -0.4));
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, r * 0.85, r * 1.02, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(6, 9, 13, 0.75)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = 'rgba(92, 14, 21, 0.5)'; ctx.beginPath(); ctx.ellipse(-2, 2, r * 0.5, r * 0.62, 0.5, 0, TAU); ctx.fill();
  // head
  ctx.fillStyle = look.skin; ctx.beginPath(); ctx.arc(r * 0.78, 0.18 * r, r * 0.5, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(8, 10, 14, 0.55)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = look.hair; ctx.beginPath(); ctx.arc(r * 0.66, 0.12 * r, r * 0.47, Math.PI * 0.5, Math.PI * 1.5); ctx.fill();
  ctx.restore();
}

/* ------------------------------ COLOR UTIL ------------------------------ */
export function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const f = (v) => Math.max(0, Math.min(255, Math.round(v + (amt >= 0 ? (255 - v) * amt : v * amt))));
  return `rgb(${f((n >> 16) & 255)},${f((n >> 8) & 255)},${f(n & 255)})`;
}
