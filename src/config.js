// ---------------------------------------------------------------------------
// ROTWOOD — game tuning & content tables
// ---------------------------------------------------------------------------

export const WORLD = {
  radius: 74,
  playRadius: 68,
  base: { x: 0, z: -6, r: 10 },
  spawn: { x: 2.6, z: 9.6, yaw: 0.10, pitch: -0.035 },
  pond: { x: -22, z: 11, r: 7.2 },
  container: { x: -4.4, z: -11.6, rot: 0.16 },
  shelter: { x: 4.9, z: -11.6, rot: -0.06 },
  fireBarrel: { x: 0.2, z: -5.2 },
  radioTower: { x: 13.5, z: -23 },
  car: { x: 15.5, z: 1.8, rot: -0.55 },
};

export const TIME = {
  dayLength: 168, // real seconds per 24h cycle (7s = 1 in-game hour)
  startHour: 14.5,
  nightStart: 20,
  nightEnd: 5.5,
  rescueDay: 3,
  rescueHour: 6,
};

export const PLAYER = {
  radius: 0.42,
  eyeHeight: 1.68,
  crouchHeight: 1.08,
  walkSpeed: 4.4,
  sprintSpeed: 6.9,
  crouchSpeed: 2.3,
  jumpSpeed: 6.4,
  gravity: 19,
  maxHealth: 100,
  maxHunger: 100,
  maxThirst: 100,
  maxStamina: 100,
  maxWarmth: 100,
  hungerDrain: 0.27,
  thirstDrain: 0.38,
  warmthDrain: 1.65,
  staminaSprint: 11,
};

// ---------------------------------------------------------------------------
// Items
// ---------------------------------------------------------------------------
export const ITEMS = {
  wood: { name: 'Wood', icon: 'wood', desc: 'Sturdy timber from the valley pines.' },
  stone: { name: 'Stone', icon: 'stone', desc: 'Sharp-edged rock. Good for tool heads.' },
  cloth: { name: 'Cloth', icon: 'cloth', desc: 'Torn fabric, useful for wraps and bandages.' },
  scrap: { name: 'Scrap', icon: 'scrap', desc: 'Bent metal from the old world.' },
  berries: { name: 'Berries', icon: 'berries', desc: 'A handful of wild berries. +9 hunger.', cat: 'food' },
  canned_food: { name: 'Canned Food', icon: 'canned', desc: 'Old but sealed. +38 hunger.', cat: 'food' },
  raw_meat: { name: 'Raw Meat', icon: 'rawMeat', desc: 'Cook it on a fire. Eating it raw is a bad idea.', cat: 'food' },
  cooked_meat: { name: 'Cooked Meat', icon: 'cookedMeat', desc: 'Hot and filling. +46 hunger, +8 health.', cat: 'food' },
  dirty_water: { name: 'Dirty Water', icon: 'dirtyWater', desc: 'Unsafe to drink. Boil it on a lit fire.', cat: 'drink' },
  clean_water: { name: 'Boiled Water', icon: 'cleanWater', desc: 'Clean and safe. +46 thirst.', cat: 'drink' },
  ammo: { name: 'Scrap Ammo', icon: 'ammo', desc: 'Hand-loaded rounds for the pipe rifle.' },
  bandage: { name: 'Bandage', icon: 'bandage', desc: 'Restores 34 health over 4 seconds.', cat: 'medical' },
  hatchet: { name: 'Stone Hatchet', icon: 'hatchet', desc: 'Chops trees quickly and hits hard.', cat: 'tool' },
  spear: { name: 'Wooden Spear', icon: 'spear', desc: 'Long reach. High damage. Keep them at bay.', cat: 'tool' },
  rifle: { name: 'Pipe Rifle', icon: 'rifle', desc: 'Slow, loud, deadly. Uses Scrap Ammo.', cat: 'tool' },
  torch: { name: 'Torch', icon: 'torch', desc: 'Lights the dark and keeps the cold away.', cat: 'tool' },
  campfire_kit: { name: 'Campfire Kit', icon: 'campfire', desc: 'Deployable fire. Warmth, light, cooking.', cat: 'kit' },
  barricade_kit: { name: 'Barricade', icon: 'barricade', desc: 'A scrap-reinforced wall that slows the horde.', cat: 'kit' },
};

export const RESOURCE_ORDER = [
  'wood', 'stone', 'cloth', 'scrap', 'ammo',
  'berries', 'canned_food', 'raw_meat', 'cooked_meat',
  'dirty_water', 'clean_water', 'bandage',
  'campfire_kit', 'barricade_kit',
];

export const START_INVENTORY = {
  wood: 2,
  stone: 0,
  cloth: 2,
  scrap: 0,
  ammo: 0,
  berries: 2,
  canned_food: 0,
  raw_meat: 0,
  cooked_meat: 0,
  dirty_water: 1,
  clean_water: 0,
  bandage: 1,
  campfire_kit: 0,
  barricade_kit: 0,
  hatchet: 0,
  spear: 0,
  rifle: 0,
  torch: 0,
};

// ---------------------------------------------------------------------------
// Crafting
// ---------------------------------------------------------------------------
export const RECIPES = [
  {
    id: 'hatchet', out: 'hatchet', group: 'GEAR',
    cost: { wood: 3, stone: 2, cloth: 1 },
  },
  {
    id: 'spear', out: 'spear', group: 'GEAR',
    cost: { wood: 4, stone: 1, cloth: 1 },
  },
  {
    id: 'rifle', out: 'rifle', group: 'GEAR',
    cost: { scrap: 5, wood: 3, cloth: 2 },
  },
  {
    id: 'ammo', out: 'ammo', group: 'GEAR', yield: 5,
    cost: { scrap: 2, stone: 1 },
  },
  {
    id: 'torch', out: 'torch', group: 'GEAR',
    cost: { wood: 2, cloth: 1 },
  },
  {
    id: 'bandage', out: 'bandage', group: 'SUPPLIES',
    cost: { cloth: 2 },
  },
  {
    id: 'campfire', out: 'campfire_kit', group: 'SUPPLIES', kit: true,
    cost: { wood: 4, stone: 3 },
  },
  {
    id: 'barricade', out: 'barricade_kit', group: 'SUPPLIES', kit: true,
    cost: { wood: 4, scrap: 2 },
  },
  {
    id: 'boil', out: 'clean_water', name: 'Boil Water', group: 'COOKING', needFire: true,
    cost: { dirty_water: 1 },
  },
  {
    id: 'cook', out: 'cooked_meat', name: 'Cook Meat', group: 'COOKING', needFire: true,
    cost: { raw_meat: 1 },
  },
];

export const RECIPE_META = {
  hatchet: { name: 'Stone Hatchet', icon: 'hatchet', blurb: 'Fast wood harvesting. Reliable in a scrap.' },
  spear: { name: 'Wooden Spear', icon: 'spear', blurb: 'Longer reach and heavy thrusts.' },
  rifle: { name: 'Pipe Rifle', icon: 'rifle', blurb: 'One-shot power. Craft ammo to feed it.' },
  ammo: { name: 'Scrap Ammo ×5', icon: 'ammo', blurb: 'Five rounds for the pipe rifle.' },
  torch: { name: 'Torch', icon: 'torch', blurb: 'Warmth and light on the move.' },
  bandage: { name: 'Bandage', icon: 'bandage', blurb: 'Heals 34 health over 4 seconds.' },
  campfire: { name: 'Campfire Kit', icon: 'campfire', blurb: 'Place it to cook, warm up and keep the dark back.' },
  barricade: { name: 'Barricade', icon: 'barricade', blurb: 'Deployable wall. Zombies must break it down.' },
  boil: { name: 'Boil Water', icon: 'cleanWater', blurb: 'Turns Dirty Water into safe Boiled Water.' },
  cook: { name: 'Cook Meat', icon: 'cookedMeat', blurb: 'Turns Raw Meat into a filling meal.' },
};

// ---------------------------------------------------------------------------
// Tools / weapons
// ---------------------------------------------------------------------------
export const TOOLS = {
  fists: {
    id: 'fists', name: 'Bare Hands', damage: 12, range: 2.15, cooldown: 0.5, stamina: 4,
    nodeDamage: 11, nodeYield: 0.5, swing: 0.34, knock: 2.6,
  },
  hatchet: {
    id: 'hatchet', name: 'Stone Hatchet', damage: 34, range: 2.5, cooldown: 0.58, stamina: 6,
    nodeDamage: 48, nodeYield: 1.4, swing: 0.38, knock: 3.4,
  },
  spear: {
    id: 'spear', name: 'Wooden Spear', damage: 52, range: 3.25, cooldown: 0.7, stamina: 8,
    nodeDamage: 30, nodeYield: 0.7, swing: 0.44, knock: 5.2,
  },
  torch: {
    id: 'torch', name: 'Torch', damage: 24, range: 2.35, cooldown: 0.62, stamina: 5,
    nodeDamage: 21, nodeYield: 0.5, swing: 0.38, knock: 3.0, fire: true,
  },
  rifle: {
    id: 'rifle', name: 'Pipe Rifle', damage: 82, range: 62, cooldown: 0.82, stamina: 0,
    nodeDamage: 9, nodeYield: 0.35, headMult: 2.5, knock: 7, ranged: true, alertRadius: 40,
  },
};

export const HOTBAR = [
  { slot: 1, type: 'tool', item: 'hatchet', icon: 'hatchet', label: 'Hatchet', fallbackIcon: 'hatchet' },
  { slot: 2, type: 'tool', item: 'spear', icon: 'spear', label: 'Spear' },
  { slot: 3, type: 'tool', item: 'rifle', icon: 'rifle', label: 'Pipe Rifle', count: 'ammo' },
  { slot: 4, type: 'tool', item: 'torch', icon: 'torch', label: 'Torch' },
  { slot: 5, type: 'consume', id: 'bandage', icon: 'bandage', label: 'Bandage' },
  { slot: 6, type: 'consume', id: 'food', icon: 'food', label: 'Food' },
  { slot: 7, type: 'consume', id: 'water', icon: 'water', label: 'Water' },
  { slot: 8, type: 'build', item: 'campfire_kit', icon: 'campfire', label: 'Campfire' },
  { slot: 9, type: 'build', item: 'barricade_kit', icon: 'barricade', label: 'Barricade' },
];

// ---------------------------------------------------------------------------
// Harvest nodes
// ---------------------------------------------------------------------------
export const NODES = {
  tree: { name: 'Pine Tree', action: 'Chop', hp: 112, baseYield: 1.3, bonus: 4, bonusItem: 'wood', item: 'wood', respawn: 150, radius: 0.62, hitY: 1.4 },
  deadtree: { name: 'Dead Tree', action: 'Chop', hp: 84, baseYield: 1.2, bonus: 3, bonusItem: 'wood', item: 'wood', respawn: 160, radius: 0.52, hitY: 1.5 },
  rock: { name: 'Boulder', action: 'Mine', hp: 100, baseYield: 1.15, bonus: 3, bonusItem: 'stone', item: 'stone', respawn: 160, radius: 1.0 },
  scrap: { name: 'Scrap Pile', action: 'Salvage', hp: 80, baseYield: 1.0, bonus: 2, bonusItem: 'scrap', item: 'scrap', respawn: 145, radius: 0.9 },
  bush: { name: 'Berry Bush', action: 'Pick', hp: 36, baseYield: 1.0, bonus: 2, bonusItem: 'berries', item: 'berries', respawn: 105, radius: 0.72 },
};

// ---------------------------------------------------------------------------
// Zombies
// ---------------------------------------------------------------------------
export const ZOMBIES = {
  walker: {
    id: 'walker', name: 'Walker', hp: 68, speed: 2.05, damage: 10, attackRange: 1.5, radius: 0.42,
    detect: 22, attackCooldown: 1.35, windup: 0.4, scale: 1.0, score: 10,
    skin: 0x87957b, shirt: 0x5d5647, pants: 0x3b3d3d, eye: 0xffc14d,
  },
  runner: {
    id: 'runner', name: 'Runner', hp: 46, speed: 4.3, damage: 8, attackRange: 1.45, radius: 0.38,
    detect: 30, attackCooldown: 1.05, windup: 0.28, scale: 0.94, score: 18,
    skin: 0x9aa189, shirt: 0x7c3b2f, pants: 0x2e3338, eye: 0xff7a3d,
  },
  brute: {
    id: 'brute', name: 'Brute', hp: 215, speed: 1.72, damage: 24, attackRange: 1.95, radius: 0.62,
    detect: 24, attackCooldown: 1.85, windup: 0.55, scale: 1.36, score: 40,
    skin: 0x6e7a68, shirt: 0x3d3b38, pants: 0x2b2c2c, eye: 0xff4b2e,
  },
};

export const ZOMBIE_SPAWNS = [
  { x: 17, z: -25, type: 'walker' },
  { x: -27, z: -13, type: 'walker' },
  { x: 26, z: 5, type: 'walker' },
  { x: -14, z: 21, type: 'walker' },
  { x: 21, z: 23, type: 'walker' },
  { x: 34, z: -6, type: 'walker' },
  { x: 7, z: -33, type: 'runner' },
  { x: -33, z: 27, type: 'walker' },
  { x: 36, z: 28, type: 'walker' },
];

export const CRATE_LOOT = [
  { label: 'Supply Crate', loot: { scrap: [2, 3], cloth: [1, 2], canned_food: 1, ammo: [2, 3] } },
  { label: 'Supply Crate', loot: { scrap: [2, 3], cloth: 2, berries: 2, raw_meat: 1 } },
  { label: 'Medical Box', loot: { bandage: 2, cloth: [2, 3], canned_food: 1 } },
  { label: 'Cooler', loot: { raw_meat: 2, canned_food: 1, dirty_water: 1 } },
  { label: 'Supply Crate', loot: { scrap: [3, 4], ammo: [4, 6], canned_food: 1, cloth: 1 } },
  { label: 'Supply Crate', loot: { scrap: [2, 3], wood: 3, cloth: 1, clean_water: 1 } },
];
