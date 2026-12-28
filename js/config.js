// FRENZY — tuning tables and static definitions

export const WORLD = {
  w: 2200,
  h: 1500,
  cx: 1100,
  cy: 752,
  beacon: { x: 1100, y: 752 },
  // Flush with the outer faces of the four corner buildings so bodies can never
  // be squeezed into the dead strip between a building and the world edge.
  bounds: { x0: 30, y0: 30, x1: 2170, y1: 1470 },
};

export const WEAPONS = {
  pistol: {
    id: 'pistol', name: '9MM SIDEARM', short: '9MM',
    mag: 12, reserveStart: 72, reserveMax: 120,
    damage: 26, rate: 0.185, spread: 0.035, pellets: 1,
    speed: 1320, life: 0.72, reload: 1.1, kick: 38, shake: 2.2,
    sound: 'pistol', muzzle: 27, casing: 1, knockPause: 0,
  },
  shotgun: {
    id: 'shotgun', name: 'PUMP SHOTGUN', short: 'SHOTGUN',
    mag: 5, reserveStart: 15, reserveMax: 30,
    damage: 15, rate: 0.8, spread: 0.2, pellets: 8,
    speed: 1120, life: 0.46, reload: 1.55, kick: 190, shake: 6.2,
    sound: 'shotgun', muzzle: 33, casing: 1, knockPause: 0,
  },
};

export const ENEMIES = {
  brawler: {
    name: 'Afflicted', hp: 64, speed: 94, radius: 15, damage: 11,
    windup: 0.34, strike: 0.13, cooldown: 0.95, reach: 22, knock: 250, mass: 1, blood: 1.0,
  },
  runner: {
    name: 'Runner', hp: 34, speed: 182, radius: 12.5, damage: 8,
    windup: 0.22, strike: 0.1, cooldown: 0.78, reach: 16, knock: 340, mass: 0.72, blood: 0.85,
  },
  brute: {
    name: 'Brute', hp: 265, speed: 63, radius: 27, damage: 25,
    windup: 0.58, strike: 0.2, cooldown: 1.35, reach: 28, knock: 120, mass: 4.5, blood: 1.7,
  },
  screamer: {
    name: 'Screamer', hp: 82, speed: 72, radius: 15, damage: 9,
    windup: 0.3, strike: 0.12, cooldown: 1.1, reach: 20, knock: 280, mass: 0.85, blood: 1.1,
    screamRange: 430, screamCooldown: 6.8, screamWindup: 1.2, haste: 1.34, hasteTime: 4.2,
  },
  warden: {
    name: 'The Warden', hp: 1450, speed: 82, radius: 33, damage: 30,
    windup: 0.5, strike: 0.22, cooldown: 1.25, reach: 38, knock: 90, mass: 16, blood: 2.4,
    boss: true, chargeRange: 560, chargeSpeed: 610, chargeTime: 0.62, chargeWindup: 0.82,
    chargeDamage: 28, slamDamage: 18, slamRadius: 126, chargeCooldown: 5.6,
  },
};

// Wave scripts. Groups spawn first member at `at` seconds, then one every `gap` seconds.
export const WAVES = [
  {
    name: 'FIRST CONTACT', tag: 'WAVE 01', sub: 'They were your neighbors.',
    maxAlive: 8, groups: [
      { type: 'brawler', count: 4, at: 1.0, gap: 0.8 },
      { type: 'brawler', count: 3, at: 6.5, gap: 1.2 },
      { type: 'runner', count: 2, at: 10.5, gap: 1.0 },
      { type: 'brawler', count: 3, at: 15.5, gap: 0.9 },
    ],
  },
  {
    name: 'THE MOB', tag: 'WAVE 02', sub: 'The whole block is coming.',
    maxAlive: 11, groups: [
      { type: 'runner', count: 3, at: 0.8, gap: 0.6 },
      { type: 'brawler', count: 4, at: 2.0, gap: 0.7 },
      { type: 'brawler', count: 4, at: 7.5, gap: 0.8 },
      { type: 'screamer', count: 1, at: 10.5, gap: 1 },
      { type: 'runner', count: 4, at: 12.0, gap: 0.6 },
      { type: 'brawler', count: 4, at: 17.0, gap: 0.7 },
      { type: 'runner', count: 2, at: 22.0, gap: 0.8 },
    ],
  },
  {
    name: 'RIOT LINE', tag: 'WAVE 03', sub: 'They brought pipes. And worse.',
    maxAlive: 13, groups: [
      { type: 'brawler', count: 4, at: 0.8, gap: 0.5 },
      { type: 'brute', count: 1, at: 3.2, gap: 1 },
      { type: 'runner', count: 3, at: 6.0, gap: 0.5 },
      { type: 'screamer', count: 1, at: 9.0, gap: 1 },
      { type: 'brawler', count: 4, at: 11.0, gap: 0.6 },
      { type: 'runner', count: 4, at: 15.0, gap: 0.5 },
      { type: 'brute', count: 1, at: 19.0, gap: 1 },
      { type: 'brawler', count: 4, at: 21.0, gap: 0.6 },
      { type: 'screamer', count: 1, at: 24.0, gap: 1 },
    ],
  },
  {
    name: 'NO WAY OUT', tag: 'WAVE 04', sub: 'Every street. Every shadow.',
    maxAlive: 15, groups: [
      { type: 'runner', count: 4, at: 0.6, gap: 0.45 },
      { type: 'brute', count: 2, at: 2.8, gap: 2.4 },
      { type: 'brawler', count: 5, at: 5.0, gap: 0.5 },
      { type: 'screamer', count: 2, at: 8.0, gap: 2.8 },
      { type: 'runner', count: 5, at: 11.0, gap: 0.42 },
      { type: 'brute', count: 2, at: 14.2, gap: 2.6 },
      { type: 'brawler', count: 5, at: 17.0, gap: 0.5 },
      { type: 'runner', count: 4, at: 21.0, gap: 0.45 },
      { type: 'screamer', count: 1, at: 23.0, gap: 1 },
      { type: 'brawler', count: 4, at: 25.0, gap: 0.6 },
    ],
  },
  {
    name: 'THE LAST HOUR', tag: 'WAVE 05', sub: 'Whatever is left of them is coming.',
    maxAlive: 16, groups: [
      { type: 'brawler', count: 5, at: 0.6, gap: 0.4 },
      { type: 'runner', count: 4, at: 3.0, gap: 0.42 },
      { type: 'brute', count: 2, at: 5.6, gap: 2.4 },
      { type: 'screamer', count: 2, at: 8.0, gap: 2.0 },
      { type: 'runner', count: 5, at: 10.0, gap: 0.4 },
      { type: 'brawler', count: 5, at: 13.0, gap: 0.45 },
      { type: 'warden', count: 1, at: 15.5, gap: 1 },
      { type: 'runner', count: 4, at: 18.0, gap: 0.4 },
      { type: 'brute', count: 2, at: 21.0, gap: 2.4 },
      { type: 'brawler', count: 4, at: 24.0, gap: 0.45 },
      { type: 'screamer', count: 1, at: 26.0, gap: 1 },
      { type: 'runner', count: 4, at: 28.0, gap: 0.4 },
    ],
  },
];

export const PICKUP_DEFS = {
  ammo: { label: '9MM ROUNDS', toast: '+24 · 9MM ROUNDS', color: '#ffc65a' },
  shells: { label: 'SHOTGUN SHELLS', toast: '+6 · SHOTGUN SHELLS', color: '#ff7350' },
  medkit: { label: 'FIELD MEDKIT', toast: 'MEDKIT · VITALS RESTORED', color: '#7df0c8' },
  molotov: { label: 'MOLOTOV', toast: '+1 · MOLOTOV', color: '#ff9a3d' },
};

export const INTERMISSION_TIME = 7.0;
export const FIRST_INTERMISSION = 3.8;
export const MAX_MOLOTOVS = 3;

// Map of performance-friendly tuning constants
export const TUNING = {
  playerSpeed: 236,
  playerSprint: 1.46,
  playerRadius: 15,
  playerHp: 100,
  staminaMax: 100,
  sprintDrain: 23,
  staminaRegen: 19,
  staminaDelay: 0.55,
  dashSpeed: 1040,
  dashTime: 0.16,
  dashCooldown: 1.15,
  dashCost: 24,
  dashIFrames: 0.32,
  hitIFrames: 0.34,
  meleeDamage: 58,
  meleeRange: 94,
  meleeArc: 0.78,
  meleeCooldown: 0.5,
  meleeCost: 14,
  meleeKnock: 430,
  pickupRadius: 36,
  pickupMagnet: 78,
  fireRadius: 94,
  fireLife: 4.8,
  fireDps: 24,
  waveClearHeal: 16,
};
