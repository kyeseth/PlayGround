// FRENZY — collision, raycasting and enemy flow-field navigation
import { WORLD } from './config.js';
import { OBSTACLES, clamp, lerp, TAU } from './world-data.js';

export const STATIC_OBSTACLES = OBSTACLES.filter(o => o.kind !== 'barrel');
export const BARREL_DEFS = OBSTACLES.filter(o => o.kind === 'barrel');
const BOUNDS = WORLD.bounds;

/** Fresh destructible barrels for a run. */
export function makeBarrels() {
  return BARREL_DEFS.map((b, i) => ({
    x: b.x, y: b.y, r: b.r, hp: 78, maxHp: 78, alive: true,
    seed: 3.1 + i * 4.7, flash: 0,
  }));
}

/** Resolve a circular body against buildings, vehicles, live barrels and the world edge. */
export function collideCircle(body, radius, barrels = null, ignoreBarrels = false) {
  let hit = false;
  for (let i = 0; i < STATIC_OBSTACLES.length; i++) {
    const o = STATIC_OBSTACLES[i];
    const cx = clamp(body.x, o.x, o.x + o.w);
    const cy = clamp(body.y, o.y, o.y + o.h);
    const dx = body.x - cx, dy = body.y - cy;
    const d2 = dx * dx + dy * dy;
    if (d2 < radius * radius - 0.0001) {
      hit = true;
      if (d2 > 1e-8) {
        const d = Math.sqrt(d2), push = radius - d;
        body.x += (dx / d) * push;
        body.y += (dy / d) * push;
      } else {
        // Centre is inside the rect: pop out through the nearest face whose exit
        // point is still inside the world bounds. This stops corner buildings from
        // ejecting a body into the narrow strip outside the playable area.
        let bestX = 0, bestY = 0, bestD = Infinity;
        const consider = (nx, ny) => {
          if (nx < BOUNDS.x0 + radius || nx > BOUNDS.x1 - radius ||
              ny < BOUNDS.y0 + radius || ny > BOUNDS.y1 - radius) return;
          const d = (nx - body.x) * (nx - body.x) + (ny - body.y) * (ny - body.y);
          if (d < bestD) { bestD = d; bestX = nx; bestY = ny; }
        };
        const clampX = clamp(body.x, BOUNDS.x0 + radius, BOUNDS.x1 - radius);
        const clampY = clamp(body.y, BOUNDS.y0 + radius, BOUNDS.y1 - radius);
        consider(o.x - radius, clampY);
        consider(o.x + o.w + radius, clampY);
        consider(clampX, o.y - radius);
        consider(clampX, o.y + o.h + radius);
        if (bestD < Infinity) {
          body.x = bestX; body.y = bestY;
        } else {
          // fallback: legacy nearest face
          const l = body.x - o.x, r = o.x + o.w - body.x;
          const t = body.y - o.y, b = o.y + o.h - body.y;
          const m = Math.min(l, r, t, b);
          if (m === l) body.x = o.x - radius;
          else if (m === r) body.x = o.x + o.w + radius;
          else if (m === t) body.y = o.y - radius;
          else body.y = o.y + o.h + radius;
        }
      }
    }
  }
  if (!ignoreBarrels && barrels) {
    for (let i = 0; i < barrels.length; i++) {
      const b = barrels[i];
      if (!b.alive) continue;
      const dx = body.x - b.x, dy = body.y - b.y;
      const rr = radius + b.r, d2 = dx * dx + dy * dy;
      if (d2 < rr * rr) {
        hit = true;
        const d = Math.sqrt(d2) || 0.001, push = rr - d;
        body.x += (dx / d) * push;
        body.y += (dy / d) * push;
      }
    }
  }
  if (body.x < BOUNDS.x0 + radius) { body.x = BOUNDS.x0 + radius; hit = true; }
  if (body.x > BOUNDS.x1 - radius) { body.x = BOUNDS.x1 - radius; hit = true; }
  if (body.y < BOUNDS.y0 + radius) { body.y = BOUNDS.y0 + radius; hit = true; }
  if (body.y > BOUNDS.y1 - radius) { body.y = BOUNDS.y1 - radius; hit = true; }
  return hit;
}

/** Segment vs circle. Returns entry t in [0,1] (0 if starting inside), or null. */
export function segCircle(x0, y0, dx, dy, cx, cy, r) {
  const fx = x0 - cx, fy = y0 - cy;
  const a = dx * dx + dy * dy;
  if (a < 1e-9) return (fx * fx + fy * fy <= r * r) ? 0 : null;
  const b = 2 * (fx * dx + fy * dy);
  const c = fx * fx + fy * fy - r * r;
  if (c <= 0) return 0;
  const disc = b * b - 4 * a * c;
  if (disc < 0) return null;
  const s = Math.sqrt(disc);
  const t1 = (-b - s) / (2 * a);
  if (t1 >= 0 && t1 <= 1) return t1;
  const t2 = (-b + s) / (2 * a);
  if (t2 >= 0 && t2 <= 1) return 0; // started inside
  return null;
}

/** Segment vs axis-aligned rect (slab test). Returns nearest t in [0,1] or null. */
function segRect(x0, y0, dx, dy, o) {
  let tmin = 0, tmax = 1;
  if (Math.abs(dx) < 1e-9) {
    if (x0 < o.x || x0 > o.x + o.w) return null;
  } else {
    let t1 = (o.x - x0) / dx, t2 = (o.x + o.w - x0) / dx;
    if (t1 > t2) { const s = t1; t1 = t2; t2 = s; }
    if (t1 > tmin) tmin = t1;
    if (t2 < tmax) tmax = t2;
    if (tmin > tmax) return null;
  }
  if (Math.abs(dy) < 1e-9) {
    if (y0 < o.y || y0 > o.y + o.h) return null;
  } else {
    let t1 = (o.y - y0) / dy, t2 = (o.y + o.h - y0) / dy;
    if (t1 > t2) { const s = t1; t1 = t2; t2 = s; }
    if (t1 > tmin) tmin = t1;
    if (t2 < tmax) tmax = t2;
    if (tmin > tmax) return null;
  }
  return tmin;
}

/** Nearest world obstruction along a segment. Returns { t, kind, barrel? } or null. */
export function raycastWorld(x0, y0, x1, y1, barrels = null, includeBarrels = true) {
  const dx = x1 - x0, dy = y1 - y0;
  let best = null;
  for (let i = 0; i < STATIC_OBSTACLES.length; i++) {
    const t = segRect(x0, y0, dx, dy, STATIC_OBSTACLES[i]);
    if (t !== null && t >= 0 && t <= 1 && (!best || t < best.t)) {
      best = { t, kind: 'rect', obs: STATIC_OBSTACLES[i] };
    }
  }
  if (includeBarrels && barrels) {
    for (let i = 0; i < barrels.length; i++) {
      const b = barrels[i];
      if (!b.alive) continue;
      const t = segCircle(x0, y0, dx, dy, b.x, b.y, b.r);
      if (t !== null && t <= 1 && (!best || t < best.t)) {
        best = { t, kind: 'barrel', barrel: b };
      }
    }
  }
  return best;
}

/** True when nothing solid blocks the line between two points. */
export function hasLOS(x0, y0, x1, y1, barrels = null) {
  return raycastWorld(x0, y0, x1, y1, barrels, true) === null;
}

/** Is a point inside any static obstacle or live barrel (with padding)? */
export function pointBlocked(x, y, pad = 0, barrels = null) {
  const B = BOUNDS;
  if (x < B.x0 + pad || x > B.x1 - pad || y < B.y0 + pad || y > B.y1 - pad) return true;
  for (let i = 0; i < STATIC_OBSTACLES.length; i++) {
    const o = STATIC_OBSTACLES[i];
    if (x > o.x - pad && x < o.x + o.w + pad && y > o.y - pad && y < o.y + o.h + pad) return true;
  }
  if (barrels) {
    for (const b of barrels) {
      if (!b.alive) continue;
      const dx = x - b.x, dy = y - b.y, rr = b.r + pad;
      if (dx * dx + dy * dy < rr * rr) return true;
    }
  }
  return false;
}

/** Pull a landing point back toward `from` until it sits in open space. */
export function findFreePoint(x, y, fromX, fromY, pad = 20, barrels = null) {
  for (let k = 0; k <= 28; k++) {
    const t = k / 28;
    const px = lerp(x, fromX, t), py = lerp(y, fromY, t);
    if (!pointBlocked(px, py, pad, barrels)) return { x: px, y: py };
  }
  return { x: clamp(fromX, 60, WORLD.w - 60), y: clamp(fromY, 60, WORLD.h - 60) };
}

export function angleDelta(a, b) {
  let d = (b - a) % TAU;
  if (d > Math.PI) d -= TAU;
  if (d < -Math.PI) d += TAU;
  return d;
}

export function turnToward(a, b, maxStep) {
  const d = angleDelta(a, b);
  if (Math.abs(d) <= maxStep) return b;
  return a + Math.sign(d) * maxStep;
}

export function easeAngle(a, b, k) {
  return a + angleDelta(a, b) * k;
}

/* ------------------------------ flow field ------------------------------ */
const CELL = 24;

export class NavField {
  constructor() {
    this.cols = Math.ceil(WORLD.w / CELL);
    this.rows = Math.ceil(WORLD.h / CELL);
    const n = this.cols * this.rows;
    this.dist = new Int32Array(n);
    this.blocked = new Uint8Array(n);
    this.queue = new Int32Array(n);
    this.lastCell = -1;
    this.timer = 0;
    this.built = false;
    this.NEIGHBORS = [
      [1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1],
      [1, 1, 1.4142], [1, -1, 1.4142], [-1, 1, 1.4142], [-1, -1, 1.4142],
    ];
  }

  cellOf(x, y) {
    const cx = clamp(Math.floor(x / CELL), 0, this.cols - 1);
    const cy = clamp(Math.floor(y / CELL), 0, this.rows - 1);
    return cy * this.cols + cx;
  }

  maybeRebuild(px, py, barrels, dt) {
    this.timer -= dt;
    const cell = this.cellOf(px, py);
    if (!this.built || cell !== this.lastCell || this.timer <= 0) {
      this.rebuild(px, py, barrels);
    }
  }

  rebuild(px, py, barrels) {
    const { cols, rows, blocked, dist, queue } = this;
    const margin = 13;
    const B = BOUNDS;
    for (let cy = 0; cy < rows; cy++) {
      for (let cx = 0; cx < cols; cx++) {
        const idx = cy * cols + cx;
        const wx = (cx + 0.5) * CELL, wy = (cy + 0.5) * CELL;
        let blk = wx < B.x0 + margin || wx > B.x1 - margin || wy < B.y0 + margin || wy > B.y1 - margin;
        if (!blk) {
          for (let i = 0; i < STATIC_OBSTACLES.length; i++) {
            const o = STATIC_OBSTACLES[i];
            if (wx > o.x - margin && wx < o.x + o.w + margin && wy > o.y - margin && wy < o.y + o.h + margin) { blk = true; break; }
          }
        }
        if (!blk && barrels) {
          for (let i = 0; i < barrels.length; i++) {
            const b = barrels[i];
            if (!b.alive) continue;
            const dx = wx - b.x, dy = wy - b.y, rr = b.r + margin;
            if (dx * dx + dy * dy < rr * rr) { blk = true; break; }
          }
        }
        blocked[idx] = blk ? 1 : 0;
      }
    }
    dist.fill(-1);
    let start = this.cellOf(px, py);
    if (blocked[start]) {
      // player is hugging a wall: seed from the closest open cell nearby
      let found = -1, bestD = 99;
      const scx = start % cols, scy = (start / cols) | 0;
      for (let oy = -4; oy <= 4; oy++) {
        for (let ox = -4; ox <= 4; ox++) {
          const nx = scx + ox, ny = scy + oy;
          if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) continue;
          const ni = ny * cols + nx;
          if (blocked[ni]) continue;
          const d = ox * ox + oy * oy;
          if (d < bestD) { bestD = d; found = ni; }
        }
      }
      if (found < 0) { this.built = true; this.lastCell = start; this.timer = 0.3; return; }
      start = found;
    }
    let head = 0, tail = 0;
    dist[start] = 0;
    queue[tail++] = start;
    while (head < tail) {
      const cur = queue[head++];
      const cx = cur % cols, cy = (cur / cols) | 0;
      const d = dist[cur];
      for (let k = 0; k < 8; k++) {
        const [ox, oy] = this.NEIGHBORS[k];
        const nx = cx + ox, ny = cy + oy;
        if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) continue;
        const ni = ny * cols + nx;
        if (blocked[ni] || dist[ni] !== -1) continue;
        if (ox !== 0 && oy !== 0) {
          // no cutting corners past blocked orthogonals
          if (blocked[cy * cols + nx] || blocked[ny * cols + cx]) continue;
        }
        dist[ni] = d + 1;
        queue[tail++] = ni;
      }
    }
    this.built = true;
    this.lastCell = this.cellOf(px, py);
    this.timer = 0.35;
  }

  /** Steepest-descent direction from a world position, or null when no path is available. */
  direction(x, y) {
    const { cols, rows, dist, blocked } = this;
    const cx = Math.floor(x / CELL), cy = Math.floor(y / CELL);
    if (cx < 0 || cy < 0 || cx >= cols || cy >= rows) return null;
    const idx = cy * cols + cx;
    const d = dist[idx];
    if (d < 0) return null;
    if (d === 0) return null;
    let gx = 0, gy = 0;
    for (let k = 0; k < 8; k++) {
      const [ox, oy] = this.NEIGHBORS[k];
      const nx = cx + ox, ny = cy + oy;
      if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) continue;
      const ni = ny * cols + nx;
      if (blocked[ni]) continue;
      const nd = dist[ni];
      if (nd >= 0 && nd < d) {
        const w = (d - nd) / Math.hypot(ox, oy);
        gx += ox * w; gy += oy * w;
      }
    }
    const len = Math.hypot(gx, gy);
    if (len > 1e-5) return { x: gx / len, y: gy / len };
    // fallback: step toward the lowest-distance neighbour cell
    let best = null, bd = d;
    for (let k = 0; k < 8; k++) {
      const [ox, oy] = this.NEIGHBORS[k];
      const nx = cx + ox, ny = cy + oy;
      if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) continue;
      const ni = ny * cols + nx;
      if (blocked[ni]) continue;
      const nd = dist[ni];
      if (nd >= 0 && nd < bd) {
        bd = nd;
        const tx = (nx + 0.5) * CELL - x, ty = (ny + 0.5) * CELL - y;
        const l = Math.hypot(tx, ty) || 1;
        best = { x: tx / l, y: ty / l };
      }
    }
    return best;
  }
}
