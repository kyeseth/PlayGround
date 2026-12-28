// FRENZY — abandoned vehicles and street furniture
import { rr, rgba, TAU } from './world-data.js';

function wheel(ctx, x, y, w = 20, h = 9) {
  ctx.fillStyle = '#080b0f'; rr(ctx, x - w / 2, y - h / 2, w, h, 3); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fillRect(x - w * 0.28, y - h / 2 + 1, w * 0.56, 1.4);
}

function glassGradient(ctx, x0, y0, x1, y1, lit = false) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  if (lit) { g.addColorStop(0, '#ffd690'); g.addColorStop(1, '#8b5a2e'); }
  else { g.addColorStop(0, '#3a556b'); g.addColorStop(0.45, '#172634'); g.addColorStop(1, '#0a121b'); }
  return g;
}

/* ------------------------------- CITY BUS ------------------------------- */
function drawBus(ctx) {
  const x = 344, y = 655;
  ctx.save();
  ctx.translate(x, y);
  // ground shadow
  ctx.fillStyle = 'rgba(0,0,0,0.5)'; rr(ctx, -148, -28, 320, 88, 18); ctx.fill();
  wheel(ctx, -96, -39, 28, 11); wheel(ctx, 92, -39, 28, 11); wheel(ctx, -96, 39, 28, 11); wheel(ctx, 92, 39, 28, 11);
  // body
  const bg = ctx.createLinearGradient(0, -39, 0, 39);
  bg.addColorStop(0, '#587387'); bg.addColorStop(0.18, '#3f5869'); bg.addColorStop(0.55, '#344b5b'); bg.addColorStop(1, '#22333f');
  ctx.fillStyle = bg; rr(ctx, -156, -39, 312, 78, 13); ctx.fill();
  ctx.strokeStyle = '#0c141b'; ctx.lineWidth = 3; rr(ctx, -154.5, -37.5, 309, 75, 12); ctx.stroke();
  // cream livery band & stripe
  ctx.fillStyle = 'rgba(226, 214, 190, 0.78)'; ctx.fillRect(-145, -33, 268, 5); ctx.fillRect(-145, 28, 268, 5);
  ctx.fillStyle = 'rgba(255, 170, 66, 0.85)'; ctx.fillRect(-145, -25, 268, 3);
  // roof cap
  const rg = ctx.createLinearGradient(0, -22, 0, 22);
  rg.addColorStop(0, '#6f8c9e'); rg.addColorStop(0.3, '#527083'); rg.addColorStop(1, '#334c5c');
  ctx.fillStyle = rg; rr(ctx, -138, -23, 244, 46, 9); ctx.fill();
  ctx.strokeStyle = 'rgba(12, 20, 27, 0.6)'; ctx.lineWidth = 2; rr(ctx, -137, -22, 242, 44, 8); ctx.stroke();
  // roof panels
  ctx.strokeStyle = 'rgba(12, 20, 27, 0.28)'; ctx.lineWidth = 1.5;
  for (let px = -108; px < 90; px += 30) { ctx.beginPath(); ctx.moveTo(px, -22); ctx.lineTo(px, 22); ctx.stroke(); }
  // AC pod
  ctx.fillStyle = '#233541'; rr(ctx, -92, -19, 58, 38, 5); ctx.fill();
  ctx.strokeStyle = '#0e1921'; ctx.lineWidth = 2; rr(ctx, -90, -17, 54, 34, 4); ctx.stroke();
  ctx.strokeStyle = 'rgba(160, 190, 208, 0.3)'; ctx.lineWidth = 2;
  for (let ly = -12; ly <= 12; ly += 6) { ctx.beginPath(); ctx.moveTo(-84, ly); ctx.lineTo(-46, ly); ctx.stroke(); }
  // roof hatches
  ctx.fillStyle = '#2b4353'; rr(ctx, -20, -13, 22, 26, 3); ctx.fill(); ctx.strokeStyle = '#8ba6b6'; ctx.lineWidth = 1.5; rr(ctx, -17, -10, 16, 20, 2); ctx.stroke();
  ctx.fillStyle = '#2b4353'; rr(ctx, 12, -13, 22, 26, 3); ctx.fill(); ctx.strokeStyle = '#8ba6b6'; ctx.lineWidth = 1.5; rr(ctx, 15, -10, 16, 20, 2); ctx.stroke();
  // destination board
  ctx.fillStyle = '#071015'; rr(ctx, 40, -15, 48, 30, 3); ctx.fill();
  ctx.strokeStyle = 'rgba(255, 170, 66, 0.7)'; ctx.lineWidth = 1.4; rr(ctx, 41, -14, 46, 28, 2); ctx.stroke();
  ctx.fillStyle = '#ffb648'; ctx.font = '400 20px "Anton", "Arial Narrow", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('EVAC', 64, 1);
  // windshield + wipers
  const wg = glassGradient(ctx, 104, -32, 144, 32); ctx.fillStyle = wg; rr(ctx, 104, -31, 38, 62, 6); ctx.fill();
  ctx.strokeStyle = '#0c141b'; ctx.lineWidth = 2.5; rr(ctx, 104, -31, 38, 62, 6); ctx.stroke();
  ctx.strokeStyle = 'rgba(200, 225, 240, 0.28)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(110, -25); ctx.lineTo(134, -2); ctx.moveTo(116, -26); ctx.lineTo(140, -3); ctx.stroke();
  ctx.strokeStyle = 'rgba(8, 14, 20, 0.85)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(108, 12); ctx.lineTo(136, 22); ctx.moveTo(112, 8); ctx.lineTo(140, 18); ctx.stroke();
  // side windows
  ctx.fillStyle = 'rgba(10, 18, 26, 0.9)';
  for (let wx = -140; wx < 100; wx += 28) { ctx.fillRect(wx, -34, 23, 4); ctx.fillRect(wx, 30, 23, 4); }
  // cracks in a side window
  ctx.strokeStyle = 'rgba(190, 220, 235, 0.3)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-30, -34); ctx.lineTo(-24, -30.5); ctx.lineTo(-33, -30.5); ctx.stroke();
  // rear vents & lights hint
  ctx.fillStyle = '#17262f'; rr(ctx, -152, -31, 12, 62, 3); ctx.fill();
  ctx.fillStyle = 'rgba(255, 86, 70, 0.55)'; ctx.fillRect(-155, -31, 3, 10); ctx.fillRect(-155, 21, 3, 10);
  ctx.fillStyle = '#ffb648'; ctx.fillRect(152, -35, 4, 9); ctx.fillRect(152, 26, 4, 9);
  // handprint smear on the white stripe
  ctx.save(); ctx.fillStyle = 'rgba(108, 18, 24, 0.62)';
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse(84 + i * 6, 35, 5, 2.2, 0.3 - i * 0.12, 0, TAU); ctx.fill(); }
  ctx.beginPath(); ctx.ellipse(100, 33, 7, 4, -0.2, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.restore();
}

/* ------------------------------- POLICE CRUISER ------------------------------- */
function drawPolice(ctx) {
  ctx.save(); ctx.translate(704, 838); ctx.rotate(0.06);
  ctx.fillStyle = 'rgba(0,0,0,0.5)'; rr(ctx, -44, -17, 102, 54, 16); ctx.fill();
  wheel(ctx, -28, -24, 20, 9); wheel(ctx, 28, -24, 20, 9); wheel(ctx, -28, 24, 20, 9); wheel(ctx, 28, 24, 20, 9);
  // body
  const bg = ctx.createLinearGradient(0, -23, 0, 23);
  bg.addColorStop(0, '#f2f3ee'); bg.addColorStop(0.45, '#cdd3d1'); bg.addColorStop(1, '#8c9698');
  ctx.fillStyle = bg; rr(ctx, -48, -23, 96, 46, 13); ctx.fill();
  ctx.strokeStyle = '#131b22'; ctx.lineWidth = 2.4; rr(ctx, -46.8, -21.8, 93.6, 43.6, 12); ctx.stroke();
  // navy hood & trunk
  const navy = '#1d3350';
  ctx.fillStyle = navy; rr(ctx, 24, -19, 22, 38, 8); ctx.fill();
  ctx.fillStyle = navy; rr(ctx, -46, -19, 18, 38, 7); ctx.fill();
  // side stripe
  ctx.fillStyle = navy; ctx.fillRect(-24, -22, 38, 5); ctx.fillRect(-24, 17, 38, 5);
  // cabin glass
  ctx.fillStyle = glassGradient(ctx, 16, -17, 28, 17); rr(ctx, 17, -17, 10, 34, 5); ctx.fill();
  ctx.fillStyle = glassGradient(ctx, -34, -17, -24, 17); rr(ctx, -35, -16, 9, 32, 4); ctx.fill();
  // roof
  const rg = ctx.createLinearGradient(0, -17, 0, 17); rg.addColorStop(0, '#f0f1ec'); rg.addColorStop(1, '#b8c0bf');
  ctx.fillStyle = rg; rr(ctx, -25, -17, 42, 34, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(12, 19, 25, 0.5)'; ctx.lineWidth = 1.5; rr(ctx, -24, -16, 40, 32, 6); ctx.stroke();
  // roof number & hood stencil
  ctx.fillStyle = '#1c2d46'; ctx.font = '700 12px "Barlow Condensed", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('12', -6, 8);
  // light bar
  ctx.fillStyle = '#0c1117'; rr(ctx, -10, -17, 9, 34, 3); ctx.fill();
  ctx.fillStyle = '#ff4338'; rr(ctx, -8.5, -15, 6, 14, 2); ctx.fill();
  ctx.fillStyle = '#3e8dff'; rr(ctx, -8.5, 1, 6, 14, 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.fillRect(-7.5, -13, 1.6, 10); ctx.fillRect(-7.5, 3, 1.6, 10);
  // push bar, headlights, mirrors
  ctx.fillStyle = '#1b232c'; rr(ctx, 46, -17, 5, 12, 2); ctx.fill(); rr(ctx, 46, 5, 5, 12, 2); ctx.fill();
  ctx.fillStyle = '#fff0c4'; rr(ctx, 43, -19, 4, 8, 2); ctx.fill(); rr(ctx, 43, 11, 4, 8, 2); ctx.fill();
  ctx.fillStyle = '#ff4c3f'; rr(ctx, -47, -19, 3, 8, 1.5); ctx.fill(); rr(ctx, -47, 11, 3, 8, 1.5); ctx.fill();
  ctx.fillStyle = '#9aa5ac'; rr(ctx, 11, -26, 7, 4, 2); ctx.fill(); rr(ctx, 11, 22, 7, 4, 2); ctx.fill();
  // dents & scuffs
  ctx.strokeStyle = 'rgba(50, 58, 64, 0.55)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(30, 8); ctx.lineTo(41, 14); ctx.lineTo(37, 18); ctx.stroke();
  ctx.restore();
}

/* ------------------------------- TAXI ------------------------------- */
function drawTaxi(ctx) {
  ctx.save(); ctx.translate(1540, 651); ctx.rotate(-0.04);
  ctx.fillStyle = 'rgba(0,0,0,0.5)'; rr(ctx, -44, -19, 100, 55, 16); ctx.fill();
  wheel(ctx, -28, -25, 20, 9); wheel(ctx, 28, -25, 20, 9); wheel(ctx, -28, 25, 20, 9); wheel(ctx, 28, 25, 20, 9);
  const bg = ctx.createLinearGradient(0, -24, 0, 24);
  bg.addColorStop(0, '#ffd157'); bg.addColorStop(0.45, '#e8ae2e'); bg.addColorStop(1, '#9d6e19');
  ctx.fillStyle = bg; rr(ctx, -49, -24, 98, 48, 13); ctx.fill();
  ctx.strokeStyle = '#2a1c08'; ctx.lineWidth = 2.4; rr(ctx, -47.8, -22.8, 95.6, 45.6, 12); ctx.stroke();
  // checker bands
  for (let s = -1; s <= 1; s += 2) {
    for (let i = 0; i < 12; i++) {
      ctx.fillStyle = i % 2 ? 'rgba(20, 20, 18, 0.9)' : 'rgba(248, 240, 222, 0.9)';
      ctx.fillRect(-38 + i * 5.5, s * 20 - (s > 0 ? 0 : 3.5), 5.5, 3.5);
    }
  }
  // glass
  ctx.fillStyle = glassGradient(ctx, 14, -18, 26, 18); rr(ctx, 15, -18, 11, 36, 5); ctx.fill();
  ctx.fillStyle = glassGradient(ctx, -36, -17, -26, 17); rr(ctx, -36, -17, 10, 34, 4); ctx.fill();
  const rg = ctx.createLinearGradient(0, -18, 0, 18); rg.addColorStop(0, '#f7c94c'); rg.addColorStop(1, '#b88320');
  ctx.fillStyle = rg; rr(ctx, -26, -18, 41, 36, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(46, 28, 6, 0.6)'; ctx.lineWidth = 1.5; rr(ctx, -25, -17, 39, 34, 6); ctx.stroke();
  // roof light
  ctx.fillStyle = '#191c20'; rr(ctx, -8, -8, 12, 16, 3); ctx.fill();
  ctx.fillStyle = '#ffe08b'; rr(ctx, -6.5, -6.5, 9, 13, 2); ctx.fill();
  ctx.fillStyle = '#2a1b06'; ctx.font = '800 7px "IBM Plex Mono", monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.save(); ctx.rotate(-Math.PI / 2); ctx.fillText('TAXI', 0, 2); ctx.restore();
  // hood ridge, lights, mirrors
  ctx.strokeStyle = 'rgba(70, 42, 8, 0.45)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(28, -9); ctx.lineTo(44, -7); ctx.moveTo(28, 9); ctx.lineTo(44, 7); ctx.stroke();
  ctx.fillStyle = '#fff1c7'; rr(ctx, 44, -20, 4, 8, 2); ctx.fill(); rr(ctx, 44, 12, 4, 8, 2); ctx.fill();
  ctx.fillStyle = '#ff5342'; rr(ctx, -48, -19, 3, 8, 1.5); ctx.fill(); rr(ctx, -48, 11, 3, 8, 1.5); ctx.fill();
  ctx.fillStyle = '#6d541c'; rr(ctx, 11, -27, 7, 4, 2); ctx.fill(); rr(ctx, 11, 23, 7, 4, 2); ctx.fill();
  // dent
  ctx.fillStyle = 'rgba(70, 60, 45, 0.3)'; ctx.beginPath(); ctx.ellipse(35, -13, 7, 4, 0.3, 0, TAU); ctx.fill();
  ctx.restore();
}

/* ------------------------------- BURNING WRECK ------------------------------- */
function drawWreck(ctx) {
  ctx.save(); ctx.translate(1879, 675); ctx.rotate(0.04);
  ctx.fillStyle = 'rgba(0,0,0,0.55)'; rr(ctx, -46, -20, 104, 58, 16); ctx.fill();
  wheel(ctx, -29, -25, 20, 9); wheel(ctx, 27, -25, 20, 9); wheel(ctx, 27, 25, 20, 9);
  const bg = ctx.createLinearGradient(0, -25, 0, 25);
  bg.addColorStop(0, '#4a4643'); bg.addColorStop(0.4, '#2e2c2b'); bg.addColorStop(1, '#181716');
  ctx.fillStyle = bg; rr(ctx, -50, -25, 100, 50, 12); ctx.fill();
  ctx.strokeStyle = '#090b0d'; ctx.lineWidth = 2.6; rr(ctx, -48.8, -23.8, 97.6, 47.6, 11); ctx.stroke();
  // rust & heat bloom
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 ? 'rgba(132, 74, 38, 0.42)' : 'rgba(88, 44, 24, 0.5)';
    ctx.beginPath(); ctx.ellipse(-38 + i * 11, (i % 3 - 1) * 9, 11, 6, i, 0, TAU); ctx.fill();
  }
  // shattered windshield
  ctx.fillStyle = '#0c0f12'; rr(ctx, 15, -18, 12, 36, 4); ctx.fill();
  ctx.fillStyle = 'rgba(255, 130, 55, 0.4)'; rr(ctx, 18, -12, 6, 10, 2); ctx.fill();
  ctx.strokeStyle = 'rgba(210, 225, 235, 0.4)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(16, -14); ctx.lineTo(24, -4); ctx.lineTo(17, 2); ctx.moveTo(24, -4); ctx.lineTo(26, 9); ctx.stroke();
  // roof
  const rg = ctx.createLinearGradient(0, -19, 0, 19); rg.addColorStop(0, '#3d3937'); rg.addColorStop(1, '#1a1918');
  ctx.fillStyle = rg; rr(ctx, -27, -19, 42, 38, 6); ctx.fill();
  ctx.strokeStyle = 'rgba(210, 120, 50, 0.32)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-19, -14); ctx.lineTo(-2, -4); ctx.lineTo(-12, 10); ctx.stroke();
  // popped hood
  ctx.save(); ctx.translate(33, 0); ctx.rotate(0.08);
  ctx.fillStyle = '#242221'; rr(ctx, -9, -21, 22, 42, 5); ctx.fill();
  ctx.strokeStyle = '#0a0c0e'; ctx.lineWidth = 2; rr(ctx, -9, -21, 22, 42, 5); ctx.stroke();
  ctx.fillStyle = 'rgba(255, 128, 52, 0.28)'; rr(ctx, -3, -15, 10, 30, 3); ctx.fill();
  ctx.restore();
  ctx.fillStyle = '#0b0c0e'; ctx.fillRect(-53, -18, 4, 13); // missing light
  ctx.fillStyle = '#ffb056'; rr(ctx, 45, 9, 4, 9, 2); ctx.fill();
  ctx.restore();
}

/* ------------------------------- BARRELS, LAMPS, STREET JUNK ------------------------------- */
function drawBarrel(ctx, x, y) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = 'rgba(0,0,0,0.48)'; ctx.beginPath(); ctx.ellipse(5, 7, 24, 21, 0, 0, TAU); ctx.fill();
  // scorched ground
  const sg = ctx.createRadialGradient(0, 0, 12, 0, 0, 40); sg.addColorStop(0, 'rgba(4,4,6,0.55)'); sg.addColorStop(1, 'rgba(4,4,6,0)');
  ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(0, 0, 40, 0, TAU); ctx.fill();
  const g = ctx.createRadialGradient(-6, -7, 2, 0, 0, 21);
  g.addColorStop(0, '#6f7174'); g.addColorStop(0.45, '#3a3c40'); g.addColorStop(0.8, '#1f2124'); g.addColorStop(1, '#101113');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 20, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#0a0b0d'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(0, 0, 20, 0, TAU); ctx.stroke();
  // hazard ring & bung holes
  ctx.strokeStyle = 'rgba(232, 130, 44, 0.78)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, 15.5, 0, TAU); ctx.stroke();
  ctx.fillStyle = '#0a0b0d'; ctx.beginPath(); ctx.arc(0, 0, 12.5, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(255, 140, 52, 0.75)'; ctx.beginPath(); ctx.arc(-3, 2, 4.5, 0, TAU); ctx.fill();
  ctx.fillStyle = '#1b1c1e'; ctx.beginPath(); ctx.arc(7, -5, 2.6, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.beginPath(); ctx.arc(-7, -9, 2.4, 0, TAU); ctx.fill();
  ctx.restore();
}

function drawLamp(ctx, px, py, hx, hy, dead) {
  ctx.save();
  // pole base on the pavement
  ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.beginPath(); ctx.ellipse(px + 3, py + 4, 11, 8, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#2e3842'; ctx.beginPath(); ctx.arc(px, py, 8, 0, TAU); ctx.fill();
  ctx.fillStyle = '#4d5a67'; ctx.beginPath(); ctx.arc(px - 1, py - 1, 5, 0, TAU); ctx.fill();
  // arm
  ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(px + 2, py + 3); ctx.lineTo(hx + 2, hy + 4); ctx.stroke();
  ctx.strokeStyle = '#303b46'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(hx, hy); ctx.stroke();
  ctx.strokeStyle = 'rgba(185, 205, 222, 0.25)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(px, py - 1.5); ctx.lineTo(hx, hy - 1.5); ctx.stroke();
  // lamp head aligned with arm
  const a = Math.atan2(hy - py, hx - px);
  ctx.translate(hx, hy); ctx.rotate(a);
  ctx.fillStyle = '#1b232b'; rr(ctx, -11, -8, 26, 16, 6); ctx.fill();
  ctx.fillStyle = dead ? '#4b4d50' : '#ffe4ab'; rr(ctx, -2, -5.5, 13, 11, 4); ctx.fill();
  if (!dead) { ctx.fillStyle = 'rgba(255,255,255,0.75)'; rr(ctx, 2, -3.5, 6, 7, 2); ctx.fill(); }
  ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-8, -6); ctx.lineTo(11, -6); ctx.stroke();
  ctx.restore();
}

function drawBag(ctx, x, y, r, tone = 0) {
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.42)'; ctx.beginPath(); ctx.ellipse(x + 4, y + 5, r + 2, r * 0.78, 0, 0, TAU); ctx.fill();
  const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, 1, x, y, r);
  const a = tone ? ['#3b4652', '#1d242d', '#0d1117'] : ['#4b5763', '#28313b', '#12171d'];
  g.addColorStop(0, a[0]); g.addColorStop(0.6, a[1]); g.addColorStop(1, a[2]);
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.86, 0.2, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(9, 13, 18, 0.85)';
  ctx.beginPath(); ctx.moveTo(x - 3, y - r * 0.82); ctx.lineTo(x + 1, y - r * 1.18); ctx.lineTo(x + 5, y - r * 0.78); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255, 175, 80, 0.25)'; ctx.beginPath(); ctx.ellipse(x + r * 0.2, y + r * 0.25, r * 0.5, r * 0.22, -0.4, 0, TAU); ctx.fill();
  ctx.restore();
}

function drawHydrant(ctx, x, y) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = 'rgba(0,0,0,0.42)'; ctx.beginPath(); ctx.ellipse(3, 4, 11, 8, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#7c2222'; ctx.beginPath(); ctx.arc(0, 0, 9, 0, TAU); ctx.fill();
  ctx.fillStyle = '#b33a32'; ctx.beginPath(); ctx.arc(-1, -1, 6.5, 0, TAU); ctx.fill();
  ctx.fillStyle = '#d9c7a4'; ctx.beginPath(); ctx.arc(0, 0, 3.5, 0, TAU); ctx.fill();
  ctx.fillStyle = '#8e2a28'; ctx.fillRect(-13, -3.2, 6, 6.4); ctx.fillRect(7, -3.2, 6, 6.4);
  ctx.fillStyle = '#5b1a1a'; ctx.fillRect(-3.2, -13, 6.4, 5);
  ctx.restore();
}

function drawStreetFurniture(ctx) {
  drawLamp(ctx, 856, 538, 884, 560, false);
  drawLamp(ctx, 1344, 538, 1316, 560, false);
  drawLamp(ctx, 856, 962, 884, 940, false);
  drawLamp(ctx, 1344, 962, 1316, 940, true);
  drawBarrel(ctx, 1352, 602);
  drawBarrel(ctx, 846, 894);
  drawHydrant(ctx, 868, 950);
  // trash bags against the pharmacy corner
  drawBag(ctx, 1330, 950, 15, 0); drawBag(ctx, 1348, 942, 17, 1); drawBag(ctx, 1318, 962, 12, 1); drawBag(ctx, 1344, 962, 12, 0);
  // caution tape around the clinic corner
  ctx.save();
  ctx.strokeStyle = '#e5b43c'; ctx.lineWidth = 4; ctx.lineCap = 'butt';
  ctx.beginPath(); ctx.moveTo(840, 552); ctx.quadraticCurveTo(866, 565, 898, 558); ctx.stroke();
  ctx.strokeStyle = 'rgba(20, 18, 12, 0.7)'; ctx.lineWidth = 4; ctx.setLineDash([7, 9]);
  ctx.beginPath(); ctx.moveTo(840, 552); ctx.quadraticCurveTo(866, 565, 898, 558); ctx.stroke();
  ctx.restore();
  // a broken police barrier near the west road mouth (non-solid set dressing)
  ctx.save(); ctx.translate(74, 688); ctx.rotate(-0.1);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; rr(ctx, -52, 6, 106, 14, 3); ctx.fill();
  ctx.fillStyle = '#d8d5cd'; rr(ctx, -50, -8, 100, 18, 3); ctx.fill();
  for (let i = 0; i < 4; i++) { ctx.fillStyle = i % 2 ? '#d8d5cd' : '#d2542e'; ctx.save(); ctx.beginPath(); ctx.rect(-50 + i * 25, -8, 25, 18); ctx.clip(); ctx.fillRect(-50 + i * 25, -8, 25, 18); ctx.restore(); }
  ctx.fillStyle = 'rgba(20, 22, 26, 0.75)'; ctx.font = '700 9px "Barlow Condensed", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('QUARANTINE LINE', 0, 1);
  ctx.strokeStyle = '#303a44'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-38, 10); ctx.lineTo(-46, 22); ctx.moveTo(38, 10); ctx.lineTo(46, 22); ctx.stroke();
  ctx.restore();
  // loose traffic cone crushed by the bus
  ctx.save(); ctx.translate(524, 702); ctx.rotate(1.2);
  ctx.fillStyle = '#d8662b'; ctx.beginPath(); ctx.moveTo(-12, 8); ctx.lineTo(0, -12); ctx.lineTo(12, 8); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#eee3cf'; ctx.fillRect(-8, -2, 16, 4); ctx.fillStyle = '#2e353c'; rr(ctx, -16, 7, 32, 6, 2); ctx.fill(); ctx.restore();
  // a dropped first-aid box outside the clinic
  ctx.save(); ctx.translate(806, 516); ctx.rotate(-0.25);
  ctx.fillStyle = '#d8d3c4'; rr(ctx, -12, -8, 24, 16, 2); ctx.fill(); ctx.fillStyle = '#c23f37'; ctx.fillRect(-2, -6, 4, 12); ctx.fillRect(-6, -2, 12, 4); ctx.restore();
}

export function drawProps(ctx) {
  drawBus(ctx);
  drawPolice(ctx);
  drawTaxi(ctx);
  drawWreck(ctx);
  drawStreetFurniture(ctx);
}
