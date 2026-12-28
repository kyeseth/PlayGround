// FRENZY — Hold the Block Until Dawn
// Runtime: state machine, input (desktop + touch), waves, AI, combat, rendering, HUD
import {
  WORLD, WEAPONS, ENEMIES, WAVES, PICKUP_DEFS,
  INTERMISSION_TIME, FIRST_INTERMISSION, MAX_MOLOTOVS, TUNING,
} from './config.js';
import { buildWorldCanvas, SPAWNS, LIGHTS, BEACON } from './world.js';
import { TAU, clamp, lerp, rgba } from './world-data.js';
import { drawPlayer, drawEnemy, drawEnemyGlow, drawCorpse } from './render-actors.js';
import { drawBeacon, drawPickup, drawPickupLabel, drawMolotov, molotovPos } from './render-items.js';
import { AudioEngine } from './audio.js';
import {
  makeBarrels, collideCircle, segCircle, raycastWorld, hasLOS,
  NavField, findFreePoint, angleDelta, turnToward,
} from './navigation.js';
import { Effects } from './effects.js';

/* ============================================================
   DOM handles
   ============================================================ */
const $ = (id) => document.getElementById(id);
const canvas = $('game');
const ctx = canvas.getContext('2d', { alpha: false });
const lightCanvas = document.createElement('canvas');
const lctx = lightCanvas.getContext('2d');

const el = {
  fxHit: $('fx-hit'), hud: $('hud'), hudStatus: document.querySelector('.hud-status'),
  hpNum: $('hp-num'), hpFill: $('hp-fill'), staminaFill: $('stamina-fill'),
  waveLabel: $('wave-label'), waveClock: $('wave-clock'), waveName: $('wave-name'),
  wavePips: $('wave-pips'), hostileCount: $('hostile-count'), killCount: $('kill-count'),
  waveProg: $('wave-progress-fill'),
  weaponHud: document.querySelector('.hud-weapon'), weaponName: $('weapon-name'),
  ammoMag: $('ammo-mag'), ammoReserve: $('ammo-reserve'), magPips: $('mag-pips'),
  reloadHint: $('reload-hint'), reloadBar: $('reload-bar'), reloadFill: document.querySelector('#reload-bar i'),
  btnMute: $('btn-mute'), muteSlash: $('mute-slash'), btnPause: $('btn-pause'),
  bossBar: $('boss-bar'), bossFill: $('boss-fill'), bossName: $('boss-name'),
  intermission: $('intermission'), interText: $('intermission-text'), interTimer: $('intermission-timer'),
  actDash: $('act-dash'), dashCool: $('dash-cool'), actMolotov: $('act-molotov'),
  actMolotovCount: $('act-molotov-count'), actMelee: $('act-melee'),
  toast: $('toast'), announce: $('announce'), annKicker: $('ann-kicker'),
  annTitle: $('ann-title'), annName: $('ann-name'), annSub: $('ann-sub'),
  startScreen: $('start-screen'), pauseScreen: $('pause-screen'), endScreen: $('end-screen'),
  btnStart: $('btn-start'), bestRun: $('best-run'),
  btnResume: $('btn-resume'), btnRestartPause: $('btn-restart-pause'), btnQuit: $('btn-quit'),
  endModal: document.querySelector('.end-modal'), endKicker: $('end-kicker'), endTitle: $('end-title'),
  endSub: $('end-sub'), endRank: $('end-rank'), statWaves: $('stat-waves'), statKills: $('stat-kills'),
  statAcc: $('stat-acc'), statTime: $('stat-time'), endNote: $('end-note'),
  btnAgain: $('btn-again'), btnMenu: $('btn-menu'), touchMolotovCount: $('touch-molotov-count'),
  fatal: $('fatal'),
};

/* ============================================================
   View & audio
   ============================================================ */
const view = { w: 1280, h: 720, dpr: 1, zoom: 1, lw: 640, lh: 360 };
const audio = new AudioEngine();
let muted = false;
try { muted = localStorage.getItem('frenzy-muted-v1') === '1'; } catch { /* storage blocked */ }
audio.muted = muted;

const DAWN_TIME = 300;
const rnd = (a, b) => a + Math.random() * (b - a);
const pad2 = (n) => String(n).padStart(2, '0');
const fmtTime = (sec) => `${pad2(Math.floor(Math.max(0, sec) / 60))}:${pad2(Math.floor(Math.max(0, sec) % 60))}`;
const setText = (node, v) => { if (node && node.textContent !== v) node.textContent = v; };

function computeZoom() {
  return clamp(Math.max(view.w / 1320, view.h / 860), 0.5, 1.4);
}

function resize() {
  const w = Math.max(1, window.innerWidth), h = Math.max(1, window.innerHeight);
  view.w = w; view.h = h;
  view.dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.round(w * view.dpr));
  canvas.height = Math.max(1, Math.round(h * view.dpr));
  view.zoom = computeZoom();
  view.lw = Math.max(2, Math.ceil(w * 0.5));
  view.lh = Math.max(2, Math.ceil(h * 0.5));
  lightCanvas.width = view.lw; lightCanvas.height = view.lh;
}

/* ============================================================
   Game state
   ============================================================ */
const game = {
  state: 'menu', time: 0, runTime: 0,
  kills: 0, shotsFired: 0, shotsHit: 0,
  waveIndex: 0, wavesCleared: 0, phase: 'prewave', preT: 0, interT: 0,
  wave: null, victoryTimer: 0, deathTimer: 0, wardenSeen: false,
  enemies: [], bullets: [], throws: [], pickups: [], corpses: [],
  spawnMarks: [], fuses: [], barrels: makeBarrels(), player: null,
  camera: { x: WORLD.cx, y: WORLD.cy }, shake: { t: 0, dur: 0.2, mag: 0 },
  nav: new NavField(), worldDirty: false,
  lastEmpty: -9, lastHitSfx: -9, lastChargeToast: -9,
};
const fx = new Effects(game);

let worldCanvas = null, worldCtx = null;
function rebuildWorld() {
  worldCanvas = buildWorldCanvas();
  worldCtx = worldCanvas.getContext('2d');
  game.worldDirty = false;
}

/* ============================================================
   Input state
   ============================================================ */
const keys = new Set();
const mouse = { x: 0, y: 0, down: false, seen: false };
const sticks = {
  move: { active: false, id: null, nx: 0, ny: 0, mag: 0, ox: 0, oy: 0 },
  aim: { active: false, id: null, nx: 0, ny: 0, mag: 0, ox: 0, oy: 0 },
};
let isTouch = false;
try {
  isTouch = (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) || (navigator.maxTouchPoints || 0) > 0;
} catch { isTouch = false; }

function markTouch() { isTouch = true; }

function screenToWorld(sx, sy) {
  return {
    x: game.camera.x + (sx - view.w / 2) / view.zoom,
    y: game.camera.y + (sy - view.h / 2) / view.zoom,
  };
}

function readMoveInput() {
  let dx = 0, dy = 0;
  if (!isTouch) {
    if (keys.has('KeyA') || keys.has('ArrowLeft')) dx -= 1;
    if (keys.has('KeyD') || keys.has('ArrowRight')) dx += 1;
    if (keys.has('KeyW') || keys.has('ArrowUp')) dy -= 1;
    if (keys.has('KeyS') || keys.has('ArrowDown')) dy += 1;
  }
  dx += sticks.move.nx; dy += sticks.move.ny;
  const l = Math.hypot(dx, dy);
  if (l > 1) { dx /= l; dy /= l; }
  return { x: dx, y: dy, len: Math.min(1, l) };
}

/* ============================================================
   Notifications, audio & persistence helpers
   ============================================================ */
let toastTimer = 0;
function showToast(text, kind = '', ms = 1800) {
  el.toast.textContent = text;
  el.toast.className = `toast show ${kind}`.trim();
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.toast.classList.remove('show'); }, ms);
}
function hideToast() {
  clearTimeout(toastTimer);
  el.toast.className = 'toast';
}

function showAnnounce(kicker, title, name, sub, kind = '') {
  el.annKicker.textContent = kicker;
  el.annTitle.textContent = title;
  el.annName.textContent = name;
  el.annSub.textContent = sub;
  el.announce.className = 'announce';
  void el.announce.offsetWidth;
  el.announce.className = `announce show ${kind}`.trim();
}

let hitFlashTimer = 0;
function flashHit() {
  el.fxHit.classList.add('active');
  clearTimeout(hitFlashTimer);
  hitFlashTimer = setTimeout(() => el.fxHit.classList.remove('active'), 115);
}

function triggerShake(mag, dur = 0.22) {
  const cur = game.shake.mag * (game.shake.t / (game.shake.dur || 1));
  if (mag >= cur) { game.shake.mag = mag; game.shake.dur = dur; game.shake.t = dur; }
}

function updateMuteUI() {
  el.muteSlash.style.display = muted ? '' : 'none';
  el.btnMute.setAttribute('aria-pressed', String(muted));
  el.btnMute.title = muted ? 'Unmute (M)' : 'Mute (M)';
}
function toggleMute() {
  muted = !muted;
  audio.setMuted(muted);
  try { localStorage.setItem('frenzy-muted-v1', muted ? '1' : '0'); } catch { /* ignore */ }
  updateMuteUI();
  if (game.state === 'playing') audio.play('ui');
}

let best = null;
try { best = JSON.parse(localStorage.getItem('frenzy-best-v1') || 'null'); } catch { best = null; }
function updateBestUI() {
  if (best && typeof best.score === 'number') {
    el.bestRun.hidden = false;
    el.bestRun.textContent = best.win
      ? `BEST RUN · DAWN HELD · ${best.kills} KILLS · ${fmtTime(best.time)}`
      : `BEST RUN · ${best.waves} WAVE${best.waves === 1 ? '' : 'S'} CLEARED · ${best.kills} KILLS`;
  } else {
    el.bestRun.hidden = true;
  }
}
function saveBest(win, waves, kills, time) {
  const score = waves * 1000 + kills * 15 + (win ? 6000 : 0) - Math.floor(time);
  if (!best || score > best.score) {
    best = { win, waves, kills, time, score };
    try { localStorage.setItem('frenzy-best-v1', JSON.stringify(best)); } catch { /* ignore */ }
  }
}

/* ============================================================
   Player & run lifecycle
   ============================================================ */
function createPlayer() {
  return {
    x: 1100, y: 862, angle: -Math.PI / 2, radius: TUNING.playerRadius,
    hp: TUNING.playerHp, maxHp: TUNING.playerHp,
    stamina: TUNING.staminaMax, maxStamina: TUNING.staminaMax, staminaDelay: 0,
    weapon: 'pistol',
    ammo: {
      pistol: { mag: WEAPONS.pistol.mag, reserve: WEAPONS.pistol.reserveStart },
      shotgun: { mag: WEAPONS.shotgun.mag, reserve: WEAPONS.shotgun.reserveStart },
    },
    reloadT: 0, reloadDur: 0, fireCd: 0, throwCd: 0,
    meleeT: 0, meleeDur: 0.24, meleeCd: 0,
    dashT: 0, dashDir: -Math.PI / 2, dashCd: 0, dashIFrames: 0,
    iFrames: 0, recoil: 0, muzzleT: 0, muzzleLife: 0.075,
    speedNorm: 0, moveT: 0, knockX: 0, knockY: 0,
    molotovs: 2, alive: true,
  };
}

function resetRun() {
  if (game.worldDirty) rebuildWorld();
  game.runTime = 0; game.kills = 0; game.shotsFired = 0; game.shotsHit = 0;
  game.waveIndex = 0; game.wavesCleared = 0; game.phase = 'prewave'; game.preT = 1.15;
  game.interT = 0; game.wave = null; game.victoryTimer = 0; game.deathTimer = 0;
  game.wardenSeen = false; game.enemies = []; game.bullets = []; game.throws = [];
  game.pickups = []; game.corpses = []; game.spawnMarks = []; game.fuses = [];
  game.barrels = makeBarrels();
  game.player = createPlayer();
  game.camera.x = 1100; game.camera.y = 792;
  game.shake.t = 0; game.shake.mag = 0;
  game.nav = new NavField();
  game.lastEmpty = -9; game.lastHitSfx = -9; game.lastChargeToast = -9;
  fx.clear();
  hideToast();
  el.announce.className = 'announce';
  el.fxHit.classList.remove('active', 'low');
  el.toast.className = 'toast';
  el.hud.classList.remove('is-hidden');
  el.endScreen.classList.add('is-hidden');
  el.pauseScreen.classList.add('is-hidden');
  el.startScreen.classList.add('is-hidden');
  el.intermission.classList.add('is-hidden');
  el.bossBar.classList.add('is-hidden');
}

function startGame() {
  if (game.state === 'playing' || game.state === 'dying') return;
  audio.init();
  audio.resume();
  audio.setMuted(muted);
  audio.duck(false);
  resetRun();
  game.state = 'playing';
  document.body.classList.add('is-playing');
  document.body.classList.toggle('touch', isTouch);
  audio.setIntensity(1);
  audio.startMusic();
  audio.play('ui');
  lastFrame = performance.now();
  updateHUD();
  if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
}

function pauseGame() {
  if (game.state !== 'playing') return;
  game.state = 'paused';
  mouse.down = false; keys.clear(); resetSticks();
  document.body.classList.remove('is-playing', 'touch');
  el.pauseScreen.classList.remove('is-hidden');
  audio.duck(true);
  audio.play('ui');
}

function resumeGame() {
  if (game.state !== 'paused') return;
  game.state = 'playing';
  el.pauseScreen.classList.add('is-hidden');
  document.body.classList.add('is-playing');
  document.body.classList.toggle('touch', isTouch);
  audio.duck(false);
  audio.resume();
  lastFrame = performance.now();
  if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
}

function goMenu() {
  game.state = 'menu';
  mouse.down = false; keys.clear(); resetSticks();
  hideToast();
  el.announce.className = 'announce';
  el.fxHit.classList.remove('active', 'low');
  el.endScreen.classList.add('is-hidden');
  el.pauseScreen.classList.add('is-hidden');
  el.hud.classList.add('is-hidden');
  el.startScreen.classList.remove('is-hidden');
  document.body.classList.remove('is-playing', 'touch');
  audio.stopMusic(0.3);
  game.player = null; game.enemies = []; game.bullets = []; game.throws = [];
  game.pickups = []; game.corpses = []; game.spawnMarks = []; game.fuses = [];
  game.wave = null; game.corpses = []; game.shake.t = 0;
  fx.clear();
  if (game.worldDirty) rebuildWorld();
  game.barrels = makeBarrels();
  game.camera.x = WORLD.cx; game.camera.y = WORLD.cy;
  updateBestUI();
  audio.duck(false);
}

/* ============================================================
   Player actions: weapons, melee, dash, molotov
   ============================================================ */
function switchWeapon(id) {
  const p = game.player;
  if (!p || !p.alive || game.state !== 'playing') return;
  if (!WEAPONS[id] || p.weapon === id) return;
  p.weapon = id;
  p.reloadT = 0;
  p.fireCd = Math.max(p.fireCd, 0.24);
  p.recoil = 0;
  audio.play('ui');
}

function startReload() {
  const p = game.player; if (!p || !p.alive) return;
  if (p.reloadT > 0 || p.dashT > 0) return;
  const W = WEAPONS[p.weapon], am = p.ammo[p.weapon];
  if (am.mag >= W.mag || am.reserve <= 0) return;
  p.reloadT = W.reload; p.reloadDur = W.reload;
  audio.play('reload');
}

function finishReload() {
  const p = game.player; if (!p) return;
  const W = WEAPONS[p.weapon], am = p.ammo[p.weapon];
  const need = W.mag - am.mag, take = Math.min(need, am.reserve);
  am.mag += take; am.reserve -= take;
  p.reloadT = 0;
  audio.play('reloadDone');
}

function tryReload() {
  const p = game.player;
  if (!p || !p.alive || game.state !== 'playing' || p.reloadT > 0) return;
  const W = WEAPONS[p.weapon], am = p.ammo[p.weapon];
  if (am.mag >= W.mag) return;
  if (am.reserve <= 0) {
    if (game.runTime - game.lastEmpty > 0.5) {
      game.lastEmpty = game.runTime; audio.play('empty');
      showToast('NO SPARE AMMO · SWAP WEAPON', 'warn', 1200);
    }
    return;
  }
  startReload();
}

function tryFire() {
  const p = game.player; if (!p || !p.alive || game.state !== 'playing') return;
  if (p.reloadT > 0 || p.fireCd > 0 || p.dashT > 0) return;
  const W = WEAPONS[p.weapon], am = p.ammo[p.weapon];
  if (am.mag <= 0) {
    if (am.reserve > 0) { startReload(); return; }
    if (game.runTime - game.lastEmpty > 0.55) {
      game.lastEmpty = game.runTime; audio.play('empty');
      showToast('OUT OF AMMO · SWITCH WEAPON', 'warn', 1200);
    }
    return;
  }
  am.mag--;
  p.fireCd = W.rate;
  game.shotsFired += W.pellets;
  const mx = Math.cos(p.angle), my = Math.sin(p.angle);
  const ox = p.x + mx * W.muzzle, oy = p.y + my * W.muzzle;
  for (let i = 0; i < W.pellets; i++) {
    const spread = (Math.random() * 2 - 1) * W.spread * (W.pellets > 1 ? 1 : 1.15);
    const a = p.angle + spread;
    game.bullets.push({
      x: ox, y: oy, px: ox, py: oy,
      vx: Math.cos(a) * W.speed, vy: Math.sin(a) * W.speed,
      life: W.life * rnd(0.86, 1.06), damage: W.damage, weapon: W.id,
    });
  }
  p.recoil = 1;
  p.muzzleT = p.muzzleLife = W.id === 'shotgun' ? 0.095 : 0.07;
  p.knockX -= mx * W.kick * 0.5; p.knockY -= my * W.kick * 0.5;
  triggerShake(W.shake, W.id === 'shotgun' ? 0.2 : 0.095);
  audio.play(W.sound);
  // smoke, flash sparks and a spent casing
  fx.smoke(ox, oy, W.id === 'shotgun' ? 3 : 1, W.id === 'shotgun' ? 0.7 : 0.45, [120, 110, 100]);
  fx.sparks(ox, oy, mx, my, W.id === 'shotgun' ? 7 : 3, [255, 208, 140], 320);
  fx.casing(p.x + mx * 8, p.y + my * 8, p.angle, W.id === 'shotgun');
}

function assistAim(p) {
  let bestE = null, bestAbs = 0.24;
  for (const e of game.enemies) {
    if (e.dead || e.spawnT > 0) continue;
    const dx = e.x - p.x, dy = e.y - p.y;
    const d = Math.hypot(dx, dy);
    if (d > 640) continue;
    const da = angleDelta(p.angle, Math.atan2(dy, dx));
    const lim = 0.2 + Math.min(0.08, 180 / (d + 240));
    const ab = Math.abs(da);
    if (ab < lim && ab < bestAbs) { bestAbs = ab; bestE = e; }
  }
  if (bestE) {
    const da = angleDelta(p.angle, Math.atan2(bestE.y - p.y, bestE.x - p.x));
    p.angle += da * 0.6;
  }
}

function tryMelee() {
  const p = game.player; if (!p || !p.alive || game.state !== 'playing') return;
  if (p.meleeCd > 0 || p.dashT > 0) return;
  if (p.stamina < TUNING.meleeCost) {
    if (game.runTime - game.lastEmpty > 0.4) {
      game.lastEmpty = game.runTime; audio.play('empty');
      showToast('TOO WINDED TO STRIKE', 'warn', 900);
    }
    return;
  }
  p.stamina -= TUNING.meleeCost;
  p.staminaDelay = 0.6;
  p.meleeCd = TUNING.meleeCooldown;
  p.meleeT = p.meleeDur = 0.24;
  audio.play('melee');
  let hits = 0;
  for (const e of game.enemies) {
    if (e.dead || e.spawnT > 0) continue;
    const dx = e.x - p.x, dy = e.y - p.y;
    const d = Math.hypot(dx, dy);
    if (d > TUNING.meleeRange + e.radius) continue;
    const da = Math.abs(angleDelta(p.angle, Math.atan2(dy, dx)));
    if (da > TUNING.meleeArc && d > e.radius + 22) continue;
    const l = d || 1;
    applyDamage(e, TUNING.meleeDamage, dx / l, dy / l, TUNING.meleeKnock, { melee: true });
    fx.blood(e.x, e.y, dx / l, dy / l, 5, 1);
    hits++;
  }
  for (const b of game.barrels) {
    if (!b.alive) continue;
    const dx = b.x - p.x, dy = b.y - p.y, d = Math.hypot(dx, dy);
    if (d < TUNING.meleeRange + b.r && Math.abs(angleDelta(p.angle, Math.atan2(dy, dx))) < TUNING.meleeArc + 0.25) {
      damageBarrel(b, 40, dx / (d || 1), dy / (d || 1)); hits++;
    }
  }
  const lx = p.x + Math.cos(p.angle) * 52, ly = p.y + Math.sin(p.angle) * 52;
  fx.sparks(lx, ly, p.angle, 0, 5, [255, 214, 160], 260);
  if (hits) { audio.play('meleeHit'); triggerShake(4.5, 0.16); }
}

function tryDash() {
  const p = game.player; if (!p || !p.alive || game.state !== 'playing') return;
  if (p.dashCd > 0 || p.dashT > 0) return;
  if (p.stamina < TUNING.dashCost) {
    if (game.runTime - game.lastEmpty > 0.4) {
      game.lastEmpty = game.runTime; audio.play('empty');
      showToast('TOO WINDED TO DASH', 'warn', 900);
    }
    return;
  }
  const inp = readMoveInput();
  const a = inp.len > 0.2 ? Math.atan2(inp.y, inp.x) : p.angle;
  p.dashDir = a;
  p.dashT = TUNING.dashTime;
  p.dashCd = TUNING.dashCooldown;
  p.dashIFrames = Math.max(p.dashIFrames, TUNING.dashIFrames);
  p.stamina -= TUNING.dashCost;
  p.staminaDelay = 0.55;
  audio.play('dash');
  fx.dust(p.x, p.y, 5, [150, 190, 190], 95);
  fx.ring(p.x, p.y, 6, 48, 0.3, [90, 220, 205], 2.2);
}

function tryMolotov() {
  const p = game.player; if (!p || !p.alive || game.state !== 'playing') return;
  if (p.throwCd > 0) return;
  if (p.molotovs <= 0) {
    if (game.runTime - game.lastEmpty > 0.4) {
      game.lastEmpty = game.runTime; audio.play('empty');
      showToast('NO MOLOTOVS LEFT', 'warn', 900);
    }
    return;
  }
  let tx, ty;
  if (isTouch) {
    const d = 150 + (sticks.aim.active ? sticks.aim.mag : 0.5) * 310;
    tx = p.x + Math.cos(p.angle) * d; ty = p.y + Math.sin(p.angle) * d;
  } else {
    const mw = screenToWorld(mouse.x, mouse.y);
    const dx = mw.x - p.x, dy = mw.y - p.y;
    const dist = clamp(Math.hypot(dx, dy), 140, 480);
    const a = Math.atan2(dy, dx);
    tx = p.x + Math.cos(a) * dist; ty = p.y + Math.sin(a) * dist;
  }
  const free = findFreePoint(tx, ty, p.x, p.y, 26, game.barrels);
  const dist = Math.max(70, Math.hypot(free.x - p.x, free.y - p.y));
  game.throws.push({
    x0: p.x, y0: p.y, x1: free.x, y1: free.y, t: 0,
    dur: clamp(dist / 690, 0.26, 0.72), arc: 30 + dist * 0.1, seed: Math.random() * 10,
  });
  p.molotovs--;
  p.throwCd = 0.45;
  audio.play('throw');
  fx.dust(p.x, p.y, 2, [140, 125, 105], 30);
}

/* ============================================================
   Health, damage & death
   ============================================================ */
function damagePlayer(amount, opts = {}) {
  const p = game.player;
  if (!p || !p.alive || game.state !== 'playing') return;
  if (!opts.ignoreInvuln && (p.iFrames > 0 || p.dashIFrames > 0)) return;
  p.hp -= amount;
  p.iFrames = TUNING.hitIFrames;
  p.staminaDelay = Math.max(p.staminaDelay, 0.3);
  let kx = opts.kx || 0, ky = opts.ky || 0;
  if (opts.source) {
    const dx = p.x - opts.source.x, dy = p.y - opts.source.y;
    const l = Math.hypot(dx, dy) || 1;
    kx += dx / l; ky += dy / l;
  }
  const kl = Math.hypot(kx, ky);
  if (kl > 0) {
    const power = opts.big ? 470 : 240;
    p.knockX += (kx / kl) * power; p.knockY += (ky / kl) * power;
  }
  flashHit();
  triggerShake(opts.big ? 10 : 7, opts.big ? 0.34 : 0.24);
  audio.play('hurt');
  const bl = kl || 1;
  fx.blood(p.x, p.y, (kx || 1) / bl, (ky || 0.2) / bl, opts.big ? 9 : 5, 1);
  fx.dust(p.x, p.y, 3, [130, 60, 55], 60);
  if (p.hp <= 0) { p.hp = 0; killPlayer(); }
}

function killPlayer() {
  const p = game.player; if (!p || !p.alive) return;
  p.alive = false;
  game.state = 'dying';
  game.deathTimer = 1.05;
  mouse.down = false; keys.clear(); resetSticks();
  audio.play('lose');
  fx.blood(p.x, p.y, rnd(-1, 1), rnd(-1, 1), 24, 1.5);
  fx.ring(p.x, p.y, 12, 170, 0.8, [255, 80, 60], 4);
  fx.dust(p.x, p.y, 8, [120, 50, 45], 140);
  triggerShake(13, 0.5);
}

function applyDamage(e, dmg, dx, dy, knock, source = {}) {
  if (!e || e.dead) return;
  e.hp -= dmg;
  e.hitFlash = 0.12;
  if (knock > 0) {
    const k = knock / e.cfg.mass;
    e.knockX += dx * k; e.knockY += dy * k;
  }
  if (e.type === 'warden' && !e.enraged && e.hp > 0 && e.hp <= e.maxHp * 0.55) {
    wardenEnrage(e);
  }
  if (e.hp <= 0) killEnemy(e, dx, dy, source);
}

function wardenEnrage(e) {
  e.enraged = true;
  e.speedMul = 1.18;
  audio.play('roar');
  triggerShake(10, 0.42);
  fx.ring(e.x, e.y, 22, 250, 0.62, [255, 110, 70], 5);
  fx.ring(e.x, e.y, 10, 170, 0.45, [255, 226, 190], 3);
  fx.dust(e.x, e.y, 12, [130, 110, 95], 200);
  showToast('THE WARDEN IS ENRAGED', 'warn', 1700);
  const p = game.player;
  if (p && p.alive) {
    const dx = p.x - e.x, dy = p.y - e.y, d = Math.hypot(dx, dy);
    if (d < 190) { const l = d || 1; damagePlayer(16, { kx: dx / l, ky: dy / l, big: true }); }
  }
}

function killEnemy(e, dx, dy, source = {}) {
  if (e.dead) return;
  e.dead = true;
  game.kills++;
  if (game.wave && e.wave === game.waveIndex) game.wave.killed++;
  const big = e.type === 'brute' || e.type === 'warden';
  game.corpses.push({ x: e.x, y: e.y, angle: e.angle, type: e.type, seed: e.seed });
  if (game.corpses.length > 56) game.corpses.shift();
  fx.blood(e.x, e.y, dx, dy, e.type === 'warden' ? 26 : big ? 15 : 8, big ? 1.4 : 1);
  fx.ring(e.x, e.y, 4, e.radius * (big ? 3.4 : 2.5), 0.32, [255, 92, 64], big ? 3.5 : 2);
  if (e.type === 'runner' && Math.random() < 0.6) fx.dust(e.x, e.y, 3, [110, 45, 42], 60);
  if (game.runTime - game.lastHitSfx > 0.05) { game.lastHitSfx = game.runTime; audio.play(big ? 'kill' : 'bone'); }
  if (big) triggerShake(e.type === 'warden' ? 12 : 4.5, 0.28);
  if (e.type === 'warden') {
    e.hp = 0;
    fx.explodeAt(e.x, e.y, 150);
    fx.ring(e.x, e.y, 30, 360, 0.85, [255, 140, 80], 6);
    fx.ring(e.x, e.y, 16, 260, 0.6, [255, 230, 200], 3);
    triggerShake(15, 0.55);
    showToast('THE WARDEN IS DOWN', 'good', 2000);
    for (const o of game.enemies) {
      if (o === e || o.dead || o.spawnT > 0) continue;
      const ddx = o.x - e.x, ddy = o.y - e.y, d = Math.hypot(ddx, ddy);
      if (d < 230) {
        const l = d || 1;
        applyDamage(o, 90, ddx / l, ddy / l, 460, { explosion: true });
      }
    }
    dropBossLoot(e.x, e.y);
  } else {
    rollDrop(e);
  }
}

function rollDrop(e) {
  const p = game.player; if (!p) return;
  const r = Math.random();
  const hpRatio = p.hp / p.maxHp;
  let type = null;
  if (r < (hpRatio < 0.55 ? 0.14 : 0.05)) type = 'medkit';
  else if (r < 0.34) type = 'ammo';
  else if (r < 0.52) type = 'shells';
  else if (r < 0.60 && p.molotovs < MAX_MOLOTOVS) type = 'molotov';
  if (type) spawnPickup(type, e.x + rnd(-10, 10), e.y + rnd(-10, 10), 18);
}

function dropBossLoot(x, y) {
  const offsets = [['medkit', -36, -12], ['ammo', 36, -14], ['shells', 28, 28], ['molotov', -30, 28]];
  for (const [type, ox, oy] of offsets) {
    const pt = findFreePoint(x + ox, y + oy, x, y, 16, game.barrels);
    spawnPickup(type, pt.x, pt.y, 28);
  }
}

/* ============================================================
   Pickups
   ============================================================ */
const PICKUP_RGB = {
  ammo: [255, 198, 90], shells: [255, 115, 80],
  medkit: [125, 240, 200], molotov: [255, 154, 61],
};

function spawnPickup(type, x, y, ttl = 20) {
  const pt = findFreePoint(x, y, BEACON.x, BEACON.y, 16, game.barrels);
  game.pickups.push({
    type, x: pt.x, y: pt.y, ttl, maxTtl: ttl,
    seed: rnd(1, 40), spawnT: 0.34,
  });
  if (game.pickups.length > 32) game.pickups.shift();
}

function spawnCache() {
  const p = game.player;
  const items = ['medkit', 'ammo', 'shells', 'molotov'];
  if (p.hp / p.maxHp < 0.55) items.push('medkit');
  const baseA = -Math.PI * 0.75;
  items.forEach((type, i) => {
    const a = baseA + (i / items.length) * TAU;
    const px = BEACON.x + Math.cos(a) * 58, py = BEACON.y + Math.sin(a) * 58;
    spawnPickup(type, px, py, 32);
  });
}

function canCollect(pk, p) {
  if (pk.type === 'medkit') return p.hp < p.maxHp - 1;
  if (pk.type === 'ammo') return p.ammo.pistol.reserve < WEAPONS.pistol.reserveMax;
  if (pk.type === 'shells') return p.ammo.shotgun.reserve < WEAPONS.shotgun.reserveMax;
  if (pk.type === 'molotov') return p.molotovs < MAX_MOLOTOVS;
  return false;
}

function collectPickup(pk) {
  const p = game.player; const def = PICKUP_DEFS[pk.type];
  let msg = def.toast, big = false;
  if (pk.type === 'ammo') {
    const am = p.ammo.pistol;
    const add = Math.min(24, WEAPONS.pistol.reserveMax - am.reserve);
    am.reserve += add; msg = `+${add} · 9MM ROUNDS`;
    audio.play('pickup');
  } else if (pk.type === 'shells') {
    const am = p.ammo.shotgun;
    const add = Math.min(6, WEAPONS.shotgun.reserveMax - am.reserve);
    am.reserve += add; msg = `+${add} · SHOTGUN SHELLS`;
    audio.play('pickup');
  } else if (pk.type === 'medkit') {
    const heal = Math.min(45, p.maxHp - p.hp);
    p.hp += heal; msg = `MEDKIT · +${Math.round(heal)} VITALS`;
    audio.play('pickupBig'); big = true;
  } else if (pk.type === 'molotov') {
    p.molotovs = Math.min(MAX_MOLOTOVS, p.molotovs + 1); msg = '+1 · MOLOTOV';
    audio.play('pickup');
  }
  showToast(msg, big ? 'good' : '', 1500);
  fx.ring(pk.x, pk.y, 6, big ? 74 : 48, 0.45, PICKUP_RGB[pk.type] || [255, 200, 110], big ? 3 : 2);
  fx.sparks(pk.x, pk.y, 0, -1, 6, PICKUP_RGB[pk.type] || [255, 200, 110], 160);
}

function updatePickups(dt) {
  const p = game.player; if (!p) return;
  for (let i = game.pickups.length - 1; i >= 0; i--) {
    const pk = game.pickups[i];
    pk.ttl -= dt;
    if (pk.spawnT > 0) pk.spawnT -= dt;
    if (pk.ttl <= 0) { game.pickups.splice(i, 1); continue; }
    if (!p.alive) continue;
    const dx = p.x - pk.x, dy = p.y - pk.y, d = Math.hypot(dx, dy);
    if (d < TUNING.pickupMagnet && d > 1) {
      const pull = 380 * dt * (1.15 - d / TUNING.pickupMagnet);
      pk.x += (dx / d) * pull; pk.y += (dy / d) * pull;
    }
    if (d < TUNING.pickupRadius && pk.spawnT <= 0 && canCollect(pk, p)) {
      collectPickup(pk);
      game.pickups.splice(i, 1);
    }
  }
}

/* ============================================================
   Explosive barrels
   ============================================================ */
function damageBarrel(b, dmg, dx, dy) {
  if (!b.alive || b.fuseT > 0) return;
  b.hp -= dmg; b.flash = 0.08;
  fx.sparks(b.x, b.y, dx, dy, 4, [255, 190, 110], 180);
  if (b.hp <= 0) {
    b.fuseT = 0.14;
    game.fuses.push({ barrel: b, t: 0.14 });
  }
}

function scorchWorld(x, y, r) {
  if (!worldCtx) return;
  const g = worldCtx.createRadialGradient(x, y, 2, x, y, r);
  g.addColorStop(0, 'rgba(5, 5, 6, 0.94)');
  g.addColorStop(0.6, 'rgba(11, 9, 9, 0.88)');
  g.addColorStop(0.86, 'rgba(28, 20, 16, 0.55)');
  g.addColorStop(1, 'rgba(20, 15, 12, 0)');
  worldCtx.save();
  worldCtx.fillStyle = g;
  worldCtx.beginPath(); worldCtx.arc(x, y, r, 0, TAU); worldCtx.fill();
  worldCtx.restore();
  game.worldDirty = true;
}

function explodeBarrel(b, dirX = 0, dirY = 0) {
  if (!b.alive) return;
  b.alive = false; b.fuseT = 0;
  fx.explodeAt(b.x, b.y, 130);
  fx.addFire(b.x, b.y, 72, 2.9, b.seed);
  triggerShake(12, 0.42);
  audio.play('slam'); audio.play('ignite');
  scorchWorld(b.x, b.y, 38);
  for (const e of game.enemies) {
    if (e.dead || e.spawnT > 0) continue;
    const dx = e.x - b.x, dy = e.y - b.y, d = Math.hypot(dx, dy);
    if (d < 185) {
      const l = d || 1, fall = clamp(1.08 - d / 190, 0.28, 1);
      applyDamage(e, 130 * fall, dx / l, dy / l, 540 * fall, { explosion: true });
    }
  }
  const p = game.player;
  if (p && p.alive) {
    const dx = p.x - b.x, dy = p.y - b.y, d = Math.hypot(dx, dy);
    if (d < 130) {
      const l = d || 1, fall = clamp(1.05 - d / 150, 0.3, 1);
      damagePlayer(24 * fall, { kx: dx / l, ky: dy / l, big: true });
    }
  }
  for (const o of game.barrels) {
    if (o === b || !o.alive || o.fuseT > 0) continue;
    if (Math.hypot(o.x - b.x, o.y - b.y) < 185) {
      o.fuseT = 0.2; game.fuses.push({ barrel: o, t: 0.2 });
    }
  }
  game.nav.timer = 0;
}

function updateFuses(dt) {
  for (let i = game.fuses.length - 1; i >= 0; i--) {
    const f = game.fuses[i];
    f.t -= dt;
    if (f.barrel.alive) f.barrel.fuseT = Math.max(0, f.t);
    if (f.t <= 0) {
      game.fuses.splice(i, 1);
      explodeBarrel(f.barrel, rnd(-1, 1), rnd(-1, 1));
    }
  }
}

/* ============================================================
   Spawning & waves
   ============================================================ */
function spawnEnemy(type) {
  const cfg = ENEMIES[type];
  const p = game.player;
  let bx = WORLD.cx, by = WORLD.cy;
  for (let attempt = 0; attempt < 16; attempt++) {
    const s = SPAWNS[(Math.random() * SPAWNS.length) | 0];
    const rawX = s.axis === 'x' ? s.x + rnd(-s.spread, s.spread) : s.x;
    const rawY = s.axis === 'y' ? s.y + rnd(-s.spread, s.spread) : s.y;
    const pt = findFreePoint(clamp(rawX, 34, WORLD.w - 34), clamp(rawY, 28, WORLD.h - 28), WORLD.cx, WORLD.cy, cfg.radius + 4, game.barrels);
    let occupied = false;
    for (const o of game.enemies) {
      if (Math.hypot(o.x - pt.x, o.y - pt.y) < o.radius + cfg.radius + 10) { occupied = true; break; }
    }
    const farFromPlayer = !p || Math.hypot(pt.x - p.x, pt.y - p.y) > 250;
    bx = pt.x; by = pt.y;
    if (!occupied && (farFromPlayer || attempt > 10)) break;
  }
  const angle = p ? Math.atan2(p.y - by, p.x - bx) : -Math.PI / 2;
  const e = {
    id: Math.random(), type, cfg, wave: game.waveIndex,
    x: bx, y: by, angle, radius: cfg.radius,
    hp: cfg.hp, maxHp: cfg.hp,
    state: 'chase', stateT: 0, windupDur: cfg.windup, recoverDur: 0.4,
    spawnT: 0.55, hitFlash: 0, knockX: 0, knockY: 0,
    walkT: rnd(0, 6), seed: rnd(1, 997), dead: false,
    cooldown: rnd(0.25, 0.8), screamCd: rnd(2.2, 4.2), chargeCd: rnd(2.4, 4.2),
    hasteT: 0, enraged: false, speedMul: 1, burnAcc: 0, ringT: 0,
    chargeDirX: 0, chargeDirY: 0, chargeHit: false, chargeSpeed: 0,
  };
  game.enemies.push(e);
  game.spawnMarks.push({ x: bx, y: by, life: 0.62, maxLife: 0.62, rot: rnd(0, TAU) });
  if (type === 'warden') {
    game.wardenSeen = true;
    showAnnounce('WARNING · BLOCK 12', 'THE WARDEN', 'BLOCK ENFORCER', 'It remembers what you did to the block.', 'danger');
    audio.play('roar');
  } else if (Math.random() < 0.3) {
    audio.play('growl');
  }
  return e;
}

function beginWave(index) {
  game.waveIndex = index;
  const def = WAVES[index];
  const groups = def.groups.map(g => ({ type: g.type, count: g.count, gap: g.gap, spawned: 0, nextAt: g.at }));
  game.wave = {
    def, groups, total: groups.reduce((n, g) => n + g.count, 0),
    spawned: 0, killed: 0, time: 0, cleared: false,
  };
  game.phase = 'combat';
  game.victoryTimer = 0;
  game.nav.timer = 0;
  audio.setIntensity(index + 1);
  audio.play('waveStart');
  const kick = index === WAVES.length - 1 ? '03:12 AM · LAST HOUR' : '02:47 AM · BLOCK 12';
  showAnnounce(kick, def.tag, def.name, def.sub, index >= 3 ? 'danger' : '');
  updateHUD();
}

function updateWavePhase(dt) {
  const p = game.player;
  if (game.phase === 'prewave') {
    game.preT -= dt;
    if (game.preT <= 0) beginWave(0);
    return;
  }
  if (game.phase === 'intermission') {
    game.interT -= dt;
    if (game.interT <= 0) beginWave(game.waveIndex + 1);
    return;
  }
  if (game.phase !== 'combat') return;
  if (game.victoryTimer > 0) {
    game.victoryTimer -= dt;
    if (game.victoryTimer <= 0) finish(true);
    return;
  }
  const w = game.wave; if (!w) return;
  w.time += dt;
  const maxAlive = w.def.maxAlive + (game.waveIndex >= 3 ? 2 : 0);
  for (const g of w.groups) {
    if (g.spawned >= g.count) continue;
    let guard = 0;
    while (g.spawned < g.count && w.time >= g.nextAt && guard < 4) {
      if (game.enemies.length >= maxAlive) { g.nextAt = w.time + 0.25; break; }
      spawnEnemy(g.type);
      g.spawned++; w.spawned++;
      g.nextAt += g.gap;
      if (g.nextAt < w.time - 0.4) g.nextAt = w.time + g.gap * 0.5;
      guard++;
    }
  }
}

function onWaveCleared() {
  const w = game.wave; if (!w || w.cleared) return;
  w.cleared = true;
  game.wavesCleared = game.waveIndex + 1;
  const p = game.player;
  if (p) p.hp = Math.min(p.maxHp, p.hp + TUNING.waveClearHeal);
  audio.play('waveClear');
  if (game.waveIndex >= WAVES.length - 1) {
    game.victoryTimer = 2.7;
    audio.play('win');
    showAnnounce('05:00 AM · FIRST LIGHT', 'DAWN', 'YOU HELD THE LINE', 'The convoy is here. Block 12 is still standing.', 'win');
    fx.ring(BEACON.x, BEACON.y, 18, 290, 1.6, [120, 240, 220], 4);
    fx.ring(BEACON.x, BEACON.y, 10, 190, 1.1, [255, 224, 170], 3);
    triggerShake(4, 0.4);
  } else {
    game.phase = 'intermission';
    game.interT = game.waveIndex === 0 ? FIRST_INTERMISSION : INTERMISSION_TIME;
    spawnCache();
    fx.ring(BEACON.x, BEACON.y, 16, 155, 0.9, [90, 230, 210], 3);
    showToast(`WAVE ${pad2(game.waveIndex + 1)} CLEARED · +${TUNING.waveClearHeal} VITALS`, 'good', 2200);
    audio.play('pickupBig');
  }
}

function checkWaveCompletion() {
  const w = game.wave, p = game.player;
  if (game.state === 'playing' && game.phase === 'combat' && w && !w.cleared &&
      game.victoryTimer <= 0 && p && p.alive && w.spawned >= w.total && game.enemies.length === 0) {
    onWaveCleared();
  }
}

/* ============================================================
   Enemy AI
   ============================================================ */
function applyKnock(e, dt) {
  if (e.knockX || e.knockY) {
    e.x += e.knockX * dt; e.y += e.knockY * dt;
    collideCircle(e, e.radius, game.barrels);
  }
}

function beginScream(e, ang) {
  const cfg = e.cfg;
  e.state = 'scream'; e.stateT = 0; e.windupDur = cfg.screamWindup; e.angle = ang; e.ringT = 0;
  e.screamCd = cfg.screamCooldown + rnd(0.5, 2.2);
  audio.play('scream');
  fx.ring(e.x, e.y, e.radius + 4, 130, 0.7, [255, 126, 165], 3);
}

function beginCharge(e, dx, dy) {
  const cfg = e.cfg;
  e.state = 'charge_windup'; e.stateT = 0; e.windupDur = cfg.chargeWindup;
  e.chargeDirX = dx; e.chargeDirY = dy; e.chargeHit = false; e.angle = Math.atan2(dy, dx);
  audio.play('roar');
  fx.ring(e.x, e.y, e.radius + 6, e.radius + 78, 0.55, [255, 120, 70], 3.5);
  triggerShake(3.5, 0.22);
  if (game.runTime - game.lastChargeToast > 2.5) {
    game.lastChargeToast = game.runTime;
    showToast('WARDEN CHARGING · SIDESTEP', 'warn', 1400);
  }
}

function wardenSlam(e, mult = 1) {
  const cfg = e.cfg, p = game.player;
  const R = cfg.slamRadius * (e.enraged ? 1.12 : 1);
  fx.ring(e.x, e.y, e.radius + 8, R * 1.06, 0.46, [255, 130, 70], 6);
  fx.ring(e.x, e.y, 8, R * 0.8, 0.32, [255, 222, 175], 3);
  fx.dust(e.x, e.y, 12, [140, 120, 100], 230);
  fx.sparks(e.x, e.y, 0, -1, 14, [255, 180, 110], 320);
  triggerShake(13, 0.42);
  audio.play('slam');
  if (p && p.alive) {
    const dx = p.x - e.x, dy = p.y - e.y, d = Math.hypot(dx, dy);
    if (d < R + p.radius * 0.5) {
      const l = d || 1, fall = clamp(1.08 - d / (R + 30), 0.45, 1);
      damagePlayer(cfg.slamDamage * mult * fall, { kx: dx / l, ky: dy / l, big: true });
    }
  }
}

function stepEnemy(e, dt, p) {
  const cfg = e.cfg;
  e.hitFlash = Math.max(0, e.hitFlash - dt);
  e.cooldown = Math.max(0, e.cooldown - dt);
  e.screamCd = Math.max(0, e.screamCd - dt);
  e.chargeCd = Math.max(0, e.chargeCd - dt);
  e.hasteT = Math.max(0, e.hasteT - dt);
  e.knockX *= Math.exp(-5.5 * dt); e.knockY *= Math.exp(-5.5 * dt);
  if (e.spawnT > 0) { e.spawnT -= dt; return; }

  const dx = p.x - e.x, dy = p.y - e.y;
  const dist = Math.hypot(dx, dy) || 1;
  const ang = Math.atan2(dy, dx);

  if (e.state === 'chase') {
    e.angle = turnToward(e.angle, ang, 8.5 * dt);
    if (p.alive) {
      if (e.type === 'warden' && e.chargeCd <= 0 && dist > 165 && dist < cfg.chargeRange &&
          hasLOS(e.x, e.y, p.x, p.y, game.barrels)) {
        beginCharge(e, dx / dist, dy / dist); return;
      }
      if (e.type === 'screamer' && e.screamCd <= 0 && dist > 105 && dist < cfg.screamRange) {
        beginScream(e, ang); return;
      }
      if (dist <= e.radius + p.radius + cfg.reach * 0.55 + 2 && e.cooldown <= 0) {
        e.state = 'windup'; e.stateT = 0; e.windupDur = cfg.windup; e.angle = ang; return;
      }
    }
    let mx = dx / dist, my = dy / dist;
    if (p.alive && !hasLOS(e.x, e.y, p.x, p.y, game.barrels)) {
      const f = game.nav.direction(e.x, e.y);
      if (f) { mx = f.x; my = f.y; }
    }
    const hasteMul = e.hasteT > 0 ? (cfg.haste || 1.32) : 1;
    const spd = cfg.speed * hasteMul * (e.speedMul || 1);
    e.x += (mx * spd + e.knockX) * dt;
    e.y += (my * spd + e.knockY) * dt;
    collideCircle(e, e.radius, game.barrels);
    e.walkT += dt * (spd / 60);
    return;
  }

  if (e.state === 'windup') {
    e.stateT += dt;
    applyKnock(e, dt);
    if (p.alive) e.angle = turnToward(e.angle, ang, 3.4 * dt);
    if (e.stateT >= e.windupDur) {
      if (p.alive) {
        const da = Math.abs(angleDelta(e.angle, ang));
        if (dist <= e.radius + p.radius + cfg.reach + 14 && da < 1.06) {
          damagePlayer(cfg.damage, { source: e });
        }
      }
      const reach = e.radius + cfg.reach + 6;
      fx.sparks(e.x + Math.cos(e.angle) * reach * 0.75, e.y + Math.sin(e.angle) * reach * 0.75, e.angle, 0, (e.type === 'brute' || e.type === 'warden') ? 5 : 2, [255, 150, 100], 170);
      e.state = 'recover'; e.stateT = 0;
      e.recoverDur = e.type === 'runner' ? 0.32 : e.type === 'brute' ? 0.62 : e.type === 'warden' ? 0.45 : 0.38;
      e.cooldown = cfg.cooldown * rnd(0.88, 1.15);
    }
    return;
  }

  if (e.state === 'recover') {
    e.stateT += dt;
    applyKnock(e, dt);
    if (e.stateT >= e.recoverDur) { e.state = 'chase'; e.stateT = 0; }
    return;
  }

  if (e.state === 'scream') {
    e.stateT += dt;
    applyKnock(e, dt);
    e.ringT -= dt;
    if (e.ringT <= 0) {
      e.ringT = 0.34;
      fx.ring(e.x, e.y, 14, 70 + (e.stateT / e.windupDur) * 120, 0.34, [255, 140, 185], 2.5);
    }
    if (e.stateT >= e.windupDur) {
      const R = cfg.screamRange * 1.15;
      fx.ring(e.x, e.y, 20, cfg.screamRange * 1.12, 0.62, [255, 160, 195], 4);
      fx.ring(e.x, e.y, 14, cfg.screamRange * 0.8, 0.46, [255, 232, 240], 2.5);
      triggerShake(4, 0.26);
      for (const o of game.enemies) {
        if (o.dead || o === e || o.spawnT > 0) continue;
        if (Math.hypot(o.x - e.x, o.y - e.y) < R) {
          o.hasteT = Math.max(o.hasteT || 0, cfg.hasteTime);
          fx.ring(o.x, o.y, 6, o.radius + 24, 0.4, [255, 90, 70], 2);
        }
      }
      e.state = 'recover'; e.stateT = 0; e.recoverDur = 0.35; e.cooldown = 0.6;
    }
    return;
  }

  if (e.state === 'charge_windup') {
    e.stateT += dt;
    e.angle = Math.atan2(e.chargeDirY, e.chargeDirX);
    applyKnock(e, dt);
    if (Math.random() < dt * 22) fx.dust(e.x + rnd(-12, 12), e.y + rnd(-12, 12), 1, [140, 120, 100], 60);
    if (e.stateT >= e.windupDur) {
      e.state = 'charge'; e.stateT = 0; e.chargeHit = false;
      e.chargeSpeed = cfg.chargeSpeed * (e.enraged ? 1.12 : 1);
    }
    return;
  }

  if (e.state === 'charge') {
    e.stateT += dt;
    e.x += e.chargeDirX * e.chargeSpeed * dt;
    e.y += e.chargeDirY * e.chargeSpeed * dt;
    const hitObstacle = collideCircle(e, e.radius, game.barrels);
    e.walkT += dt * 5;
    if (Math.random() < dt * 34) fx.dust(e.x - e.chargeDirX * e.radius, e.y - e.chargeDirY * e.radius, 1, [125, 112, 100], 36);
    if (p.alive && !e.chargeHit && dist < e.radius + p.radius + 8) {
      e.chargeHit = true;
      damagePlayer(cfg.chargeDamage, { source: e, kx: e.chargeDirX, ky: e.chargeDirY, big: true });
      fx.ring(e.x, e.y, 10, 120, 0.35, [255, 130, 80], 4);
      triggerShake(9, 0.3);
    }
    if (hitObstacle || e.stateT >= cfg.chargeTime) {
      wardenSlam(e, e.stateT >= cfg.chargeTime ? 1 : 1.15);
      e.state = 'recover'; e.stateT = 0; e.recoverDur = 0.85; e.cooldown = 0.5;
      e.chargeCd = cfg.chargeCooldown * (e.enraged ? 0.68 : 1);
    }
  }
}

function updateEnemies(dt) {
  const p = game.player; if (!p) return;
  game.nav.maybeRebuild(p.x, p.y, game.barrels, dt);
  for (const e of game.enemies) {
    if (e.dead) continue;
    stepEnemy(e, dt, p);
  }
  // soft separation so packs spread out instead of stacking
  const list = game.enemies;
  for (let i = 0; i < list.length; i++) {
    const a = list[i];
    if (a.dead || a.spawnT > 0 || a.state === 'charge' || a.state === 'charge_windup') continue;
    for (let j = i + 1; j < list.length; j++) {
      const b = list[j];
      if (b.dead || b.spawnT > 0 || b.state === 'charge' || b.state === 'charge_windup') continue;
      const dx = b.x - a.x, dy = b.y - a.y;
      const minD = a.radius + b.radius - 3;
      const d2 = dx * dx + dy * dy;
      if (d2 < minD * minD && d2 > 0.01) {
        const d = Math.sqrt(d2), pen = minD - d;
        const nx = dx / d, ny = dy / d;
        const total = a.cfg.mass + b.cfg.mass;
        const wa = (b.cfg.mass / total) * pen * 0.7, wb = (a.cfg.mass / total) * pen * 0.7;
        a.x -= nx * wa; a.y -= ny * wa;
        b.x += nx * wb; b.y += ny * wb;
      }
    }
  }
  for (const e of list) {
    if (!e.dead && e.spawnT <= 0 && e.state !== 'charge' && e.state !== 'charge_windup') {
      collideCircle(e, e.radius, game.barrels);
    }
  }
}

/* ============================================================
   Projectiles, fire & transient world objects
   ============================================================ */
function updateBullets(dt) {
  for (let i = game.bullets.length - 1; i >= 0; i--) {
    const b = game.bullets[i];
    b.px = b.x; b.py = b.y;
    const steps = Math.max(1, Math.ceil(Math.hypot(b.vx, b.vy) * dt / 18));
    const sdt = dt / steps;
    let done = false;
    for (let s = 0; s < steps && !done; s++) {
      const x0 = b.x, y0 = b.y;
      const x1 = x0 + b.vx * sdt, y1 = y0 + b.vy * sdt;
      const dx = x1 - x0, dy = y1 - y0;
      const obs = raycastWorld(x0, y0, x1, y1, game.barrels, true);
      const maxT = obs ? obs.t : 1;
      let bestT = maxT + 1e-6, bestE = null;
      for (const e of game.enemies) {
        if (e.dead || e.spawnT > 0) continue;
        const t = segCircle(x0, y0, dx, dy, e.x, e.y, e.radius + 1);
        if (t !== null && t <= maxT && t < bestT) { bestT = t; bestE = e; }
      }
      if (bestE) {
        const hx = x0 + dx * bestT, hy = y0 + dy * bestT;
        const l = Math.hypot(b.vx, b.vy) || 1, ux = b.vx / l, uy = b.vy / l;
        game.shotsHit++;
        applyDamage(bestE, b.damage, ux, uy, b.weapon === 'shotgun' ? 185 : 98, { bullet: true });
        fx.blood(hx, hy, ux, uy, b.weapon === 'shotgun' ? 3 : 6, b.weapon === 'shotgun' ? 0.8 : 1);
        fx.sparks(hx, hy, -ux, -uy, 3, [255, 180, 120], 150);
        if (game.runTime - game.lastHitSfx > 0.04) { game.lastHitSfx = game.runTime; audio.play('hit'); }
        b.x = hx; b.y = hy; b.dead = true; done = true; break;
      }
      if (obs) {
        const hx = x0 + dx * obs.t, hy = y0 + dy * obs.t;
        const l = Math.hypot(dx, dy) || 1;
        fx.sparks(hx, hy, -dx / l, -dy / l, 3, [255, 200, 140], 160);
        fx.dust(hx, hy, 1, [140, 130, 115], 20);
        b.x = hx; b.y = hy; b.dead = true; done = true;
        if (obs.kind === 'barrel') damageBarrel(obs.barrel, b.damage * (b.weapon === 'shotgun' ? 0.75 : 1), dx / l, dy / l);
        break;
      }
      b.x = x1; b.y = y1; b.life -= sdt;
      if (b.life <= 0 || b.x < WORLD.bounds.x0 || b.x > WORLD.bounds.x1 ||
          b.y < WORLD.bounds.y0 || b.y > WORLD.bounds.y1) {
        b.dead = true; done = true;
      }
    }
    if (b.dead || done) game.bullets.splice(i, 1);
  }
}

function updateThrows(dt) {
  for (let i = game.throws.length - 1; i >= 0; i--) {
    const th = game.throws[i];
    th.t += dt;
    if (th.t >= th.dur) {
      game.throws.splice(i, 1);
      fx.addFire(th.x1, th.y1, TUNING.fireRadius, TUNING.fireLife, rnd(1, 10));
      fx.ring(th.x1, th.y1, 14, TUNING.fireRadius * 1.75, 0.5, [255, 156, 80], 4);
      fx.sparks(th.x1, th.y1, 0, -1, 12, [255, 190, 100], 300);
      fx.smoke(th.x1, th.y1, 5, 1.1, [46, 40, 38]);
      triggerShake(5, 0.24);
      audio.play('ignite');
      game.nav.timer = 0;
    }
  }
}

function updateFiresDamage(dt) {
  if (!fx.fires.length) return;
  for (const f of fx.fires) {
    if (f.life <= 0.12) continue;
    for (const e of game.enemies) {
      if (e.dead || e.spawnT > 0) continue;
      const dx = e.x - f.x, dy = e.y - f.y;
      const rr = f.r + e.radius * 0.25;
      if (dx * dx + dy * dy > rr * rr) continue;
      const rate = TUNING.fireDps * (e.type === 'warden' ? 0.8 : 1);
      e.burnAcc = (e.burnAcc || 0) + rate * dt;
      if (e.burnAcc >= 1) {
        const dmg = Math.floor(e.burnAcc);
        e.burnAcc -= dmg;
        const l = Math.hypot(dx, dy) || 1;
        applyDamage(e, dmg, dx / l, dy / l, 0, { fire: true });
        if (!e.dead && Math.random() < 0.5) fx.ember(e.x, e.y, 0.7);
      }
    }
  }
}

function updateSpawnMarks(dt) {
  for (let i = game.spawnMarks.length - 1; i >= 0; i--) {
    const sm = game.spawnMarks[i];
    sm.life -= dt;
    if (sm.life <= 0) game.spawnMarks.splice(i, 1);
  }
}

/* ============================================================
   Per-frame gameplay update
   ============================================================ */
function updatePlayer(dt) {
  const p = game.player; if (!p || !p.alive) return;
  p.fireCd = Math.max(0, p.fireCd - dt);
  p.throwCd = Math.max(0, p.throwCd - dt);
  p.meleeCd = Math.max(0, p.meleeCd - dt);
  p.dashCd = Math.max(0, p.dashCd - dt);
  p.dashIFrames = Math.max(0, p.dashIFrames - dt);
  p.iFrames = Math.max(0, p.iFrames - dt);
  p.muzzleT = Math.max(0, p.muzzleT - dt);
  p.meleeT = Math.max(0, p.meleeT - dt);
  p.recoil = Math.max(0, p.recoil - dt * 7.5);
  p.staminaDelay = Math.max(0, p.staminaDelay - dt);
  if (p.reloadT > 0) {
    p.reloadT -= dt;
    if (p.reloadT <= 0) finishReload();
  }
  const inp = readMoveInput();
  const aim = sticks.aim;
  if (isTouch) {
    if (aim.active && aim.mag > 0.22) {
      p.angle = Math.atan2(aim.ny, aim.nx);
      assistAim(p);
    } else if (inp.len > 0.2) {
      p.angle = turnToward(p.angle, Math.atan2(inp.y, inp.x), 6.5 * dt);
    }
  } else if (mouse.seen) {
    const mw = screenToWorld(mouse.x, mouse.y);
    p.angle = Math.atan2(mw.y - p.y, mw.x - p.x);
  } else if (inp.len > 0.2) {
    p.angle = Math.atan2(inp.y, inp.x);
  }

  const moving = inp.len > 0.12;
  const wantSprint = !isTouch && moving && (keys.has('ShiftLeft') || keys.has('ShiftRight'));
  let sprinting = false;
  if (p.dashT > 0) {
    p.dashT -= dt;
    const sp = TUNING.dashSpeed;
    p.x += Math.cos(p.dashDir) * sp * dt;
    p.y += Math.sin(p.dashDir) * sp * dt;
    collideCircle(p, p.radius, game.barrels);
    p.speedNorm = 1; p.moveT += dt * 1.8;
    if (Math.random() < dt * 70) {
      fx.dust(p.x - Math.cos(p.dashDir) * 8 + rnd(-6, 6), p.y - Math.sin(p.dashDir) * 8 + rnd(-6, 6), 1, [110, 150, 150], 40);
    }
  } else {
    let speed = TUNING.playerSpeed;
    if (wantSprint && p.stamina > 0) {
      speed *= TUNING.playerSprint;
      p.stamina = Math.max(0, p.stamina - TUNING.sprintDrain * dt);
      p.staminaDelay = 0.55;
      sprinting = true;
    }
    p.x += (inp.x * speed + p.knockX) * dt;
    p.y += (inp.y * speed + p.knockY) * dt;
    collideCircle(p, p.radius, game.barrels);
    if (moving) p.moveT += dt * (sprinting ? 1.35 : 1);
    const targetNorm = moving ? (sprinting ? 1 : 0.72) : 0;
    p.speedNorm += (targetNorm - p.speedNorm) * Math.min(1, dt * 10);
  }
  if (!sprinting && p.dashT <= 0 && p.staminaDelay <= 0 && p.stamina < p.maxStamina) {
    p.stamina = Math.min(p.maxStamina, p.stamina + TUNING.staminaRegen * dt);
  }
  p.knockX *= Math.exp(-8 * dt); p.knockY *= Math.exp(-8 * dt);

  const wantFire = (mouse.down && !isTouch) || (aim.active && aim.mag > 0.25);
  if (wantFire && game.state === 'playing') tryFire();
}

function updateCamera(dt) {
  const z = computeZoom();
  view.zoom = z;
  const p = game.player; if (!p) return;
  let tx = p.x, ty = p.y;
  if (!isTouch && mouse.seen && p.alive) {
    const m = screenToWorld(mouse.x, mouse.y);
    tx += (m.x - p.x) * 0.13; ty += (m.y - p.y) * 0.13;
  }
  const hw = view.w / (2 * z), hh = view.h / (2 * z);
  const wide = hw * 2 >= WORLD.w, tall = hh * 2 >= WORLD.h;
  tx = wide ? WORLD.w / 2 : clamp(tx, hw, WORLD.w - hw);
  ty = tall ? WORLD.h / 2 : clamp(ty, hh, WORLD.h - hh);
  const k = 1 - Math.exp(-6.5 * dt);
  game.camera.x = lerp(game.camera.x, tx, k);
  game.camera.y = lerp(game.camera.y, ty, k);
  game.camera.x = wide ? WORLD.w / 2 : clamp(game.camera.x, hw, WORLD.w - hw);
  game.camera.y = tall ? WORLD.h / 2 : clamp(game.camera.y, hh, WORLD.h - hh);
}

function update(dt) {
  game.runTime += dt;
  updatePlayer(dt);
  updateWavePhase(dt);
  if (game.state !== 'playing') return;
  updateEnemies(dt);
  updateBullets(dt);
  updateThrows(dt);
  updatePickups(dt);
  updateFiresDamage(dt);
  fx.update(dt);
  updateSpawnMarks(dt);
  updateFuses(dt);
  if (game.enemies.some(e => e.dead)) game.enemies = game.enemies.filter(e => !e.dead);
  if (game.state !== 'playing') return;
  checkWaveCompletion();
  updateCamera(dt);
  game.shake.t = Math.max(0, game.shake.t - dt);
}

function updateDying(dt) {
  game.deathTimer -= dt;
  fx.update(dt * 0.45);
  updateSpawnMarks(dt * 0.45);
  updateFuses(dt * 0.45);
  updateCamera(dt);
  game.shake.t = Math.max(0, game.shake.t - dt);
  if (game.deathTimer <= 0) finish(false);
}

/* ============================================================
   End of run
   ============================================================ */
function finish(win) {
  if (game.state === 'over') return;
  game.state = 'over';
  mouse.down = false; keys.clear(); resetSticks();
  document.body.classList.remove('is-playing', 'touch');
  el.announce.className = 'announce';
  el.hud.classList.add('is-hidden');
  el.fxHit.classList.remove('active', 'low');
  clearTimeout(hitFlashTimer);
  audio.stopMusic(win ? 1.0 : 0.45);
  audio.play(win ? 'win' : 'lose');

  const kills = game.kills, time = game.runTime, waves = game.wavesCleared;
  const acc = game.shotsFired ? Math.round((game.shotsHit / game.shotsFired) * 100) : 0;
  let rank;
  if (win) rank = (acc >= 38 && kills >= 110) ? 'S' : (acc >= 27 || kills >= 100) ? 'A' : 'B';
  else rank = waves >= 4 ? 'C' : waves >= 2 ? 'D' : 'E';

  const mins = 2 * 60 + 47 + Math.min(133, time * 0.72);
  const hh = Math.floor(mins / 60) % 24, mm = Math.floor(mins % 60);
  const ap = hh >= 12 ? 'PM' : 'AM', h12 = ((hh + 11) % 12) + 1;
  const clock = `${pad2(h12)}:${pad2(mm)} ${ap}`;

  el.endModal.className = `modal end-modal glass-dark ${win ? 'win' : 'lose'}`;
  el.endKicker.textContent = win ? 'DAWN · 05:00 AM' : 'SIGNAL LOST';
  el.endTitle.textContent = win ? 'YOU HELD' : 'YOU FELL';
  el.endSub.textContent = win
    ? 'The convoy rolls through Block 12 at first light.'
    : `Block 12 went quiet at ${clock}.`;
  el.endRank.textContent = rank;
  el.statWaves.textContent = `${waves} / ${WAVES.length}`;
  el.statKills.textContent = String(kills);
  el.statAcc.textContent = `${acc}%`;
  el.statTime.textContent = fmtTime(time);
  if (win) {
    el.endNote.innerHTML = `<b>Mara Voss</b> held the intersection until dawn. ${kills} afflicted dropped${acc >= 40 ? ' — and barely a wasted round.' : '.'}`;
  } else {
    const tips = [
      'They were faster than they looked. Keep moving — standing still is how the block falls.',
      'Use the beacon supplies between waves. A molotov in a chokepoint buys ten seconds.',
      'Melee builds breathing room when the mag runs dry. Strike, then reposition.',
      'Dash through the big ones, not away from them. The Warden only stops when he hits something.',
      'You were one push from dawn. The convoy was almost here.',
    ];
    el.endNote.innerHTML = tips[Math.min(waves, tips.length - 1)];
  }
  saveBest(win, waves, kills, time);
  updateBestUI();
  el.endScreen.classList.remove('is-hidden');
}

/* ============================================================
   HUD
   ============================================================ */
let pipsEls = [];
let magSig = '', magEls = [];
const touchBtns = {
  molotov: document.querySelector('.tbtn[data-touch="molotov"]'),
  reload: document.querySelector('.tbtn[data-touch="reload"]'),
  dash: document.querySelector('.tbtn[data-touch="dash"]'),
};

function initHudPips() {
  el.wavePips.innerHTML = '';
  pipsEls = [];
  for (let i = 0; i < WAVES.length; i++) {
    const s = document.createElement('span');
    el.wavePips.appendChild(s);
    pipsEls.push(s);
  }
}

function updateHUD() {
  const p = game.player; if (!p) return;
  const hp = Math.max(0, Math.ceil(p.hp));
  setText(el.hpNum, String(hp));
  el.hpFill.style.width = `${clamp(p.hp / p.maxHp, 0, 1) * 100}%`;
  el.hudStatus.classList.toggle('low', p.hp / p.maxHp < 0.32);
  el.staminaFill.style.width = `${clamp(p.stamina / p.maxStamina, 0, 1) * 100}%`;

  const def = (game.wave && game.wave.def) || WAVES[Math.min(game.waveIndex, WAVES.length - 1)];
  setText(el.waveLabel, `WAVE ${pad2(game.waveIndex + 1)} / ${pad2(WAVES.length)}`);
  setText(el.waveName, def.name);
  const remain = Math.max(0, DAWN_TIME - game.runTime);
  setText(el.waveClock, game.victoryTimer > 0 ? '00:00 TO DAWN' : `${fmtTime(remain)} TO DAWN`);
  const alive = game.enemies.length;
  setText(el.hostileCount, `${alive} HOSTILE${alive === 1 ? '' : 'S'}`);
  setText(el.killCount, `${game.kills} KILL${game.kills === 1 ? '' : 'S'}`);
  const prog = game.wave ? clamp(game.wave.killed / Math.max(1, game.wave.total), 0, 1) : 0;
  el.waveProg.style.width = `${prog * 100}%`;
  for (let i = 0; i < pipsEls.length; i++) {
    const cls = i < game.wavesCleared ? 'done' : i === game.waveIndex ? 'current' : '';
    if (pipsEls[i].className !== cls) pipsEls[i].className = cls;
  }

  const W = WEAPONS[p.weapon], am = p.ammo[p.weapon];
  setText(el.weaponName, W.name);
  setText(el.ammoMag, String(am.mag));
  setText(el.ammoReserve, String(am.reserve));
  const reloading = p.reloadT > 0;
  el.weaponHud.classList.toggle('empty', am.mag === 0);
  el.weaponHud.classList.toggle('reloading', reloading);
  el.weaponHud.classList.toggle('out', am.mag === 0 && am.reserve === 0);
  const sig = `${p.weapon}:${W.mag}`;
  if (sig !== magSig) {
    magSig = sig; magEls = [];
    el.magPips.innerHTML = '';
    for (let i = 0; i < W.mag; i++) {
      const s = document.createElement('span');
      el.magPips.appendChild(s); magEls.push(s);
    }
  }
  for (let i = 0; i < magEls.length; i++) {
    const cls = i >= am.mag ? 'spent' : '';
    if (magEls[i].className !== cls) magEls[i].className = cls;
  }
  setText(el.reloadHint, reloading ? 'RELOADING' : am.mag === 0
    ? (am.reserve > 0 ? '[R] RELOAD' : 'NO AMMO · SWAP') : '[R] RELOAD');
  el.reloadFill.style.width = reloading && p.reloadDur > 0
    ? `${clamp(1 - p.reloadT / p.reloadDur, 0, 1) * 100}%` : '0%';

  el.dashCool.style.height = `${clamp(p.dashCd / TUNING.dashCooldown, 0, 1) * 100}%`;
  el.actDash.classList.toggle('dim', p.dashCd > 0 || p.stamina < TUNING.dashCost);
  el.actMolotov.classList.toggle('dim', p.molotovs <= 0);
  setText(el.actMolotovCount, `×${p.molotovs}`);
  el.actMelee.classList.toggle('dim', p.stamina < TUNING.meleeCost || p.meleeCd > 0);
  setText(el.touchMolotovCount, String(p.molotovs));
  if (touchBtns.molotov) touchBtns.molotov.disabled = p.molotovs <= 0 || p.throwCd > 0;
  if (touchBtns.reload) touchBtns.reload.disabled = reloading || am.mag >= W.mag || am.reserve <= 0;
  if (touchBtns.dash) touchBtns.dash.disabled = p.dashCd > 0 || p.stamina < TUNING.dashCost;

  const warden = game.enemies.find(e => e.type === 'warden' && !e.dead);
  el.bossBar.classList.toggle('is-hidden', !warden);
  if (warden) {
    el.bossFill.style.width = `${clamp(warden.hp / warden.maxHp, 0, 1) * 100}%`;
    setText(el.bossName, warden.enraged ? 'THE WARDEN · ENRAGED' : 'THE WARDEN');
  }

  const inter = game.phase === 'intermission';
  el.intermission.classList.toggle('is-hidden', !inter);
  if (inter) {
    const s = Math.max(0, Math.ceil(game.interT));
    setText(el.interTimer, `${Math.floor(s / 60)}:${pad2(s % 60)}`);
    setText(el.interText, game.waveIndex >= 3 ? 'STEADY YOURSELF' : 'CATCH YOUR BREATH');
  }
  el.fxHit.classList.toggle('low', game.state === 'playing' && p.alive && p.hp / p.maxHp < 0.3);
}

/* ============================================================
   Rendering
   ============================================================ */
function lightAllowed(l) {
  if (l.type !== 'fire') return true;
  for (const b of game.barrels) {
    if (b.alive && Math.hypot(b.x - l.x, b.y - l.y) < 36) return true;
  }
  return false;
}

function lightFlicker(l, t) {
  if (l.type === 'lamp' && l.dead) {
    const v = Math.sin(t * 23 + l.seed) * Math.sin(t * 7.3 + l.seed * 2.1) - 0.55;
    return Math.max(0, v * 2.6);
  }
  if (l.type === 'fire') return 0.84 + 0.16 * Math.sin(t * 10 + l.seed * 3) * Math.sin(t * 3.3 + l.seed);
  return clamp(0.84 + 0.11 * Math.sin(t * (4.2 + l.seed * 0.35) + l.seed * 3) + 0.05 * Math.sin(t * 16 + l.seed * 5), 0, 1.1);
}

function drawSpawnMarks(ctx, t) {
  for (const sm of game.spawnMarks) {
    const k = clamp(sm.life / sm.maxLife, 0, 1);
    const r = 15 + (1 - k) * 32;
    ctx.save();
    ctx.translate(sm.x, sm.y);
    ctx.rotate(sm.rot + (1 - k) * 1.3);
    ctx.strokeStyle = `rgba(255, 78, 62, ${0.2 + 0.62 * k})`;
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 5]);
    ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = `rgba(255, 120, 86, ${0.25 + 0.5 * k})`;
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2;
      ctx.moveTo(Math.cos(a) * (r - 5), Math.sin(a) * (r - 5));
      ctx.lineTo(Math.cos(a) * (r + 4), Math.sin(a) * (r + 4));
    }
    ctx.stroke();
    ctx.fillStyle = `rgba(255, 70, 55, ${0.22 * k})`;
    ctx.beginPath(); ctx.arc(0, 0, r * 0.48, 0, TAU); ctx.fill();
    ctx.restore();
  }
}

function drawDarkness(camX, camY, z, originX, originY, t, menu) {
  const lw = view.lw, lh = view.lh, w = view.w, h = view.h;
  lctx.setTransform(1, 0, 0, 1, 0, 0);
  lctx.globalCompositeOperation = 'source-over';
  lctx.clearRect(0, 0, lw, lh);
  const dark = menu ? 0.7 : (game.state === 'dying' ? 0.82 : 0.73);
  lctx.fillStyle = `rgba(3, 6, 14, ${dark})`;
  lctx.fillRect(0, 0, lw, lh);
  lctx.setTransform(lw / w, 0, 0, lh / h, 0, 0);
  lctx.globalCompositeOperation = 'destination-out';

  const carve = (wx, wy, wr, alpha, soft = 0.55) => {
    if (alpha <= 0.015) return;
    const sx = wx * z + originX, sy = wy * z + originY, r = wr * z;
    if (sx + r < 0 || sx - r > w || sy + r < 0 || sy - r > h) return;
    const g = lctx.createRadialGradient(sx, sy, r * 0.04, sx, sy, r);
    g.addColorStop(0, `rgba(0,0,0,${clamp(alpha, 0, 1)})`);
    g.addColorStop(soft, `rgba(0,0,0,${clamp(alpha, 0, 1) * 0.6})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    lctx.fillStyle = g;
    lctx.beginPath(); lctx.arc(sx, sy, r, 0, TAU); lctx.fill();
  };

  // static mood lights
  for (const l of LIGHTS) {
    if (!lightAllowed(l)) continue;
    const f = clamp(lightFlicker(l, t), 0, 1);
    if (f > 0.03) carve(l.x, l.y, l.r * 1.16, 0.84 * f);
  }
  // beacon pulse
  const beaconPulse = 0.78 + 0.22 * Math.sin(t * 2.5);
  carve(BEACON.x, BEACON.y, 200, 0.85 * beaconPulse);
  // burning barrels
  for (const b of game.barrels) {
    if (!b.alive) continue;
    const f = 0.86 + 0.14 * Math.sin(t * 10 + b.seed);
    carve(b.x, b.y, 185, 0.85 * f);
  }
  if (game.fires) {
    for (const f of fx.fires) {
      const fade = f.life < 0.7 ? clamp(f.life / 0.7, 0, 1) : 1;
      carve(f.x, f.y, f.r * 3.05, 0.95 * fade);
    }
  }

  if (!menu) {
    const p = game.player;
    for (const pk of game.pickups) carve(pk.x, pk.y, 66, 0.56);
    for (const sm of game.spawnMarks) {
      const k = clamp(sm.life / sm.maxLife, 0, 1);
      carve(sm.x, sm.y, 64, 0.5 * k);
    }
    for (const e of game.enemies) {
      if (e.dead || e.spawnT > 0) continue;
      carve(e.x, e.y, e.radius * 2.6 + 18, e.state === 'windup' ? 0.4 : 0.3);
    }
    if (p && p.alive) {
      carve(p.x, p.y, 318, 0.96);
      carve(p.x, p.y, 120, 0.4);
      if (p.muzzleT > 0) {
        const k = clamp(p.muzzleT / p.muzzleLife, 0, 1);
        const W = WEAPONS[p.weapon];
        carve(p.x + Math.cos(p.angle) * (W.muzzle + 20), p.y + Math.sin(p.angle) * (W.muzzle + 20), 280 * k + 40, 0.96 * k);
      }
    }
    for (const th of game.throws) {
      const mp = molotovPos(th);
      carve(mp.x, mp.y - mp.z * 0.58, 130, 0.8);
    }
  } else {
    carve(camX, camY + 40, 420, 0.3);
  }

  lctx.setTransform(1, 0, 0, 1, 0, 0);
  lctx.globalCompositeOperation = 'source-over';
  ctx.globalCompositeOperation = 'source-over';
  ctx.globalAlpha = 1;
  ctx.drawImage(lightCanvas, 0, 0, w, h);
}

function drawWorldGlow(ctxWorld, t, menu) {
  const c = ctxWorld;
  c.save();
  c.globalCompositeOperation = 'lighter';
  // coloured mood lights
  for (const l of LIGHTS) {
    if (!lightAllowed(l)) continue;
    const f = clamp(lightFlicker(l, t), 0, 1.1);
    if (f <= 0.03) continue;
    const R = l.r * (l.type === 'lamp' ? 0.98 : 0.9);
    const a = (l.type === 'fire' ? 0.125 : l.type === 'lamp' ? 0.1 : 0.11) * f;
    const g = c.createRadialGradient(l.x, l.y, 2, l.x, l.y, R);
    g.addColorStop(0, rgba(l.color, a)); g.addColorStop(0.45, rgba(l.color, a * 0.42)); g.addColorStop(1, rgba(l.color, 0));
    c.fillStyle = g; c.beginPath(); c.arc(l.x, l.y, R, 0, TAU); c.fill();
  }
  // beacon teal halo
  {
    const bp = 0.78 + 0.22 * Math.sin(t * 2.5);
    const g = c.createRadialGradient(BEACON.x, BEACON.y, 4, BEACON.x, BEACON.y, 170);
    g.addColorStop(0, `rgba(94, 255, 222, ${0.24 * bp})`);
    g.addColorStop(0.45, `rgba(71, 215, 193, ${0.1 * bp})`);
    g.addColorStop(1, 'rgba(71, 215, 193, 0)');
    c.fillStyle = g; c.beginPath(); c.arc(BEACON.x, BEACON.y, 170, 0, TAU); c.fill();
  }
  // spawn markers glow
  for (const sm of game.spawnMarks) {
    const k = clamp(sm.life / sm.maxLife, 0, 1);
    const g = c.createRadialGradient(sm.x, sm.y, 2, sm.x, sm.y, 70);
    g.addColorStop(0, `rgba(255, 84, 64, ${0.32 * k})`);
    g.addColorStop(1, 'rgba(255, 60, 40, 0)');
    c.fillStyle = g; c.beginPath(); c.arc(sm.x, sm.y, 70, 0, TAU); c.fill();
  }
  fx.drawBarrelGlow(c, t, game.barrels);
  fx.drawFireGlow(c, t);
  if (!menu) {
    // pickup halos
    for (const pk of game.pickups) {
      const col = PICKUP_RGB[pk.type] || [255, 200, 110];
      const pulse = 0.5 + 0.5 * Math.sin(t * 4.6 + pk.seed * 2.1);
      const g = c.createRadialGradient(pk.x, pk.y, 1, pk.x, pk.y, 44);
      g.addColorStop(0, rgba(col, 0.2 + pulse * 0.08)); g.addColorStop(1, rgba(col, 0));
      c.fillStyle = g; c.beginPath(); c.arc(pk.x, pk.y, 44, 0, TAU); c.fill();
    }
    fx.drawGlow(c, t);
    // thrown molotov halo
    for (const th of game.throws) {
      const mp = molotovPos(th), gx = mp.x, gy = mp.y - mp.z * 0.58;
      const g = c.createRadialGradient(gx, gy, 2, gx, gy, 64);
      g.addColorStop(0, 'rgba(255, 170, 80, 0.45)'); g.addColorStop(1, 'rgba(255, 100, 30, 0)');
      c.fillStyle = g; c.beginPath(); c.arc(gx, gy, 64, 0, TAU); c.fill();
    }
    // bullet tracers
    c.lineCap = 'round';
    for (const b of game.bullets) {
      const tail = b.weapon === 'shotgun' ? 0.011 : 0.014;
      c.strokeStyle = 'rgba(255, 216, 154, 0.86)';
      c.lineWidth = b.weapon === 'shotgun' ? 1.7 : 2.2;
      c.beginPath(); c.moveTo(b.x - b.vx * tail, b.y - b.vy * tail); c.lineTo(b.x, b.y); c.stroke();
      c.fillStyle = 'rgba(255, 244, 214, 0.92)';
      c.beginPath(); c.arc(b.x, b.y, b.weapon === 'shotgun' ? 1.6 : 2.2, 0, TAU); c.fill();
    }
    // enemy eye glows
    for (const e of game.enemies) {
      if (!e.dead) drawEnemyGlow(c, e, t);
    }
    const p = game.player;
    if (p && p.alive) {
      // soft warm pool around the survivor
      const hg = c.createRadialGradient(p.x, p.y, 4, p.x, p.y, 74);
      hg.addColorStop(0, 'rgba(255, 190, 110, 0.07)'); hg.addColorStop(1, 'rgba(255, 160, 80, 0)');
      c.fillStyle = hg; c.beginPath(); c.arc(p.x, p.y, 74, 0, TAU); c.fill();
      if (p.muzzleT > 0) {
        const k = clamp(p.muzzleT / p.muzzleLife, 0, 1);
        const W = WEAPONS[p.weapon];
        const mx = p.x + Math.cos(p.angle) * (W.muzzle + 14);
        const my = p.y + Math.sin(p.angle) * (W.muzzle + 14);
        const R = 120 * k + 34;
        const g = c.createRadialGradient(mx, my, 2, mx, my, R);
        g.addColorStop(0, `rgba(255, 240, 205, ${0.56 * k})`);
        g.addColorStop(0.4, `rgba(255, 170, 80, ${0.3 * k})`);
        g.addColorStop(1, 'rgba(255, 120, 40, 0)');
        c.fillStyle = g; c.beginPath(); c.arc(mx, my, R, 0, TAU); c.fill();
      }
    }
  } else {
    fx.drawGlow(c, t);
  }
  c.restore();
}

function drawReticle(c, t) {
  if (game.state !== 'playing' || isTouch || !mouse.seen) return;
  const p = game.player; if (!p || !p.alive) return;
  const W = WEAPONS[p.weapon];
  const spread = 9 + (W.id === 'shotgun' ? 7 : 0) + p.recoil * 5;
  c.save();
  c.translate(mouse.x, mouse.y);
  c.strokeStyle = 'rgba(255, 198, 128, 0.92)';
  c.lineWidth = 1.6;
  c.beginPath(); c.arc(0, 0, spread, 0, TAU); c.stroke();
  c.strokeStyle = 'rgba(255, 244, 226, 0.86)';
  c.lineWidth = 1.4;
  c.beginPath();
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2;
    c.moveTo(Math.cos(a) * (spread + 3), Math.sin(a) * (spread + 3));
    c.lineTo(Math.cos(a) * (spread + 9), Math.sin(a) * (spread + 9));
  }
  c.stroke();
  c.fillStyle = 'rgba(255, 214, 150, 0.95)';
  c.beginPath(); c.arc(0, 0, 1.8, 0, TAU); c.fill();
  c.restore();
}

function render() {
  if (!worldCanvas) return;
  const w = view.w, h = view.h, dpr = view.dpr, t = game.time;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#05080d';
  ctx.fillRect(0, 0, w, h);

  const menu = game.state === 'menu';
  view.zoom = computeZoom();
  const z = view.zoom * (menu ? 1.12 : 1);

  let camX, camY;
  if (menu) {
    camX = WORLD.cx + Math.cos(t * 0.055) * 96;
    camY = WORLD.cy + 24 + Math.sin(t * 0.044) * 58;
  } else {
    camX = game.camera.x; camY = game.camera.y;
  }
  let ox = 0, oy = 0;
  if (!menu && game.shake.t > 0) {
    const k = clamp(game.shake.t / (game.shake.dur || 1), 0, 1);
    const m = game.shake.mag * k * k;
    ox = rnd(-1, 1) * m; oy = rnd(-1, 1) * m;
  }
  const originX = w / 2 - camX * z + ox;
  const originY = h / 2 - camY * z + oy;
  const setWorld = () => ctx.setTransform(dpr * z, 0, 0, dpr * z, dpr * originX, dpr * originY);

  // pre-rendered block
  setWorld();
  const vx0 = Math.max(0, camX - w / (2 * z) - 6), vy0 = Math.max(0, camY - h / (2 * z) - 6);
  const vx1 = Math.min(WORLD.w, camX + w / (2 * z) + 6), vy1 = Math.min(WORLD.h, camY + h / (2 * z) + 6);
  if (vx1 > vx0 && vy1 > vy0) {
    ctx.drawImage(worldCanvas, vx0, vy0, vx1 - vx0, vy1 - vy0, vx0, vy0, vx1 - vx0, vy1 - vy0);
  }

  if (menu) {
    drawSpawnMarks(ctx, t);
    fx.drawBarrels(ctx, t, game.barrels);
    drawBeacon(ctx, t, 0.95);
    fx.drawParticles(ctx);
  } else {
    drawSpawnMarks(ctx, t);
    fx.drawBarrels(ctx, t, game.barrels);
    fx.drawFires(ctx, t);
    for (const c of game.corpses) drawCorpse(ctx, c, t);
    drawBeacon(ctx, t, game.phase === 'intermission' ? 0.95 : 0.72);
    for (const pk of game.pickups) drawPickup(ctx, pk, t);
    const p = game.player;
    for (const e of game.enemies) if (!e.dead) drawEnemy(ctx, e, t);
    if (p && p.alive) drawPlayer(ctx, p, t);
    for (const th of game.throws) drawMolotov(ctx, th, t);
    fx.drawParticles(ctx);
    for (const pk of game.pickups) drawPickupLabel(ctx, pk, t, game);
  }

  // night darkness with carved light pools
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  drawDarkness(camX, camY, z, originX, originY, t, menu);

  // additive layer above the darkness
  setWorld();
  drawWorldGlow(ctx, t, menu);

  // screen-space reticle
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.globalCompositeOperation = 'source-over';
  ctx.globalAlpha = 1;
  if (!menu) drawReticle(ctx, t);
}

/* ============================================================
   Input bindings: touch sticks, buttons, mouse & keyboard
   ============================================================ */
function bindStick(zone, base, knob, st) {
  const update = (e) => {
    const dx = e.clientX - st.ox, dy = e.clientY - st.oy;
    const len = Math.hypot(dx, dy), max = 44;
    let lx = dx, ly = dy;
    if (len > max) { lx = dx / len * max; ly = dy / len * max; }
    knob.style.transform = `translate(${lx}px, ${ly}px)`;
    let nx = dx / max, ny = dy / max;
    const nl = Math.hypot(nx, ny);
    if (nl > 1) { nx /= nl; ny /= nl; }
    st.nx = nx; st.ny = ny; st.mag = clamp(nl, 0, 1);
  };
  const reset = () => {
    st.active = false; st.id = null; st.nx = 0; st.ny = 0; st.mag = 0;
    zone.classList.remove('active');
    knob.style.transform = 'translate(0px, 0px)';
    base.style.left = ''; base.style.top = ''; base.style.bottom = ''; base.style.transform = '';
  };
  st.reset = reset;
  zone.addEventListener('pointerdown', (e) => {
    if (st.active) return;
    e.preventDefault();
    markTouch();
    const zr = zone.getBoundingClientRect();
    const bx = clamp(e.clientX - zr.left, 62, Math.max(62, zr.width - 62));
    const by = clamp(e.clientY - zr.top, 58, Math.max(58, zr.height - 26));
    base.style.left = `${bx}px`; base.style.top = `${by}px`;
    base.style.bottom = 'auto'; base.style.transform = 'translate(-50%, -50%)';
    st.active = true; st.id = e.pointerId;
    st.ox = zr.left + bx; st.oy = zr.top + by;
    zone.classList.add('active');
    try { zone.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    update(e);
  });
  zone.addEventListener('pointermove', (e) => {
    if (!st.active || e.pointerId !== st.id) return;
    e.preventDefault();
    update(e);
  });
  const end = (e) => { if (st.active && e.pointerId === st.id) reset(); };
  zone.addEventListener('pointerup', end);
  zone.addEventListener('pointercancel', end);
  zone.addEventListener('lostpointercapture', end);
  zone.addEventListener('contextmenu', (e) => e.preventDefault());
}

function resetSticks() {
  if (sticks.move.reset) sticks.move.reset();
  if (sticks.aim.reset) sticks.aim.reset();
}

function touchAction(kind) {
  if (game.state !== 'playing') return;
  if (kind === 'dash') tryDash();
  else if (kind === 'molotov') tryMolotov();
  else if (kind === 'melee') tryMelee();
  else if (kind === 'reload') tryReload();
  else if (kind === 'swap') switchWeapon(game.player.weapon === 'pistol' ? 'shotgun' : 'pistol');
}

function bindTouch() {
  bindStick($('zone-move'), $('base-move'), $('knob-move'), sticks.move);
  bindStick($('zone-aim'), $('base-aim'), $('knob-aim'), sticks.aim);
  document.querySelectorAll('.tbtn').forEach((btn) => {
    const kind = btn.dataset.touch;
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault(); e.stopPropagation();
      btn.classList.add('pressed');
      markTouch();
      touchAction(kind);
      try { btn.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    });
    const up = (e) => { e.stopPropagation(); btn.classList.remove('pressed'); };
    btn.addEventListener('pointerup', up);
    btn.addEventListener('pointercancel', up);
    btn.addEventListener('pointerleave', () => btn.classList.remove('pressed'));
    btn.addEventListener('contextmenu', (e) => e.preventDefault());
  });
  window.addEventListener('touchstart', () => {
    if (!isTouch) {
      isTouch = true;
      if (game.state === 'playing') document.body.classList.add('touch');
    }
  }, { passive: true, once: true });
}

function bindEvents() {
  window.addEventListener('resize', resize);
  window.addEventListener('orientationchange', () => setTimeout(resize, 60));

  // mouse
  canvas.addEventListener('mousemove', (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    mouse.seen = true;
  });
  canvas.addEventListener('mousedown', (e) => {
    if (game.state !== 'playing') return;
    audio.resume();
    if (e.button === 0) {
      if (!isTouch) mouse.down = true;
    } else if (e.button === 2) {
      tryMelee();
    }
    e.preventDefault();
  });
  window.addEventListener('mouseup', (e) => { if (e.button === 0) mouse.down = false; });
  document.addEventListener('contextmenu', (e) => {
    if (game.state === 'playing' || e.target === canvas) e.preventDefault();
  });

  // keyboard
  window.addEventListener('keydown', (e) => {
    const onButton = e.target && e.target.tagName === 'BUTTON';
    if (e.code === 'KeyM' && !e.repeat) { toggleMute(); return; }
    if (game.state === 'menu' && (e.code === 'Enter' || e.code === 'Space') && !onButton) {
      e.preventDefault(); startGame(); return;
    }
    if (game.state === 'over' && (e.code === 'Enter' || e.code === 'KeyR') && !onButton) {
      e.preventDefault(); startGame(); return;
    }
    if (game.state === 'playing') {
      if ((e.code === 'Escape' || e.code === 'KeyP') && !e.repeat) { e.preventDefault(); pauseGame(); return; }
      keys.add(e.code);
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.code)) e.preventDefault();
      if (e.repeat) return;
      switch (e.code) {
        case 'Space': tryDash(); break;
        case 'KeyR': tryReload(); break;
        case 'KeyG': tryMolotov(); break;
        case 'Digit1': switchWeapon('pistol'); break;
        case 'Digit2': switchWeapon('shotgun'); break;
        case 'KeyQ': case 'KeyE': case 'Tab':
          switchWeapon(game.player.weapon === 'pistol' ? 'shotgun' : 'pistol'); break;
        default: break;
      }
      return;
    }
    if (game.state === 'paused' && (e.code === 'Escape' || e.code === 'KeyP' || e.code === 'Enter') && !e.repeat) {
      e.preventDefault(); resumeGame();
    }
  });
  window.addEventListener('keyup', (e) => keys.delete(e.code));
  window.addEventListener('blur', () => {
    keys.clear(); mouse.down = false; resetSticks();
    if (game.state === 'playing') pauseGame();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && game.state === 'playing') pauseGame();
  });

  // touch buttons that are not sticks
  el.btnStart.addEventListener('click', () => startGame());
  el.btnPause.addEventListener('click', () => {
    if (game.state === 'playing') pauseGame();
    else if (game.state === 'paused') resumeGame();
  });
  el.btnResume.addEventListener('click', resumeGame);
  el.btnRestartPause.addEventListener('click', () => startGame());
  el.btnQuit.addEventListener('click', goMenu);
  el.btnAgain.addEventListener('click', () => startGame());
  el.btnMenu.addEventListener('click', goMenu);
  el.btnMute.addEventListener('click', toggleMute);
}

/* ============================================================
   Main loop & boot
   ============================================================ */
let lastFrame = performance.now();

function frame(now) {
  requestAnimationFrame(frame);
  let dt = (now - lastFrame) / 1000;
  lastFrame = now;
  if (!isFinite(dt) || dt < 0) dt = 0;
  if (dt > 0.05) dt = 0.05;
  game.time += dt;
  if (game.state === 'playing') {
    update(dt);
    if (game.player) updateHUD();
  } else if (game.state === 'dying') {
    updateDying(dt);
    if (game.player) updateHUD();
  } else if (game.state === 'menu') {
    fx.update(dt);
  }
  render();
}

function init() {
  resize();
  rebuildWorld();
  initHudPips();
  bindTouch();
  bindEvents();
  updateMuteUI();
  updateBestUI();
  game.state = 'menu';
  game.camera.x = WORLD.cx; game.camera.y = WORLD.cy + 24;
  window.addEventListener('error', () => {
    if (!el.fatal) return;
    el.fatal.classList.remove('is-hidden');
    el.fatal.textContent = 'FRENZY hit a snag while running. Reload the page to try again.';
  });
  lastFrame = performance.now();
  requestAnimationFrame(frame);
}

init();

// Opt-in test harness (?debug) — lets automated checks inspect state without
// changing anything for regular players.
if (new URLSearchParams(window.location.search).has('debug')) {
  window.__FRENZY__ = {
    game, fx, view, keys, mouse, sticks,
    step(dt) {
      if (game.state === 'playing') update(dt);
      else if (game.state === 'dying') updateDying(dt);
    },
    startGame, pauseGame, resumeGame, goMenu,
    beginWave, spawnEnemy, onWaveCleared, finish,
    damagePlayer, killPlayer, applyDamage, killEnemy,
    spawnPickup, switchWeapon, tryReload, tryFire, tryMelee, tryDash, tryMolotov,
  };
}






