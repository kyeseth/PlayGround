import * as THREE from 'three';
import { mulberry32 } from './utils.js';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function finish(canvas, { repeat = null, srgb = true, aniso = 4 } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  if (repeat) tex.repeat.set(repeat[0], repeat[1]);
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = aniso;
  tex.needsUpdate = true;
  return tex;
}

function tiled(ctx, size, x, y, draw, pad = 30) {
  for (let ox = -1; ox <= 1; ox++) {
    for (let oy = -1; oy <= 1; oy++) {
      const px = x + ox * size;
      const py = y + oy * size;
      if (px < -pad || px > size + pad || py < -pad || py > size + pad) continue;
      draw(px, py);
    }
  }
}

function noiseFill(ctx, w, h, rand, alpha = 0.06, count = 1800) {
  for (let i = 0; i < count; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const r = 0.5 + rand() * 2.6;
    const v = Math.floor(rand() * 255);
    ctx.fillStyle = `rgba(${v},${v},${v},${alpha})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

// ---------------------------------------------------------------------------
export function makeGroundTextures() {
  const size = 512;
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  const rand = mulberry32(1337);
  ctx.fillStyle = '#c4c1b8';
  ctx.fillRect(0, 0, size, size);

  // Soft mottled patches (keeps the terrain from looking flat when tiled)
  for (let i = 0; i < 90; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 22 + rand() * 70;
    const v = rand() > 0.5 ? 255 : 60;
    tiled(ctx, size, x, y, (px, py) => {
      const g = ctx.createRadialGradient(px, py, 0, px, py, r);
      g.addColorStop(0, `rgba(${v},${v},${v},${0.07 + rand() * 0.05})`);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
    }, r + 5);
  }

  // Grass strokes
  for (let i = 0; i < 3800; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const len = 2 + rand() * 7;
    const ang = -Math.PI / 2 + (rand() - 0.5) * 1.2;
    const lum = rand() > 0.5 ? 225 : 70;
    ctx.strokeStyle = `rgba(${lum},${lum},${lum},${0.16 + rand() * 0.22})`;
    ctx.lineWidth = 0.8 + rand() * 1.2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
    ctx.stroke();
  }

  // Dirt / pebble speckle
  for (let i = 0; i < 1500; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 0.6 + rand() * 2.4;
    const v = 60 + Math.floor(rand() * 160);
    ctx.fillStyle = `rgba(${v},${v},${v},${0.22 + rand() * 0.25})`;
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * (0.5 + rand() * 0.6), rand() * 3, 0, Math.PI * 2);
    ctx.fill();
  }

  // Cracks and dried twigs
  for (let i = 0; i < 50; i++) {
    let x = rand() * size;
    let y = rand() * size;
    ctx.strokeStyle = `rgba(40,36,30,${0.16 + rand() * 0.16})`;
    ctx.lineWidth = 0.7 + rand() * 1.2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let s = 0; s < 4; s++) {
      x += (rand() - 0.5) * 28;
      y += (rand() - 0.5) * 28;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  return finish(c, { repeat: [30, 30], aniso: 8 });
}

export function makeWoodTexture() {
  const size = 256;
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  const rand = mulberry32(4242);
  ctx.fillStyle = '#9a7149';
  ctx.fillRect(0, 0, size, size);

  // Horizontal planks
  const planks = 4;
  const ph = size / planks;
  for (let p = 0; p < planks; p++) {
    const y0 = p * ph;
    const shade = 0.86 + rand() * 0.25;
    ctx.fillStyle = `rgba(${Math.floor(150 * shade)},${Math.floor(108 * shade)},${Math.floor(68 * shade)},0.8)`;
    ctx.fillRect(0, y0, size, ph);
    // grain
    for (let i = 0; i < 36; i++) {
      const yy = y0 + 3 + rand() * (ph - 6);
      const dark = rand() > 0.35;
      ctx.strokeStyle = dark ? `rgba(52,32,18,${0.1 + rand() * 0.22})` : `rgba(220,180,130,${0.06 + rand() * 0.12})`;
      ctx.lineWidth = 0.6 + rand() * 1.3;
      ctx.beginPath();
      ctx.moveTo(rand() * 40, yy);
      ctx.bezierCurveTo(80, yy + (rand() - 0.5) * 6, 170, yy + (rand() - 0.5) * 7, size, yy + (rand() - 0.5) * 4);
      ctx.stroke();
    }
    // knots
    for (let k = 0; k < 2; k++) {
      const kx = 20 + rand() * (size - 40);
      const ky = y0 + 14 + rand() * (ph - 28);
      for (let r = 7; r > 0; r -= 1.7) {
        ctx.strokeStyle = `rgba(48,28,15,${0.32 - r * 0.025})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(kx, ky, r * 1.9, r * 0.85, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    // plank gap
    ctx.fillStyle = 'rgba(22,14,9,0.72)';
    ctx.fillRect(0, y0, size, 3);
    ctx.fillStyle = 'rgba(255,220,170,0.13)';
    ctx.fillRect(0, y0 + 3, size, 2);
    // nail heads
    for (const nx of [18, size - 18]) {
      ctx.fillStyle = 'rgba(35,30,28,0.85)';
      ctx.beginPath();
      ctx.arc(nx, y0 + ph * 0.5, 2.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  noiseFill(ctx, size, size, rand, 0.05, 700);
  return finish(c, { aniso: 4 });
}

export function makeBarkTexture() {
  const w = 128;
  const h = 256;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  const rand = mulberry32(9191);
  ctx.fillStyle = '#5f4a36';
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 900; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const len = 8 + rand() * 42;
    const dark = rand() > 0.35;
    ctx.strokeStyle = dark ? `rgba(28,18,10,${0.18 + rand() * 0.35})` : `rgba(160,130,96,${0.08 + rand() * 0.16})`;
    ctx.lineWidth = 0.8 + rand() * 2.4;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + (rand() - 0.5) * 7, y + len * 0.33, x + (rand() - 0.5) * 8, y + len * 0.66, x + (rand() - 0.5) * 5, y + len);
    ctx.stroke();
  }
  for (let i = 0; i < 14; i++) {
    ctx.fillStyle = `rgba(88,102,58,${0.12 + rand() * 0.14})`;
    ctx.beginPath();
    ctx.ellipse(rand() * w, rand() * h, 6 + rand() * 10, 12 + rand() * 20, rand(), 0, Math.PI * 2);
    ctx.fill();
  }
  return finish(c, { aniso: 2 });
}

// ---------------------------------------------------------------------------
export function makeMetalTexture({
  base = '#7f7b72', rust = 0.55, ribs = 16, seed = 1, rustColor = [176, 86, 44], bottomGrime = 0.35,
} = {}) {
  const size = 512;
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  const rand = mulberry32(seed);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);

  if (ribs > 0) {
    const rw = size / ribs;
    for (let i = 0; i < ribs; i++) {
      const x0 = i * rw;
      const g = ctx.createLinearGradient(x0, 0, x0 + rw, 0);
      g.addColorStop(0.0, 'rgba(0,0,0,0.36)');
      g.addColorStop(0.22, 'rgba(255,255,255,0.16)');
      g.addColorStop(0.55, 'rgba(255,255,255,0.03)');
      g.addColorStop(0.82, 'rgba(0,0,0,0.18)');
      g.addColorStop(1.0, 'rgba(0,0,0,0.4)');
      ctx.fillStyle = g;
      ctx.fillRect(x0, 0, rw, size);
    }
  }

  // Large tonal variation
  for (let i = 0; i < 26; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 30 + rand() * 90;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, rand() > 0.5 ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.14)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // Rust blooms
  const blooms = Math.floor(46 * rust) + 8;
  for (let i = 0; i < blooms; i++) {
    // Bias rust toward lower half and edges
    const edge = rand() < 0.45;
    let x = edge ? (rand() < 0.5 ? rand() * 70 : size - rand() * 70) : rand() * size;
    let y = rand() < 0.55 ? size * 0.55 + rand() * size * 0.45 : rand() * size;
    const r = 10 + rand() * 52;
    const local = mulberry32(seed * 97 + i * 131);
    for (let j = 0; j < 11; j++) {
      const a = local() * Math.PI * 2;
      const d = local() * r * 0.65;
      const rr = r * (0.2 + local() * 0.45);
      const bx = x + Math.cos(a) * d;
      const by = y + Math.sin(a) * d;
      const shade = 0.62 + local() * 0.52;
      const rc = rustColor;
      const g = ctx.createRadialGradient(bx, by, 0, bx, by, rr);
      g.addColorStop(0, `rgba(${Math.min(255, rc[0] * shade + 20)},${Math.min(255, rc[1] * shade)},${Math.min(255, rc[2] * shade * 0.85)},${0.5 + local() * 0.35})`);
      g.addColorStop(0.65, `rgba(${rc[0] * 0.55 * shade},${rc[1] * 0.5 * shade},${rc[2] * 0.45 * shade},${0.3 + local() * 0.25})`);
      g.addColorStop(1, 'rgba(60,30,18,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(bx, by, rr, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Drips
  for (let i = 0; i < 16 * rust + 4; i++) {
    const x = rand() * size;
    const y = rand() * size * 0.75;
    const len = 24 + rand() * 120;
    const g = ctx.createLinearGradient(x, y, x, y + len);
    g.addColorStop(0, `rgba(${rustColor[0] * 0.75},${rustColor[1] * 0.55},${rustColor[2] * 0.4},0.42)`);
    g.addColorStop(1, 'rgba(50,26,16,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x, y, 1.5 + rand() * 3.5, len);
  }

  // Scratches
  for (let i = 0; i < 48; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const len = 10 + rand() * 60;
    const a = (rand() - 0.5) * 0.9;
    ctx.strokeStyle = `rgba(235,230,220,${0.08 + rand() * 0.2})`;
    ctx.lineWidth = 0.7 + rand() * 1.1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
    ctx.stroke();
  }

  // Grime gradient at bottom
  if (bottomGrime > 0) {
    const g = ctx.createLinearGradient(0, size * 0.72, 0, size);
    g.addColorStop(0, 'rgba(20,15,10,0)');
    g.addColorStop(1, `rgba(20,15,10,${bottomGrime})`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  noiseFill(ctx, size, size, rand, 0.09, 1600);

  return finish(c, { aniso: 4 });
}

export function makeConcreteTexture() {
  const size = 256;
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  const rand = mulberry32(777);
  ctx.fillStyle = '#a3a099';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 42; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 14 + rand() * 55;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, rand() > 0.5 ? 'rgba(60,56,50,0.14)' : 'rgba(235,230,220,0.12)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  for (let i = 0; i < 9; i++) {
    let x = rand() * size;
    let y = rand() * size;
    ctx.strokeStyle = 'rgba(35,32,28,0.45)';
    ctx.lineWidth = 1 + rand();
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let s = 0; s < 6; s++) {
      x += (rand() - 0.5) * 50;
      y += (rand() - 0.5) * 50;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  noiseFill(ctx, size, size, rand, 0.1, 2400);
  return finish(c, { aniso: 4 });
}

export function makeClothTexture({ base = '#8d8469', seed = 23, blood = 0 } = {}) {
  const size = 256;
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  const rand = mulberry32(seed);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);
  // weave
  ctx.globalAlpha = 0.1;
  for (let i = 0; i < size; i += 3) {
    ctx.fillStyle = i % 6 === 0 ? '#ffffff' : '#000000';
    ctx.fillRect(i, 0, 1, size);
    ctx.fillRect(0, i, size, 1);
  }
  ctx.globalAlpha = 1;
  for (let i = 0; i < 22; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 10 + rand() * 46;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, rand() > 0.5 ? 'rgba(30,24,18,0.22)' : 'rgba(255,245,220,0.12)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // patch stitches
  for (let i = 0; i < 4; i++) {
    const x = 20 + rand() * (size - 80);
    const y = 20 + rand() * (size - 80);
    const w = 26 + rand() * 40;
    ctx.fillStyle = 'rgba(40,34,24,0.25)';
    ctx.fillRect(x, y, w, w * 0.8);
    ctx.strokeStyle = 'rgba(220,205,170,0.35)';
    ctx.setLineDash([4, 4]);
    ctx.strokeRect(x + 2, y + 2, w - 4, w * 0.8 - 4);
    ctx.setLineDash([]);
  }
  // blood / grime stains
  for (let i = 0; i < blood * 9; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 8 + rand() * 34;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(72,18,12,${0.45 + rand() * 0.3})`);
    g.addColorStop(0.6, 'rgba(52,14,10,0.3)');
    g.addColorStop(1, 'rgba(40,10,8,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  noiseFill(ctx, size, size, rand, 0.06, 1000);
  return finish(c, { aniso: 2 });
}

export function makeSkinTexture() {
  const size = 128;
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  const rand = mulberry32(808);
  ctx.fillStyle = '#b7bfa7';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 65; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 3 + rand() * 16;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const dark = rand() > 0.35;
    g.addColorStop(0, dark ? `rgba(60,68,52,${0.2 + rand() * 0.25})` : `rgba(150,125,125,${0.14 + rand() * 0.18})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  // veins
  for (let i = 0; i < 10; i++) {
    let x = rand() * size;
    let y = rand() * size;
    ctx.strokeStyle = `rgba(46,58,58,${0.25 + rand() * 0.2})`;
    ctx.lineWidth = 0.7 + rand() * 0.9;
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let s = 0; s < 5; s++) {
      x += (rand() - 0.5) * 26;
      y += (rand() - 0.5) * 26;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  for (let i = 0; i < 7; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 4 + rand() * 12;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(85,20,16,0.55)');
    g.addColorStop(1, 'rgba(60,14,12,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  return finish(c, { aniso: 2 });
}

export function makeRockTexture() {
  const size = 256;
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  const rand = mulberry32(5150);
  ctx.fillStyle = '#a9a59d';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 80; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 8 + rand() * 44;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, rand() > 0.45 ? 'rgba(50,48,44,0.22)' : 'rgba(235,228,215,0.16)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  for (let i = 0; i < 18; i++) {
    let x = rand() * size;
    let y = rand() * size;
    ctx.strokeStyle = `rgba(30,28,25,${0.3 + rand() * 0.3})`;
    ctx.lineWidth = 0.8 + rand() * 1.6;
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let s = 0; s < 4; s++) {
      x += (rand() - 0.5) * 38;
      y += (rand() - 0.5) * 38;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  noiseFill(ctx, size, size, rand, 0.12, 2200);
  return finish(c, { aniso: 2 });
}

export function makeFoliageTexture() {
  const size = 128;
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  const rand = mulberry32(303);
  ctx.fillStyle = '#7c8467';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 320; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const len = 4 + rand() * 12;
    const a = rand() * Math.PI;
    ctx.strokeStyle = rand() > 0.5 ? `rgba(25,36,22,${0.25 + rand() * 0.3})` : `rgba(200,205,150,${0.12 + rand() * 0.2})`;
    ctx.lineWidth = 1 + rand() * 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
    ctx.stroke();
  }
  return finish(c, { aniso: 2 });
}

// ---------------------------------------------------------------------------
// Sprites & glow textures
// ---------------------------------------------------------------------------
export function makeGlowTexture(inner = 'rgba(255,250,220,1)', mid = 'rgba(255,170,60,0.7)', outer = 'rgba(255,90,20,0)') {
  const s = 128;
  const c = makeCanvas(s, s);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  g.addColorStop(0, inner);
  g.addColorStop(0.28, mid);
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function makeFlameTexture() {
  const w = 128;
  const h = 192;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  const rand = mulberry32(551);
  // Teardrop flame body built from stacked radial gradients clipped by a path
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(64, 8);
  ctx.bezierCurveTo(86, 58, 118, 96, 106, 142);
  ctx.bezierCurveTo(98, 176, 78, 188, 64, 188);
  ctx.bezierCurveTo(44, 188, 24, 172, 20, 142);
  ctx.bezierCurveTo(14, 104, 46, 82, 48, 56);
  ctx.bezierCurveTo(54, 74, 58, 80, 64, 8);
  ctx.closePath();
  ctx.clip();
  let g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, 'rgba(255,120,20,0.55)');
  g.addColorStop(0.35, 'rgba(255,160,40,0.95)');
  g.addColorStop(0.7, 'rgba(255,210,90,1)');
  g.addColorStop(1, 'rgba(255,240,190,1)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  // inner hot core
  g = ctx.createRadialGradient(64, 148, 2, 64, 142, 58);
  g.addColorStop(0, 'rgba(255,255,235,1)');
  g.addColorStop(0.5, 'rgba(255,230,140,0.6)');
  g.addColorStop(1, 'rgba(255,160,40,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 16; i++) {
    const x = 34 + rand() * 60;
    const y = 70 + rand() * 100;
    g = ctx.createRadialGradient(x, y, 0, x, y, 14 + rand() * 16);
    g.addColorStop(0, 'rgba(255,110,20,0.35)');
    g.addColorStop(1, 'rgba(255,90,10,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - 32, y - 32, 64, 64);
  }
  ctx.restore();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function makeSmokeTexture() {
  const s = 128;
  const c = makeCanvas(s, s);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(s / 2, s / 2, 4, s / 2, s / 2, s / 2);
  g.addColorStop(0, 'rgba(255,255,255,0.65)');
  g.addColorStop(0.5, 'rgba(255,255,255,0.25)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function makeStarTexture() {
  const s = 32;
  const c = makeCanvas(s, s);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.35, 'rgba(220,232,255,0.7)');
  g.addColorStop(1, 'rgba(180,200,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Small pixel particle
export function makeParticleTexture() {
  const s = 32;
  const c = makeCanvas(s, s);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.55, 'rgba(255,255,255,0.75)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ---------------------------------------------------------------------------
// Sign / label textures
// ---------------------------------------------------------------------------
export function makeRoadSignTexture() {
  const w = 512;
  const h = 256;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  const rand = mulberry32(88);
  ctx.fillStyle = '#2f5a45';
  ctx.fillRect(0, 0, w, h);
  // weathered paint
  for (let i = 0; i < 240; i++) {
    ctx.fillStyle = `rgba(${rand() > 0.5 ? '210,200,160' : '30,35,25'},${0.03 + rand() * 0.1})`;
    ctx.beginPath();
    ctx.arc(rand() * w, rand() * h, 2 + rand() * 18, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = '#d9d2b8';
  ctx.lineWidth = 8;
  ctx.strokeRect(14, 14, w - 28, h - 28);
  ctx.fillStyle = '#e6dfc6';
  ctx.textAlign = 'center';
  ctx.font = '700 66px Impact, "Arial Narrow", sans-serif';
  ctx.fillText('ROTWOOD', w / 2, 104);
  ctx.font = '700 44px Impact, "Arial Narrow", sans-serif';
  ctx.fillText('VALLEY', w / 2, 152);
  ctx.font = '600 25px Arial, sans-serif';
  ctx.fillText('POP. 214  ·  EST. 1968', w / 2, 196);
  // rust / bullet holes
  for (let i = 0; i < 14; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const r = 6 + rand() * 24;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(120,62,32,0.6)');
    g.addColorStop(1, 'rgba(90,45,24,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  return finish(c, { aniso: 4 });
}

export function makeSignBoardTexture(lines, { w = 512, h = 256, bg = '#6d5d45', fg = '#e9e1c9', font = '700 64px Impact, "Arial Narrow", sans-serif', seed = 3 } = {}) {
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  const rand = mulberry32(seed);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  // wood board lines
  for (let y = 0; y < h; y += h / 4) {
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.fillRect(0, y, w, 3);
    for (let i = 0; i < 16; i++) {
      ctx.strokeStyle = `rgba(0,0,0,${0.05 + rand() * 0.1})`;
      ctx.lineWidth = 1 + rand() * 2;
      ctx.beginPath();
      const yy = y + 6 + rand() * (h / 4 - 12);
      ctx.moveTo(0, yy);
      ctx.lineTo(w, yy + (rand() - 0.5) * 8);
      ctx.stroke();
    }
  }
  for (let i = 0; i < 36; i++) {
    ctx.fillStyle = `rgba(${rand() > 0.5 ? '240,230,200' : '30,22,14'},${0.03 + rand() * 0.09})`;
    ctx.beginPath();
    ctx.arc(rand() * w, rand() * h, 4 + rand() * 26, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const lineH = h / (lines.length + 0.6);
  lines.forEach((line, i) => {
    const size = line.size || 64;
    ctx.font = line.font || font.replace(/\d+px/, `${size}px`);
    if (line.color) ctx.fillStyle = line.color;
    else ctx.fillStyle = fg;
    ctx.fillText(line.text ?? line, w / 2, lineH * (i + 0.82));
  });
  // scratches over text
  for (let i = 0; i < 22; i++) {
    const x = rand() * w;
    const y = rand() * h;
    ctx.strokeStyle = `rgba(20,14,10,${0.15 + rand() * 0.25})`;
    ctx.lineWidth = 1 + rand() * 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rand() - 0.5) * 80, y + (rand() - 0.5) * 26);
    ctx.stroke();
  }
  return finish(c, { aniso: 4 });
}

export function makeStencilTexture(text, { color = '#d8d3c4', alpha = 0.72, w = 512, h = 160, font = '700 96px Impact, "Arial Narrow", sans-serif' } = {}) {
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  const rand = mulberry32(text.length * 31 + 7);
  ctx.clearRect(0, 0, w, h);
  ctx.font = font;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  ctx.globalAlpha = alpha;
  ctx.fillText(text, w / 2, h / 2 + 4);
  // paint wear
  ctx.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 420; i++) {
    ctx.fillStyle = `rgba(0,0,0,${0.25 + rand() * 0.6})`;
    ctx.beginPath();
    ctx.arc(rand() * w, rand() * h, 0.6 + rand() * 4.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalCompositeOperation = 'source-over';
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}
