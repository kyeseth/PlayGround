// FRENZY — assembles the static Block 12 map
import { WORLD } from './config.js';
import { drawGround } from './world-ground.js';
import { drawBuildings } from './world-buildings.js';
import { drawProps } from './world-props.js';

export { OBSTACLES, SPAWNS, LIGHTS, BEACON } from './world-data.js';

export function buildWorldCanvas() {
  const c = document.createElement('canvas');
  c.width = WORLD.w; c.height = WORLD.h;
  const ctx = c.getContext('2d');
  drawGround(ctx);
  drawBuildings(ctx);
  drawProps(ctx);
  // faint overall cool grade keep the scene unified
  const g = ctx.createLinearGradient(0, 0, 0, WORLD.h);
  g.addColorStop(0, 'rgba(6, 12, 22, 0.2)'); g.addColorStop(0.5, 'rgba(6, 12, 22, 0)'); g.addColorStop(1, 'rgba(6, 10, 18, 0.24)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, WORLD.w, WORLD.h);
  return c;
}
