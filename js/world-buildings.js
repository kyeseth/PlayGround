// FRENZY — Block 12's four corner buildings: roofs, rooftop gear, facades and neon signage
import { rng, rr, rgba, spacedText, TAU } from './world-data.js';

function roofBase(ctx, x, y, w, h, base, seam, seed) {
  const rand = rng(seed);
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 10;
  ctx.fillStyle = base; rr(ctx, x, y, w, h, 3); ctx.fill();
  ctx.restore();
  ctx.save();
  rr(ctx, x, y, w, h, 3); ctx.clip();
  const g = ctx.createLinearGradient(x, y, x + w, y + h);
  g.addColorStop(0, 'rgba(255,255,255,0.085)'); g.addColorStop(0.32, 'rgba(255,255,255,0.015)');
  g.addColorStop(0.7, 'rgba(0,0,0,0.08)'); g.addColorStop(1, 'rgba(0,0,0,0.3)');
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  // tar seams
  ctx.lineWidth = 1;
  for (let gx = x + 96; gx < x + w; gx += 96) {
    ctx.strokeStyle = seam; ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx, y + h); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.04)'; ctx.beginPath(); ctx.moveTo(gx + 1.5, y); ctx.lineTo(gx + 1.5, y + h); ctx.stroke();
  }
  for (let gy = y + 84; gy < y + h; gy += 84) {
    ctx.strokeStyle = seam; ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x + w, gy); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.04)'; ctx.beginPath(); ctx.moveTo(x, gy + 1.5); ctx.lineTo(x + w, gy + 1.5); ctx.stroke();
  }
  // stains, moss and wet patches
  for (let i = 0; i < 26; i++) {
    const px = x + rand() * w, py = y + rand() * h, r = 16 + rand() * 54;
    const sg = ctx.createRadialGradient(px, py, 0, px, py, r);
    const kind = rand();
    if (kind < 0.42) { sg.addColorStop(0, `rgba(5, 9, 13, ${0.22 + rand() * 0.18})`); sg.addColorStop(1, 'rgba(0,0,0,0)'); }
    else if (kind < 0.72) { sg.addColorStop(0, `rgba(132, 150, 166, ${0.07 + rand() * 0.06})`); sg.addColorStop(1, 'rgba(0,0,0,0)'); }
    else { sg.addColorStop(0, `rgba(54, 74, 48, ${0.16 + rand() * 0.1})`); sg.addColorStop(1, 'rgba(0,0,0,0)'); }
    ctx.fillStyle = sg; ctx.fillRect(px - r, py - r, r * 2, r * 2);
  }
  // grit
  for (let i = 0; i < 140; i++) {
    ctx.fillStyle = rand() < 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.16)';
    ctx.fillRect(x + rand() * w, y + rand() * h, 1.5, 1.5);
  }
  ctx.restore();
  // parapet
  ctx.save();
  ctx.strokeStyle = 'rgba(5, 8, 12, 0.75)'; ctx.lineWidth = 4; rr(ctx, x + 1.5, y + 1.5, w - 3, h - 3, 3); ctx.stroke();
  ctx.strokeStyle = 'rgba(190, 205, 220, 0.2)'; ctx.lineWidth = 1.5; rr(ctx, x + 8, y + 8, w - 16, h - 16, 2); ctx.stroke();
  ctx.fillStyle = 'rgba(190, 205, 220, 0.12)';
  for (let gx = x + 22; gx < x + w - 16; gx += 62) { ctx.fillRect(gx, y + 2, 22, 2); ctx.fillRect(gx, y + h - 4, 22, 2); }
  for (let gy = y + 22; gy < y + h - 16; gy += 62) { ctx.fillRect(x + 2, gy, 2, 22); ctx.fillRect(x + w - 4, gy, 2, 22); }
  ctx.restore();
}

function acUnit(ctx, x, y, w, h, seed = 1) {
  const rand = rng(seed + Math.floor(x + y));
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.42)'; rr(ctx, x + 5, y + 6, w, h, 4); ctx.fill();
  ctx.fillStyle = '#3e4852'; rr(ctx, x, y, w, h, 4); ctx.fill();
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, 'rgba(255,255,255,0.16)'); g.addColorStop(0.25, 'rgba(255,255,255,0.02)'); g.addColorStop(1, 'rgba(0,0,0,0.28)');
  ctx.fillStyle = g; rr(ctx, x, y, w, h, 4); ctx.fill();
  ctx.strokeStyle = '#121820'; ctx.lineWidth = 2; rr(ctx, x + 1, y + 1, w - 2, h - 2, 3); ctx.stroke();
  const cx = x + w * 0.36, cy = y + h / 2, r = Math.min(w, h) * 0.34;
  ctx.fillStyle = '#1a212a'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#5b6774'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(cx, cy, r - 1.5, 0, TAU); ctx.stroke();
  ctx.strokeStyle = '#333d48'; ctx.lineWidth = 2.2;
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + 0.4;
    ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * 3, cy + Math.sin(a) * 3); ctx.lineTo(cx + Math.cos(a) * (r - 3), cy + Math.sin(a) * (r - 3)); ctx.stroke();
  }
  ctx.fillStyle = '#5f6b78'; ctx.beginPath(); ctx.arc(cx, cy, 2.6, 0, TAU); ctx.fill();
  // louvres
  ctx.strokeStyle = 'rgba(8,12,17,0.6)'; ctx.lineWidth = 1.6;
  for (let ly = y + 8; ly < y + h - 6; ly += 5) { ctx.beginPath(); ctx.moveTo(x + w * 0.66, ly); ctx.lineTo(x + w - 7, ly); ctx.stroke(); }
  if (rand() < 0.7) { ctx.fillStyle = 'rgba(148, 86, 42, 0.3)'; ctx.beginPath(); ctx.ellipse(x + 10 + rand() * (w - 20), y + h - 8, 9, 4, rand(), 0, TAU); ctx.fill(); }
  ctx.restore();
}

function vent(ctx, x, y, r = 9) {
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.beginPath(); ctx.arc(x + 3, y + 4, r + 2, 0, TAU); ctx.fill();
  ctx.fillStyle = '#4a5560'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  ctx.fillStyle = '#141a21'; ctx.beginPath(); ctx.arc(x, y, r * 0.62, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(x, y, r - 1, Math.PI * 1.05, Math.PI * 1.6); ctx.stroke();
  ctx.fillStyle = '#788592'; ctx.beginPath(); ctx.arc(x - r * 0.1, y - r * 0.1, 2, 0, TAU); ctx.fill();
  ctx.restore();
}

function waterTank(ctx, x, y, r) {
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.46)'; ctx.beginPath(); ctx.ellipse(x + 8, y + 10, r + 4, r + 2, 0, 0, TAU); ctx.fill();
  const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.08, x, y, r);
  g.addColorStop(0, '#6b5443'); g.addColorStop(0.55, '#4b3a2f'); g.addColorStop(1, '#2a211c');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r - 2, 0, TAU); ctx.clip();
  ctx.strokeStyle = 'rgba(22, 15, 12, 0.5)'; ctx.lineWidth = 1.6;
  for (let i = -Math.ceil(r / 9); i <= Math.ceil(r / 9); i++) { ctx.beginPath(); ctx.moveTo(x + i * 9, y - r); ctx.lineTo(x + i * 9, y + r); ctx.stroke(); }
  ctx.restore();
  ctx.strokeStyle = '#232b33'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x, y, r * 0.72, 0, TAU); ctx.stroke();
  ctx.strokeStyle = '#2d3742'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, r - 4, 0, TAU); ctx.stroke();
  ctx.fillStyle = '#1b222a'; ctx.beginPath(); ctx.arc(x, y, r * 0.22, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.17)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r * 0.46, Math.PI * 1.08, Math.PI * 1.52); ctx.stroke();
  ctx.restore();
}

function skylight(ctx, x, y, w, h, color, alpha = 0.75) {
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.5)'; rr(ctx, x + 4, y + 5, w, h, 4); ctx.fill();
  ctx.fillStyle = '#19222b'; rr(ctx, x - 4, y - 4, w + 8, h + 8, 4); ctx.fill();
  const g = ctx.createLinearGradient(x, y, x + w, y + h);
  g.addColorStop(0, rgba(color, alpha)); g.addColorStop(0.48, rgba(color, alpha * 0.42)); g.addColorStop(1, 'rgba(9, 17, 26, 0.92)');
  ctx.fillStyle = g; rr(ctx, x, y, w, h, 2); ctx.fill();
  ctx.strokeStyle = 'rgba(12, 18, 25, 0.9)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h); ctx.stroke();
  if (w > h) { ctx.beginPath(); ctx.moveTo(x, y + h / 2); ctx.lineTo(x + w, y + h / 2); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x + 5, y + 5); ctx.lineTo(x + w * 0.4, y + 5); ctx.stroke();
  // crack
  ctx.strokeStyle = 'rgba(8, 14, 20, 0.55)'; ctx.lineWidth = 1; ctx.beginPath();
  ctx.moveTo(x + w * 0.55, y + h * 0.2); ctx.lineTo(x + w * 0.68, y + h * 0.48); ctx.lineTo(x + w * 0.6, y + h * 0.7); ctx.lineTo(x + w * 0.76, y + h * 0.9); ctx.stroke();
  ctx.restore();
}

function hatch(ctx, x, y, size = 44) {
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.42)'; rr(ctx, x + 4, y + 5, size, size, 3); ctx.fill();
  ctx.fillStyle = '#3a4652'; rr(ctx, x, y, size, size, 3); ctx.fill();
  ctx.strokeStyle = '#121820'; ctx.lineWidth = 2; rr(ctx, x + 1, y + 1, size - 2, size - 2, 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 1.5; rr(ctx, x + 6, y + 6, size - 12, size - 12, 2); ctx.stroke();
  ctx.fillStyle = '#77838f'; ctx.fillRect(x + size - 13, y + size / 2 - 2, 7, 4);
  ctx.restore();
}

function pipe(ctx, pts, width = 5, color = '#444f5a') {
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = width + 3;
  ctx.beginPath(); ctx.moveTo(pts[0][0] + 2, pts[0][1] + 3); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0] + 2, pts[i][1] + 3); ctx.stroke();
  ctx.strokeStyle = color; ctx.lineWidth = width;
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1] - width * 0.25); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1] - width * 0.25); ctx.stroke();
  ctx.restore();
}

function roofPuddle(ctx, x, y, rx, ry, tint, alpha = 0.4) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(-0.12);
  const g = ctx.createRadialGradient(-rx * 0.2, -ry * 0.2, 1, 0, 0, rx);
  g.addColorStop(0, rgba(tint, alpha)); g.addColorStop(0.7, 'rgba(8, 15, 23, 0.42)'); g.addColorStop(1, 'rgba(8, 15, 23, 0.05)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = rgba(tint, 0.25); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(0, 0, rx * 0.94, ry * 0.86, 0, Math.PI * 1.1, Math.PI * 1.65); ctx.stroke();
  ctx.restore();
}

/** Horizontal or vertical storefront band with glowing bays. dir: 'h' | 'v'. */
function facade(ctx, x, y, w, h, dir, opts) {
  const { wall = '#1c2530', frame = '#0c1118', glass = '#14212e', lit = [255, 170, 100], litRatio = 0.35, bay = 56, seed = 1 } = opts;
  const rand = rng(seed);
  ctx.save();
  ctx.fillStyle = wall; ctx.fillRect(x, y, w, h);
  ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  // subtle brick/tile rhythm along the band
  ctx.strokeStyle = 'rgba(0,0,0,0.22)'; ctx.lineWidth = 1;
  if (dir === 'h') {
    for (let gy = y + 7; gy < y + h; gy += 7) { ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x + w, gy); ctx.stroke(); }
    const count = Math.ceil(w / bay);
    for (let i = 0; i < count; i++) {
      const bx = x + i * bay + (w - count * bay) / 2;
      const wx = bx + 9, wy = y + 5, ww = bay - 18, wh = h - 12;
      const isLit = rand() < litRatio;
      ctx.fillStyle = frame; rr(ctx, wx - 2.5, wy - 2, ww + 5, wh + 4, 1.5); ctx.fill();
      const gg = ctx.createLinearGradient(wx, wy, wx + ww, wy + wh);
      if (isLit) { gg.addColorStop(0, rgba(lit, 0.86)); gg.addColorStop(1, rgba(lit, 0.32)); }
      else { gg.addColorStop(0, '#22384b'); gg.addColorStop(0.5, glass); gg.addColorStop(1, '#0a121b'); }
      ctx.fillStyle = gg; rr(ctx, wx, wy, ww, wh, 1); ctx.fill();
      ctx.strokeStyle = 'rgba(8, 12, 17, 0.7)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(wx + 3, wy + 2, ww * 0.3, 1.2);
    }
  } else {
    for (let gx = x + 7; gx < x + w; gx += 7) { ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx, y + h); ctx.stroke(); }
    const count = Math.ceil(h / bay);
    for (let i = 0; i < count; i++) {
      const by = y + i * bay + (h - count * bay) / 2;
      const wx = x + 5, wy = by + 9, ww = w - 12, wh = bay - 18;
      const isLit = rand() < litRatio;
      ctx.fillStyle = frame; rr(ctx, wx - 2, wy - 2.5, ww + 4, wh + 5, 1.5); ctx.fill();
      const gg = ctx.createLinearGradient(wx, wy, wx + ww, wy + wh);
      if (isLit) { gg.addColorStop(0, rgba(lit, 0.82)); gg.addColorStop(1, rgba(lit, 0.28)); }
      else { gg.addColorStop(0, '#22384b'); gg.addColorStop(0.5, glass); gg.addColorStop(1, '#0a121b'); }
      ctx.fillStyle = gg; rr(ctx, wx, wy, ww, wh, 1); ctx.fill();
      ctx.strokeStyle = 'rgba(8, 12, 17, 0.7)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(wx, wy + wh / 2); ctx.lineTo(wx + ww, wy + wh / 2); ctx.stroke();
    }
  }
  // edge shading
  const eg = dir === 'h' ? ctx.createLinearGradient(x, y, x, y + h) : ctx.createLinearGradient(x, y, x + w, y);
  eg.addColorStop(0, 'rgba(0,0,0,0.38)'); eg.addColorStop(0.35, 'rgba(0,0,0,0)'); eg.addColorStop(0.8, 'rgba(255,255,255,0.05)'); eg.addColorStop(1, 'rgba(0,0,0,0.42)');
  ctx.fillStyle = eg; ctx.fillRect(x, y, w, h);
  ctx.restore();
}

function neonText(ctx, text, x, y, font, color, glow = 12, align = 'center', spacing = 1.5) {
  ctx.save();
  ctx.font = font; ctx.textBaseline = 'middle'; ctx.fillStyle = color;
  ctx.shadowColor = color; ctx.shadowBlur = glow;
  spacedText(ctx, text, x, y, spacing, align);
  ctx.shadowBlur = 0; ctx.fillStyle = 'rgba(255,255,255,0.32)';
  spacedText(ctx, text, x, y - 1, spacing, align);
  ctx.restore();
}

function signBoard(ctx, x, y, w, h, border, accent) {
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.5)'; rr(ctx, x + 3, y + 5, w, h, 3); ctx.fill();
  ctx.fillStyle = '#0b1017'; rr(ctx, x, y, w, h, 3); ctx.fill();
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, 'rgba(255,255,255,0.09)'); g.addColorStop(0.35, 'rgba(255,255,255,0.015)'); g.addColorStop(1, 'rgba(0,0,0,0.3)');
  ctx.fillStyle = g; rr(ctx, x, y, w, h, 3); ctx.fill();
  ctx.strokeStyle = border; ctx.lineWidth = 1.5; rr(ctx, x + 0.75, y + 0.75, w - 1.5, h - 1.5, 3); ctx.stroke();
  ctx.fillStyle = accent; ctx.fillRect(x + 8, y + h - 3, w - 16, 2);
  ctx.restore();
}

function redCross(ctx, x, y, s, color = '#ff6a5c') {
  ctx.save(); ctx.shadowColor = color; ctx.shadowBlur = 14; ctx.fillStyle = color;
  ctx.fillRect(x - s * 0.32, y - s, s * 0.64, s * 2); ctx.fillRect(x - s, y - s * 0.32, s * 2, s * 0.64);
  ctx.restore();
}

function greenCross(ctx, x, y, s) {
  ctx.save(); ctx.shadowColor = '#65ffd0'; ctx.shadowBlur = 15;
  const g = ctx.createLinearGradient(x - s, y - s, x + s, y + s); g.addColorStop(0, '#b8ffec'); g.addColorStop(1, '#2bd8a4');
  ctx.fillStyle = g; ctx.fillRect(x - s * 0.32, y - s, s * 0.64, s * 2); ctx.fillRect(x - s, y - s * 0.32, s * 2, s * 0.64);
  ctx.restore();
}

/* ------------------------------- CLINIC ------------------------------- */
function drawClinic(ctx) {
  roofBase(ctx, 30, 30, 805, 468, '#242d38', '#19212b', 311);
  roofPuddle(ctx, 500, 322, 62, 27, [255, 120, 100], 0.28);
  roofPuddle(ctx, 232, 260, 44, 20, [140, 190, 235], 0.22);

  // helipad — the way out that never came
  ctx.save(); ctx.translate(612, 205);
  ctx.strokeStyle = 'rgba(214, 178, 88, 0.5)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, 86, 0, TAU); ctx.stroke();
  ctx.strokeStyle = 'rgba(214, 178, 88, 0.22)'; ctx.lineWidth = 2; ctx.setLineDash([12, 9]); ctx.beginPath(); ctx.arc(0, 0, 73, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle = 'rgba(224, 190, 100, 0.56)'; ctx.font = '400 102px "Anton", "Arial Narrow", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('H', 0, 5);
  ctx.restore();
  // faded windsock ring paint
  ctx.strokeStyle = 'rgba(230, 220, 200, 0.14)'; ctx.lineWidth = 3; rr(ctx, 484, 76, 254, 22, 2); ctx.stroke();
  ctx.fillStyle = 'rgba(230, 220, 200, 0.16)'; ctx.font = '700 15px "Barlow Condensed", sans-serif'; ctx.textAlign = 'center'; spacedText(ctx, 'EMERGENCY HELIPAD', 612, 88, 2.2);

  waterTank(ctx, 150, 156, 58);
  pipe(ctx, [[208, 156], [252, 156], [252, 128], [286, 128]], 5);
  acUnit(ctx, 286, 102, 86, 54, 2);
  acUnit(ctx, 318, 300, 72, 46, 3);
  acUnit(ctx, 690, 82, 72, 46, 4);
  skylight(ctx, 118, 352, 122, 60, [120, 205, 220], 0.45);
  hatch(ctx, 704, 356, 44);
  pipe(ctx, [[704, 422], [640, 422], [640, 444], [590, 444]], 5);
  pipe(ctx, [[344, 156], [344, 214], [430, 214], [430, 292], [376, 292]], 4, '#3d4853');
  vent(ctx, 770, 110, 9); vent(ctx, 244, 428, 8); vent(ctx, 402, 86, 8); vent(ctx, 772, 300, 8);
  ctx.fillStyle = 'rgba(214, 178, 88, 0.32)'; ctx.fillRect(96, 450, 70, 4);

  // facade bands + corner
  facade(ctx, 30, 498, 805, 27, 'h', { wall: '#1b2531', frame: '#0a0f16', lit: [255, 156, 108], litRatio: 0.26, bay: 58, seed: 41 });
  facade(ctx, 808, 30, 27, 495, 'v', { wall: '#18212c', frame: '#0a0f16', lit: [255, 156, 108], litRatio: 0.22, bay: 58, seed: 42 });
  facade(ctx, 808, 498, 27, 27, 'h', { wall: '#161e28', litRatio: 0, bay: 60, seed: 43 });
  // red emergency stripe along the storefront
  ctx.fillStyle = 'rgba(190, 46, 42, 0.82)'; ctx.fillRect(30, 498, 805, 3);
  // ambulance bay doors
  ctx.save();
  ctx.fillStyle = '#0b1118'; rr(ctx, 372, 501, 78, 23, 1.5); ctx.fill();
  const dg = ctx.createLinearGradient(0, 501, 0, 524); dg.addColorStop(0, 'rgba(255, 178, 122, 0.62)'); dg.addColorStop(1, 'rgba(150, 80, 55, 0.4)');
  ctx.fillStyle = dg; ctx.fillRect(375, 503, 72, 20);
  ctx.fillStyle = 'rgba(8, 12, 17, 0.7)'; ctx.fillRect(410, 503, 2, 20);
  ctx.fillStyle = 'rgba(255, 240, 220, 0.7)'; ctx.fillRect(382, 505, 3, 16); ctx.fillRect(437, 505, 3, 16);
  ctx.restore();
  // roof-top facing sign
  signBoard(ctx, 190, 446, 446, 43, 'rgba(255, 110, 96, 0.5)', 'rgba(216, 49, 40, 0.9)');
  redCross(ctx, 226, 467, 10);
  neonText(ctx, 'ST. MERCY CLINIC', 430, 467, '800 28px "Barlow Condensed", "Arial Narrow", sans-serif', '#ff8d80', 13, 'center', 1.8);
  ctx.save(); ctx.translate(822, 238); ctx.rotate(Math.PI / 2);
  neonText(ctx, 'EMERGENCY', 0, 0, '800 15px "Barlow Condensed", sans-serif', '#ff8b7d', 8, 'center', 2.4); ctx.restore();

  // roof access puddle & warning paint
  ctx.save(); ctx.translate(450, 250); ctx.rotate(-0.06);
  ctx.strokeStyle = 'rgba(219, 180, 78, 0.34)'; ctx.lineWidth = 3; ctx.strokeRect(-38, -12, 76, 24);
  ctx.fillStyle = 'rgba(219, 180, 78, 0.36)'; ctx.font = '700 12px "IBM Plex Mono", monospace'; ctx.textAlign = 'center'; ctx.fillText('KEEP CLEAR', 0, 4);
  ctx.restore();
}

/* ------------------------------- RADIO 7 ------------------------------- */
function drawRadio(ctx) {
  roofBase(ctx, 1365, 30, 805, 468, '#1c2734', '#131c27', 512);
  roofPuddle(ctx, 1770, 310, 74, 26, [80, 190, 240], 0.3);
  roofPuddle(ctx, 2070, 430, 44, 20, [80, 190, 240], 0.24);

  // broadcast mast
  ctx.save(); ctx.translate(1870, 140);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(36, 50); ctx.lineTo(90, 118); ctx.stroke();
  ctx.strokeStyle = 'rgba(0,0,0,0.2)'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(25, 55); ctx.lineTo(64, 104); ctx.stroke();
  ctx.fillStyle = '#121a24'; ctx.fillRect(-27, -27, 54, 54);
  ctx.strokeStyle = '#3a4a5c'; ctx.lineWidth = 3; ctx.strokeRect(-27, -27, 54, 54);
  ctx.strokeStyle = '#61758a'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(-20, -20); ctx.lineTo(20, 20); ctx.moveTo(20, -20); ctx.lineTo(-20, 20); ctx.stroke();
  ctx.strokeStyle = '#ff5a4c'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 30, 0, TAU); ctx.stroke();
  ctx.fillStyle = '#ff6a5c'; ctx.shadowColor = '#ff4a3d'; ctx.shadowBlur = 18; ctx.beginPath(); ctx.arc(0, 0, 7, 0, TAU); ctx.fill();
  ctx.restore();
  // guy cables
  ctx.save(); ctx.strokeStyle = 'rgba(10, 14, 20, 0.7)'; ctx.lineWidth = 1.6;
  for (const [tx, ty] of [[1770, 60], [1975, 64], [2010, 250], [1760, 236]]) { ctx.beginPath(); ctx.moveTo(1870, 140); ctx.lineTo(tx, ty); ctx.stroke(); }
  ctx.restore();
  ctx.fillStyle = 'rgba(255, 90, 76, 0.5)'; ctx.font = '700 12px "IBM Plex Mono", monospace'; ctx.textAlign = 'center'; ctx.fillText('CH 7 · 101.7 FM', 1930, 196);

  // satellite dish
  ctx.save(); ctx.translate(1575, 158); ctx.rotate(-0.42);
  ctx.fillStyle = 'rgba(0,0,0,0.42)'; ctx.beginPath(); ctx.ellipse(6, 8, 58, 44, 0, 0, TAU); ctx.fill();
  const dg = ctx.createRadialGradient(-14, -10, 4, 0, 0, 54);
  dg.addColorStop(0, '#c8d2d6'); dg.addColorStop(0.55, '#74838d'); dg.addColorStop(1, '#38444f');
  ctx.fillStyle = dg; ctx.beginPath(); ctx.ellipse(0, 0, 56, 42, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#1c2630'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(0, 0, 56, 42, 0, 0, TAU); ctx.stroke();
  ctx.strokeStyle = 'rgba(18, 25, 32, 0.6)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(0, 0, 34, 25, 0, 0, TAU); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(34, 0); ctx.stroke();
  ctx.fillStyle = '#26323d'; ctx.beginPath(); ctx.arc(34, 0, 6, 0, TAU); ctx.fill();
  ctx.fillStyle = '#e8b548'; ctx.beginPath(); ctx.arc(34, 0, 2.4, 0, TAU); ctx.fill();
  ctx.restore();

  acUnit(ctx, 1640, 296, 82, 52, 6);
  acUnit(ctx, 2014, 108, 74, 50, 7);
  acUnit(ctx, 2082, 292, 58, 84, 8);
  skylight(ctx, 1556, 370, 122, 56, [86, 208, 255], 0.6);
  hatch(ctx, 1852, 356, 44);
  pipe(ctx, [[1810, 364], [1810, 402], [1736, 402], [1736, 388]], 5);
  pipe(ctx, [[2020, 176], [2020, 250], [1988, 250], [1988, 280]], 4, '#3d4a57');
  vent(ctx, 1476, 110, 8); vent(ctx, 2074, 458, 8); vent(ctx, 1950, 292, 8);

  // big "7" painted on the roof
  ctx.save(); ctx.translate(1988, 222);
  ctx.fillStyle = 'rgba(80, 200, 240, 0.2)'; ctx.font = '400 102px "Anton", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('7', 0, 0);
  ctx.restore();

  facade(ctx, 1365, 498, 805, 27, 'h', { wall: '#16202b', frame: '#0a0f16', lit: [92, 196, 236], litRatio: 0.56, bay: 56, seed: 51 });
  facade(ctx, 1365, 30, 27, 468, 'v', { wall: '#16202b', frame: '#0a0f16', lit: [92, 196, 236], litRatio: 0.4, bay: 56, seed: 52 });
  facade(ctx, 1365, 498, 27, 27, 'h', { wall: '#131b25', litRatio: 0, bay: 60, seed: 53 });
  ctx.fillStyle = 'rgba(63, 170, 210, 0.82)'; ctx.fillRect(1365, 498, 805, 3);
  // studio entrance glow
  ctx.fillStyle = '#0a1017'; rr(ctx, 1690, 501, 62, 23, 1.5); ctx.fill();
  const sg = ctx.createLinearGradient(0, 501, 0, 524); sg.addColorStop(0, 'rgba(110, 220, 255, 0.75)'); sg.addColorStop(1, 'rgba(40, 95, 130, 0.45)');
  ctx.fillStyle = sg; ctx.fillRect(1694, 503, 54, 20);
  ctx.fillStyle = 'rgba(8, 12, 17, 0.7)'; ctx.fillRect(1721, 503, 2, 20);

  signBoard(ctx, 1538, 446, 424, 44, 'rgba(86, 211, 255, 0.5)', 'rgba(50, 160, 205, 0.9)');
  // little signal icon
  ctx.save(); ctx.strokeStyle = '#75dcff'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  ctx.shadowColor = '#56d3ff'; ctx.shadowBlur = 10;
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(1570, 471, 5 + i * 6, -0.75, 0.75); ctx.stroke(); }
  ctx.fillStyle = '#bdefff'; ctx.beginPath(); ctx.arc(1562, 471, 3, 0, TAU); ctx.fill();
  ctx.restore();
  neonText(ctx, 'RADIO 7', 1742, 468, '800 29px "Barlow Condensed", sans-serif', '#8fe5ff', 13, 'center', 2.2);
  neonText(ctx, '101.7', 1912, 468, '700 13px "IBM Plex Mono", monospace', '#ffcf85', 6, 'center', 1);
  ctx.save(); ctx.translate(1378, 252); ctx.rotate(Math.PI / 2);
  neonText(ctx, 'ON AIR · BLOCK 12', 0, 0, '700 14px "Barlow Condensed", sans-serif', '#7adfff', 8, 'center', 2.4); ctx.restore();
}

/* ------------------------------- DINER ------------------------------- */
function drawDiner(ctx) {
  roofBase(ctx, 30, 975, 805, 468, '#2e2724', '#221c19', 733);
  roofPuddle(ctx, 430, 1388, 58, 24, [255, 165, 90], 0.26);
  roofPuddle(ctx, 230, 1330, 44, 20, [255, 140, 80], 0.2);

  waterTank(ctx, 708, 1384, 52);
  pipe(ctx, [[660, 1384], [620, 1384], [620, 1326], [608, 1326]], 5);
  acUnit(ctx, 142, 1146, 84, 52, 10);
  acUnit(ctx, 540, 1106, 72, 46, 11);
  skylight(ctx, 320, 1236, 118, 58, [255, 184, 104], 0.58);
  hatch(ctx, 694, 1154, 44);
  pipe(ctx, [[756, 1154], [756, 1210], [680, 1210], [680, 1250]], 4, '#4a3d36');
  vent(ctx, 220, 1284, 9); vent(ctx, 584, 1392, 8); vent(ctx, 760, 1300, 9);
  // faded painted checker strip
  for (let i = 0; i < 12; i++) {
    ctx.fillStyle = i % 2 ? 'rgba(232, 220, 198, 0.2)' : 'rgba(90, 122, 86, 0.32)';
    ctx.fillRect(86 + i * 24, 1428, 24, 12);
  }
  // patio clutter on roof: old sign crate
  ctx.save(); ctx.translate(680, 1444); ctx.rotate(-0.12);
  ctx.fillStyle = '#4a3b2f'; rr(ctx, -26, -16, 52, 32, 2); ctx.fill(); ctx.strokeStyle = '#221914'; ctx.lineWidth = 2; ctx.strokeRect(-26, -16, 52, 32);
  ctx.strokeStyle = 'rgba(255,200,130,0.2)'; ctx.beginPath(); ctx.moveTo(-26, -16); ctx.lineTo(26, 16); ctx.moveTo(26, -16); ctx.lineTo(-26, 16); ctx.stroke(); ctx.restore();

  facade(ctx, 30, 975, 805, 27, 'h', { wall: '#2a211e', frame: '#0c0f14', lit: [255, 183, 105], litRatio: 0.52, bay: 54, seed: 61 });
  facade(ctx, 808, 975, 27, 495, 'v', { wall: '#261e1b', frame: '#0c0f14', lit: [255, 176, 96], litRatio: 0.36, bay: 54, seed: 62 });
  facade(ctx, 808, 975, 27, 27, 'h', { wall: '#211a18', litRatio: 0, bay: 60, seed: 63 });
  // candy-striped awning over the windows
  for (let x = 36, i = 0; x < 800; x += 17, i++) {
    ctx.fillStyle = i % 2 ? 'rgba(226, 211, 184, 0.82)' : 'rgba(85, 116, 82, 0.88)';
    ctx.beginPath(); ctx.moveTo(x, 997); ctx.lineTo(x + 17, 997); ctx.lineTo(x + 21, 1004); ctx.lineTo(x + 4, 1004); ctx.closePath(); ctx.fill();
  }
  // entrance
  ctx.fillStyle = '#0b0f15'; rr(ctx, 380, 979, 58, 22, 1.5); ctx.fill();
  const dg = ctx.createLinearGradient(0, 979, 0, 1001); dg.addColorStop(0, 'rgba(255, 206, 130, 0.82)'); dg.addColorStop(1, 'rgba(160, 92, 42, 0.5)');
  ctx.fillStyle = dg; ctx.fillRect(384, 981, 50, 19);
  ctx.fillStyle = 'rgba(10, 12, 16, 0.75)'; ctx.fillRect(409, 981, 2, 19);
  ctx.fillStyle = 'rgba(255, 205, 120, 0.88)'; ctx.fillRect(289, 981, 5, 17); ctx.fillRect(289, 981, 9, 4); // "M" light edge

  signBoard(ctx, 176, 1014, 470, 44, 'rgba(255, 182, 92, 0.55)', 'rgba(255, 112, 116, 0.85)');
  // coffee cup icon
  ctx.save(); ctx.translate(212, 1035); ctx.strokeStyle = '#ffd08a'; ctx.lineWidth = 2.6; ctx.shadowColor = '#ffb648'; ctx.shadowBlur = 10;
  rr(ctx, -8, -7, 17, 16, 3); ctx.stroke(); ctx.beginPath(); ctx.arc(10, 1, 5, -Math.PI / 2, Math.PI / 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-4, -11); ctx.quadraticCurveTo(-7, -15, -3, -18); ctx.moveTo(3, -11); ctx.quadraticCurveTo(0, -15, 4, -18); ctx.stroke();
  ctx.restore();
  neonText(ctx, "MEL'S DINER", 440, 1034, 'italic 800 31px "Barlow Condensed", sans-serif', '#ffc366', 14, 'center', 1.8);
  // pink accent underline
  ctx.save(); ctx.shadowColor = '#ff6e88'; ctx.shadowBlur = 10; ctx.fillStyle = '#ff8aa0'; ctx.fillRect(310, 1051, 260, 2); ctx.restore();
  ctx.save(); ctx.translate(822, 1250); ctx.rotate(Math.PI / 2);
  neonText(ctx, 'OPEN ALL NIGHT', 0, 0, '800 15px "Barlow Condensed", sans-serif', '#ff9aae', 8, 'center', 2.4); ctx.restore();
}

/* ------------------------------- PHARMACY ------------------------------- */
function drawSolar(ctx, x, y, w, h, cols, rows) {
  const gap = 6, cw = (w - gap * (cols - 1)) / cols, ch = (h - gap * (rows - 1)) / rows;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const px = x + c * (cw + gap), py = y + r * (ch + gap);
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.44)'; rr(ctx, px + 4, py + 5, cw, ch, 2); ctx.fill();
    ctx.fillStyle = '#101b2c'; rr(ctx, px, py, cw, ch, 2); ctx.fill();
    const g = ctx.createLinearGradient(px, py, px + cw, py + ch); g.addColorStop(0, '#284a74'); g.addColorStop(0.5, '#152c4b'); g.addColorStop(1, '#0c1a2e');
    ctx.fillStyle = g; rr(ctx, px + 2, py + 2, cw - 4, ch - 4, 1); ctx.fill();
    ctx.strokeStyle = 'rgba(135, 195, 240, 0.22)'; ctx.lineWidth = 1;
    for (let i = 1; i < 3; i++) { ctx.beginPath(); ctx.moveTo(px + 2, py + (ch * i) / 3); ctx.lineTo(px + cw - 2, py + (ch * i) / 3); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(px + cw / 2, py + 2); ctx.lineTo(px + cw / 2, py + ch - 2); ctx.stroke();
    ctx.fillStyle = 'rgba(180, 220, 255, 0.16)'; ctx.beginPath(); ctx.moveTo(px + 4, py + 4); ctx.lineTo(px + cw * 0.55, py + 4); ctx.lineTo(px + 4, py + ch * 0.6); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
}

function drawPharmacy(ctx) {
  roofBase(ctx, 1365, 975, 805, 468, '#1e2b2d', '#162122', 944);
  roofPuddle(ctx, 1820, 1160, 56, 22, [90, 230, 180], 0.24);
  roofPuddle(ctx, 2080, 1150, 44, 20, [90, 220, 190], 0.2);

  drawSolar(ctx, 1898, 1222, 224, 180, 2, 3);
  acUnit(ctx, 1648, 1148, 82, 52, 21);
  acUnit(ctx, 2002, 1082, 68, 50, 22);
  skylight(ctx, 1474, 1116, 122, 62, [84, 222, 172], 0.52);
  hatch(ctx, 1770, 1400, 44);
  pipe(ctx, [[1760, 1150], [1760, 1205], [1700, 1205], [1700, 1250]], 5, '#3b4c4e');
  pipe(ctx, [[1898, 1330], [1850, 1330], [1850, 1380], [1820, 1380]], 4, '#3b4c4e');
  vent(ctx, 1518, 1084, 8); vent(ctx, 1874, 1188, 8); vent(ctx, 2140, 1230, 8);
  // roof lettering in faded mint
  ctx.save(); ctx.translate(2170, 1410); ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = 'rgba(110, 230, 190, 0.2)'; ctx.font = '800 28px "Barlow Condensed", sans-serif'; ctx.textAlign = 'center'; spacedText(ctx, 'CITY PHARMACY', 0, 0, 3);
  ctx.restore();

  facade(ctx, 1365, 975, 805, 27, 'h', { wall: '#172324', frame: '#091012', lit: [94, 228, 178], litRatio: 0.46, bay: 54, seed: 71 });
  facade(ctx, 1365, 975, 27, 495, 'v', { wall: '#152021', frame: '#091012', lit: [94, 228, 178], litRatio: 0.38, bay: 54, seed: 72 });
  facade(ctx, 1365, 975, 27, 27, 'h', { wall: '#121c1d', litRatio: 0, bay: 60, seed: 73 });
  // mint awning strip
  ctx.fillStyle = 'rgba(74, 170, 148, 0.82)'; ctx.fillRect(1365, 975, 805, 3);
  // glass doors
  ctx.fillStyle = '#081012'; rr(ctx, 1702, 979, 62, 22, 1.5); ctx.fill();
  const dg = ctx.createLinearGradient(0, 979, 0, 1001); dg.addColorStop(0, 'rgba(120, 240, 200, 0.72)'); dg.addColorStop(1, 'rgba(35, 110, 88, 0.44)');
  ctx.fillStyle = dg; ctx.fillRect(1705, 981, 56, 19);
  ctx.fillStyle = 'rgba(8, 12, 14, 0.75)'; ctx.fillRect(1732, 981, 2, 19);

  signBoard(ctx, 1536, 1014, 430, 44, 'rgba(94, 255, 200, 0.5)', 'rgba(55, 200, 164, 0.9)');
  greenCross(ctx, 1574, 1035, 10);
  neonText(ctx, 'CITY PHARMACY', 1772, 1035, '800 29px "Barlow Condensed", sans-serif', '#8ff5d2', 13, 'center', 2);
  ctx.save(); ctx.translate(1378, 1248); ctx.rotate(Math.PI / 2);
  neonText(ctx, '+ OPEN +', 0, 0, '800 15px "Barlow Condensed", sans-serif', '#8ff5d2', 8, 'center', 2.4); ctx.restore();
}

export function drawBuildings(ctx) {
  drawClinic(ctx);
  drawRadio(ctx);
  drawDiner(ctx);
  drawPharmacy(ctx);
}
