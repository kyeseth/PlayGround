// FRENZY — shared map data, seeded RNG and canvas helpers
import { WORLD } from './config.js';

export const BEACON = WORLD.beacon;

// Solid collision shapes. Rects use top-left x/y + width/height; circles use centre + radius.
export const OBSTACLES = [
  { type: 'rect', x: 30, y: 30, w: 805, h: 495, kind: 'clinic' },
  { type: 'rect', x: 1365, y: 30, w: 805, h: 495, kind: 'radio' },
  { type: 'rect', x: 30, y: 975, w: 805, h: 495, kind: 'diner' },
  { type: 'rect', x: 1365, y: 975, w: 805, h: 495, kind: 'pharmacy' },
  { type: 'rect', x: 188, y: 616, w: 312, h: 78, kind: 'bus' },
  { type: 'rect', x: 657, y: 814, w: 94, h: 48, kind: 'police' },
  { type: 'rect', x: 1493, y: 626, w: 94, h: 50, kind: 'taxi' },
  { type: 'rect', x: 1830, y: 648, w: 98, h: 54, kind: 'wreck' },
  { type: 'circle', x: 1352, y: 602, r: 20, kind: 'barrel' },
  { type: 'circle', x: 846, y: 894, r: 20, kind: 'barrel' },
];

// Spawn lanes just outside the clamps at each road mouth.
export const SPAWNS = [
  { x: 1085, y: 14, axis: 'x', spread: 86 },
  { x: 1115, y: 1486, axis: 'x', spread: 86 },
  { x: 14, y: 735, axis: 'y', spread: 86 },
  { x: 2186, y: 770, axis: 'y', spread: 86 },
];

// Light sources. Colours are [r, g, b]. Dead lamps sputter; others flicker gently.
export const LIGHTS = [
  { type: 'lamp', x: 884, y: 560, r: 232, color: [255, 180, 100], seed: 1.3 },
  { type: 'lamp', x: 1316, y: 560, r: 232, color: [255, 180, 100], seed: 4.1 },
  { type: 'lamp', x: 884, y: 940, r: 232, color: [255, 180, 100], seed: 2.7 },
  { type: 'lamp', x: 1316, y: 940, r: 232, color: [255, 180, 100], seed: 6.4, dead: true },
  { type: 'sign', x: 412, y: 470, r: 190, color: [255, 96, 82], seed: 7.2 },
  { type: 'sign', x: 1750, y: 470, r: 185, color: [86, 211, 255], seed: 3.8 },
  { type: 'sign', x: 410, y: 1036, r: 195, color: [255, 170, 80], seed: 5.3 },
  { type: 'sign', x: 1750, y: 1036, r: 190, color: [92, 255, 190], seed: 2.2 },
  { type: 'fire', x: 1352, y: 594, r: 200, color: [255, 136, 58], seed: 8.4 },
  { type: 'fire', x: 846, y: 884, r: 200, color: [255, 136, 58], seed: 3.1 },
  { type: 'wreck', x: 1880, y: 668, r: 245, color: [255, 118, 46], seed: 9.6 },
  { type: 'police', x: 700, y: 838, r: 180, color: [255, 64, 64], seed: 1.7 },
  { type: 'taxi', x: 1540, y: 651, r: 96, color: [255, 196, 90], seed: 2.9 },
  { type: 'bus', x: 497, y: 655, r: 105, color: [255, 154, 64], seed: 4.4 },
  { type: 'beacon', x: 1870, y: 140, r: 128, color: [255, 64, 54], seed: 6.1 },
  { type: 'radioglow', x: 1740, y: 380, r: 135, color: [70, 180, 235], seed: 5.8 },
  { type: 'lightbox', x: 404, y: 140, r: 120, color: [255, 70, 60], seed: 3.4 },
];

export const TAU = Math.PI * 2;

/** Deterministic PRNG (mulberry32). */
export function rng(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
export function lerp(a, b, t) { return a + (b - a) * t; }

/** Rounded-rectangle path (no fill/stroke). */
export function rr(ctx, x, y, w, h, r) {
  const rad = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

export function rgba(c, a = 1) {
  return `rgba(${c[0]},${c[1]},${c[2]},${a})`;
}

/** Draw letter-spaced text. align: left|center|right. */
export function spacedText(ctx, text, x, y, spacing = 2, align = 'center') {
  const chars = [...text];
  let total = 0;
  const widths = chars.map(ch => { const w = ctx.measureText(ch).width; total += w; return w; });
  total += spacing * Math.max(0, chars.length - 1);
  let cx = align === 'center' ? x - total / 2 : align === 'right' ? x - total : x;
  ctx.textAlign = 'left';
  for (let i = 0; i < chars.length; i++) {
    ctx.fillText(chars[i], cx, y);
    cx += widths[i] + spacing;
  }
  return total;
}

/** Crescent-shadow helper for cars, buses and bodies. */
export function ovalShadow(ctx, x, y, rx, ry, angle = 0, alpha = 0.42) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = `rgba(0,0,0,${alpha})`;
  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, 0, TAU);
  ctx.fill();
  ctx.restore();
}
