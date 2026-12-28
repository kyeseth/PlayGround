// FRENZY — pickups, beacon, thrown molotovs
import { PICKUP_DEFS, WORLD } from './config.js';
import { rr, rgba, TAU, clamp, lerp } from './world-data.js';

const PICKUP_HEX = { ammo: [255, 198, 90], shells: [255, 115, 80], medkit: [125, 240, 200], molotov: [255, 154, 61] };

export function drawBeacon(ctx, t, intensity = 0.7) {
  const { x, y } = WORLD.beacon;
  ctx.save();
  ctx.translate(x, y);
  // pulsing rings on the tarmac
  for (let i = 0; i < 2; i++) {
    const ph = ((t * 0.42 + i * 0.5) % 1);
    const r = 20 + ph * 46;
    ctx.strokeStyle = `rgba(71, 215, 193, ${(1 - ph) * 0.4 * intensity})`;
    ctx.lineWidth = 2; ctx.setLineDash([6, 6]); ctx.lineDashOffset = -t * 14;
    ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke();
  }
  ctx.setLineDash([]);
  // painted pad
  ctx.fillStyle = 'rgba(7, 12, 17, 0.55)'; ctx.beginPath(); ctx.arc(0, 2, 23, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(71, 215, 193, 0.42)'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(0, 0, 19, 0, TAU); ctx.stroke();
  ctx.strokeStyle = 'rgba(71, 215, 193, 0.2)'; ctx.lineWidth = 1.2; ctx.setLineDash([4, 5]); ctx.beginPath(); ctx.arc(0, 0, 25, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
  // field radio / beacon unit
  ctx.fillStyle = 'rgba(0,0,0,0.42)'; rr(ctx, -7, -2, 16, 12, 3); ctx.fill();
  ctx.fillStyle = '#16242b'; rr(ctx, -9, -5, 18, 11, 2.5); ctx.fill();
  ctx.strokeStyle = '#4b7477'; ctx.lineWidth = 1.2; rr(ctx, -8, -4, 16, 9, 2); ctx.stroke();
  ctx.strokeStyle = '#6d8c8f'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(5, -5); ctx.lineTo(8, -14); ctx.stroke();
  const blink = 0.55 + 0.45 * Math.sin(t * 6.5);
  ctx.fillStyle = `rgba(94, 255, 222, ${0.55 + blink * 0.45})`;
  ctx.shadowColor = '#47d7c1'; ctx.shadowBlur = 10; ctx.beginPath(); ctx.arc(-3, 0.5, 2.1, 0, TAU); ctx.fill();
  ctx.restore();
}

export function drawPickup(ctx, pk, t) {
  const col = PICKUP_HEX[pk.type] || [255, 200, 100];
  const seed = pk.seed || 1;
  const pulse = 0.5 + 0.5 * Math.sin(t * 4.6 + seed * 2.1);
  const scale = pk.spawnT > 0 ? clamp(1 - pk.spawnT / 0.34, 0.1, 1) : 1;
  const blink = pk.ttl < 4 ? (Math.sin(t * 14 + seed) > -0.25 ? 1 : 0.35) : 1;
  const bob = Math.sin(t * 3 + seed) * 1.6;

  ctx.save();
  ctx.translate(pk.x, pk.y);
  ctx.globalAlpha = blink * (pk.spawnT > 0 ? clamp(scale, 0, 1) : 1);
  // ground glow
  ctx.save();
  const gr = 30 + pulse * 5;
  const gg = ctx.createRadialGradient(0, 1, 2, 0, 1, gr);
  gg.addColorStop(0, rgba(col, 0.3 + pulse * 0.12)); gg.addColorStop(0.55, rgba(col, 0.1)); gg.addColorStop(1, rgba(col, 0));
  ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(0, 1, gr, 0, TAU); ctx.fill();
  ctx.strokeStyle = rgba(col, 0.4 + pulse * 0.28); ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(0, 1, 20 + pulse * 3, 0, TAU); ctx.stroke();
  ctx.restore();
  // soft drop shadow
  ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.beginPath(); ctx.ellipse(2, 7, 13, 6, 0, 0, TAU); ctx.fill();

  ctx.translate(0, -2 + bob);
  ctx.scale(scale, scale);
  ctx.rotate((pk.rot !== undefined ? pk.rot : ((seed * 1.7) % 0.7) - 0.35));

  if (pk.type === 'ammo') {
    const g = ctx.createLinearGradient(0, -9, 0, 9); g.addColorStop(0, '#7a7b4a'); g.addColorStop(0.5, '#555834'); g.addColorStop(1, '#30331f');
    ctx.fillStyle = g; rr(ctx, -13, -8.5, 26, 17, 2.5); ctx.fill();
    ctx.strokeStyle = '#191c11'; ctx.lineWidth = 1.8; rr(ctx, -13, -8.5, 26, 17, 2.5); ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 222, 130, 0.55)'; ctx.lineWidth = 1.2; ctx.strokeRect(-10, -5.5, 20, 11);
    ctx.fillStyle = '#f4c44e'; ctx.fillRect(-7, -4, 3, 8); ctx.fillRect(-2.5, -4, 3, 8); ctx.fillRect(2, -4, 3, 8);
    ctx.fillStyle = '#fff4cf'; ctx.fillRect(-7, -4, 3, 1.5); ctx.fillRect(-2.5, -4, 3, 1.5); ctx.fillRect(2, -4, 3, 1.5);
    ctx.fillStyle = '#1c1f13'; rr(ctx, -3, -11.5, 6, 4, 1.5); ctx.fill(); ctx.strokeStyle = '#8e8f5e'; ctx.lineWidth = 1.2; ctx.stroke();
  } else if (pk.type === 'shells') {
    const g = ctx.createLinearGradient(0, -8.5, 0, 8.5); g.addColorStop(0, '#d24a38'); g.addColorStop(0.5, '#9e2d26'); g.addColorStop(1, '#661a19');
    ctx.fillStyle = g; rr(ctx, -13, -8.5, 26, 17, 2.5); ctx.fill();
    ctx.strokeStyle = '#2b0c0b'; ctx.lineWidth = 1.8; rr(ctx, -13, -8.5, 26, 17, 2.5); ctx.stroke();
    ctx.fillStyle = 'rgba(255, 224, 200, 0.78)'; ctx.font = '800 8px "Barlow Condensed", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('12G', 0, 0.5);
    // two loose shells
    for (const [sx, sy, rot] of [[-9, 7, -0.5], [9, 7.5, 0.42]]) {
      ctx.save(); ctx.translate(sx, sy); ctx.rotate(rot);
      ctx.fillStyle = '#c9382c'; rr(ctx, -4.5, -3.2, 8, 4.4, 1.4); ctx.fill();
      ctx.fillStyle = '#e1ae4e'; rr(ctx, 2.5, -3.2, 4.2, 4.4, 1); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.28)'; ctx.fillRect(-3.2, -2.6, 5, 1);
      ctx.restore();
    }
  } else if (pk.type === 'medkit') {
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.ellipse(2, 3, 16, 11, 0, 0, TAU); ctx.fill();
    const g = ctx.createLinearGradient(0, -11, 0, 11); g.addColorStop(0, '#f4f0e5'); g.addColorStop(0.55, '#cfcabc'); g.addColorStop(1, '#8f8d84');
    ctx.fillStyle = g; rr(ctx, -14, -10, 28, 20, 3.5); ctx.fill();
    ctx.strokeStyle = '#252c2d'; ctx.lineWidth = 1.8; rr(ctx, -14, -10, 28, 20, 3.5); ctx.stroke();
    ctx.fillStyle = '#1f2b2d'; rr(ctx, -4.5, -13, 9, 4.5, 1.5); ctx.fill();
    ctx.fillStyle = '#2fbf93'; ctx.fillRect(-2.4, -6, 4.8, 12); ctx.fillRect(-6, -2.4, 12, 4.8);
    ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-10, -7); ctx.lineTo(6, -7); ctx.stroke();
  } else if (pk.type === 'molotov') {
    ctx.rotate(0.55);
    // rag flame
    ctx.save(); ctx.shadowColor = '#ff9a3d'; ctx.shadowBlur = 10;
    ctx.fillStyle = '#ffd27a'; ctx.beginPath(); ctx.moveTo(13, -3); ctx.quadraticCurveTo(19, -7, 22, -1); ctx.quadraticCurveTo(17, 0, 18, 4); ctx.quadraticCurveTo(13, 2, 13, -3); ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#e8dcc4'; rr(ctx, 8, -2.5, 7, 4.6, 1.5); ctx.fill();
    const g = ctx.createLinearGradient(0, -9, 0, 12); g.addColorStop(0, '#f2b55a'); g.addColorStop(0.45, '#b56a1f'); g.addColorStop(1, '#5a3212');
    ctx.fillStyle = '#e8dcc4'; rr(ctx, 1, -2.6, 8, 4.6, 1.5); ctx.fill();
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-4, -3); ctx.lineTo(5, -3); ctx.quadraticCurveTo(15, -9, 15, 0); ctx.quadraticCurveTo(15, 10, 2, 8); ctx.lineTo(-6, 8); ctx.quadraticCurveTo(-16, 4, -12, -2); ctx.quadraticCurveTo(-9, -5, -4, -3); ctx.fill();
    ctx.strokeStyle = '#2a1608'; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = 'rgba(255, 238, 200, 0.5)'; rr(ctx, -8, -5, 13, 2.2, 1.2); ctx.fill();
    ctx.fillStyle = 'rgba(245, 230, 204, 0.7)'; rr(ctx, -6, -1, 11, 5, 1); ctx.fill();
  }
  ctx.restore();
}

export function drawPickupLabel(ctx, pk, t, game) {
  const p = game.player;
  const d = Math.hypot(pk.x - p.x, pk.y - p.y);
  if (d > 170 || pk.ttl < 1) return;
  const def = PICKUP_DEFS[pk.type]; if (!def) return;
  const a = clamp((170 - d) / 50, 0, 1) * (pk.ttl < 3 ? clamp(pk.ttl, 0, 1) : 1);
  ctx.save();
  ctx.globalAlpha = a;
  ctx.font = '500 9.5px "IBM Plex Mono", "SFMono-Regular", monospace';
  const label = def.label;
  const tw = ctx.measureText(label).width;
  const w = tw + 30, h = 21;
  // Labels fan outward from the supply cache so adjacent drops don't stack on mobile.
  let lx = pk.x - w / 2;
  if (pk.x < WORLD.beacon.x - 12) lx = pk.x - w + 12;
  else if (pk.x > WORLD.beacon.x + 12) lx = pk.x - 12;
  lx = clamp(lx, 8, WORLD.w - w - 8);
  const ly = pk.y - 44 + Math.sin(t * 2.4 + pk.seed) * 1.3;
  ctx.fillStyle = 'rgba(7, 11, 17, 0.86)'; rr(ctx, lx, ly, w, h, 2); ctx.fill();
  ctx.strokeStyle = rgba(PICKUP_HEX[pk.type], 0.55); ctx.lineWidth = 1; rr(ctx, lx + 0.5, ly + 0.5, w - 1, h - 1, 2); ctx.stroke();
  ctx.fillStyle = def.color; ctx.beginPath(); ctx.arc(lx + 10, ly + h / 2, 2.6, 0, TAU); ctx.fill();
  ctx.fillStyle = '#f2ede3'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(label, lx + 18, ly + h / 2 + 0.5);
  ctx.restore();
}

export function molotovPos(th) {
  const u = clamp(th.t / th.dur, 0, 1);
  const x = lerp(th.x0, th.x1, u), y = lerp(th.y0, th.y1, u);
  const z = Math.sin(Math.PI * u) * th.arc;
  return { x, y, z, u };
}

export function drawMolotov(ctx, th, t) {
  const pos = molotovPos(th);
  ctx.save();
  // shadow on the ground
  ctx.fillStyle = `rgba(0,0,0,${0.42 - pos.u * 0.2})`;
  ctx.beginPath(); ctx.ellipse(pos.x + 3, pos.y + 5, 10 - pos.z * 0.008, 6 - pos.z * 0.004, 0.3, 0, TAU); ctx.fill();
  // projectile lifted upward on screen for a readable arc
  ctx.translate(pos.x, pos.y - pos.z * 0.58);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(0, 0, 4, 0, 0, 44);
  g.addColorStop(0, 'rgba(255, 175, 82, 0.45)'); g.addColorStop(1, 'rgba(255, 100, 30, 0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 44, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.rotate(t * 10.5 + 0.6);
  // bottle
  const bg = ctx.createLinearGradient(0, -8, 0, 8); bg.addColorStop(0, '#f5bd63'); bg.addColorStop(0.5, '#c27625'); bg.addColorStop(1, '#65360f');
  ctx.fillStyle = bg; rr(ctx, -11, -6, 18, 12, 4); ctx.fill();
  ctx.strokeStyle = '#2c1606'; ctx.lineWidth = 1.5; rr(ctx, -11, -6, 18, 12, 4); ctx.stroke();
  ctx.fillStyle = '#e7dbc2'; rr(ctx, 6, -3, 7, 6, 2); ctx.fill();
  ctx.fillStyle = '#ffd27a'; ctx.beginPath(); ctx.moveTo(13, -3); ctx.quadraticCurveTo(21, -6, 22, 0); ctx.quadraticCurveTo(18, 0, 19, 4); ctx.quadraticCurveTo(13, 3, 13, -3); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.4)'; rr(ctx, -7, -4.6, 10, 2, 1); ctx.fill();
  // sparks
  for (let i = 0; i < 4; i++) {
    const a = t * 8 + i * 1.7;
    ctx.fillStyle = `rgba(255, ${160 + i * 15}, 70, ${0.5 + 0.4 * Math.sin(a)})`;
    ctx.beginPath(); ctx.arc(15 + Math.cos(a) * 10, Math.sin(a * 1.3) * 8, 1.4, 0, TAU); ctx.fill();
  }
  ctx.restore();
}
