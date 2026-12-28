// FRENZY — street surface, paint, sidewalks and ground-level storytelling
import { WORLD } from './config.js';
import { rng, rr, rgba, spacedText, TAU } from './world-data.js';

const RY0 = 575, RY1 = 925, RX0 = 900, RX1 = 1300;

function puddle(ctx, x, y, rx, ry, rot, tint, alpha = 0.5) {
  ctx.save();
  ctx.translate(x, y); ctx.rotate(rot);
  const g = ctx.createRadialGradient(-rx * 0.15, -ry * 0.2, 1, 0, 0, rx);
  g.addColorStop(0, rgba(tint, alpha * 0.42));
  g.addColorStop(0.6, 'rgba(8, 15, 24, 0.5)');
  g.addColorStop(1, 'rgba(11, 18, 28, 0.08)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = rgba(tint, 0.26); ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.ellipse(0, 0, rx * 0.96, ry * 0.9, 0, Math.PI * 1.08, Math.PI * 1.72); ctx.stroke();
  ctx.strokeStyle = 'rgba(210, 230, 245, 0.1)';
  ctx.beginPath(); ctx.ellipse(rx * 0.12, ry * 0.08, rx * 0.52, ry * 0.34, 0.1, Math.PI * 0.15, Math.PI * 0.8); ctx.stroke();
  ctx.restore();
}

function crack(ctx, x, y, length, angle, rand) {
  ctx.save();
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  let px = x, py = y, a = angle;
  for (let pass = 0; pass < 2; pass++) {
    px = x + (pass ? 1.5 : 0); py = y + (pass ? 1.5 : 0); a = angle;
    ctx.strokeStyle = pass ? 'rgba(200, 220, 238, 0.05)' : 'rgba(3, 6, 10, 0.55)';
    ctx.lineWidth = pass ? 0.8 : 1.5;
    ctx.beginPath(); ctx.moveTo(px, py);
    let left = length;
    while (left > 0) {
      const seg = Math.min(left, 8 + rand() * 16);
      a += (rand() - 0.5) * 0.9;
      px += Math.cos(a) * seg; py += Math.sin(a) * seg;
      ctx.lineTo(px, py);
      if (rand() < 0.22) {
        const ba = a + (rand() < 0.5 ? 0.9 : -0.9);
        ctx.moveTo(px, py); ctx.lineTo(px + Math.cos(ba) * seg * 0.7, py + Math.sin(ba) * seg * 0.7); ctx.moveTo(px, py);
      }
      left -= seg;
    }
    ctx.stroke();
  }
  ctx.restore();
}

function manhole(ctx, x, y, r) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.arc(2, 3, r + 2, 0, TAU); ctx.fill();
  ctx.fillStyle = '#1d242d'; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#3b4550'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, r - 2, 0, TAU); ctx.stroke();
  ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.lineWidth = 1.5;
  for (let i = -3; i <= 3; i++) {
    const h = Math.sqrt(Math.max(0, (r - 5) * (r - 5) - i * i * 16));
    ctx.beginPath(); ctx.moveTo(-h, i * 4); ctx.lineTo(h, i * 4); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.arc(0, 0, r - 6, Math.PI * 1.1, Math.PI * 1.6); ctx.stroke();
  ctx.restore();
}

function arrowMark(ctx, x, y, angle, alpha = 0.42) {
  ctx.save();
  ctx.translate(x, y); ctx.rotate(angle);
  ctx.fillStyle = `rgba(230, 223, 205, ${alpha})`;
  // local +x is direction of travel
  ctx.beginPath();
  ctx.moveTo(-52, -5); ctx.lineTo(22, -5); ctx.lineTo(22, -16); ctx.lineTo(56, 0);
  ctx.lineTo(22, 16); ctx.lineTo(22, 5); ctx.lineTo(-52, 5); ctx.closePath(); ctx.fill();
  ctx.restore();
}

function roadStencil(ctx, text, x, y, size, rot, alpha, color = '230, 223, 205') {
  ctx.save();
  ctx.translate(x, y); ctx.rotate(rot);
  ctx.font = `800 ${size}px "Barlow Condensed", "Arial Narrow", sans-serif`;
  ctx.fillStyle = `rgba(${color}, ${alpha})`;
  spacedText(ctx, text, 0, 0, size * 0.06, 'center');
  ctx.restore();
}

function skid(ctx, x, y, len, angle, bend, width = 5) {
  ctx.save();
  ctx.translate(x, y); ctx.rotate(angle);
  ctx.strokeStyle = 'rgba(5, 7, 10, 0.36)'; ctx.lineWidth = width; ctx.lineCap = 'butt';
  for (let s = -1; s <= 1; s += 2) {
    ctx.beginPath(); ctx.moveTo(-len / 2, s * 13);
    ctx.quadraticCurveTo(0, s * 13 + bend, len / 2, s * 13 - bend * 0.5); ctx.stroke();
  }
  ctx.restore();
}

function paper(ctx, x, y, rot, rand, size = 11) {
  ctx.save();
  ctx.translate(x, y); ctx.rotate(rot);
  const w = size * (0.8 + rand() * 0.5), h = size * (0.62 + rand() * 0.3);
  ctx.fillStyle = `rgba(${205 + Math.floor(rand() * 20)}, ${196 + Math.floor(rand() * 18)}, ${178 + Math.floor(rand() * 18)}, ${0.45 + rand() * 0.35})`;
  ctx.fillRect(-w / 2 + 1, -h / 2 + 1.5, w, h);
  ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.fillStyle = `rgba(214, 205, 187, ${0.5 + rand() * 0.3})`; ctx.fillRect(-w / 2, -h / 2, w, h);
  if (size > 8) {
    ctx.fillStyle = 'rgba(40, 44, 50, 0.4)';
    ctx.fillRect(-w * 0.34, -h * 0.25, w * 0.55, 1.2);
    ctx.fillRect(-w * 0.34, -h * 0.02, w * 0.68, 1.2);
    ctx.fillRect(-w * 0.34, h * 0.2, w * 0.38, 1.2);
  }
  ctx.restore();
}

function leaf(ctx, x, y, rot, color) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.ellipse(0, 0, 3.4, 1.7, 0, 0, TAU); ctx.fill();
  ctx.restore();
}

function bloodStatic(ctx, x, y, radius, rand, alpha = 0.48) {
  ctx.save();
  ctx.fillStyle = `rgba(82, 14, 22, ${alpha})`;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.ellipse(x + (rand() - 0.5) * radius * 0.9, y + (rand() - 0.5) * radius * 0.55, radius * (0.3 + rand() * 0.4), radius * (0.18 + rand() * 0.26), rand() * TAU, 0, TAU);
    ctx.fill();
  }
  for (let i = 0; i < 16; i++) {
    const a = rand() * TAU, d = radius * (0.6 + rand() * 1.5);
    ctx.beginPath(); ctx.ellipse(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.65, 1 + rand() * 3.2, 0.8 + rand() * 2, a, 0, TAU); ctx.fill();
  }
  ctx.restore();
}

function drawAsphalt(ctx) {
  const W = WORLD.w, H = WORLD.h, rand = rng(1207);
  ctx.fillStyle = '#171e27'; ctx.fillRect(0, 0, W, H);
  // tonal patches
  for (let i = 0; i < 80; i++) {
    const x = rand() * W, y = rand() * H, r = 80 + rand() * 260;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const light = rand() < 0.5;
    g.addColorStop(0, light ? `rgba(72, 88, 105, ${0.09 + rand() * 0.08})` : `rgba(3, 6, 10, ${0.12 + rand() * 0.1})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // main roads get a slightly cooler, worn grade
  ctx.fillStyle = 'rgba(31, 43, 57, 0.3)';
  ctx.fillRect(0, RY0, W, RY1 - RY0); ctx.fillRect(RX0, 0, RX1 - RX0, H);
  ctx.fillRect(RX0, RY0, RX1 - RX0, RY1 - RY0);
  // aggregate speckle
  for (let i = 0; i < 9000; i++) {
    const x = rand() * W, y = rand() * H, big = rand() < 0.08;
    ctx.fillStyle = rand() < 0.5 ? `rgba(200, 220, 238, ${0.025 + rand() * 0.045})` : `rgba(0, 0, 0, ${0.06 + rand() * 0.08})`;
    ctx.fillRect(x, y, big ? 2 : 1, big ? 2 : 1);
  }
  // worn wheel tracks on each lane
  ctx.fillStyle = 'rgba(0, 0, 0, 0.12)';
  for (const y of [620, 686, 790, 858]) { ctx.fillRect(0, y - 10, W, 20); ctx.fillStyle = 'rgba(0, 0, 0, 0.12)'; }
  for (const x of [960, 1050, 1140, 1240]) ctx.fillRect(x - 10, 0, 20, H);
  // repair patches: dark tar rectangles
  for (let i = 0; i < 14; i++) {
    const x = rand() * W, y = rand() * H, w = 40 + rand() * 120, h = 25 + rand() * 70;
    ctx.save(); ctx.translate(x, y); ctx.rotate((rand() - 0.5) * 0.3);
    ctx.fillStyle = `rgba(7, 10, 15, ${0.26 + rand() * 0.16})`; ctx.fillRect(-w / 2, -h / 2, w, h);
    ctx.strokeStyle = 'rgba(80, 98, 115, 0.12)'; ctx.lineWidth = 1.5; ctx.strokeRect(-w / 2, -h / 2, w, h);
    ctx.restore();
  }
}

function drawRoadPaint(ctx) {
  const W = WORLD.w, H = WORLD.h;
  ctx.save();
  const white = 'rgba(224, 216, 198, 0.62)';
  const whiteDim = 'rgba(224, 216, 198, 0.36)';
  const yellow = 'rgba(236, 180, 66, 0.78)';

  // centre double yellow
  ctx.fillStyle = yellow;
  ctx.fillRect(0, 745, 866, 4); ctx.fillRect(0, 755, 866, 4);
  ctx.fillRect(1334, 745, W - 1334, 4); ctx.fillRect(1334, 755, W - 1334, 4);
  ctx.fillRect(1095, 0, 4, 532); ctx.fillRect(1105, 0, 4, 532);
  ctx.fillRect(1095, 968, 4, H - 968); ctx.fillRect(1105, 968, 4, H - 968);

  // dashed lane dividers
  ctx.fillStyle = white;
  for (let x = 24; x < 830; x += 68) {
    ctx.fillRect(x, 704, 36, 4); ctx.fillRect(x, 796, 36, 4);
  }
  for (let x = 1370; x < W - 30; x += 68) {
    ctx.fillRect(x, 704, 36, 4); ctx.fillRect(x, 796, 36, 4);
  }
  for (let y = 24; y < 520; y += 68) {
    ctx.fillRect(1004, y, 4, 36); ctx.fillRect(1196, y, 4, 36);
  }
  for (let y = 990; y < H - 30; y += 68) {
    ctx.fillRect(1004, y, 4, 36); ctx.fillRect(1196, y, 4, 36);
  }
  // faint shoulder lines
  ctx.fillStyle = whiteDim;
  ctx.fillRect(0, 585, W, 2); ctx.fillRect(0, 913, W, 2);
  ctx.fillRect(909, 0, 2, H); ctx.fillRect(1289, 0, 2, H);

  // stop bars
  ctx.fillStyle = 'rgba(236, 180, 66, 0.5)';
  ctx.fillRect(862, 590, 8, 150); ctx.fillRect(1330, 760, 8, 150);

  // zebra crossings
  ctx.fillStyle = 'rgba(228, 221, 204, 0.55)';
  for (let y = 592; y < 908; y += 25) { ctx.fillRect(850, y, 40, 13); ctx.fillRect(1310, y, 40, 13); }
  for (let x = 914; x < 1288; x += 28) { ctx.fillRect(x, 534, 15, 36); ctx.fillRect(x, 930, 15, 36); }

  // lane arrows
  arrowMark(ctx, 760, 660, 0, 0.48);
  arrowMark(ctx, 1510, 840, Math.PI, 0.44);
  arrowMark(ctx, 1240, 1090, -Math.PI / 2, 0.36);
  arrowMark(ctx, 1052, 330, Math.PI / 2, 0.36);

  // big painted instructions
  roadStencil(ctx, 'TURN BACK', 1560, 766, 62, 0, 0.14);
  roadStencil(ctx, 'QUARANTINE', 1132, 1088, 86, 0, 0.13);
  roadStencil(ctx, 'KEEP MOVING', 440, 766, 58, 0, 0.11);
  roadStencil(ctx, 'NO EXIT', 1128, 256, 62, 0, 0.1);
  ctx.restore();

  // paint wear: scuff asphalt over markings
  const rand = rng(77);
  for (let i = 0; i < 130; i++) {
    const x = rand() * W, y = 560 + rand() * 380;
    ctx.fillStyle = `rgba(23, 30, 39, ${0.35 + rand() * 0.35})`;
    ctx.fillRect(x, y, 4 + rand() * 16, 2 + rand() * 3);
  }
}

function sidewalkZone(ctx, x, y, w, h, seed) {
  const rand = rng(seed);
  ctx.save();
  rr(ctx, x, y, w, h, 2); ctx.clip();
  const g = ctx.createLinearGradient(x, y, x + w, y + h);
  g.addColorStop(0, '#3b434d'); g.addColorStop(0.55, '#343c46'); g.addColorStop(1, '#2c343d');
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  // flags / paving joints
  ctx.lineWidth = 1.2;
  for (let gx = x; gx <= x + w; gx += 46) {
    ctx.strokeStyle = 'rgba(9, 13, 19, 0.4)'; ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx, y + h); ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.035)'; ctx.beginPath(); ctx.moveTo(gx + 1.5, y); ctx.lineTo(gx + 1.5, y + h); ctx.stroke();
  }
  for (let gy = y; gy <= y + h; gy += 46) {
    ctx.strokeStyle = 'rgba(9, 13, 19, 0.4)'; ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x + w, gy); ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.035)'; ctx.beginPath(); ctx.moveTo(x, gy + 1.5); ctx.lineTo(x + w, gy + 1.5); ctx.stroke();
  }
  // grime & chips
  for (let i = 0; i < Math.max(8, (w * h) / 2600); i++) {
    const px = x + rand() * w, py = y + rand() * h;
    ctx.fillStyle = rand() < 0.55 ? `rgba(8, 12, 18, ${0.06 + rand() * 0.12})` : `rgba(210, 220, 230, ${0.03 + rand() * 0.05})`;
    ctx.beginPath(); ctx.ellipse(px, py, 6 + rand() * 26, 3 + rand() * 12, rand() * TAU, 0, TAU); ctx.fill();
  }
  ctx.restore();
}

function tactilePad(ctx, x, y, size) {
  ctx.save();
  rr(ctx, x, y, size, size, 3); ctx.fillStyle = 'rgba(196, 148, 44, 0.62)'; ctx.fill();
  ctx.fillStyle = 'rgba(80, 55, 12, 0.55)';
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    ctx.beginPath(); ctx.arc(x + 6 + i * (size - 12) / 3, y + 6 + j * (size - 12) / 3, 1.7, 0, TAU); ctx.fill();
  }
  ctx.strokeStyle = 'rgba(255, 220, 140, 0.24)'; ctx.lineWidth = 1; rr(ctx, x + 0.5, y + 0.5, size - 1, size - 1, 3); ctx.stroke();
  ctx.restore();
}

function drawSidewalks(ctx) {
  sidewalkZone(ctx, 0, 525, 900, 50, 11);
  sidewalkZone(ctx, 835, 0, 65, 575, 12);
  sidewalkZone(ctx, 1300, 525, 900, 50, 13);
  sidewalkZone(ctx, 1300, 0, 65, 575, 14);
  sidewalkZone(ctx, 0, 925, 900, 50, 15);
  sidewalkZone(ctx, 835, 925, 65, 575, 16);
  sidewalkZone(ctx, 1300, 925, 900, 50, 17);
  sidewalkZone(ctx, 1300, 925, 65, 575, 18);

  // curb stones
  const curb = (x, y, w, h) => {
    ctx.fillStyle = 'rgba(4, 7, 11, 0.5)'; ctx.fillRect(x + 2, y + 2, w, h);
    ctx.fillStyle = '#77808a'; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.18)'; ctx.fillRect(x, y, w, 1.2);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.38)';
    if (w > h) for (let sx = x + 44; sx < x + w; sx += 44) ctx.fillRect(sx, y, 1.5, h);
    else for (let sy = y + 44; sy < y + h; sy += 44) ctx.fillRect(x, sy, w, 1.5);
  };
  curb(0, 572.5, 900, 3.5); curb(897, 0, 3.5, 574);
  curb(1300, 572.5, 900, 3.5); curb(1300, 0, 3.5, 574);
  curb(0, 924, 900, 3.5); curb(897, 925, 3.5, 575);
  curb(1300, 924, 900, 3.5); curb(1300, 925, 3.5, 575);

  tactilePad(ctx, 862, 532, 30); tactilePad(ctx, 1308, 532, 30);
  tactilePad(ctx, 862, 938, 30); tactilePad(ctx, 1308, 938, 30);

  // drainage grates
  const grate = (x, y) => {
    ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = '#141a21'; ctx.fillRect(-11, -14, 22, 28);
    ctx.strokeStyle = '#3e4a56'; ctx.lineWidth = 2; ctx.strokeRect(-11, -14, 22, 28);
    ctx.strokeStyle = '#070a0e'; ctx.lineWidth = 2;
    for (let i = -7; i <= 7; i += 5) { ctx.beginPath(); ctx.moveTo(-8, i); ctx.lineTo(8, i); ctx.stroke(); }
    ctx.restore();
  };
  grate(838, 566); grate(1362, 566); grate(838, 934); grate(1362, 934);
}

function drawGroundDetails(ctx) {
  const rand = rng(4242);
  // skid marks
  skid(ctx, 590, 680, 150, -0.06, 16, 5);
  skid(ctx, 1450, 836, 190, 0.05, -20, 6);
  skid(ctx, 1120, 1210, 150, Math.PI / 2 + 0.12, 12, 5);
  skid(ctx, 1128, 410, 130, Math.PI / 2 - 0.08, -10, 4);

  // puddles catching neon
  puddle(ctx, 1180, 884, 92, 30, -0.08, [255, 150, 80], 0.55);
  puddle(ctx, 620, 912, 68, 22, 0.04, [255, 180, 100], 0.45);
  puddle(ctx, 1436, 700, 74, 24, -0.1, [90, 210, 255], 0.42);
  puddle(ctx, 1012, 1110, 54, 26, 0.2, [255, 100, 80], 0.33);
  puddle(ctx, 1180, 440, 64, 28, -0.15, [90, 210, 255], 0.34);
  puddle(ctx, 440, 704, 88, 26, 0.05, [255, 170, 90], 0.35);
  puddle(ctx, 1680, 894, 96, 28, -0.04, [160, 120, 255], 0.26);

  // cracks across asphalt
  for (let i = 0; i < 34; i++) {
    const onH = rand() < 0.52;
    const x = onH ? rand() * WORLD.w : RX0 - 30 + rand() * (RX1 - RX0 + 60);
    const y = onH ? RY0 - 25 + rand() * (RY1 - RY0 + 50) : rand() * WORLD.h;
    crack(ctx, x, y, 40 + rand() * 90, rand() * TAU, rand);
  }

  manhole(ctx, 1458, 806, 22);
  manhole(ctx, 772, 640, 20);
  manhole(ctx, 1162, 344, 22);
  manhole(ctx, 1068, 1216, 22);

  // scattered paper
  for (let i = 0; i < 52; i++) {
    let x, y;
    const zone = rand();
    if (zone < 0.58) { x = rand() * WORLD.w; y = RY0 + rand() * (RY1 - RY0); }
    else if (zone < 0.86) { x = RX0 + rand() * (RX1 - RX0); y = rand() * WORLD.h; }
    else { x = 100 + rand() * 600; y = 528 + rand() * 44; }
    paper(ctx, x, y, rand() * TAU, rand, 8 + rand() * 7);
  }
  // autumn leaves / grit along kerbs
  const leafCols = ['#6e4a26', '#8a5a24', '#54381f', '#7a3f24', '#9b6b2d'];
  for (let i = 0; i < 170; i++) {
    let x, y;
    const pick = rand();
    if (pick < 0.34) { x = rand() * 880; y = 572 + rand() * 18; }
    else if (pick < 0.62) { x = 1320 + rand() * 880; y = 572 + rand() * 18; }
    else if (pick < 0.8) { x = rand() * 880; y = 908 + rand() * 18; }
    else if (pick < 0.92) { x = 1318 + rand() * 880; y = 908 + rand() * 18; }
    else { x = 898 + rand() * 16; y = rand() * WORLD.h; }
    ctx.globalAlpha = 0.4 + rand() * 0.4;
    leaf(ctx, x, y, rand() * TAU, leafCols[Math.floor(rand() * leafCols.length)]);
  }
  ctx.globalAlpha = 1;

  // old, dried signs of the first panic
  bloodStatic(ctx, 560, 704, 26, rand, 0.32);
  bloodStatic(ctx, 764, 880, 22, rand, 0.32);
  bloodStatic(ctx, 1214, 726, 18, rand, 0.26);
  bloodStatic(ctx, 1372, 806, 24, rand, 0.25);
  // drag trail from the police car toward the east
  ctx.save(); ctx.strokeStyle = 'rgba(94, 16, 24, 0.22)'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(758, 852); ctx.quadraticCurveTo(850, 866, 930, 856); ctx.stroke();
  ctx.strokeStyle = 'rgba(94, 16, 24, 0.13)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(762, 844); ctx.quadraticCurveTo(860, 850, 960, 870); ctx.stroke();
  ctx.restore();

  // scattered belongings: an abandoned suitcase near the bus, a shoe, a child's toy
  ctx.save();
  ctx.translate(548, 704); ctx.rotate(0.35);
  ctx.fillStyle = 'rgba(0,0,0,0.4)'; rr(ctx, -17, -12, 36, 27, 4); ctx.fill();
  ctx.fillStyle = '#4b3a32'; rr(ctx, -19, -14, 36, 27, 4); ctx.fill();
  ctx.strokeStyle = '#8a6e58'; ctx.lineWidth = 2; ctx.strokeRect(-15, -10, 28, 19);
  ctx.strokeStyle = '#2a1e19'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-5, -14); ctx.lineTo(-5, -20); ctx.lineTo(6, -20); ctx.lineTo(6, -14); ctx.stroke();
  // yellow tag strip
  ctx.fillStyle = '#e8b548'; ctx.fillRect(-15, -2, 6, 8);
  ctx.restore();
  ctx.save();
  ctx.translate(1358, 528); ctx.rotate(-0.6);
  ctx.fillStyle = '#2f5c7a'; rr(ctx, -14, -9, 28, 18, 5); ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; rr(ctx, -14, 1, 28, 8, 4); ctx.fill();
  ctx.restore();
  // traffic cones around the police car
  const cone = (x, y) => {
    ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.beginPath(); ctx.ellipse(2, 4, 11, 9, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#343b42'; ctx.fillRect(-11, -11, 22, 22);
    ctx.fillStyle = '#e2662a'; ctx.beginPath(); ctx.arc(0, 0, 9, 0, TAU); ctx.fill();
    ctx.fillStyle = '#f1e8da'; ctx.beginPath(); ctx.arc(0, 0, 5.4, 0, TAU); ctx.fill();
    ctx.fillStyle = '#e2662a'; ctx.beginPath(); ctx.arc(0, 0, 3, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.beginPath(); ctx.arc(-3, -3, 2, 0, TAU); ctx.fill();
    ctx.restore();
  };
  cone(628, 800); cone(624, 876); cone(786, 806); cone(790, 874); cone(644, 778);
}

export function drawGround(ctx) {
  drawAsphalt(ctx);
  drawRoadPaint(ctx);
  drawSidewalks(ctx);
  drawGroundDetails(ctx);
}
