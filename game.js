/* ==========================================================================
   Flat. — a barebone first-person walk
   No libraries. WebGL 2 draws a gently rolling island forest floor inside a
   charted 35 x 35 km world, with instanced 3D grass tufts and scattered spruce
   trees rooted in a shared analytic height field.
   ========================================================================== */

const byId = (id) => document.getElementById(id);

const root = byId('game');
const canvas = byId('world');
const hud = byId('hud');
const hudDistance = byId('hud-distance');
const hudHint = byId('hud-hint');
const hudTime = byId('hud-time');
const hudPhase = byId('hud-phase');
const healthVital = byId('health-vital');
const healthBar = byId('health-bar');
const healthFill = byId('health-fill');
const healthValue = byId('health-value');
const staminaVital = byId('stamina-vital');
const staminaBar = byId('stamina-bar');
const staminaFill = byId('stamina-fill');
const staminaValue = byId('stamina-value');
const compassWindow = byId('compass-window');
const compassTrack = byId('compass-track');
const minimapCanvas = byId('minimap-canvas');
const minimapCoords = byId('minimap-coords');
const minimapRegion = byId('minimap-region');
const startScreen = byId('start-screen');
const pauseScreen = byId('pause-screen');
const settingsScreen = byId('settings-screen');
const playBtn = byId('play-btn');
const newWorldBtn = byId('new-world-btn');
const menuSettingsBtn = byId('menu-settings-btn');
const pauseSettingsBtn = byId('pause-settings-btn');
const menuBtn = byId('menu-btn');
const resumeBtn = byId('resume-btn');
const restartBtn = byId('restart-btn');
const pauseBtn = byId('pause-btn');
const pauseDistance = byId('pause-distance');
const pauseTime = byId('pause-time');
const pauseTod = byId('pause-tod');
const worldSeedEl = byId('world-seed');
const worldNote = byId('world-note');
const fovInput = byId('setting-fov');
const fovValue = byId('setting-fov-value');
const fpsSelect = byId('setting-fps');
const qualitySelect = byId('setting-quality');
const qualityNote = byId('setting-quality-note');
const soundSelect = byId('setting-sound');
const settingsBackBtn = byId('settings-back-btn');
const settingsResetBtn = byId('settings-reset-btn');
const touchControls = byId('touch-controls');
const joystick = byId('joystick');
const joystickKnob = byId('joystick-knob');
const jumpBtn = byId('jump-btn');
const punchBtn = byId('punch-btn');
const interactBtn = byId('interact-btn');
const interactPrompt = byId('interact-prompt');
const interactPromptText = byId('interact-prompt-text');
const pickupToast = byId('pickup-toast');
const crosshair = document.querySelector('.crosshair');
const graphicsNote = byId('graphics-note');
const hotbar = byId('hotbar');
const hotbarLabel = byId('hotbar-label');
const hotbarSlotsEl = byId('hotbar-slots');
const inventoryBtn = byId('inventory-btn');
const inventoryScreen = byId('inventory-screen');
const inventoryCloseBtn = byId('inventory-close-btn');
const inventoryGrid = byId('inventory-grid');
const inventoryHotbar = byId('inventory-hotbar');
const inventoryCount = byId('inventory-count');
const inventoryEquipped = byId('inventory-equipped');
const inventoryHint = byId('inventory-hint');

const HOTBAR_SIZE = 6;
const INVENTORY_SIZE = 24;

const ITEM_DEFS = {
  axe: {
    id: 'axe',
    name: 'Axe',
    maxStack: 1,
    detail: 'A forged steel bit lashed to a curved ash handle.',
    icon: `<svg class="item-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 20.4 15.8 5.8"/>
      <path d="M12.6 5.5c2.5-1.3 5.2-1 7.4.8-.9 1-1.4 2.1-1.5 3.5-.1.8-.2 1.6-.5 2.3-1.7-.2-3.3-.8-4.7-1.7-1.4-.9-2.2-2-2.4-3.2.2-.8.7-1.4 1.7-1.7Z"/>
      <path d="M5.8 17.5 9.2 20" opacity=".65"/>
      <path d="M11.4 8.8c1.2.5 2.5.8 3.8.9" opacity=".55"/>
    </svg>`,
  },
  pickaxe: {
    id: 'pickaxe',
    name: 'Pickaxe',
    maxStack: 1,
    detail: 'A twin-pointed steel pick for cracking open the ground.',
    icon: `<svg class="item-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 20.4 13.9 6.4"/>
      <path d="M3.3 10.2C7.4 5.9 12.6 4.3 17.8 5.5c1 .3 1.9.6 2.8 1.1-1.8.3-3.2.9-4.4 1.8-1.5-.7-3.2-1.1-4.9-1.2-2.9-.2-5.6.8-8 3Z"/>
      <path d="M13.2 5.2 15 9.1M11.6 8.1l2.6.7" opacity=".6"/>
    </svg>`,
  },
  knife: {
    id: 'knife',
    name: 'Knife',
    maxStack: 1,
    detail: 'A drop-point steel blade wrapped in leather cord.',
    icon: `<svg class="item-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4.6 19.5 9 15.1"/>
      <path d="M9.5 13.3C11.6 8.9 14.8 5.4 19.8 3.2c.5 2.6-.2 5.1-1.7 7.3-1.7 2.5-4 4.3-6.8 5.4l-1.8-2.6Z"/>
      <path d="M8.3 12.8 11.6 15.6"/>
      <path d="M5.7 17.2 7.7 19.1M7.1 15.8 9.1 17.7" opacity=".62"/>
    </svg>`,
  },
  bow: {
    id: 'bow',
    name: 'Bow',
    maxStack: 1,
    detail: 'A supple spruce bow strung with twisted cord.',
    icon: `<svg class="item-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9 3.2c4.6 1.4 7.6 4.9 7.6 8.8S13.6 19.4 9 20.8"/>
      <path d="M9 3.2v17.6" opacity=".7"/>
      <path d="M4.8 12h15.4"/>
      <path d="M17 9.6 20.2 12 17 14.4"/>
      <path d="m4.8 12 2.3-1.5M4.8 12l2.3 1.5" opacity=".62"/>
    </svg>`,
  },
  bandages: {
    id: 'bandages',
    name: 'Bandages',
    maxStack: 5,
    detail: 'Clean linen strips for patching a wound. Stacks up to 5.',
    icon: `<svg class="item-icon" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3.4" y="8.2" width="17.2" height="9.6" rx="4.6"/>
      <path d="M8.5 8.4c1.5 1.6 1.5 7.6 0 9.2M12.6 8.4c1.4 1.6 1.4 7.6 0 9.2" opacity=".58"/>
      <path d="M16.9 10.5v5M14.7 13h4.4"/>
      <path d="M4.4 10.2c-.9 2.4-.5 4.7.9 6.4" opacity=".45"/>
    </svg>`,
  },
  sticks: {
    id: 'sticks',
    name: 'Sticks',
    maxStack: 100,
    detail: 'A little bundle of dry twigs gathered from the forest floor. Stacks up to 100.',
    icon: `<svg class="item-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4.2 18.2 18.8 7.4"/>
      <path d="M5.6 7.8 19.2 17.6"/>
      <path d="M4.8 12.6 19.4 12.3"/>
      <path d="M7.2 5.6 11.2 18.9" opacity=".66"/>
      <path d="M14.6 6.8 12.9 18.4" opacity=".52"/>
      <circle cx="18.8" cy="7.4" r="1.1" fill="currentColor" stroke="none"/>
      <circle cx="19.2" cy="17.6" r="1.1" fill="currentColor" stroke="none"/>
    </svg>`,
  },
  stone: {
    id: 'stone',
    name: 'Stone',
    maxStack: 100,
    detail: 'A smooth grey field stone, cool and heavy in the palm. Stacks up to 100.',
    icon: `<svg class="item-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4.6 15.2c-.4-2.4.6-5.1 2.9-6.6 1.8-1.2 4.2-1.8 6.4-1.2 2.5.7 4.4 2.9 5.1 5.3.5 1.8.3 3.7-.9 5-1.2 1.4-3.1 2-5 2H8.4c-1.7 0-3.3-1.1-3.8-2.7Z"/>
      <path d="M8.2 11.6c1.3-.9 2.9-1.4 4.4-1.3 1.4.1 2.7.6 3.7 1.6" opacity=".6"/>
      <path d="M14.4 16.4c1.3-.1 2.5-.6 3.4-1.5" opacity=".45"/>
    </svg>`,
  },
  logs: {
    id: 'logs',
    name: 'Wood Logs',
    maxStack: 100,
    detail: 'Fresh spruce logs cut from a felled trunk. Stacks up to 100.',
    icon: `<svg class="item-icon" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3.6" y="13.2" width="16.8" height="6" rx="3"/>
      <circle cx="6.8" cy="16.2" r="1.9"/>
      <circle cx="6.8" cy="16.2" r="0.55" opacity=".55"/>
      <rect x="6.2" y="7.1" width="14.2" height="5.4" rx="2.7"/>
      <circle cx="9" cy="9.8" r="1.65"/>
      <circle cx="9" cy="9.8" r="0.5" opacity=".55"/>
      <path d="M12.8 15.2h5.4M14.2 9.3h4.2" opacity=".5"/>
    </svg>`,
  },
};

const hotbarItems = new Array(HOTBAR_SIZE).fill(null);
const inventoryItems = new Array(INVENTORY_SIZE).fill(null);
let selectedSlot = 0;
let lastHotbarWheel = -Infinity;

// Active punch or tool swing. A bare hand punches with alternating fists; a
// held tool swings in the right hand. Timers advance only while playing.
const MAX_TREE_DENTS = 8;
const PUNCH_REACH = 2.55;
const PUNCH_RECOIL_DAMAGE = 2;
const STRIKE_IMPACT_AT = 0.42;

// Trees take twenty 5-damage hits. At zero health a jagged crack opens around
// the lower trunk, the tree holds for a beat, then topples and yields logs.
const TREE_MAX_HEALTH = 100;
const PUNCH_DAMAGE = 5;
const TREE_FALL_CRACK_HOLD = 0.42;
const TREE_FALL_DURATION = 1.2;
const TREE_FALL_LINGER = 2.6;
const BANDAGE_HEAL = 25;

const strike = {
  active: false,
  time: 0,
  duration: 0.36,
  toolId: null,
  hand: 1,
  lastHand: -1,
  hitApplied: false,
};

function playStrikePulse() {
  if (!crosshair) return;
  crosshair.classList.remove('is-striking');
  void crosshair.offsetWidth;
  crosshair.classList.add('is-striking');
}

function useBandage() {
  const stack = getSelectedStack();
  if (!stack || stack.id !== 'bandages') return false;
  if (player.health >= MAX_HEALTH) {
    showPickupToast('Health is already full');
    playDeny();
    return false;
  }
  const before = player.health;
  player.health = Math.min(MAX_HEALTH, player.health + BANDAGE_HEAL);
  const healed = Math.round(player.health - before);
  stack.count -= 1;
  const remaining = stack.count;
  if (remaining <= 0) hotbarItems[selectedSlot] = null;
  renderHotbar();
  selectSlot(selectedSlot, false);
  updateHud();
  if (healthVital) {
    healthVital.classList.remove('is-healed');
    void healthVital.offsetWidth;
    healthVital.classList.add('is-healed');
  }
  showPickupToast(remaining > 0
    ? `Bandage applied · +${healed} health · ×${remaining} left`
    : `Bandage applied · +${healed} health · none left`);
  playBandage();
  return true;
}

function triggerStrike() {
  if (state !== 'playing' || settingsOpen) return;
  const item = getSelectedItem();
  // Bandages are applied with the same action button instead of swung at trees.
  if (item && item.id === 'bandages') {
    useBandage();
    return;
  }
  // Let a quick second press queue the next jab once the current one is past
  // its impact frame, so alternating punches feel responsive without stacking.
  if (strike.active && strike.time < strike.duration * 0.58) return;
  strike.active = true;
  strike.time = 0;
  strike.hitApplied = false;
  strike.toolId = item ? item.id : null;
  if (item) {
    strike.duration = item.id === 'knife' ? 0.4
      : (item.id === 'sticks' || item.id === 'stone' ? 0.44 : 0.54);
    strike.hand = 1;
  } else {
    strike.duration = 0.36;
    strike.hand = strike.lastHand === 1 ? -1 : 1;
    strike.lastHand = strike.hand;
  }
  playStrikePulse();
  playSwing(item ? item.id : 'hand');
}

function cancelStrike() {
  strike.active = false;
  strike.time = 0;
  strike.hitApplied = false;
  if (punchBtn) punchBtn.classList.remove('is-pressed');
  if (crosshair) crosshair.classList.remove('is-striking');
}

// Inventory slots hold either null or a stack object: { id, count }.
// Tools stack to one, sticks, stones and logs to 100, and bandages to 5.
function stackMax(itemId) {
  const item = ITEM_DEFS[itemId];
  return item && item.maxStack ? item.maxStack : 1;
}

function makeStack(itemId, count = 1) {
  return { id: itemId, count };
}

function stackDisplayName(item, count) {
  return item && item.maxStack > 1 && count > 1 ? `${item.name} ×${count}` : (item ? item.name : 'Empty');
}

function getSelectedItem() {
  const stack = hotbarItems[selectedSlot];
  return stack ? ITEM_DEFS[stack.id] : null;
}

function getSelectedStack() {
  return hotbarItems[selectedSlot];
}

function renderCountBadge(className, stack, item, showSingle = false) {
  if (!stack || !item || (item.maxStack || 1) <= 1) return '';
  if (!showSingle && stack.count <= 1) return '';
  return `<span class="${className}" aria-hidden="true">${stack.count}</span>`;
}

function renderHotbar() {
  hotbarSlotsEl.innerHTML = hotbarItems.map((stack, index) => {
    const item = stack ? ITEM_DEFS[stack.id] : null;
    const name = item ? item.name : 'Empty';
    const qty = stack && item && item.maxStack > 1 && stack.count > 1 ? ` ×${stack.count}` : '';
    const selected = index === selectedSlot;
    return `<button class="hotbar__slot${selected ? ' is-selected' : ''}${item ? '' : ' is-empty'}" type="button" data-slot="${index}" aria-label="Slot ${index + 1}: ${name}${qty}" aria-pressed="${selected}" title="${name}${qty} (${index + 1})">
      <span class="hotbar__key" aria-hidden="true">${index + 1}</span>
      ${item ? `<span class="hotbar__icon" aria-hidden="true">${item.icon}</span>` : ''}
      ${renderCountBadge('hotbar__count', stack, item)}
    </button>`;
  }).join('');
}

function refreshHotbarSelectionUI() {
  const slots = hotbarSlotsEl.children;
  for (let i = 0; i < slots.length; i++) {
    const active = i === selectedSlot;
    slots[i].classList.toggle('is-selected', active);
    slots[i].setAttribute('aria-pressed', active ? 'true' : 'false');
  }
}

function selectSlot(index, animate = true) {
  const next = ((index % HOTBAR_SIZE) + HOTBAR_SIZE) % HOTBAR_SIZE;
  const changed = next !== selectedSlot;
  if (changed) cancelStrike();
  selectedSlot = next;
  refreshHotbarSelectionUI();
  const stack = getSelectedStack();
  const item = getSelectedItem();
  hotbarLabel.textContent = item ? stackDisplayName(item, stack.count) : 'Empty slot';
  hotbarLabel.classList.toggle('is-empty', !item);
  if (animate && changed) {
    hotbarLabel.classList.remove('is-changing');
    void hotbarLabel.offsetWidth;
    hotbarLabel.classList.add('is-changing');
  }
  if (state === 'inventory') syncInventoryUI();
}

// Number of occupied pack slots, used for the "x / 24" pack counter.
function countPackedItems() {
  return inventoryItems.reduce((count, stack) => count + (stack ? 1 : 0), 0);
}

// Total pieces of one item currently stored in the pack.
function countItemInPack(itemId) {
  return inventoryItems.reduce((total, stack) => (
    stack && stack.id === itemId ? total + stack.count : total
  ), 0);
}

// Gather pickups stow into the pack, topping up existing stacks of the same
// item before opening a new slot. The hotbar is left alone. Returns how many
// pieces fit, so callers can report a partially full pack.
function addItemsToInventory(itemId, amount = 1) {
  if (!ITEM_DEFS[itemId] || amount <= 0) return 0;
  const maxStack = stackMax(itemId);
  let remaining = amount;
  let added = 0;
  if (maxStack > 1) {
    for (let i = 0; i < inventoryItems.length && remaining > 0; i++) {
      const stack = inventoryItems[i];
      if (!stack || stack.id !== itemId || stack.count >= maxStack) continue;
      const moved = Math.min(maxStack - stack.count, remaining);
      stack.count += moved;
      remaining -= moved;
      added += moved;
    }
  }
  for (let i = 0; i < inventoryItems.length && remaining > 0; i++) {
    if (inventoryItems[i]) continue;
    const moved = Math.min(maxStack, remaining);
    inventoryItems[i] = makeStack(itemId, moved);
    remaining -= moved;
    added += moved;
  }
  return added;
}

function addItemToInventory(itemId, amount = 1) {
  return addItemsToInventory(itemId, amount) === amount;
}

function resetLoadout() {
  // Every slot starts empty; gathered sticks and stones can be equipped from the pack.
  hotbarItems.fill(null);
  inventoryItems.fill(null);
  selectedSlot = 0;
  renderHotbar();
  selectSlot(0, false);
  if (state === 'inventory') renderInventory();
}

/* --------------------------------------------------------------------------
   Environment helpers
   -------------------------------------------------------------------------- */

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
let reduceMotion = motionQuery.matches;
const onMotionChange = (event) => { reduceMotion = event.matches; };
if (motionQuery.addEventListener) motionQuery.addEventListener('change', onMotionChange);
else if (motionQuery.addListener) motionQuery.addListener(onMotionChange);

const isTouchMode =
  window.matchMedia('(pointer: coarse)').matches ||
  (navigator.maxTouchPoints || 0) > 0;
document.body.classList.toggle('is-touch', isTouchMode);

/* --------------------------------------------------------------------------
   World tuning
   -------------------------------------------------------------------------- */

const EYE_HEIGHT = 1.7;
const WALK_SPEED = 4.6;
const TOUCH_SPEED = 4.9;
const RUN_SPEED = 7.8;
const JUMP_SPEED = 5.2;
const GRAVITY = 15.5;
const BASE_FOV = 72;
const SPRINT_FOV_BOOST = 6;
const PITCH_LIMIT = 1.45;
const MOUSE_SENSITIVITY = 0.0022;
const TOUCH_SENSITIVITY = 0.0046;
const DRAG_SENSITIVITY = 0.0032;
const JUMP_BUFFER_TIME = 0.14;
const START_PITCH = -0.04;
const MAX_HEALTH = 100;
const MAX_STAMINA = 100;
const STAMINA_SPRINT_DRAIN = 16;
const STAMINA_JUMP_COST = 12;
const STAMINA_REGEN_RATE = 22;
const STAMINA_REGEN_DELAY = 0.65;
const STAMINA_EXHAUSTED_RECOVER = 25;

/* --------------------------------------------------------------------------
   Day & night cycle
   One full day takes five minutes of walking; the walk begins at a low golden
   morning tuned to the original framing (sun ahead-right, about 12 degrees up).
   The sun rises front-right at 06:00, crosses the southern sky and sets
   behind-left at 18:00; the moon runs the same path twelve hours out of phase.
   -------------------------------------------------------------------------- */

const SECONDS_PER_DAY = 300;
const START_HOUR = 7.1;
const SUN_MAX_ELEVATION = (46 * Math.PI) / 180;
const SUN_AZ_NOON = (-31.5 * Math.PI) / 180;
const SUN_AZ_SWEEP = (60 * Math.PI) / 180;
const MOON_COLOR = [0.88, 0.92, 1.0];

function sunPath(arc) {
  const sinEl = Math.sin(arc) * Math.sin(SUN_MAX_ELEVATION);
  const cosEl = Math.sqrt(Math.max(0, 1 - sinEl * sinEl));
  const az = SUN_AZ_NOON + SUN_AZ_SWEEP * Math.cos(arc);
  return [Math.sin(az) * cosEl, sinEl, -Math.cos(az) * cosEl];
}

const SUN_START_ARC = ((START_HOUR - 6) / 12) * Math.PI;
// The starting morning sun also aims the forest clearing's open sun corridor.
const SUN_DIR = sunPath(SUN_START_ARC);

// Sky, haze and light palettes keyed by sun elevation (sin of altitude, so
// -0.72 is midnight, 0 is the horizon and 0.72 is the highest noon sun).
const SKY_KEYS = [
  {
    el: -0.75, // deep night
    zenith: [0.010, 0.018, 0.052], horizon: [0.045, 0.070, 0.135],
    glow: [0.30, 0.40, 0.68], sunDisc: [1.0, 0.90, 0.70],
    key: [0.34, 0.47, 0.80], ambient: [0.22, 0.30, 0.50],
    flat: [0.115, 0.165, 0.315], scene: [0.20, 0.28, 0.50],
  },
  {
    el: -0.20, // last light / first light
    zenith: [0.022, 0.036, 0.100], horizon: [0.085, 0.110, 0.200],
    glow: [0.34, 0.38, 0.60], sunDisc: [1.0, 0.90, 0.70],
    key: [0.40, 0.46, 0.72], ambient: [0.24, 0.29, 0.46],
    flat: [0.14, 0.18, 0.32], scene: [0.24, 0.29, 0.48],
  },
  {
    el: -0.05, // blue hour
    zenith: [0.085, 0.125, 0.285], horizon: [0.47, 0.31, 0.35],
    glow: [0.90, 0.45, 0.33], sunDisc: [1.0, 0.86, 0.60],
    key: [0.85, 0.55, 0.46], ambient: [0.55, 0.48, 0.62],
    flat: [0.52, 0.40, 0.44], scene: [0.62, 0.48, 0.54],
  },
  {
    el: 0.035, // sunrise / sunset
    zenith: [0.15, 0.25, 0.49], horizon: [0.98, 0.64, 0.42],
    glow: [1.0, 0.56, 0.30], sunDisc: [1.0, 0.85, 0.57],
    key: [1.18, 0.74, 0.46], ambient: [0.80, 0.66, 0.72],
    flat: [0.96, 0.70, 0.52], scene: [1.04, 0.76, 0.58],
  },
  {
    el: 0.105, // golden hour
    zenith: [0.18, 0.36, 0.58], horizon: [0.93, 0.86, 0.74],
    glow: [1.0, 0.80, 0.52], sunDisc: [1.0, 0.91, 0.68],
    key: [1.12, 0.96, 0.74], ambient: [0.85, 0.90, 0.94],
    flat: [1.0, 0.92, 0.86], scene: [1.0, 0.94, 0.88],
  },
  {
    el: 0.205, // the walk starts here
    zenith: [0.192, 0.431, 0.639], horizon: [0.867, 0.914, 0.874],
    glow: [1.0, 0.85, 0.60], sunDisc: [1.0, 0.92, 0.70],
    key: [1.10, 1.03, 0.88], ambient: [0.86, 0.94, 1.0],
    flat: [1.0, 1.0, 1.0], scene: [1.0, 1.0, 1.0],
  },
  {
    el: 0.40, // late morning / afternoon
    zenith: [0.17, 0.42, 0.65], horizon: [0.86, 0.92, 0.90],
    glow: [1.0, 0.92, 0.78], sunDisc: [1.0, 0.95, 0.84],
    key: [1.10, 1.06, 0.96], ambient: [0.84, 0.94, 1.0],
    flat: [1.03, 1.03, 1.0], scene: [1.03, 1.03, 1.0],
  },
  {
    el: 0.72, // high noon
    zenith: [0.155, 0.405, 0.66], horizon: [0.86, 0.925, 0.92],
    glow: [1.0, 0.95, 0.86], sunDisc: [1.0, 0.97, 0.90],
    key: [1.10, 1.08, 1.0], ambient: [0.82, 0.94, 1.0],
    flat: [1.05, 1.05, 1.02], scene: [1.05, 1.05, 1.02],
  },
];

function mix3(a, b, t) {
  return [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
  ];
}

function sampleSkyPalette(el) {
  let i = 0;
  while (i < SKY_KEYS.length - 2 && el > SKY_KEYS[i + 1].el) i++;
  const a = SKY_KEYS[i];
  const b = SKY_KEYS[i + 1];
  const t = clamp((el - a.el) / (b.el - a.el), 0, 1);
  return {
    zenith: mix3(a.zenith, b.zenith, t),
    horizon: mix3(a.horizon, b.horizon, t),
    glow: mix3(a.glow, b.glow, t),
    sunDisc: mix3(a.sunDisc, b.sunDisc, t),
    key: mix3(a.key, b.key, t),
    ambient: mix3(a.ambient, b.ambient, t),
    flat: mix3(a.flat, b.flat, t),
    scene: mix3(a.scene, b.scene, t),
  };
}

function getCycleState(seconds) {
  const hours = (START_HOUR + (seconds / SECONDS_PER_DAY) * 24) % 24;
  const arc = ((hours - 6) / 12) * Math.PI;
  const sunDir = sunPath(arc);
  const moonDir = sunPath(arc + Math.PI);
  const el = sunDir[1];
  const palette = sampleSkyPalette(el);

  const sunVis = smoothstepRange(-0.035, 0.012, el);
  const moonVis = smoothstepRange(-0.02, 0.05, moonDir[1])
    * (0.28 + 0.72 * (1 - smoothstepRange(-0.06, 0.2, el)));
  const starAlpha = 1 - smoothstepRange(-0.2, -0.02, el);
  const twilight = smoothstepRange(-0.18, 0.035, el)
    * (1 - smoothstepRange(0.045, 0.3, el));
  const night = 1 - smoothstepRange(-0.2, 0.03, el);

  // Haze glow and key light follow the sun by day, the moon by night. Both
  // blend smoothly through the horizon band so lighting never pops at dusk.
  const lightBlend = smoothstepRange(-0.12, 0.12, el);
  const lx = sunDir[0] * lightBlend + moonDir[0] * (1 - lightBlend);
  const ly = sunDir[1] * lightBlend + moonDir[1] * (1 - lightBlend);
  const lz = sunDir[2] * lightBlend + moonDir[2] * (1 - lightBlend);
  const lightLen = Math.hypot(lx, ly, lz) || 1;
  const lightDir = [lx / lightLen, ly / lightLen, lz / lightLen];
  const sunH = Math.hypot(sunDir[0], sunDir[2]) || 1;
  const moonH = Math.hypot(moonDir[0], moonDir[2]) || 1;
  const sunWeight = smoothstepRange(-0.1, 0.05, el);
  let gx = (sunDir[0] / sunH) * sunWeight + (moonDir[0] / moonH) * (1 - sunWeight);
  let gz = (sunDir[2] / sunH) * sunWeight + (moonDir[2] / moonH) * (1 - sunWeight);
  const glowLen = Math.hypot(gx, gz);
  if (glowLen > 0.05) {
    gx /= glowLen;
    gz /= glowLen;
  } else {
    gx = moonDir[0] / moonH;
    gz = moonDir[2] / moonH;
  }

  return {
    hours,
    sunDir,
    moonDir,
    lightDir,
    glowDir: [gx, 0, gz],
    palette,
    sunVis,
    moonVis,
    starAlpha,
    twilight,
    fogDensity: FOG_DENSITY * (1 + 0.14 * twilight + 0.1 * night),
  };
}

// Ground texture & distance haze.
const GROUND_TEXTURE_URL = 'textures/ground.png';
const GROUND_TILE_METERS = 3.7;
const FOG_DENSITY = 0.0078;
const FOG_POWER = 1.35;
const NEAR_CLIP = 0.06;
const FAR_CLIP = 520;

// The charted world: one natural, irregular island inside a 35 x 35 km square.
// The open sea wraps the coast on every side, and the map edge is a hard bound
// for the walker. Coordinates are metres from the spawning clearing (0, 0);
// north is -Z, east is +X.
const WORLD_SIZE = 35000;
const WORLD_HALF = 17500;
const INV_WORLD_HALF = 1 / WORLD_HALF;

// Gentle rolling terrain near the clearing: two long swells plus a small
// ripple (about ±1.7 m). The same formula is used by the ground mesh, grass,
// trees and the camera, so everything stays rooted to the ground.
const TERRAIN = {
  a1: 1.05, f1: 0.048, p1: 0.7, q1: -0.35,
  a2: 0.5, f2: 0.092, p2: 1.9, dx2: 0.8, dz2: 0.6,
  a3: 0.22, f3: 0.165, p3: 0.3, dx3: 0.5, dz3: -0.866,
};

// Natural coastline. A radial baseline is warped by angular harmonics for
// broad lobes, finer wavelets for ragged coves, and a handful of broad bays
// and headlands. Values are normalised to the 35 km half-extent ([-1, 1]),
// leaving a ring of open water between the shore and the square map edge.
const COAST = {
  baseRadius: 0.775,
  harmonics: [
    { amp: 0.065, freq: 2, phase: 0.55 },
    { amp: 0.048, freq: 3, phase: -1.05 },
    { amp: 0.030, freq: 5, phase: 2.15 },
    { amp: 0.017, freq: 7, phase: 0.35 },
  ],
  // [centreU, centreV, radiusU, radiusV, strength] — negative cuts a bay,
  // positive pushes a headland or cape out into the sea.
  features: [
    [0.42, 0.40, 0.18, 0.24, -0.11],
    [-0.47, -0.46, 0.22, 0.14, -0.09],
    [0.74, -0.30, 0.13, 0.20, 0.085],
    [-0.24, 0.72, 0.17, 0.13, 0.07],
    [-0.74, 0.08, 0.13, 0.20, -0.09],
    [0.20, -0.72, 0.14, 0.12, -0.065],
  ],
  details: [
    { amp: 0.024, freq: 9, innerAmp: 2.3, innerFreq: 3, innerPhase: 0.7, phase: 1.4 },
    { amp: 0.012, freq: 15, innerAmp: 1.8, innerFreq: 5, innerPhase: -0.5, phase: 0.8 },
  ],
  landRamp: 0.020, // normalised run from the shore up to the full land height
};

// Broad highland relief away from the clearing. Below innerRadius the original
// rolling ground is untouched, so the starting meadow and its props still look
// exactly as they did; further out, long ridges rise up to about 40 m.
const HIGHLANDS = {
  innerRadius: 420,
  outerRadius: 2600,
  height: 36,
  base: 0.56,
  wave1Amp: 0.27, wave1Fx: 0.00052, wave1Fz: 0.00044, wave1P: 0.6, wave1Q: -0.3,
  wave2Amp: 0.20, wave2Fx: 0.00084, wave2Fz: -0.000744, wave2P: 2.1,
  wave3Amp: 0.11, wave3Fx: 0.002322, wave3Fz: 0.00135, wave3P: 0.4,
};

// Continental shelf and deep basin outside the coast (metres of depth below
// the shared water table, as a function of normalised distance from shore).
const OCEAN_DEPTHS = {
  shallowDepth: 0.85, shallowEnd: 0.006,
  midDepth: 3.6, midStart: 0.004, midEnd: 0.032,
  deepDepth: 28, deepStart: 0.024, deepEnd: 0.14,
};

// Water system: a shared water table fills smooth, world-anchored basins in
// the rolling terrain. Low-frequency domain-warped waves carve ponds, lakes
// and connecting channels across the island; each world also gets one starter
// pond just ahead of the clearing so the water is easy to find on a first walk.
const WATER_LEVEL = -1.05;
const WATER_BASIN_DEPTH = 1.5;
const MAX_WADE_DEPTH = 1.15;
const WATER_FADE_START = 240;
const WATER_FADE_END = 380;
const WATER_FIELD = {
  freqX: 0.047,
  freqZ: 0.041,
  edge: 0.62,
  center: 1.05,
  warpA: 0.85,
  warpB: 0.80,
  offset: [3.1, 7.4],
  phase: [0.8, 2.1, 4.3],
  starterPond: [-13, -21, 14],
};

function baseTerrainHeight(x, z) {
  const t = TERRAIN;
  return (
    t.a1 * Math.sin(x * t.f1 + t.p1) * Math.cos(z * t.f1 + t.q1) +
    t.a2 * Math.sin((x * t.dx2 + z * t.dz2) * t.f2 + t.p2) +
    t.a3 * Math.sin((x * t.dx3 + z * t.dz3) * t.f3 + t.p3)
  );
}

// Signed distance from the natural coastline in normalised map units
// (positive inland, negative out to sea).
function coastEdge(x, z) {
  const u = x * INV_WORLD_HALF;
  const v = z * INV_WORLD_HALF;
  const r = Math.hypot(u, v);
  const th = Math.atan2(v, u);
  let radius = COAST.baseRadius;
  for (let i = 0; i < COAST.harmonics.length; i++) {
    const h = COAST.harmonics[i];
    radius += h.amp * Math.sin(th * h.freq + h.phase);
  }
  let detail = 0;
  for (let i = 0; i < COAST.details.length; i++) {
    const d = COAST.details[i];
    detail += d.amp * Math.sin(th * d.freq + d.innerAmp * Math.sin(th * d.innerFreq + d.innerPhase) + d.phase);
  }
  let edge = radius + detail - r;
  for (let i = 0; i < COAST.features.length; i++) {
    const f = COAST.features[i];
    const du = (u - f[0]) / f[2];
    const dv = (v - f[1]) / f[3];
    edge += f[4] * Math.exp(-(du * du + dv * dv));
  }
  return edge;
}

function highlandHeight(x, z) {
  const h = HIGHLANDS;
  const away = smoothstepRange(h.innerRadius, h.outerRadius, Math.hypot(x, z));
  if (away <= 0) return 0;
  const ridge =
    h.base +
    h.wave1Amp * Math.sin(x * h.wave1Fx + h.wave1P) * Math.cos(z * h.wave1Fz + h.wave1Q) +
    h.wave2Amp * Math.sin(x * h.wave2Fx + z * h.wave2Fz + h.wave2P) +
    h.wave3Amp * Math.sin(x * h.wave3Fx + z * h.wave3Fz + h.wave3P);
  return away * Math.max(0, ridge) * h.height;
}

function oceanHeightFromEdge(edge) {
  const o = OCEAN_DEPTHS;
  const d = Math.max(0, -edge);
  const depth =
    o.shallowDepth * smoothstepRange(0, o.shallowEnd, d) +
    o.midDepth * smoothstepRange(o.midStart, o.midEnd, d) +
    o.deepDepth * smoothstepRange(o.deepStart, o.deepEnd, d);
  return WATER_LEVEL - depth;
}

function lakeNoiseField(x, z, offset, phase) {
  const f = WATER_FIELD;
  const a = x * f.freqX + offset[0];
  const b = z * f.freqZ + offset[1];
  const wa = a + f.warpA * Math.sin(b * 1.15 + phase[0]);
  const wb = b + f.warpB * Math.sin(a * 1.05 + phase[1]);
  return Math.sin(wa) * Math.cos(wb) + 0.42 * Math.sin(wa * 0.7 + wb * 0.9 + phase[2]);
}

function lakeKernelAt(x, z, offset, phase, starterPond) {
  const f = WATER_FIELD;
  let lake = smoothstepRange(f.edge, f.center, lakeNoiseField(x, z, offset, phase));
  if (starterPond && starterPond[2] > 0.01) {
    const dist = Math.hypot(x - starterPond[0], z - starterPond[1]);
    const radius = starterPond[2];
    const starter = 1 - smoothstepRange(radius * 0.35, radius, dist);
    if (starter > lake) lake = starter;
  }
  return lake;
}

function lakeKernel(x, z) {
  const f = WATER_FIELD;
  return lakeKernelAt(x, z, f.offset, f.phase, f.starterPond);
}

function terrainHeightWith(x, z, offset, phase, starterPond) {
  const edge = coastEdge(x, z);
  if (edge <= 0) return oceanHeightFromEdge(edge);
  const base = baseTerrainHeight(x, z) + highlandHeight(x, z);
  const lake = lakeKernelAt(x, z, offset, phase, starterPond);
  let height = base;
  if (lake > 0.0001) {
    const bottom = WATER_LEVEL - WATER_BASIN_DEPTH * lake;
    height = base + (bottom - base) * lake;
  }
  // Land rises out of the shallows at the shore before blending into the
  // rolling meadow and highland ridges.
  const ramp = smoothstepRange(0, COAST.landRamp, edge);
  return WATER_LEVEL + (height - WATER_LEVEL) * ramp;
}

function terrainHeight(x, z) {
  const edge = coastEdge(x, z);
  if (edge <= 0) return oceanHeightFromEdge(edge);
  const base = baseTerrainHeight(x, z) + highlandHeight(x, z);
  const lake = lakeKernel(x, z);
  let height = base;
  if (lake > 0.0001) {
    const bottom = WATER_LEVEL - WATER_BASIN_DEPTH * lake;
    height = base + (bottom - base) * lake;
  }
  const ramp = smoothstepRange(0, COAST.landRamp, edge);
  return WATER_LEVEL + (height - WATER_LEVEL) * ramp;
}

// Height the walker's feet rest at. Deep water acts like a gentle float: the
// wader's legs sink below the surface but their eyes always stay above it.
function walkSurfaceY(x, z) {
  return Math.max(terrainHeight(x, z), WATER_LEVEL - MAX_WADE_DEPTH);
}

function waterDepthAt(x, z) {
  return WATER_LEVEL - terrainHeight(x, z);
}

function terrainGradient(x, z) {
  const e = 0.5;
  return [
    (terrainHeight(x + e, z) - terrainHeight(x - e, z)) / (2 * e),
    (terrainHeight(x, z + e) - terrainHeight(x, z - e)) / (2 * e),
  ];
}

const glslNumber = (value) => Number(value).toFixed(6);

function coastGlsl() {
  const harmonics = COAST.harmonics
    .map((h) => `    + ${glslNumber(h.amp)} * sin(th * ${glslNumber(h.freq)} + ${glslNumber(h.phase)})`)
    .join('\n');
  const details = COAST.details
    .map((d) => `    + ${glslNumber(d.amp)} * sin(th * ${glslNumber(d.freq)} + ${glslNumber(d.innerAmp)} * sin(th * ${glslNumber(d.innerFreq)} + ${glslNumber(d.innerPhase)}) + ${glslNumber(d.phase)})`)
    .join('\n');
  const features = COAST.features
    .map((f) => {
      const u = glslNumber(f[0]);
      const v = glslNumber(f[1]);
      const ru = glslNumber(f[2]);
      const rv = glslNumber(f[3]);
      return `  fd = (q - vec2(${u}, ${v})) / vec2(${ru}, ${rv});\n  edge += ${glslNumber(f[4])} * exp(-dot(fd, fd));`;
    })
    .join('\n');
  return `float coastEdge(vec2 p) {
  vec2 q = p * ${glslNumber(INV_WORLD_HALF)};
  float r = length(q);
  // atan(0, 0) is undefined in GLSL, so pin the chart centre to a stable angle.
  float th = r > 1e-6 ? atan(q.y, q.x) : 0.0;
  float radius = ${glslNumber(COAST.baseRadius)}
${harmonics};
  float detail = 0.0
${details};
  float edge = radius + detail - r;
  vec2 fd;
${features}
  return edge;
}`;
}

const TERRAIN_GLSL = `
uniform vec2 uWaterOffset;
uniform vec3 uWaterPhase;
uniform vec4 uStarterPond; // x, z, radius, active
uniform float uWaterLevel;
uniform float uWaterDepth;

${coastGlsl()}

float highlandHeight(vec2 p) {
  float away = smoothstep(${glslNumber(HIGHLANDS.innerRadius)}, ${glslNumber(HIGHLANDS.outerRadius)}, length(p));
  if (away <= 0.0) return 0.0;
  float ridge = ${glslNumber(HIGHLANDS.base)}
    + ${glslNumber(HIGHLANDS.wave1Amp)} * sin(p.x * ${glslNumber(HIGHLANDS.wave1Fx)} + ${glslNumber(HIGHLANDS.wave1P)}) * cos(p.y * ${glslNumber(HIGHLANDS.wave1Fz)} + ${glslNumber(HIGHLANDS.wave1Q)})
    + ${glslNumber(HIGHLANDS.wave2Amp)} * sin(p.x * ${glslNumber(HIGHLANDS.wave2Fx)} + p.y * ${glslNumber(HIGHLANDS.wave2Fz)} + ${glslNumber(HIGHLANDS.wave2P)})
    + ${glslNumber(HIGHLANDS.wave3Amp)} * sin(p.x * ${glslNumber(HIGHLANDS.wave3Fx)} + p.y * ${glslNumber(HIGHLANDS.wave3Fz)} + ${glslNumber(HIGHLANDS.wave3P)});
  return away * max(0.0, ridge) * ${glslNumber(HIGHLANDS.height)};
}

float oceanHeight(float edge) {
  float d = max(0.0, -edge);
  float depth = ${glslNumber(OCEAN_DEPTHS.shallowDepth)} * smoothstep(0.0, ${glslNumber(OCEAN_DEPTHS.shallowEnd)}, d)
    + ${glslNumber(OCEAN_DEPTHS.midDepth)} * smoothstep(${glslNumber(OCEAN_DEPTHS.midStart)}, ${glslNumber(OCEAN_DEPTHS.midEnd)}, d)
    + ${glslNumber(OCEAN_DEPTHS.deepDepth)} * smoothstep(${glslNumber(OCEAN_DEPTHS.deepStart)}, ${glslNumber(OCEAN_DEPTHS.deepEnd)}, d);
  return uWaterLevel - depth;
}

float baseTerrainHeight(vec2 p) {
  return ${glslNumber(TERRAIN.a1)} * sin(p.x * ${glslNumber(TERRAIN.f1)} + ${glslNumber(TERRAIN.p1)}) * cos(p.y * ${glslNumber(TERRAIN.f1)} + ${glslNumber(TERRAIN.q1)})
    + ${glslNumber(TERRAIN.a2)} * sin((p.x * ${glslNumber(TERRAIN.dx2)} + p.y * ${glslNumber(TERRAIN.dz2)}) * ${glslNumber(TERRAIN.f2)} + ${glslNumber(TERRAIN.p2)})
    + ${glslNumber(TERRAIN.a3)} * sin((p.x * ${glslNumber(TERRAIN.dx3)} + p.y * ${glslNumber(TERRAIN.dz3)}) * ${glslNumber(TERRAIN.f3)} + ${glslNumber(TERRAIN.p3)});
}

float lakeNoiseField(vec2 p) {
  float a = p.x * ${glslNumber(WATER_FIELD.freqX)} + uWaterOffset.x;
  float b = p.y * ${glslNumber(WATER_FIELD.freqZ)} + uWaterOffset.y;
  float wa = a + ${glslNumber(WATER_FIELD.warpA)} * sin(b * 1.15 + uWaterPhase.x);
  float wb = b + ${glslNumber(WATER_FIELD.warpB)} * sin(a * 1.05 + uWaterPhase.y);
  return sin(wa) * cos(wb) + 0.42 * sin(wa * 0.7 + wb * 0.9 + uWaterPhase.z);
}

float lakeKernel(vec2 p) {
  float lake = smoothstep(${glslNumber(WATER_FIELD.edge)}, ${glslNumber(WATER_FIELD.center)}, lakeNoiseField(p));
  if (uStarterPond.w > 0.001) {
    float d = distance(p, uStarterPond.xy);
    float starter = 1.0 - smoothstep(uStarterPond.z * 0.35, uStarterPond.z, d);
    lake = max(lake, starter);
  }
  return lake;
}

float terrainHeight(vec2 p) {
  float edge = coastEdge(p);
  if (edge <= 0.0) return oceanHeight(edge);
  float base = baseTerrainHeight(p) + highlandHeight(p);
  float lake = lakeKernel(p);
  float h = base;
  if (lake > 0.0001) {
    float bottom = uWaterLevel - uWaterDepth * lake;
    h = mix(base, bottom, lake);
  }
  float ramp = smoothstep(0.0, ${glslNumber(COAST.landRamp)}, edge);
  return uWaterLevel + (h - uWaterLevel) * ramp;
}
`;

// Grass layers. Each layer is a tile of tufts, built once at start-up and
// repeated in whole periods around the camera by the vertex shader. Every
// blade fades to zero before its tile wraps at the edge, so the meadow stays
// anchored to the ground and seamless in every direction.
const GRASS_LAYERS = [
  {
    cellSize: 0.9,
    cells: 40, // period 36 m, covers +/-18 m; blades vanish by 16.5 m
    tufts: 3,
    blades: 6,
    segments: 3,
    seed: 11,
    fadeStart: 9.5,
    fadeEnd: 16.5,
    bare: 0.26, // lush clumps spill further into the worn patches
    sparse: 1.62,
    size: 1.04,
  },
  {
    cellSize: 1.8,
    cells: 36, // period 64.8 m, covers +/-32.4 m; blades vanish by 29 m
    tufts: 3,
    blades: 4,
    segments: 2,
    seed: 29,
    fadeStart: 13.0,
    fadeEnd: 29.0,
    bare: 0.16, // gentle clumping so the near clumps dissolve into cover
    sparse: 1.58,
    size: 1.25,
    far: true, // skipped on Low graphics quality
  },
];

// Shared clump pattern (tuned so the walk starts in a lush patch with a
// worn clearing just ahead and to the left).
const GRASS_FIELD = {
  macroFreq: 0.105,
  midFreq: 0.3,
  macroWeight: 0.6,
  macroOffset: [9.25, 16.4],
  midOffset: [26.3, 34.9],
};

// Spruce forest: deterministic world-anchored cells holding at most one tree.
// Only the cells around the camera are kept active, and distant trees fade
// completely into the haze before their cell is dropped.
const TREE_CELL_SIZE = 18;
const TREE_FADE_START = 124;
const TREE_FADE_END = 176;
const TREE_FOREST = {
  macroFreq: 0.036,
  midFreq: 0.09,
  macroWeight: 0.68,
  macroOffset: [0.0, 2.1],
  midOffset: [0.0, 0.0],
  groveStart: 0.36,
  groveEnd: 0.54,
  baseChance: 0.05,
  groveChance: 0.85,
  clearStart: 6.8,
  clearEnd: 10.5,
  sunKeep: 0.25,
};
const SUN_AZIMUTH = Math.atan2(SUN_DIR[0], -SUN_DIR[2]);

/* --------------------------------------------------------------------------
   Worlds — a seed reshuffles the spruce groves, grass clumps and their
   placement; the analytic terrain and spawn clearing stay shared so every
   world opens cleanly with the sun ahead-right.
   -------------------------------------------------------------------------- */

const DEFAULT_WORLD_SEED = 1033;
const DEFAULT_WORLD_LAYOUT = {
  treeSeed: 1033,
  pickupSeed: 4821,
  vegetationSeed: 2719,
  forestMacroOffset: [0.0, 2.1],
  forestMidOffset: [0.0, 0.0],
  grassMacroOffset: [9.25, 16.4],
  grassMidOffset: [26.3, 34.9],
  grassSeeds: [11, 29],
  waterOffset: [3.1, 7.4],
  waterPhase: [0.8, 2.1, 4.3],
  starterPond: [-13, -21, 14],
};
let worldSeed = DEFAULT_WORLD_SEED;
let worldLayout = DEFAULT_WORLD_LAYOUT;
let worldGrassSeeds = DEFAULT_WORLD_LAYOUT.grassSeeds.slice();

// Starter pickups and the first steps of the clearing must stay on dry land.
const SPAWN_DRY_POINTS = [
  [0, 0], [0, -2.05], [0.85, -2.05], [-1.15, -2.05], [1.55, -3.75],
  [-3.05, -3.55], [3.25, -3.45], [-2.35, -5.45], [4.35, -3.15],
];

function deriveWorldLayout(seed) {
  if (seed === DEFAULT_WORLD_SEED) {
    return {
      treeSeed: DEFAULT_WORLD_LAYOUT.treeSeed,
      pickupSeed: DEFAULT_WORLD_LAYOUT.pickupSeed,
      vegetationSeed: DEFAULT_WORLD_LAYOUT.vegetationSeed,
      forestMacroOffset: DEFAULT_WORLD_LAYOUT.forestMacroOffset.slice(),
      forestMidOffset: DEFAULT_WORLD_LAYOUT.forestMidOffset.slice(),
      grassMacroOffset: DEFAULT_WORLD_LAYOUT.grassMacroOffset.slice(),
      grassMidOffset: DEFAULT_WORLD_LAYOUT.grassMidOffset.slice(),
      grassSeeds: DEFAULT_WORLD_LAYOUT.grassSeeds.slice(),
      waterOffset: DEFAULT_WORLD_LAYOUT.waterOffset.slice(),
      waterPhase: DEFAULT_WORLD_LAYOUT.waterPhase.slice(),
      starterPond: DEFAULT_WORLD_LAYOUT.starterPond.slice(),
    };
  }

  const rand = mulberry32((seed ^ 0x5bd1e995) >>> 0);
  const range = (min, max) => min + (max - min) * rand();
  const treeSeed = Math.floor(rand() * 1e9);
  const pickupSeed = Math.floor(rand() * 1e9);
  const forestMacroOffset = [range(0, 100), range(0, 100)];
  const forestMidOffset = [range(0, 100), range(0, 100)];
  const grassSeeds = [Math.floor(rand() * 99999) + 1, Math.floor(rand() * 99999) + 1];

  // Prefer grass clump offsets that put a decent tuft patch inside the
  // starting clearing, so every fresh world reads as a meadow, not bare soil.
  let grassMacroOffset = [range(0, 100), range(0, 100)];
  let grassMidOffset = [range(0, 100), range(0, 100)];
  for (let attempt = 0; attempt < 16; attempt++) {
    const macroOffset = [range(0, 100), range(0, 100)];
    const midOffset = [range(0, 100), range(0, 100)];
    const macro = valueNoise(macroOffset[0], macroOffset[1]);
    const mid = valueNoise(midOffset[0], midOffset[1]);
    const val = macro * GRASS_FIELD.macroWeight + mid * (1 - GRASS_FIELD.macroWeight);
    grassMacroOffset = macroOffset;
    grassMidOffset = midOffset;
    if (val >= 0.5 && val <= 0.78) break;
  }

  // New-world extras are drawn after the original fields so every existing
  // seed keeps its exact groves, pickups and grass clumps.
  const vegetationSeed = Math.floor(rand() * 1e9);
  let waterOffset = DEFAULT_WORLD_LAYOUT.waterOffset.slice();
  let waterPhase = DEFAULT_WORLD_LAYOUT.waterPhase.slice();
  let starterPond = DEFAULT_WORLD_LAYOUT.starterPond.slice();
  for (let attempt = 0; attempt < 36; attempt++) {
    const offset = [range(0, 100), range(0, 100)];
    const phase = [range(0, Math.PI * 2), range(0, Math.PI * 2), range(0, Math.PI * 2)];
    const side = rand() < 0.5 ? -1 : 1;
    const angle = -Math.PI / 2 + side * range(0.25, 0.95);
    const dist = range(18, 24);
    const radius = range(11.5, 14.5);
    const pond = [Math.cos(angle) * dist, Math.sin(angle) * dist, radius];
    if (dist - radius * 0.62 < 10.5) continue;
    let dry = true;
    for (const point of SPAWN_DRY_POINTS) {
      if (terrainHeightWith(point[0], point[1], offset, phase, pond) < WATER_LEVEL + 0.62) {
        dry = false;
        break;
      }
    }
    if (!dry) continue;
    if (terrainHeightWith(pond[0], pond[1], offset, phase, pond) > WATER_LEVEL - 0.7) continue;
    waterOffset = offset;
    waterPhase = phase;
    starterPond = pond;
    break;
  }

  return {
    treeSeed,
    pickupSeed,
    vegetationSeed,
    forestMacroOffset,
    forestMidOffset,
    grassMacroOffset,
    grassMidOffset,
    grassSeeds,
    waterOffset,
    waterPhase,
    starterPond,
  };
}

function formatWorldSeed(seed) {
  return `#${String(seed).padStart(6, '0')}`;
}

function updateWorldLabels() {
  worldSeedEl.textContent = formatWorldSeed(worldSeed);
  worldNote.textContent = worldSeed === DEFAULT_WORLD_SEED
    ? 'The first clearing'
    : 'A fresh clearing';
}

/* --------------------------------------------------------------------------
   Settings — field of view, frame-rate limit and graphics quality
   -------------------------------------------------------------------------- */

const SETTINGS_KEY = 'flat.settings.v1';
const WORLD_KEY = 'flat.world.v1';
const FOV_MIN = 60;
const FOV_MAX = 100;
const DEFAULT_SETTINGS = { fov: 72, frameRate: 0, quality: 'auto', sound: true };
const QUALITY_PRESETS = {
  auto: {
    pixelRatioCap: 2,
    farGrass: true,
    treeFadeStart: TREE_FADE_START,
    treeFadeEnd: TREE_FADE_END,
    vegFadeStart: 40,
    vegFadeEnd: 52,
    aniso: 'auto',
    note: 'Adapts resolution and detail to this device. Recommended.',
  },
  low: {
    pixelRatioCap: 0.85,
    farGrass: false,
    treeFadeStart: 72,
    treeFadeEnd: 104,
    vegFadeStart: 25,
    vegFadeEnd: 35,
    aniso: 0,
    note: 'Lower resolution, near grass only, a shorter forest view and nearby undergrowth.',
  },
  medium: {
    pixelRatioCap: 1.4,
    farGrass: true,
    treeFadeStart: 102,
    treeFadeEnd: 144,
    vegFadeStart: 34,
    vegFadeEnd: 45,
    aniso: 4,
    note: 'Balanced resolution, full grass, undergrowth and a medium forest view.',
  },
  high: {
    pixelRatioCap: 2,
    farGrass: true,
    treeFadeStart: TREE_FADE_START,
    treeFadeEnd: TREE_FADE_END,
    vegFadeStart: 40,
    vegFadeEnd: 52,
    aniso: 'max',
    note: 'Full resolution, full grass, the farthest trees, undergrowth and sharpest ground.',
  },
};

let settings = { ...DEFAULT_SETTINGS };
let currentPreset = QUALITY_PRESETS.auto;
let settingsOpen = false;
let settingsOrigin = 'title';

function loadStoredState() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        const fov = Number(parsed.fov);
        if (Number.isFinite(fov)) settings.fov = clamp(Math.round(fov), FOV_MIN, FOV_MAX);
        const frameRate = Number(parsed.frameRate);
        if ([0, 30, 60, 120].includes(frameRate)) settings.frameRate = frameRate;
        if (typeof parsed.quality === 'string' && Object.prototype.hasOwnProperty.call(QUALITY_PRESETS, parsed.quality)) {
          settings.quality = parsed.quality;
        }
        if (typeof parsed.sound === 'boolean') settings.sound = parsed.sound;
      }
    }
  } catch (error) {
    // Storage can be unavailable (private mode, sandboxed frames): use defaults.
  }
  try {
    const savedSeed = Number(localStorage.getItem(WORLD_KEY));
    if (Number.isInteger(savedSeed) && savedSeed >= 1 && savedSeed <= 999999) worldSeed = savedSeed;
  } catch (error) {
    // Ignore unavailable storage.
  }
}

function persistSettings() {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (error) {
    // Settings still apply for this session.
  }
}

function persistWorld() {
  try {
    localStorage.setItem(WORLD_KEY, String(worldSeed));
  } catch (error) {
    // World stays active for this session.
  }
}

const WIND_DIRECTION = (() => {
  const x = 0.83;
  const z = 0.56;
  const length = Math.hypot(x, z);
  return [x / length, z / length];
})();

/* --------------------------------------------------------------------------
   Shaders
   -------------------------------------------------------------------------- */

const SKY_VERTEX_SHADER = `#version 300 es
in vec2 aPos;
out vec2 vNdc;

void main() {
  vNdc = aPos;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const SKY_FRAGMENT_SHADER = `#version 300 es
precision highp float;

in vec2 vNdc;
out vec4 outColor;

uniform vec3 uCamRight;
uniform vec3 uCamUp;
uniform vec3 uCamForward;
uniform vec3 uSunDir;
uniform vec3 uMoonDir;
uniform vec3 uSunHorizon;
uniform vec3 uZenithCol;
uniform vec3 uHorizonCol;
uniform vec3 uGlowTint;
uniform vec3 uSunDiscCol;
uniform vec3 uMoonCol;
uniform float uSunVis;
uniform float uMoonVis;
uniform float uStarAlpha;
uniform float uTwilight;
uniform float uTime;
uniform float uTanHalfFov;
uniform float uAspect;

float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

// Procedural star field on a spherical grid. Only a quarter of cells hold a
// star so the sky stays sparse and believable.
float starField(vec3 rd) {
  float azimuth = atan(rd.z, rd.x) / 6.2831853;
  float elevation = asin(clamp(rd.y, -1.0, 1.0)) / 1.5707963;
  vec2 uv = vec2(azimuth * 150.0, elevation * 105.0);
  vec2 cell = floor(uv);
  vec2 f = fract(uv) - 0.5;
  float rnd = hash21(cell);
  vec2 offset = (vec2(hash21(cell + 17.3), hash21(cell + 41.7)) - 0.5) * 0.68;
  float d = length(f - offset);
  float point = smoothstep(0.115, 0.015, d);
  float presence = step(0.74, rnd);
  float size = mix(0.55, 1.25, fract(rnd * 13.37));
  float brightness = mix(0.3, 1.0, pow(fract(rnd * 41.17), 3.0));
  float twinkle = 0.8 + 0.2 * sin(uTime * (1.4 + fract(rnd * 7.1) * 2.4) + rnd * 40.0);
  return presence * point * size * brightness * twinkle;
}

void main() {
  vec3 rd = normalize(
    uCamForward
    + uCamRight * (vNdc.x * uAspect * uTanHalfFov)
    + uCamUp * (vNdc.y * uTanHalfFov)
  );

  // The haze at the horizon is shared by ground and sky, so they meet seamlessly.
  vec3 rdFlat = normalize(vec3(rd.x, 0.0, rd.z) + vec3(0.0, 0.0, 1e-6));
  float sdH = max(dot(rdFlat, uSunHorizon), 0.0);
  float horizonGlow = pow(sdH, 64.0) * 0.08 + pow(sdH, 10.0) * 0.05;
  vec3 horizonCol = uHorizonCol + uGlowTint * horizonGlow;

  float h = clamp(rd.y, 0.0, 1.0);
  float grad = 1.0 - pow(1.0 - h, 2.35);
  vec3 sky = mix(horizonCol, uZenithCol, grad);

  // A warm/cool band hugs the horizon through dawn and dusk.
  sky += vec3(0.95, 0.42, 0.24) * (uTwilight * 0.22 * exp(-h * 9.0) * (0.35 + 0.65 * sdH));

  // Stars and the moon own the night sky.
  if (uStarAlpha > 0.002) {
    float fade = smoothstep(0.015, 0.18, rd.y);
    float twinkles = starField(rd);
    vec3 starCol = mix(vec3(0.84, 0.90, 1.0), vec3(1.0, 0.95, 0.86), fract(twinkles * 37.0));
    sky += starCol * (twinkles * uStarAlpha * fade);
  }

  if (uMoonVis > 0.002) {
    float md = max(dot(rd, uMoonDir), 0.0);
    float mAbove = smoothstep(-0.005, 0.03, rd.y);
    float mHalo = (pow(md, 900.0) * 0.22 + pow(md, 90.0) * 0.07 + pow(md, 14.0) * 0.035) * uMoonVis * mAbove;
    sky += uMoonCol * mHalo;
    float mDisc = smoothstep(0.99968, 0.99984, md) * uMoonVis * mAbove;
    sky = mix(sky, uMoonCol, mDisc);
    // Soft earthshine rim on the dark limb of the moon.
    sky += uMoonCol * pow(md, 1600.0) * 0.25 * uMoonVis * mAbove;
  }

  // Sun halo and disc; both fade out as the sun sinks below the horizon.
  if (uSunVis > 0.002) {
    float sd = max(dot(rd, uSunDir), 0.0001);
    float above = smoothstep(0.0, 0.05, rd.y);
    float sunFade = uSunVis * above;
    float glow = (pow(sd, 1200.0) * 0.25 + pow(sd, 200.0) * 0.08 + pow(sd, 32.0) * 0.05) * sunFade;
    sky += uGlowTint * glow;

    float disc = smoothstep(0.99958, 0.99980, sd) * sunFade;
    sky = mix(sky, uSunDiscCol, disc);
    sky += uGlowTint * pow(sd, 2400.0) * 0.2 * sunFade;
  }

  vec3 col = clamp(sky, 0.0, 1.0);
  // A whisper of dithering keeps the sky gradient free of banding.
  float dither = (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
  outColor = vec4(col + dither, 1.0);
}
`;

/* --------------------------------------------------------------------------
   Ground shaders — a camera-centred terrain mesh raised by the shared height
   field. Vertex positions and normals come from TERRAIN_GLSL, so the surface
   is smooth and the grass, trees and rocks can root in it exactly.
   -------------------------------------------------------------------------- */

const GROUND_VERTEX_SHADER = `#version 300 es
precision highp float;

in vec2 aOffset;
uniform mat4 uViewProj;
uniform vec3 uCamPos;

${TERRAIN_GLSL}

out vec3 vWorld;
out vec3 vNormal;
out float vEdge;

void main() {
  vec2 xz = uCamPos.xz + aOffset;
  float h = terrainHeight(xz);
  vec3 world = vec3(xz.x, h, xz.y);
  vWorld = world;
  vEdge = coastEdge(xz);
  // Finite-difference normal so the pond banks catch the same rolling light.
  float e = 0.32;
  float hx = terrainHeight(xz + vec2(e, 0.0));
  float hz = terrainHeight(xz + vec2(0.0, e));
  vNormal = normalize(vec3(h - hx, e, h - hz));
  gl_Position = uViewProj * vec4(world, 1.0);
}
`;

const GROUND_FRAGMENT_SHADER = `#version 300 es
precision highp float;

in vec3 vWorld;
in vec3 vNormal;
in float vEdge;
out vec4 outColor;

uniform vec3 uCamPos;
uniform vec3 uLightDir;
uniform vec3 uFlatLight;
uniform vec3 uSunHorizon;
uniform vec3 uHorizonCol;
uniform vec3 uGlowTint;
uniform sampler2D uGround;
uniform float uTile;
uniform float uLodBias;
uniform float uFogDensity;
uniform float uFogPower;
uniform vec2 uGrassMacroOffset;
uniform vec2 uGrassMidOffset;
uniform float uWaterLevel;
uniform float uTime;

float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i), b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0)), d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

void main() {
  vec2 p = vWorld.xz;
  float dist = distance(vWorld, uCamPos);
  float edge = vEdge;

  // Shared grass clump field: lush mossy patches under thick tufts, worn warm
  // soil where the meadow is bare. Used here so ground and tufts agree.
  float grassMacro = vnoise(p * ${glslNumber(GRASS_FIELD.macroFreq)} + uGrassMacroOffset);
  float grassMid = vnoise(p * ${glslNumber(GRASS_FIELD.midFreq)} + uGrassMidOffset);
  float fieldVal = grassMacro * ${glslNumber(GRASS_FIELD.macroWeight)} + grassMid * ${glslNumber(1 - GRASS_FIELD.macroWeight)};
  float lush = smoothstep(0.3, 0.58, fieldVal);
  float dry = smoothstep(0.58, 0.34, grassMacro);

  // Forest floor: dirt, fallen leaves, gravel and sticks. The fine texture
  // fades into its broad mip far away so grazing angles stay clean and calm.
  float detail = 1.0 - smoothstep(18.0, 110.0, dist);
  vec3 fine = texture(uGround, p / uTile, uLodBias).rgb;
  vec3 broad = texture(uGround, p / uTile, 5.5).rgb;
  vec3 ground = mix(broad, fine, detail);

  // Broad soil drifts and small patchiness break up the repeating tile.
  float drift = grassMid;
  float patches = vnoise(p * 0.17 + vec2(11.3, 4.7));
  ground *= 0.9 + patches * 0.2;
  ground *= mix(vec3(1.04, 1.0, 0.94), vec3(0.97, 1.0, 0.97), drift);

  // Moss and short turf between the modelled blades, so the far meadow reads
  // as living ground instead of plain dirt after the tufts fade out.
  vec3 mossCol = mix(vec3(0.26, 0.36, 0.15), vec3(0.40, 0.47, 0.20), patches);
  float mossMix = lush * (0.52 + 0.24 * smoothstep(12.0, 70.0, dist));
  ground = mix(ground, ground * 0.58 + mossCol * 0.46, mossMix);
  // Worn, dry earth on the bare patches.
  ground = mix(ground, ground * vec3(1.1, 0.99, 0.85), dry * 0.26);

  // Damp clay and pale silt along the waterline, then a dark muddy bed with
  // slow light caustics beneath the ponds.
  float wetBand = smoothstep(uWaterLevel + 0.62, uWaterLevel + 0.02, vWorld.y);
  vec3 silt = vec3(0.36, 0.31, 0.21) * (0.78 + 0.3 * patches) * mix(vec3(1.04, 0.98, 0.9), vec3(0.92, 1.0, 1.0), drift);
  ground = mix(ground, mix(ground * 0.66, silt, 0.52), wetBand * 0.62);

  // Pale sand along the island's beaches and across the shallow shelf.
  vec3 sandCol = vec3(0.60, 0.54, 0.38) * (0.84 + 0.26 * patches) * mix(vec3(1.05, 1.0, 0.9), vec3(0.94, 1.0, 1.0), drift);
  float beach = smoothstep(-0.009, -0.0005, edge) * (1.0 - smoothstep(0.008, 0.019, edge));
  beach *= smoothstep(uWaterLevel + 0.02, uWaterLevel + 0.42, vWorld.y);
  ground = mix(ground, sandCol, beach * 0.7);

  float submerged = smoothstep(uWaterLevel + 0.02, uWaterLevel - 0.24, vWorld.y);
  if (submerged > 0.001) {
    vec2 cp = p * 2.35;
    float c1 = sin(cp.x + uTime * 0.72 + sin(cp.y * 1.35 + uTime * 0.42) * 1.15);
    float c2 = sin(cp.y * 1.18 - uTime * 0.58 + sin(cp.x * 1.62 - uTime * 0.31) * 0.95);
    float caustic = smoothstep(0.18, 0.92, c1 * c2 * 0.5 + 0.5);
    vec3 bed = mix(ground * 0.45, vec3(0.17, 0.155, 0.105) * (0.72 + 0.35 * patches), 0.65);
    ground = mix(ground, bed, submerged * 0.82);
    ground += vec3(0.12, 0.15, 0.10) * uFlatLight * caustic * submerged * 0.55;
  }
  float shelf = (1.0 - smoothstep(-0.055, -0.004, edge)) * smoothstep(-0.11, -0.05, edge);
  ground = mix(ground, sandCol * 0.78, shelf * 0.52);

  // Gentle daylight lift so the floor sits well under the pale sky.
  ground = ground * 1.08 + vec3(0.012, 0.012, 0.006);

  // Time-of-day light plus slope relief: sunlit faces warm and bright, lee
  // slopes cool and dusky, with hollows a little damper than the crowns.
  vec3 n = normalize(vNormal);
  float relief = clamp((dot(n, uLightDir) - uLightDir.y) * 3.2, -0.55, 0.55);
  ground *= uFlatLight * (1.0 + relief * 0.5);
  ground *= mix(vec3(0.93, 0.96, 1.02), vec3(1.05, 1.02, 0.95), clamp(relief * 1.5 + 0.5, 0.0, 1.0));
  float hollow = smoothstep(-1.2, 1.1, vWorld.y);
  ground *= mix(0.86, 1.05, hollow);

  // Distance haze swallows the meadow at the horizon.
  float fog = 1.0 - exp(-pow(dist * uFogDensity, uFogPower));
  vec3 rdFlat = normalize(vec3(p.x - uCamPos.x, 0.0, p.y - uCamPos.z) + vec3(1e-6, 0.0, 0.0));
  float sdH = max(dot(rdFlat, uSunHorizon), 0.0);
  float glow = pow(sdH, 64.0) * 0.08 + pow(sdH, 10.0) * 0.05;
  vec3 horizonCol = uHorizonCol + uGlowTint * glow;
  vec3 col = clamp(mix(ground, horizonCol, fog), 0.0, 1.0);

  float dither = (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
  outColor = vec4(col + dither, 1.0);
}
`;

/* --------------------------------------------------------------------------
   Grass shaders — instanced, procedurally shaped blades.
   One shared blade strip is drawn for every tuft blade in a camera-centred
   periodic grid; positions, colours and wind are derived in the vertex shader.
   -------------------------------------------------------------------------- */

const GRASS_VERTEX_SHADER = `#version 300 es
precision highp float;

layout(location = 0) in vec2 aBlade;   // x: side (-1 or 1), y: 0 at root .. 1 at tip
layout(location = 1) in vec2 aBase;    // root position inside the periodic grass tile
layout(location = 2) in vec4 aParams;  // heading, lean, height, width
layout(location = 3) in vec2 aTint;    // dryness, colour variation

uniform mat4 uViewProj;
uniform vec3 uCamPos;
uniform vec3 uSunHorizon;
uniform float uTime;
uniform float uPeriod;
uniform float uFadeStart;
uniform float uFadeEnd;
uniform float uWind;
uniform vec2 uWindDir;
uniform float uFogDensity;
uniform float uFogPower;
uniform vec3 uHorizonCol;
uniform vec3 uGlowTint;
uniform vec3 uSceneLight;
uniform vec3 uLightDir;
uniform vec3 uKeyColor;

out vec3 vColor;
out vec3 vFogColor;
out float vFog;

${TERRAIN_GLSL}

void main() {
  // Repeat the prebuilt grass tile in whole periods around the camera. A
  // clump only jumps to its next copy past uFadeEnd, where it is invisible.
  vec2 wrappedBase = aBase + floor((uCamPos.xz - aBase) / uPeriod + 0.5) * uPeriod;
  vec2 toCam = wrappedBase - uCamPos.xz;
  float dist = length(toCam);
  float fade = 1.0 - smoothstep(uFadeStart, uFadeEnd, dist);
  if (fade <= 0.002) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }

  // Root every tuft in the rolling terrain, and thin the blades out as the
  // root approaches the waterline so open water and silt stay clear.
  float groundY = terrainHeight(wrappedBase);
  float shoreDry = smoothstep(uWaterLevel - 0.02, uWaterLevel + 0.24, groundY);
  if (shoreDry <= 0.01) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }

  float heading = aParams.x;
  float lean = aParams.y;
  float height = aParams.z * fade * shoreDry;
  float width = aParams.w * fade * mix(0.55, 1.0, shoreDry);
  float dryness = aTint.x;
  float vary = aTint.y;

  // Palette: deep green at the root, sunlit tips, straw-coloured dry blades.
  vec3 greenDeep = vec3(0.105, 0.180, 0.068);
  vec3 greenMid = vec3(0.239, 0.365, 0.118);
  vec3 greenTip = vec3(0.451, 0.557, 0.208);
  vec3 dryDeep = vec3(0.245, 0.212, 0.098);
  vec3 dryMid = vec3(0.463, 0.400, 0.184);
  vec3 dryTip = vec3(0.722, 0.643, 0.325);
  vec3 cDeep = mix(greenDeep, dryDeep, dryness);
  vec3 cMid = mix(greenMid, dryMid, dryness);
  vec3 cTip = mix(greenTip, dryTip, dryness);
  cMid *= vec3(1.0 + vary, 1.0 + vary * 0.25, 1.0 - vary * 0.7);
  cTip *= vec3(1.0 + vary * 0.6, 1.0 + vary * 0.2, 1.0 - vary * 0.5);

  // Blade shape: the centreline arcs over in the lean direction and the
  // edges taper from a broad root to a soft point.
  float t = aBlade.y;
  float side = aBlade.x;
  float bendX = lean * t * t * height * 0.9;
  float y = t * height * (1.0 - 0.20 * lean * t * t);
  float wProfile = (0.58 + 0.42 * sin(3.14159 * min(1.0, t * 1.3))) * pow(1.0 - t, 0.55);
  float halfW = 0.5 * width * wProfile;

  // Wind: slow rolling gusts plus a lighter flutter, strongest at the tips.
  float phase = wrappedBase.x * 0.63 + wrappedBase.y * 0.81 + aBase.x * 1.7 + aTint.y * 4.0;
  float gust = sin(uTime * 0.85 + wrappedBase.x * 0.11 + wrappedBase.y * 0.08) * 0.5 + 0.5;
  float flutter = sin(uTime * 1.9 + phase) * 0.5 + sin(uTime * 3.3 + phase * 1.7) * 0.2;
  float bendPow = t * t;
  vec2 windXZ = uWindDir * (flutter * 0.55 + gust * 0.75) * uWind * bendPow * (height / 0.45) * 0.14;
  windXZ += vec2(-uWindDir.y, uWindDir.x) * sin(uTime * 2.4 + phase * 1.3) * 0.5 * uWind * bendPow * 0.04;

  vec2 leanDir = vec2(cos(heading), sin(heading));
  vec2 sideDir = vec2(-leanDir.y, leanDir.x);
  vec2 xz = wrappedBase + leanDir * bendX + sideDir * (side * halfW) + windXZ;

  vec3 worldPos = vec3(xz.x, groundY + y, xz.y);
  gl_Position = uViewProj * vec4(worldPos, 1.0);

  // Shading: darker roots, brighter tips, a warm lift on blades leaning sunward.
  vec3 col = mix(cDeep, cMid, smoothstep(0.0, 0.5, t));
  col = mix(col, cTip, smoothstep(0.45, 1.0, t));
  float sunFacing = dot(leanDir, normalize(uSunHorizon.xz + vec2(1e-5)));
  col *= mix(0.68, 1.0, smoothstep(0.0, 0.45, t));
  col *= 0.94 + 0.10 * sunFacing + 0.12 * t;
  col *= uSceneLight;

  // Thin-blade translucency: looking toward the key light makes tips glow.
  vec3 viewVec = normalize(uCamPos - worldPos);
  float through = pow(max(dot(-viewVec, normalize(uLightDir)), 0.0), 3.0);
  col += cTip * uKeyColor * through * t * 0.24;

  // Horizon haze, matched to the ground shader's directional glow.
  float fog = 1.0 - exp(-pow(dist * uFogDensity, uFogPower));
  vec2 hd = normalize(toCam + vec2(1e-5));
  float sdH = max(dot(hd, normalize(uSunHorizon.xz + vec2(1e-5))), 0.0);
  float glow = pow(sdH, 64.0) * 0.08 + pow(sdH, 10.0) * 0.05;

  vColor = col;
  vFog = fog;
  vFogColor = uHorizonCol + uGlowTint * glow;
}
`;

const GRASS_FRAGMENT_SHADER = `#version 300 es
precision highp float;

in vec3 vColor;
in vec3 vFogColor;
in float vFog;
out vec4 outColor;

float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  vec3 col = mix(vColor, vFogColor, vFog);
  col = clamp(col, 0.0, 1.0);
  float dither = (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
  outColor = vec4(col + dither, 1.0);
}
`;

/* --------------------------------------------------------------------------
   Water shaders — a camera-centred water table sampled over the carved basins.
   The vertex pass reads the shared terrain height to know the depth of every
   basin, then the fragment pass draws a flat, translucent surface with sky
   reflection, fresnel, sun/moon glints, shore foam and walker ripples.
   -------------------------------------------------------------------------- */

const WATER_VERTEX_SHADER = `#version 300 es
precision highp float;

in vec2 aOffset;
uniform mat4 uViewProj;
uniform vec3 uCamPos;
uniform float uTime;
uniform float uWind;
uniform float uFadeStart;
uniform float uFadeEnd;
uniform float uFogDensity;
uniform float uFogPower;
uniform vec3 uHorizonCol;
uniform vec3 uGlowTint;
uniform vec3 uSunHorizon;

${TERRAIN_GLSL}

out vec3 vWorld;
out float vDepth;
out float vFog;
out vec3 vFogColor;
out float vOcean;

void main() {
  vec2 xz = uCamPos.xz + aOffset;
  float ground = terrainHeight(xz);
  float depth = uWaterLevel - ground;
  float edge = coastEdge(xz);
  vOcean = smoothstep(0.003, -0.003, edge);
  vec2 toCam = xz - uCamPos.xz;
  float dist = length(toCam);
  float edgeFade = 1.0 - smoothstep(uFadeStart, uFadeEnd, dist);

  // Calm, depth-damped swells; the surface stays flat right at the shore.
  float waveAmp = 0.018 * uWind * clamp(depth, 0.0, 0.65) * edgeFade;
  float wave = sin(xz.x * 0.52 + xz.y * 0.24 + uTime * 1.05)
    + 0.62 * sin(xz.y * 0.61 - xz.x * 0.31 - uTime * 0.87)
    + 0.35 * sin((xz.x + xz.y) * 0.95 + uTime * 1.6);
  vec3 world = vec3(xz.x, uWaterLevel + wave * waveAmp, xz.y);
  gl_Position = uViewProj * vec4(world, 1.0);

  vWorld = world;
  vDepth = depth;

  float fog = 1.0 - exp(-pow(dist * uFogDensity, uFogPower));
  fog = max(fog, smoothstep(uFadeStart + 18.0, uFadeEnd, dist));
  vec2 hd = normalize(toCam + vec2(1e-5));
  float sdH = max(dot(hd, normalize(uSunHorizon.xz + vec2(1e-5))), 0.0);
  float glow = pow(sdH, 64.0) * 0.08 + pow(sdH, 10.0) * 0.05;
  vFog = clamp(fog, 0.0, 1.0);
  vFogColor = uHorizonCol + uGlowTint * glow;
}
`;

const WATER_FRAGMENT_SHADER = `#version 300 es
precision highp float;

in vec3 vWorld;
in float vDepth;
in float vFog;
in vec3 vFogColor;
in float vOcean;
out vec4 outColor;

uniform vec3 uCamPos;
uniform vec3 uLightDir;
uniform vec3 uKeyColor;
uniform vec3 uAmbientColor;
uniform vec3 uSceneLight;
uniform vec3 uZenithCol;
uniform vec3 uHorizonCol;
uniform vec3 uGlowTint;
uniform vec3 uSunHorizon;
uniform float uTime;
uniform float uWind;
uniform vec4 uRipple; // x, z, strength, unused

float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  // Land pixels inside the flat water mesh are discarded; the shoreline
  // alpha fade hides the mesh edge where it meets the terrain.
  if (vDepth <= 0.006) discard;

  vec2 p = vWorld.xz;
  float t = uTime;
  float calm = 0.6 + 0.4 * uWind;

  // Layered analytic ripples for the surface normal.
  float a1 = p.x * 0.85 + p.y * 0.38 + t * 1.25;
  float a2 = p.y * 1.05 - p.x * 0.55 - t * 0.95;
  float a3 = (p.x + p.y) * 2.1 + t * 1.9;
  float a4 = (p.x - p.y * 0.7) * 3.4 - t * 2.4;
  float dx = cos(a1) * 0.060 + cos(a2) * 0.045 + cos(a3) * 0.014 + cos(a4) * 0.006;
  float dz = cos(a1) * 0.027 - cos(a2) * 0.086 + cos(a3) * 0.014 - cos(a4) * 0.008;
  dx *= calm;
  dz *= calm;

  // Concentric rings spreading from a wading walker.
  if (uRipple.z > 0.001) {
    vec2 rd = p - uRipple.xy;
    float r = length(rd) + 1e-4;
    float ringPhase = r * 6.2 - t * 6.4;
    float amp = uRipple.z * 0.15 * smoothstep(0.0, 0.45, r) * exp(-r * 0.22);
    dx += (rd.x / r) * cos(ringPhase) * amp * 1.6;
    dz += (rd.y / r) * cos(ringPhase) * amp * 1.6;
  }

  vec3 n = normalize(vec3(-dx, 1.0, -dz));
  vec3 V = normalize(uCamPos - vWorld);
  float ndv = max(dot(n, V), 0.0);
  float fresnel = 0.025 + 0.975 * pow(1.0 - ndv, 5.0);

  // Reflected sky gradient and a warm/cool horizon glow toward the sun or moon.
  vec3 R = reflect(-V, n);
  if (R.y < 0.0) R.y = -R.y;
  vec3 reflection = mix(uHorizonCol, uZenithCol, smoothstep(0.02, 0.55, R.y));
  vec2 glowXZ = normalize(uSunHorizon.xz + vec2(1e-5));
  float glowRefl = pow(max(dot(normalize(R.xz + vec2(1e-5)), glowXZ), 0.0), 6.0)
    * (1.0 - smoothstep(0.0, 0.6, R.y));
  reflection += uGlowTint * glowRefl * 0.35;

  // Water body: green-brown pond shallows, bright turquoise sea shelf and
  // cool deep ocean water.
  float deep = smoothstep(0.0, 0.95, vDepth);
  vec3 pondShallow = vec3(0.17, 0.25, 0.17) * uSceneLight;
  vec3 seaShallow = vec3(0.10, 0.32, 0.34) * mix(vec3(1.0), uSceneLight, 0.92);
  vec3 shallowCol = mix(pondShallow, seaShallow, vOcean);
  vec3 deepCol = mix(
    vec3(0.035, 0.105, 0.115),
    vec3(0.020, 0.082, 0.125),
    vOcean
  ) * mix(vec3(1.0), uSceneLight, 0.85);
  vec3 body = mix(shallowCol, deepCol, deep);
  body *= 0.72 + 0.35 * max(dot(n, uLightDir), 0.0);
  body += uAmbientColor * vec3(0.035, 0.05, 0.055);

  // Sun / moon glints.
  vec3 H = normalize(normalize(uLightDir) + V);
  float spec = pow(max(dot(n, H), 0.0), 220.0) * 1.6 + pow(max(dot(n, H), 0.0), 24.0) * 0.10;
  vec3 specCol = uKeyColor * spec * (0.4 + 0.6 * deep);

  vec3 col = mix(body, reflection, fresnel) + specCol;

  // Soft, gently pulsing foam along the waterline.
  float shore = 1.0 - smoothstep(0.0, 0.20, vDepth);
  float foamWave = sin(p.x * 3.8 + sin(p.y * 2.7 + t * 0.5) * 1.3 + t * 1.15) * 0.5 + 0.5;
  float foam = shore * smoothstep(0.45, 0.85, foamWave) * (1.0 - smoothstep(0.12, 0.24, vDepth));
  vec3 foamCol = mix(vec3(0.78, 0.82, 0.76), uHorizonCol, 0.35) * mix(vec3(1.0), uSceneLight, 0.7);
  col = mix(col, foamCol, foam * 0.45);

  col = clamp(col, 0.0, 1.0);
  col = mix(col, vFogColor, vFog);
  float alpha = smoothstep(0.0, 0.115, vDepth) * mix(0.52, 0.90, deep);
  alpha = mix(alpha, min(1.0, alpha + 0.24), vOcean * smoothstep(0.01, 0.12, vDepth));
  alpha = mix(alpha, 1.0, vFog * 0.85);
  float dither = (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
  outColor = vec4(col + dither, clamp(alpha, 0.0, 1.0));
}
`;

/* --------------------------------------------------------------------------
   Dark undergrowth / meadow atlas shader (ferns, wildflowers, berry bushes,
   reeds, lily pads). Each instance is one curved, alpha-cut card rooted in
   the world with wind sway and the shared forest lighting and haze.
   -------------------------------------------------------------------------- */

const VEG_VERTEX_SHADER = `#version 300 es
precision highp float;

layout(location = 0) in vec2 aCard;  // u across width, v root to tip
layout(location = 1) in vec3 aBase;  // root position
layout(location = 2) in vec4 aShape; // width, height, yaw, lean
layout(location = 3) in vec4 aMisc;  // atlas cell, bend, sway, tint

uniform mat4 uViewProj;
uniform vec3 uCamPos;
uniform vec3 uSunHorizon;
uniform float uTime;
uniform float uWind;
uniform vec2 uWindDir;
uniform float uFadeStart;
uniform float uFadeEnd;
uniform float uFogDensity;
uniform float uFogPower;
uniform vec3 uHorizonCol;
uniform vec3 uGlowTint;

out vec2 vCard;
out float vCell;
out float vTint;
out vec3 vWorld;
out vec3 vNormal;
out vec3 vFogColor;
out float vFog;

void main() {
  float width = aShape.x;
  float height = aShape.y;
  float yaw = aShape.z;
  float lean = aShape.w;
  float cell = aMisc.x;
  float bend = aMisc.y;
  float sway = aMisc.z;
  float tint = aMisc.w;

  vec2 toCam = aBase.xz - uCamPos.xz;
  float dist = length(toCam);
  float fade = 1.0 - smoothstep(uFadeStart, uFadeEnd, dist);
  if (fade <= 0.003) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }
  float scaleFade = mix(0.35, 1.0, fade);
  width *= scaleFade;
  height *= scaleFade;

  float u = aCard.x;
  float v = aCard.y;
  float lx = (u - 0.5) * width;
  float ly = v * height;
  float lz = bend * v * v * height;

  float cl = cos(lean), sl = sin(lean);
  vec3 q = vec3(lx, ly * cl - lz * sl, ly * sl + lz * cl);
  float cy = cos(yaw), sy = sin(yaw);
  vec3 r = vec3(q.x * cy + q.z * sy, q.y, -q.x * sy + q.z * cy);

  vec3 nl = vec3(0.0, -sl, cl);
  vec3 nr = vec3(nl.x * cy + nl.z * sy, nl.y, -nl.x * sy + nl.z * cy);

  float phase = aBase.x * 0.63 + aBase.z * 0.81 + cell * 1.7 + tint * 3.0;
  float gust = sin(uTime * 0.95 + aBase.x * 0.14 + aBase.z * 0.11) * 0.5 + 0.5;
  float flutter = sin(uTime * 2.1 + phase) * 0.5 + sin(uTime * 3.4 + phase * 1.6) * 0.3;
  float bendW = v * v * sway * uWind;
  vec2 swayXZ = uWindDir * ((flutter * 0.35 + gust * 0.65) * bendW * 0.09 * height);
  swayXZ += vec2(-uWindDir.y, uWindDir.x) * sin(uTime * 1.7 + phase * 1.2) * bendW * 0.035 * height;

  vec3 world = aBase + r;
  world.xz += swayXZ;
  gl_Position = uViewProj * vec4(world, 1.0);

  vCard = aCard;
  vCell = cell;
  vTint = tint;
  vWorld = world;
  // Lily pads are laid flat on the water, so their card faces the sky.
  bool flatCard = cell > 7.5 && cell < 9.5;
  vNormal = flatCard ? vec3(0.0, 1.0, 0.0) : normalize(mix(nr, vec3(0.0, 1.0, 0.0), 0.28));

  float fog = 1.0 - exp(-pow(dist * uFogDensity, uFogPower));
  vec2 hd = normalize(toCam + vec2(1e-5));
  float sdH = max(dot(hd, normalize(uSunHorizon.xz + vec2(1e-5))), 0.0);
  float glow = pow(sdH, 64.0) * 0.08 + pow(sdH, 10.0) * 0.05;
  vFog = clamp(fog, 0.0, 1.0);
  vFogColor = uHorizonCol + uGlowTint * glow;
}
`;

const VEG_FRAGMENT_SHADER = `#version 300 es
precision highp float;

in vec2 vCard;
in float vCell;
in float vTint;
in vec3 vWorld;
in vec3 vNormal;
in vec3 vFogColor;
in float vFog;
out vec4 outColor;

uniform sampler2D uAtlas;
uniform vec3 uCamPos;
uniform vec3 uLightDir;
uniform vec3 uKeyColor;
uniform vec3 uAmbientColor;

float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  float cell = floor(vCell + 0.5);
  float cellCol = mod(cell, 4.0);
  float row = floor(cell / 4.0);
  // Canvas rows run top to bottom while cards grow from v = 0 at the root.
  vec2 local = vec2(0.03 + 0.94 * vCard.x, 0.03 + 0.94 * (1.0 - vCard.y));
  vec2 atlasUv = vec2(cellCol + local.x, row + local.y) * 0.25;
  vec4 tex = texture(uAtlas, atlasUv);
  float camDist = distance(vWorld, uCamPos);
  // Raise the alpha threshold with distance: mipmapping averages leaf edges
  // with transparent padding, so a low far cutoff would turn every card into
  // a solid leafy blob instead of keeping its silhouette.
  float cutoff = mix(0.34, 0.55, smoothstep(10.0, 42.0, camDist));
  if (tex.a < cutoff) discard;

  vec3 albedo = tex.rgb;
  albedo *= vec3(0.94 + 0.12 * vTint, 0.98 + 0.06 * vTint, 0.92 - 0.04 * vTint);
  vec3 toCamV = uCamPos - vWorld;
  vec3 toCam = toCamV / max(length(toCamV), 1e-4);
  vec3 n = normalize(vNormal);
  float ndl = dot(n, uLightDir);
  float wrap = ndl * 0.5 + 0.5;
  float sky = n.y * 0.5 + 0.5;
  float key = 0.12 + 0.80 * wrap;
  float fill = 0.32 + 0.24 * sky;
  vec3 lit = albedo * (key * uKeyColor + fill * uAmbientColor);
  float back = pow(max(dot(-toCam, normalize(uLightDir)), 0.0), 3.0);
  lit += albedo * uKeyColor * vec3(0.18, 0.17, 0.09) * back * 0.4;
  lit *= mix(0.68, 1.0, smoothstep(0.0, 0.5, vCard.y));
  // Keep undergrowth deeper and slightly more muted than sunlit grass so the
  // leaves nestle into the meadow instead of glowing like neon cutouts.
  lit *= 0.72;
  lit = mix(lit, vec3(dot(lit, vec3(0.24, 0.69, 0.07))), 0.14);

  vec3 col = clamp(mix(lit, vFogColor, vFog), 0.0, 1.0);
  float dither = (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
  outColor = vec4(col + dither, 1.0);
}
`;

/* --------------------------------------------------------------------------
   Spruce shaders — instanced tree mesh with a soft double-sided lit canopy.
   Instance attributes: position (x, ground height, z) and
   (height scale, width scale, rotation, tint bias).
   -------------------------------------------------------------------------- */

const TREE_VERTEX_SHADER = `#version 300 es
precision highp float;

layout(location = 0) in vec3 aPos;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec4 aColor; // rgb tint/base colour + kind (0 bark, 1 needle card)
layout(location = 3) in vec3 aInstancePos;
layout(location = 4) in vec4 aInstance; // height scale, width scale, rotation, tint bias
layout(location = 5) in vec4 aPart; // atlas uv, canopy shade, variation
layout(location = 6) in vec4 aDent0; // punched dents: local centre (xyz) + radius (w)
layout(location = 7) in vec4 aDent1;
layout(location = 8) in vec4 aDent2;
layout(location = 9) in vec4 aDent3;
layout(location = 10) in vec4 aDent4;
layout(location = 11) in vec4 aDent5;
layout(location = 12) in vec4 aDent6;
layout(location = 13) in vec4 aDent7;
layout(location = 14) in float aDentCount;
layout(location = 15) in vec4 aFall; // topple angle, hinge axis xz, crack amount

uniform mat4 uViewProj;
uniform vec3 uCamPos;
uniform vec3 uSunHorizon;
uniform float uTime;
uniform float uWind;
uniform vec2 uWindDir;
uniform float uFadeStart;
uniform float uFadeEnd;
uniform float uFogDensity;
uniform float uFogPower;
uniform vec3 uHorizonCol;
uniform vec3 uGlowTint;

out vec3 vNormal;
out vec3 vColor;
out vec2 vUv;
out float vKind;
out float vShade;
out float vVar;
out vec3 vWorld;
out vec3 vLocal;
out vec3 vFogColor;
out float vFog;
out float vDent;
out float vCrack;

vec3 rotateAroundAxis(vec3 p, vec3 axis, float angle) {
  float ca = cos(angle);
  float sa = sin(angle);
  return p * ca + cross(axis, p) * sa + axis * dot(axis, p) * (1.0 - ca);
}

void applyDent(vec4 dent, vec3 p, float axisRadius, inout float inward, inout float pit) {
  float r = dent.w;
  if (r <= 0.0) return;
  float q = length(p - dent.xyz) / r;
  if (q >= 1.0) return;
  float fall = 1.0 - q;
  float bowl = smoothstep(0.0, 0.55, fall);
  inward = max(inward, bowl * min(r * 0.9, axisRadius * 0.55));
  pit = max(pit, smoothstep(0.0, 0.38, fall));
}

void main() {
  float scale = aInstance.x;
  float widthScale = aInstance.y;
  float rot = aInstance.z;
  float tintBias = aInstance.w;
  float c = cos(rot), s = sin(rot);

  // Trunk punches press the bark inward around each dent centre, cutting a
  // real concave bowl into the flared lower trunk while leaving the crown alone.
  vec3 scaledPos = vec3(aPos.x * widthScale, aPos.y, aPos.z * widthScale);
  float axisRadius = length(scaledPos.xz);
  float dentInward = 0.0;
  float dentPit = 0.0;
  int dentCount = int(aDentCount + 0.5);
  if (dentCount > 0 && aColor.a < 0.5 && axisRadius > 0.0005 && axisRadius < 0.09) {
    applyDent(aDent0, scaledPos, axisRadius, dentInward, dentPit);
    if (dentCount > 1) applyDent(aDent1, scaledPos, axisRadius, dentInward, dentPit);
    if (dentCount > 2) applyDent(aDent2, scaledPos, axisRadius, dentInward, dentPit);
    if (dentCount > 3) applyDent(aDent3, scaledPos, axisRadius, dentInward, dentPit);
    if (dentCount > 4) applyDent(aDent4, scaledPos, axisRadius, dentInward, dentPit);
    if (dentCount > 5) applyDent(aDent5, scaledPos, axisRadius, dentInward, dentPit);
    if (dentCount > 6) applyDent(aDent6, scaledPos, axisRadius, dentInward, dentPit);
    if (dentCount > 7) applyDent(aDent7, scaledPos, axisRadius, dentInward, dentPit);
  }
  vec3 localShape = scaledPos;
  if (dentInward > 0.0) {
    localShape.xz -= (scaledPos.xz / axisRadius) * dentInward;
  }
  vec3 local = localShape * scale;
  vec3 rotated = vec3(local.x * c - local.z * s, local.y, local.x * s + local.z * c);

  // Once the trunk cracks through, the whole spruce pivots about its ground
  // base on a horizontal hinge axis so it topples away from the walker.
  float fallAngle = aFall.x;
  vec3 fallAxis = vec3(aFall.y, 0.0, aFall.z);
  float axisLen = length(fallAxis.xz);
  fallAxis = axisLen > 1e-4 ? fallAxis / axisLen : vec3(1.0, 0.0, 0.0);
  float fallFactor = 0.0;
  vec3 worldNormal = vec3(aNormal.x * c - aNormal.z * s, aNormal.y, aNormal.x * s + aNormal.z * c);
  if (abs(fallAngle) > 0.0001) {
    rotated = rotateAroundAxis(rotated, fallAxis, fallAngle);
    worldNormal = rotateAroundAxis(worldNormal, fallAxis, fallAngle);
    fallFactor = smoothstep(0.0, 0.35, abs(fallAngle));
  }
  vec3 world = aInstancePos + rotated;

  // Gentle sway of the crown; outer boughs move a touch more than the trunk.
  // Wind dies away as the tree starts to topple.
  float phase = aInstancePos.x * 0.37 + aInstancePos.z * 0.29;
  float gust = sin(uTime * 0.62 + phase) * 0.65 + sin(uTime * 1.15 + phase * 1.7) * 0.35;
  float radial = length(aPos.xz);
  float windWeight = pow(max(aPos.y, 0.0), 2.0) * 0.85 + radial * 0.40;
  float swayAmt = windWeight * scale * 0.028 * uWind * (1.0 - fallFactor);
  world.xz += uWindDir * (gust * swayAmt);
  world.xz += vec2(-uWindDir.y, uWindDir.x) * (sin(uTime * 0.9 + phase * 1.3) * 0.35 * swayAmt);

  gl_Position = uViewProj * vec4(world, 1.0);

  vNormal = worldNormal;
  vWorld = world;
  vLocal = aPos;
  vDent = aColor.a < 0.5 ? dentPit : 0.0;
  vCrack = aColor.a < 0.5 ? clamp(aFall.w, 0.0, 1.0) : 0.0;
  vColor = aColor.rgb;
  vKind = aColor.a;
  vUv = aPart.xy;
  vShade = aPart.z;
  vVar = aPart.w;

  // Per-tree foliage tint: cool blue-green through warm olive.
  if (aColor.a > 0.5) {
    vec3 cool = vec3(0.88, 1.0, 1.04);
    vec3 warm = vec3(1.12, 1.02, 0.84);
    vec3 foliageTint = mix(cool, warm, tintBias * 0.5 + 0.5);
    foliageTint *= 0.90 + 0.20 * fract(tintBias * 7.31 + 0.5);
    vColor = aColor.rgb * foliageTint;
  }

  // Haze, with an extra fade at the edge of the generated forest.
  vec2 toTree = world.xz - uCamPos.xz;
  float dist = length(toTree);
  float fog = 1.0 - exp(-pow(dist * uFogDensity, uFogPower));
  fog = max(fog, smoothstep(uFadeStart, uFadeEnd, dist));
  vec2 hd = normalize(toTree + vec2(1e-5));
  float sdH = max(dot(hd, normalize(uSunHorizon.xz + vec2(1e-5))), 0.0);
  float glow = pow(sdH, 64.0) * 0.08 + pow(sdH, 10.0) * 0.05;
  vFog = clamp(fog, 0.0, 1.0);
  vFogColor = uHorizonCol + uGlowTint * glow;
}
`;

const TREE_FRAGMENT_SHADER = `#version 300 es
precision highp float;

in vec3 vNormal;
in vec3 vColor;
in vec2 vUv;
in float vKind;
in float vShade;
in float vVar;
in vec3 vWorld;
in vec3 vLocal;
in vec3 vFogColor;
in float vFog;
in float vDent;
in float vCrack;

uniform vec3 uCamPos;
uniform vec3 uLightDir;
uniform vec3 uKeyColor;
uniform vec3 uAmbientColor;
uniform sampler2D uFoliageTex;
out vec4 outColor;

float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float hash31(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.x + p.y) * p.z);
}

float vnoise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  vec3 u = f * f * (3.0 - 2.0 * f);
  float n000 = hash31(i);
  float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
  float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
  float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
  float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
  float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
  float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
  float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
  return mix(
    mix(mix(n000, n100, u.x), mix(n010, n110, u.x), u.y),
    mix(mix(n001, n101, u.x), mix(n011, n111, u.x), u.y),
    u.z
  );
}

float fbm3(vec3 p) {
  return vnoise3(p) * 0.62 + vnoise3(p * 2.03 + 11.7) * 0.38;
}

void main() {
  vec3 toCamV = uCamPos - vWorld;
  float camDist = length(toCamV);
  vec3 toCam = toCamV / max(camDist, 1e-4);
  vec3 col;

  if (vKind > 0.5) {
    // Needle boughs: alpha-cut painted sprays, two-sided and airy.
    vec4 spray = texture(uFoliageTex, vUv);
    // Distant trees retain their soft silhouette instead of thinning away.
    float cutoff = mix(0.34, 0.05, smoothstep(18.0, 95.0, camDist));
    if (spray.a < cutoff) discard;

    vec3 albedo = spray.rgb * vColor * vShade;
    albedo *= 0.93 + 0.14 * vVar;
    albedo *= mix(vec3(0.94, 0.99, 1.0), vec3(1.06, 1.02, 0.92), clamp(vVar * 0.5 + 0.5, 0.0, 1.0));
    // Sun-warmed outer tips; shadowed inner boughs stay cool and deep.
    albedo *= mix(vec3(1.02, 1.0, 0.98), vec3(1.13, 1.06, 0.84), smoothstep(0.92, 1.28, vShade));

    vec3 n = normalize(vNormal);
    float ndl = dot(n, uLightDir);
    // Thin sprays scatter light from both faces; keep a soft wrap and add a
    // warm glow when looking toward the sun through the needles.
    float wrap = ndl * 0.5 + 0.5;
    float sky = n.y * 0.5 + 0.5;
    float key = 0.10 + 0.80 * wrap;
    float fill = 0.29 + 0.24 * sky;
    vec3 lit = albedo * (key * uKeyColor + fill * uAmbientColor);
    float back = pow(max(dot(-toCam, uLightDir), 0.0), 3.0);
    lit += albedo * uKeyColor * vec3(0.20, 0.20, 0.10) * back * (0.45 + 0.55 * vShade);

    // Keep the deep interior of the crown darker than the lit outer boughs.
    float depth = smoothstep(0.18, 1.02, vShade);
    lit *= mix(0.62, 1.08, depth);
    col = lit;
  } else {
    // Trunk and bare lower limbs: furrowed, flaking bark.
    float detail = clamp(1.0 - (camDist - 12.0) / 92.0, 0.0, 1.0);
    vec3 n = normalize(vNormal);
    if (dot(n, toCam) < 0.0) n = -n;

    vec3 barkP = vec3(vLocal.x, vLocal.y * 0.55, vLocal.z);
    float ridges = fbm3(barkP * 62.0);
    float plates = vnoise3(barkP * 21.0 + 5.3);
    float fine = vnoise3(vec3(vLocal.x * 190.0, vLocal.y * 46.0, vLocal.z * 190.0) + 3.1);
    float ridgeMix = ridges * 0.62 + plates * 0.38;
    float barkTone = mix(0.44, 1.32, smoothstep(0.26, 0.72, ridgeMix)) * mix(0.84, 1.14, fine);
    barkTone = mix(1.0, barkTone, detail);
    vec3 barkCol = vColor * barkTone * vShade;
    float crevice = smoothstep(0.46, 0.24, ridgeMix) * detail;
    barkCol = mix(barkCol, vec3(0.10, 0.10, 0.085), crevice * 0.25);
    float mossMask = smoothstep(0.11, 0.0, vLocal.y)
      * smoothstep(0.48, 0.80, fbm3(vec3(vLocal.x * 30.0 + 5.0, vLocal.y * 15.0, vLocal.z * 30.0)));
    barkCol = mix(barkCol, vec3(0.17, 0.21, 0.10), mossMask * 0.34 * detail);

    // Fresh punched wounds: torn pale wood around the rim, a dark hollow in the
    // centre where the trunk has caved in.
    float wound = clamp(vDent, 0.0, 1.0);
    if (wound > 0.001) {
      float splinter = fbm3(vec3(vLocal.x * 170.0, vLocal.y * 90.0, vLocal.z * 170.0) + 7.3);
      vec3 freshWood = vec3(0.64, 0.47, 0.27) * mix(0.68, 1.30, splinter);
      vec3 holeDark = vec3(0.050, 0.036, 0.025);
      barkCol = mix(barkCol, freshWood, smoothstep(0.03, 0.30, wound) * 0.92);
      barkCol = mix(barkCol, holeDark, smoothstep(0.36, 0.88, wound) * 0.95);
    }

    // Felling fracture: a jagged dark split wraps around the lower trunk with
    // splintered pale wood peeling at its edges, plus vertical tears rising
    // from the break. It appears the instant tree health reaches zero.
    float crackAmt = clamp(vCrack, 0.0, 1.0);
    if (crackAmt > 0.001) {
      float ang = atan(vLocal.z, vLocal.x);
      float wobble = 0.018 * sin(ang * 5.0 + 0.8)
        + 0.009 * sin(ang * 11.0 - 0.4)
        + 0.005 * sin(ang * 19.0 + 2.1);
      float crackY = 0.095 + wobble;
      float jag = 0.5 + 0.5 * sin(ang * 13.0 + vLocal.y * 310.0 + sin(ang * 5.0) * 2.4);
      float lineDist = abs(vLocal.y - crackY) + (jag - 0.5) * 0.010;
      float coreW = mix(0.0040, 0.0095, crackAmt);
      float core = 1.0 - smoothstep(coreW * 0.4, coreW, lineDist);
      float rim = 1.0 - smoothstep(coreW, coreW * 2.4, lineDist);

      float splitWave = 0.44 * sin(ang * 3.0 + 1.3) + 0.16 * sin(ang * 7.0 - 0.6);
      float splitDist = abs(splitWave);
      float above = vLocal.y - crackY;
      float splitReach = 1.0 - smoothstep(0.07, 0.20, above);
      float split = (1.0 - smoothstep(0.004, 0.024, splitDist))
        * smoothstep(-0.008, 0.012, above) * splitReach;
      float splitRim = (1.0 - smoothstep(0.020, 0.050, splitDist))
        * smoothstep(-0.012, 0.016, above) * splitReach;

      vec3 crackWood = vec3(0.84, 0.69, 0.45) * mix(0.76, 1.20, jag);
      barkCol = mix(barkCol, crackWood, max(rim, splitRim) * 0.88 * crackAmt);
      barkCol = mix(barkCol, vec3(0.018, 0.013, 0.010), max(core, split) * 0.97 * crackAmt);
    }

    float ndl = max(dot(n, uLightDir), 0.0);
    float sky = n.y * 0.5 + 0.5;
    float key = ndl * 0.76 + 0.13;
    float fill = 0.40 + 0.22 * sky;
    vec3 lit = barkCol * (key * uKeyColor + fill * uAmbientColor);
    lit += barkCol * uKeyColor * vec3(0.10, 0.085, 0.06) * pow(ndl, 2.0);
    lit *= mix(1.0, 0.62, smoothstep(0.30, 0.9, wound));
    col = lit;
  }

  col = clamp(mix(col, vFogColor, vFog), 0.0, 1.0);
  float dither = (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
  outColor = vec4(col + dither, 1.0);
}
`;

/* --------------------------------------------------------------------------
   First-person body shaders — instanced rounded boxes in a camera-aligned rig.
   Each instance carries a 4x4 model matrix and an rgb colour + emissive term.
   Lighting reads the same moving key and ambient colours as the forest.
   -------------------------------------------------------------------------- */

const BODY_VERTEX_SHADER = `#version 300 es
precision highp float;

layout(location = 0) in vec3 aPos;
layout(location = 1) in vec3 aNormal;
layout(location = 3) in vec4 aModel0;
layout(location = 4) in vec4 aModel1;
layout(location = 5) in vec4 aModel2;
layout(location = 6) in vec4 aModel3;
layout(location = 7) in vec4 aColor; // rgb + emissive

uniform mat4 uViewProj;

out vec3 vWorld;
out vec3 vNormal;
out vec3 vColor;
out float vEmissive;

void main() {
  mat4 model = mat4(aModel0, aModel1, aModel2, aModel3);
  vec4 world = model * vec4(aPos, 1.0);
  // Models are rotation * scale, so the inverse-transpose normal is R * (n / s).
  vec3 scaleSq = vec3(
    dot(aModel0.xyz, aModel0.xyz),
    dot(aModel1.xyz, aModel1.xyz),
    dot(aModel2.xyz, aModel2.xyz)
  );
  vec3 n = normalize(mat3(aModel0.xyz, aModel1.xyz, aModel2.xyz) * (aNormal / scaleSq));
  gl_Position = uViewProj * world;
  vWorld = world.xyz;
  vNormal = n;
  vColor = aColor.rgb;
  vEmissive = aColor.a;
}
`;

const BODY_FRAGMENT_SHADER = `#version 300 es
precision highp float;

in vec3 vWorld;
in vec3 vNormal;
in vec3 vColor;
in float vEmissive;
out vec4 outColor;

uniform vec3 uCamPos;
uniform vec3 uLightDir;
uniform vec3 uKeyColor;
uniform vec3 uAmbientColor;
uniform vec3 uBodyGlow;
uniform vec3 uHorizonCol;
uniform float uFogDensity;
uniform float uFogPower;

float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  vec3 n = normalize(vNormal);
  vec3 viewDir = normalize(uCamPos - vWorld);
  float rawNdl = dot(n, uLightDir);
  float ndl = max(rawNdl, 0.0);
  float wrap = rawNdl * 0.5 + 0.5;
  float sky = n.y * 0.5 + 0.5;

  float key = ndl * 0.58 + wrap * 0.16 + 0.16;
  float fill = 0.42 + 0.24 * sky;
  vec3 lit = vColor * (key * uKeyColor + fill * uAmbientColor);

  // Soft rim and a breath of ambient keep the body readable after dusk.
  float rim = pow(1.0 - max(dot(n, viewDir), 0.0), 3.0);
  lit += vColor * uAmbientColor * rim * 0.10;
  lit += vColor * uAmbientColor * 0.055;

  // Emissive panes (lantern) and the lantern's warm spill on the walker.
  lit += vColor * vEmissive * 1.05;
  lit += vColor * uBodyGlow * (0.32 + 0.24 * wrap);

  vec3 col = clamp(lit, 0.0, 1.0);
  // Ground pickups use the same horizon haze as the forest; the walker body
  // stays crisp with density 0 so it never fades into its own view.
  float camDist = length(uCamPos - vWorld);
  float fog = 1.0 - exp(-pow(camDist * uFogDensity, uFogPower));
  col = mix(col, uHorizonCol, clamp(fog, 0.0, 1.0));
  float dither = (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
  outColor = vec4(col + dither, 1.0);
}
`;

/* --------------------------------------------------------------------------
   Lighting post-process shaders.
   The scene renders into an offscreen colour+depth target. A quarter-resolution
   pass extracts soft highlight bloom and radial sun shafts from the scene's
   bright sky pixels, then the composite pass blends those lights back over the
   frame with a gentle filmic roll-off, cool-shadow / warm-highlight split tone
   and a soft vignette. Everything runs on shader-friendly fixed tap counts.
   -------------------------------------------------------------------------- */

const LIGHT_FRAGMENT_SHADER = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 outColor;

uniform sampler2D uScene;
uniform vec2 uTexel;
uniform vec2 uSunUv;
uniform float uSunAmount;
uniform vec3 uGlowTint;
uniform vec3 uSunDiscCol;
uniform float uAspect;

float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float luma(vec3 c) {
  return dot(c, vec3(0.2126, 0.7152, 0.0722));
}

void main() {
  // ---- Soft highlight bloom: golden-angle taps over a widening radius ----
  vec3 bloom = vec3(0.0);
  float weightSum = 0.0;
  for (int i = 0; i < 12; i++) {
    float fi = float(i);
    float angle = fi * 2.39996323;
    float radius = 3.0 + sqrt(fi / 11.0) * 13.0;
    vec2 offset = vec2(cos(angle), sin(angle)) * uTexel * radius;
    vec3 sampleCol = texture(uScene, vUv + offset).rgb;
    float bright = smoothstep(0.78, 1.02, luma(sampleCol));
    float weight = 1.0 - fi * 0.045;
    bloom += sampleCol * bright * weight;
    weightSum += weight;
  }
  bloom /= weightSum;

  // ---- Volumetric sun shafts: radial march of sky light toward the sun ----
  vec3 shafts = vec3(0.0);
  if (uSunAmount > 0.001) {
    vec2 toSun = uSunUv - vUv;
    float jitter = hash21(gl_FragCoord.xy);
    vec3 accum = vec3(0.0);
    float shaftWeight = 0.0;
    for (int i = 0; i < 12; i++) {
      float fi = float(i);
      float t = (fi + jitter) / 12.0;
      vec2 coord = vUv + toSun * t * 0.95;
      vec3 s = texture(uScene, coord).rgb;
      // Trees and hills cut dark gaps into the beams; bright sky lets them through.
      float skyMask = smoothstep(0.52, 0.94, luma(s));
      float falloff = 1.0 - t * 0.85;
      accum += s * skyMask * falloff;
      shaftWeight += falloff;
    }
    accum /= shaftWeight;
    float sunDist = length((vUv - uSunUv) * vec2(uAspect, 1.0));
    float spread = 1.0 - smoothstep(0.22, 1.5, sunDist) * 0.72;
    vec3 rayTint = uGlowTint * 0.65 + uSunDiscCol * 0.35;
    shafts = accum * rayTint * uSunAmount * spread;
  }

  vec3 light = bloom * 0.75 + shafts * 1.15;
  outColor = vec4(min(light, vec3(1.0)), 1.0);
}
`;

const POST_VERTEX_SHADER = `#version 300 es
precision highp float;
out vec2 vUv;

void main() {
  // Fullscreen triangle generated from the vertex index.
  vec2 pos = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = pos;
  gl_Position = vec4(pos * 2.0 - 1.0, 0.0, 1.0);
}
`;

const POST_FRAGMENT_SHADER = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 outColor;

uniform sampler2D uScene;
uniform sampler2D uLight;
uniform float uTwilight;
uniform float uTime;

float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float luma(vec3 c) {
  return dot(c, vec3(0.2126, 0.7152, 0.0722));
}

void main() {
  vec3 scene = texture(uScene, vUv).rgb;
  vec3 light = texture(uLight, vUv).rgb;
  vec3 col = scene + light * 0.46;

  // Gentle filmic highlight roll-off, blended so the painterly palette stays intact.
  float l = luma(col);
  float filmic = (l * (2.51 * l + 0.03)) / (l * (2.43 * l + 0.59) + 0.14);
  col *= mix(1.0, filmic / max(l, 1e-4), 0.28);

  // Split-tone grade: cool shadows, sun-warmed highlights, extra warmth at dusk.
  float graded = luma(col);
  vec3 shadows = vec3(0.90, 0.96, 1.08);
  vec3 highlights = mix(vec3(1.05, 1.0, 0.93), vec3(1.10, 0.98, 0.89), uTwilight * 0.65);
  vec3 tone = mix(shadows, highlights, smoothstep(0.12, 0.72, graded));
  col *= mix(vec3(1.0), tone, 0.55);

  // Soft vignette deepens the corners without crushing the view.
  float edge = length(vUv - 0.5);
  float vignette = 1.0 - smoothstep(0.30, 0.80, edge) * 0.22;
  col *= vignette;

  col = clamp(col, 0.0, 1.0);
  float dither = (hash21(gl_FragCoord.xy + uTime) - 0.5) / 255.0;
  outColor = vec4(col + dither, 1.0);
}
`;

/* --------------------------------------------------------------------------
   WebGL renderer
   -------------------------------------------------------------------------- */

let renderer = null;
let contextLost = false;

// Software rasterisers (llvmpipe, SwiftShader) get cheaper texture filtering
// and a capped backing resolution so the walk stays fluid without a GPU.
function isSoftwareRenderer(gl) {
  try {
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    const name = info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : '';
    return /llvmpipe|swiftshader|softpipe|lavapipe|software/i.test(String(name));
  } catch (error) {
    return false;
  }
}

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) throw new Error('Could not create shader.');
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(shader) || 'Unknown shader compile error.';
    gl.deleteShader(shader);
    throw new Error(log);
  }
  return shader;
}

function createProgram(gl, vertexSource, fragmentSource) {
  const vertex = compileShader(gl, gl.VERTEX_SHADER, vertexSource);
  const fragment = compileShader(gl, gl.FRAGMENT_SHADER, fragmentSource);
  const program = gl.createProgram();
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const log = gl.getProgramInfoLog(program) || 'Unknown program link error.';
    gl.deleteProgram(program);
    throw new Error(log);
  }
  return program;
}

function getUniforms(gl, program, names) {
  const uniforms = {};
  for (const name of names) uniforms[name] = gl.getUniformLocation(program, name);
  return uniforms;
}

function anisotropySamples(gl, aniso, preset = currentPreset) {
  if (!aniso || !preset.aniso) return 1;
  const max = gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT) || 1;
  const wanted = preset.aniso === 'auto' || preset.aniso === 'max' ? 8 : Number(preset.aniso) || 1;
  return Math.max(1, Math.min(wanted, max));
}

function createGroundTexture(gl, aniso) {
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  // 1x1 soil-brown placeholder until the PNG arrives.
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE,
    new Uint8Array([132, 100, 68, 255]));
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);

  const image = new Image();
  image.decoding = 'async';
  image.onload = () => {
    if (!gl.isContextLost()) {
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      if (aniso) {
        const samples = anisotropySamples(gl, aniso);
        gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, samples);
      }
    }
  };
  image.onerror = () => {
    console.warn('Flat: ground texture could not be loaded; using flat soil colour.');
  };
  image.src = GROUND_TEXTURE_URL;
  return texture;
}

/* --------------------------------------------------------------------------
   Grass tile builder (plain JS, runs once at start-up)
   -------------------------------------------------------------------------- */

const fract = (x) => x - Math.floor(x);

function hash2(x, y) {
  let px = fract(x * 0.1031);
  let py = fract(y * 0.1031);
  let pz = px;
  const d = px * (py + 33.33) + py * (pz + 33.33) + pz * (px + 33.33);
  px += d;
  py += d;
  pz += d;
  return fract((px + py) * pz);
}

function valueNoise(x, y) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy);
  const b = hash2(ix + 1, iy);
  const c = hash2(ix, iy + 1);
  const d = hash2(ix + 1, iy + 1);
  const top = a + (b - a) * ux;
  const bottom = c + (d - c) * ux;
  return top + (bottom - top) * uy;
}

function smoothstepRange(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function sampleGrassField(x, z) {
  const { macroFreq, midFreq, macroWeight, macroOffset, midOffset } = GRASS_FIELD;
  const pMacro = valueNoise(x * macroFreq + macroOffset[0], z * macroFreq + macroOffset[1]);
  const pMid = valueNoise(x * midFreq + midOffset[0], z * midFreq + midOffset[1]);
  return { pMacro, pMid, val: pMacro * macroWeight + pMid * (1 - macroWeight) };
}

// Builds every blade for one tile of grass: a tuft's blades fan out from a
// shared heart and lean outward, with coherent hue, size and dryness.
function buildGrassInstances(layer, seed = layer.seed) {
  const period = layer.cells * layer.cellSize;
  const half = period / 2;
  const rand = mulberry32(seed * 7919 + 101);
  const mix = (a, b, t) => a + (b - a) * t;
  const data = [];

  for (let cz = 0; cz < layer.cells; cz++) {
    for (let cx = 0; cx < layer.cells; cx++) {
      for (let t = 0; t < layer.tufts; t++) {
        const tx = (cx + 0.08 + 0.84 * rand()) * layer.cellSize - half;
        const tz = (cz + 0.08 + 0.84 * rand()) * layer.cellSize - half;
        // Water masking happens in the vertex shader against the wrapped
        // world position, because this tile repeats around the camera.
        const field = sampleGrassField(tx, tz);
        const density = smoothstepRange(layer.bare, layer.bare + 0.2, field.val);

        // Thin the tufts in sparse zones; worn ground stays bare.
        if (rand() > Math.min(1, density * layer.sparse)) continue;

        const dryPatch = smoothstepRange(0.6, 0.34, field.pMacro);
        const tuftDry = clamp(dryPatch * 0.55 + (rand() - 0.5) * 0.3, 0, 0.75);
        const tuftHue = (rand() - 0.5) * 0.22 + (field.pMid - 0.5) * 0.3;
        const tuftSize = mix(0.66, 1.08, density);
        const fanBase = rand() * Math.PI * 2;

        for (let b = 0; b < layer.blades; b++) {
          const fanAngle = fanBase + (b / layer.blades) * Math.PI * 2 + (rand() - 0.5) * 0.7;
          const fanRadius = (0.012 + 0.085 * Math.sqrt(rand())) * tuftSize * layer.size;
          const bx = tx + Math.cos(fanAngle) * fanRadius;
          const bz = tz + Math.sin(fanAngle) * fanRadius;

          const heading = fanAngle + (rand() - 0.5) * 1.1;
          const leanRoll = rand();
          const lean = mix(0.14, 0.95, leanRoll * leanRoll) * mix(0.78, 1.12, density);
          const height = mix(0.24, 0.62, rand()) * tuftSize * layer.size;
          const width = mix(0.024, 0.042, rand()) * (0.8 + 0.4 * density) * layer.size;
          const dryness = clamp(tuftDry + smoothstepRange(0.72, 0.97, rand()) * 0.75, 0, 1);
          const vary = clamp(tuftHue + (rand() - 0.5) * 0.2, -0.5, 0.5);

          data.push(bx, bz, heading, lean, height, width, dryness, vary);
        }
      }
    }
  }

  return { data: new Float32Array(data), instances: data.length / 8, period };
}

function createGrassMesh(gl, layer, seed = layer.seed) {
  const { data, instances, period } = buildGrassInstances(layer, seed);

  // One shared blade strip: two vertices per row, root to tip.
  const rows = layer.segments + 1;
  const vertices = new Float32Array(rows * 4);
  for (let r = 0; r < rows; r++) {
    const t = r / layer.segments;
    vertices[r * 4 + 0] = -1;
    vertices[r * 4 + 1] = t;
    vertices[r * 4 + 2] = 1;
    vertices[r * 4 + 3] = t;
  }

  const indices = new Uint16Array(layer.segments * 6);
  for (let s = 0; s < layer.segments; s++) {
    const a = s * 2;
    indices.set([a, a + 1, a + 2, a + 1, a + 3, a + 2], s * 6);
  }

  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);

  const stripVbo = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, stripVbo);
  gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const ibo = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);

  // Per-blade instance data: base (vec2), params (vec4), tint (vec2).
  const instanceVbo = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, instanceVbo);
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
  const stride = 8 * 4;
  gl.enableVertexAttribArray(1);
  gl.vertexAttribPointer(1, 2, gl.FLOAT, false, stride, 0);
  gl.vertexAttribDivisor(1, 1);
  gl.enableVertexAttribArray(2);
  gl.vertexAttribPointer(2, 4, gl.FLOAT, false, stride, 8);
  gl.vertexAttribDivisor(2, 1);
  gl.enableVertexAttribArray(3);
  gl.vertexAttribPointer(3, 2, gl.FLOAT, false, stride, 24);
  gl.vertexAttribDivisor(3, 1);
  gl.bindVertexArray(null);

  return {
    vao,
    indexCount: indices.length,
    instances,
    period,
    buffers: [stripVbo, ibo, instanceVbo],
  };
}

function disposeGrassMesh(gl, mesh) {
  gl.deleteVertexArray(mesh.vao);
  for (const buffer of mesh.buffers) gl.deleteBuffer(buffer);
}

function rebuildGrassLayers() {
  if (!renderer) return;
  const { gl } = renderer;
  for (const entry of renderer.grassLayers) disposeGrassMesh(gl, entry.mesh);
  renderer.grassLayers = GRASS_LAYERS.map((layer, index) => ({
    layer,
    mesh: createGrassMesh(gl, layer, worldGrassSeeds[index]),
  }));
}

/* --------------------------------------------------------------------------
   Undergrowth scatter (ferns, broadleaf sprays, berry bushes, wildflowers,
   seed heads, rosettes, shore reeds and lily pads). Like the spruce forest it
   is deterministic and world-anchored in cells that follow the camera; every
   sprig is a curved alpha-cut card on the painted 4 x 4 atlas.
   -------------------------------------------------------------------------- */

const VEG_CELL_SIZE = 3.4;
const VEG_CELLS = {
  fern: 0,
  sprayDeep: 1,
  sprayOlive: 2,
  berry: 3,
  daisy: 4,
  buttercup: 5,
  fireweed: 6,
  reeds: 7,
  lilyPad: 8,
  lilyFlower: 9,
  seedHeads: 10,
  herb: 11,
  mushrooms: 12,
};

// Card dimensions in metres: width range, height range, bend, wind sway. The
// card is larger than the painted silhouette because each atlas cell leaves
// alpha padding around its leaves; these sizes give natural plant dimensions
// (roughly 0.4-1.2 m wide and 0.3-2 m tall depending on species).
const VEG_SPECS = {
  0: { width: [1.0, 1.42], height: [0.72, 1.02], bend: [0.06, 0.2], sway: [0.55, 0.95] },
  1: { width: [1.02, 1.46], height: [0.62, 0.96], bend: [0.08, 0.24], sway: [0.6, 1.0] },
  2: { width: [1.04, 1.48], height: [0.62, 0.96], bend: [0.08, 0.24], sway: [0.6, 1.0] },
  3: { width: [1.12, 1.58], height: [0.72, 1.06], bend: [0.06, 0.18], sway: [0.45, 0.8] },
  4: { width: [0.58, 0.86], height: [0.36, 0.56], bend: [0.04, 0.14], sway: [0.7, 1.1] },
  5: { width: [0.54, 0.8], height: [0.36, 0.54], bend: [0.04, 0.14], sway: [0.7, 1.1] },
  6: { width: [0.7, 1.02], height: [0.74, 1.08], bend: [0.05, 0.16], sway: [0.75, 1.2] },
  7: { width: [1.08, 1.46], height: [1.32, 2.0], bend: [0.05, 0.16], sway: [0.9, 1.4] },
  8: { width: [0.8, 1.4], height: [0.8, 1.4], bend: [0, 0], sway: [0.12, 0.22] },
  9: { width: [0.86, 1.5], height: [0.92, 1.6], bend: [0, 0], sway: [0.12, 0.22] },
  10: { width: [0.64, 0.94], height: [0.68, 1.0], bend: [0.06, 0.18], sway: [0.85, 1.3] },
  11: { width: [0.82, 1.2], height: [0.62, 0.9], bend: [0.05, 0.16], sway: [0.6, 1.0] },
  12: { width: [0.56, 0.84], height: [0.42, 0.64], bend: [0.02, 0.07], sway: [0.1, 0.24] },
};

const vegetationCellCache = new Map();
let activeVegetation = [];
let activeVegCellX = NaN;
let activeVegCellZ = NaN;
let vegInstancesDirty = true;

function resetVegetation() {
  vegetationCellCache.clear();
  activeVegetation = [];
  activeVegCellX = NaN;
  activeVegCellZ = NaN;
  vegInstancesDirty = true;
}

function vegCellHash(cx, cz, salt) {
  const seed = worldLayout.vegetationSeed;
  return hash2(
    cx * 2.417 + salt * 53.9 + 17.1 + seed * 0.913,
    cz * 2.417 - salt * 71.3 - 9.7 + seed * 1.371,
  );
}

function vegetationNearStarterProp(x, z) {
  for (let i = 0; i < STARTER_PICKUPS.length; i++) {
    const p = STARTER_PICKUPS[i];
    if (Math.hypot(p.x - x, p.z - z) < 1.05) return true;
  }
  return false;
}

function pushVegetationCard(cards, cx, cz, attempt, x, z, y, cell, depth) {
  const spec = VEG_SPECS[cell];
  const h = (salt) => vegCellHash(cx, cz, 200 + attempt * 31 + salt);
  const flat = cell === VEG_CELLS.lilyPad || cell === VEG_CELLS.lilyFlower;
  const scale = 0.82 + 0.36 * h(1);
  const width = (spec.width[0] + (spec.width[1] - spec.width[0]) * h(2)) * scale;
  const height = (spec.height[0] + (spec.height[1] - spec.height[0]) * h(3)) * scale;
  const bend = spec.bend[0] + (spec.bend[1] - spec.bend[0]) * h(4);
  const sway = spec.sway[0] + (spec.sway[1] - spec.sway[0]) * h(5);
  const tint = h(6) * 2 - 1;

  if (flat) {
    const yaw = h(7) * Math.PI * 2;
    const bx = x - Math.sin(yaw) * height * 0.5;
    const bz = z - Math.cos(yaw) * height * 0.5;
    cards.push(bx, WATER_LEVEL + 0.025, bz, width, height, yaw, Math.PI / 2, cell, 0, sway, tint);
    return;
  }

  const yaw = h(7) * Math.PI * 2;
  const lean = (h(8) - 0.5) * 0.18;
  cards.push(x, y, z, width, height, yaw, lean, cell, bend, sway, tint);

  // A second crossed card gives every clump volume from any viewing angle.
  const yaw2 = yaw + 1.35 + h(9) * 0.55;
  const thickness = 0.72 + 0.32 * h(10);
  const tint2 = clamp(tint + (h(11) - 0.5) * 0.35, -1, 1);
  cards.push(
    x, y, z,
    width * thickness, height * (0.86 + 0.16 * h(12)), yaw2, -lean,
    cell, bend * 0.85, sway * 0.92, tint2,
  );
}

function vegetationForCell(cx, cz) {
  const key = `${cx}:${cz}`;
  const cached = vegetationCellCache.get(key);
  if (cached) return cached;

  const cards = [];
  const cellSize = VEG_CELL_SIZE;
  for (let attempt = 0; attempt < 2; attempt++) {
    const salt = attempt * 13;
    const chance = attempt === 0 ? 0.74 : 0.36;
    if (vegCellHash(cx, cz, salt + 1) > chance) continue;

    const x = (cx + 0.1 + 0.8 * vegCellHash(cx, cz, salt + 2)) * cellSize;
    const z = (cz + 0.1 + 0.8 * vegCellHash(cx, cz, salt + 3)) * cellSize;
    const dist = Math.hypot(x, z);
    // Leave the spawn clearing and starter props readable.
    if (dist < 2.3) continue;
    if (Math.abs(x) < 1.35 && z < 0 && z > -6.2) continue;
    if (vegetationNearStarterProp(x, z)) continue;

    const y = terrainHeight(x, z);
    const depth = WATER_LEVEL - y;
    if (depth > 0.95) continue;
    const edge = coastEdge(x, z);
    // Keep the open sea clear; only a sparse fringe of coastal reeds may
    // follow the shoreline where the shelf meets the surf.
    if (edge < -0.0022) continue;

    const roll = vegCellHash(cx, cz, salt + 4);
    const roll2 = vegCellHash(cx, cz, salt + 5);

    if (depth > 0.16) {
      if (edge < 0.0012) {
        if (depth < 0.30 && roll < 0.18) {
          pushVegetationCard(cards, cx, cz, attempt, x, z, y, VEG_CELLS.reeds, depth);
        }
        continue;
      }
      // In the pond: lily pads float on the surface and reeds break the
      // shallows, while open deep water stays clear.
      if (depth < 0.82 && roll < 0.55) {
        const cell = roll2 < 0.68 ? VEG_CELLS.lilyPad : VEG_CELLS.lilyFlower;
        pushVegetationCard(cards, cx, cz, attempt, x, z, y, cell, depth);
      } else if (depth < 0.46 && roll > 0.58 && roll < 0.9) {
        pushVegetationCard(cards, cx, cz, attempt, x, z, y, VEG_CELLS.reeds, depth);
      }
      continue;
    }

    if (depth > -0.24) {
      // Muddy waterline band: reeds and low rosettes hug the bank. Sea
      // beaches stay more open than the lush pond margins.
      const shoreReed = edge < 0.0012 ? 0.16 : 0.48;
      const shoreHerb = edge < 0.0012 ? 0.24 : 0.66;
      if (roll < shoreReed) {
        pushVegetationCard(cards, cx, cz, attempt, x, z, y, VEG_CELLS.reeds, depth);
      } else if (roll < shoreHerb && depth < -0.07) {
        pushVegetationCard(cards, cx, cz, attempt, x, z, y, VEG_CELLS.herb, depth);
      }
      continue;
    }

    // Dry land: shaded groves grow ferns, sprays, berries and mushrooms; open
    // meadow leans toward wildflowers, seed heads and leafy herbs.
    const forest = sampleForestField(x, z);
    const shade = smoothstepRange(0.36, 0.66, forest);
    let cell = -1;
    if (shade > 0.52) {
      if (roll < 0.16) cell = VEG_CELLS.fern;
      else if (roll < 0.28) cell = VEG_CELLS.sprayDeep;
      else if (roll < 0.39) cell = VEG_CELLS.sprayOlive;
      else if (roll < 0.48) cell = VEG_CELLS.berry;
      else if (roll < 0.59) cell = VEG_CELLS.herb;
      else if (roll < 0.71) cell = VEG_CELLS.seedHeads;
      else if (roll < 0.83) cell = VEG_CELLS.fern;
      else if (roll < 0.88) cell = VEG_CELLS.daisy;
      else if (roll < 0.94) cell = VEG_CELLS.mushrooms;
    } else {
      if (roll < 0.08) cell = VEG_CELLS.fern;
      else if (roll < 0.12) cell = VEG_CELLS.sprayOlive;
      else if (roll < 0.15) cell = VEG_CELLS.berry;
      else if (roll < 0.31) cell = VEG_CELLS.daisy;
      else if (roll < 0.48) cell = VEG_CELLS.buttercup;
      else if (roll < 0.57) cell = VEG_CELLS.fireweed;
      else if (roll < 0.75) cell = VEG_CELLS.seedHeads;
      else if (roll < 0.88) cell = VEG_CELLS.herb;
    }
    if (cell < 0) continue;
    // A few extra meadow flowers make open sunlit grass feel alive.
    if (cell === VEG_CELLS.daisy || cell === VEG_CELLS.buttercup || cell === VEG_CELLS.fireweed) {
      if (roll2 < 0.18) continue;
    }
    pushVegetationCard(cards, cx, cz, attempt, x, z, y, cell, depth);
  }

  vegetationCellCache.set(key, cards);
  return cards;
}

function ensureActiveVegetation(camX, camZ) {
  const cx = Math.floor(camX / VEG_CELL_SIZE);
  const cz = Math.floor(camZ / VEG_CELL_SIZE);
  if (cx === activeVegCellX && cz === activeVegCellZ) return;
  activeVegCellX = cx;
  activeVegCellZ = cz;

  const fadeEnd = currentPreset.vegFadeEnd;
  const range = Math.ceil((fadeEnd + VEG_CELL_SIZE) / VEG_CELL_SIZE);
  const maxDist = fadeEnd + VEG_CELL_SIZE;
  const cards = [];
  for (let gz = cz - range; gz <= cz + range; gz++) {
    for (let gx = cx - range; gx <= cx + range; gx++) {
      const centerDist = Math.hypot((gx + 0.5) * VEG_CELL_SIZE - camX, (gz + 0.5) * VEG_CELL_SIZE - camZ);
      if (centerDist > maxDist + VEG_CELL_SIZE) continue;
      const items = vegetationForCell(gx, gz);
      for (let i = 0; i < items.length; i += 11) {
        if (Math.hypot(items[i] - camX, items[i + 2] - camZ) > maxDist) continue;
        for (let k = 0; k < 11; k++) cards.push(items[i + k]);
      }
    }
  }
  activeVegetation = cards;
  vegInstancesDirty = true;
}

function createVegetationMesh(gl) {
  // One shared curved card: two columns across, three rows root to tip.
  const rows = 3;
  const vertices = new Float32Array(rows * 2 * 2);
  for (let r = 0; r < rows; r++) {
    const v = r / (rows - 1);
    vertices[r * 4 + 0] = 0;
    vertices[r * 4 + 1] = v;
    vertices[r * 4 + 2] = 1;
    vertices[r * 4 + 3] = v;
  }
  const indices = new Uint16Array((rows - 1) * 6);
  for (let r = 0; r < rows - 1; r++) {
    const a = r * 2;
    indices.set([a, a + 2, a + 1, a + 1, a + 2, a + 3], r * 6);
  }

  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);

  const cardBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, cardBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const indexBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);

  // Instance: aBase vec3, aShape vec4, aMisc vec4 (11 floats).
  const instanceStride = 11 * 4;
  const instanceBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, instanceBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, instanceStride, gl.DYNAMIC_DRAW);
  gl.enableVertexAttribArray(1);
  gl.vertexAttribPointer(1, 3, gl.FLOAT, false, instanceStride, 0);
  gl.vertexAttribDivisor(1, 1);
  gl.enableVertexAttribArray(2);
  gl.vertexAttribPointer(2, 4, gl.FLOAT, false, instanceStride, 12);
  gl.vertexAttribDivisor(2, 1);
  gl.enableVertexAttribArray(3);
  gl.vertexAttribPointer(3, 4, gl.FLOAT, false, instanceStride, 28);
  gl.vertexAttribDivisor(3, 1);
  gl.bindVertexArray(null);

  return { vao, indexCount: indices.length, instanceBuffer, instanceCount: 0 };
}

function uploadVegetationInstances(current) {
  const { gl, vegMesh } = current;
  const count = activeVegetation.length / 11;
  gl.bindBuffer(gl.ARRAY_BUFFER, vegMesh.instanceBuffer);
  if (count > 0) {
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(activeVegetation), gl.DYNAMIC_DRAW);
  }
  vegMesh.instanceCount = count;
  vegInstancesDirty = false;
}

/* --------------------------------------------------------------------------
   Spruce forest scatter (deterministic, world-anchored cells)
   -------------------------------------------------------------------------- */

let activeTrees = [];
let activeTreeCellX = NaN;
let activeTreeCellZ = NaN;
let treeInstancesDirty = true;

// Per-tree damage persists across forest-cell rebuilds until the walk resets.
const treeDamage = new Map();
// Only trees currently cracking/toppling need per-frame animation work, so long
// walks do not scan every tree ever visited.
const fallingTrees = new Set();

function getTreeDamage(tree) {
  let damage = treeDamage.get(tree.id);
  if (!damage) {
    damage = {
      health: tree.maxHealth,
      maxHealth: tree.maxHealth,
      dents: [],
      sapling: !!tree.sapling,
      height: tree.height,
      fall: null,
      removed: false,
    };
    treeDamage.set(tree.id, damage);
  }
  return damage;
}

function resetTreeDamage() {
  treeDamage.clear();
  fallingTrees.clear();
  activeTrees = [];
  activeTreeCellX = NaN;
  activeTreeCellZ = NaN;
  treeInstancesDirty = true;
}

// Normalised radius of the visual trunk at a given normalised height, matching
// the geometry profile closely enough to place wounds on the bark surface.
function trunkRadiusNorm(y) {
  const yy = clamp(y, 0, 0.99);
  return 0.045 * Math.pow(Math.max(0.04, 1 - yy), 0.72) + 0.015 * Math.max(0, 1 - yy / 0.075);
}

function treeCellHash(cx, cz, salt) {
  const treeSeed = worldLayout.treeSeed;
  return hash2(
    cx * 1.913 + salt * 37.17 + 13.3 + treeSeed * 0.731,
    cz * 1.913 - salt * 91.31 - 7.9 + treeSeed * 1.237,
  );
}

function sampleForestField(x, z) {
  const f = TREE_FOREST;
  const macro = valueNoise(x * f.macroFreq + f.macroOffset[0], z * f.macroFreq + f.macroOffset[1]);
  const mid = valueNoise(x * f.midFreq + f.midOffset[0], z * f.midFreq + f.midOffset[1]);
  return macro * f.macroWeight + mid * (1 - f.macroWeight);
}

function treeForCell(cx, cz) {
  const x = (cx + 0.18 + 0.64 * treeCellHash(cx, cz, 1)) * TREE_CELL_SIZE;
  const z = (cz + 0.18 + 0.64 * treeCellHash(cx, cz, 2)) * TREE_CELL_SIZE;
  const dist = Math.hypot(x, z);
  // A small clearing at the centre, and a clear first few steps ahead.
  if (dist < 7.0) return null;
  if (Math.abs(x) < 2.4 && z < 0 && z > -17) return null;
  const y = terrainHeight(x, z);
  // Keep trunks off the muddy banks and out of the ponds.
  if (y < WATER_LEVEL + 0.24) return null;

  const f = TREE_FOREST;
  const grove = smoothstepRange(f.groveStart, f.groveEnd, sampleForestField(x, z));
  const origin = smoothstepRange(f.clearStart, f.clearEnd, dist);
  // Leave the low sun a little window, but let the forest close in around it.
  let sun = 1;
  if (dist < 58) {
    const delta = Math.abs(Math.atan2(x, -z) - SUN_AZIMUTH);
    if (delta < 0.4) sun = Math.min(1, Math.max(f.sunKeep, smoothstepRange(0.1, 0.4, delta)));
  }
  const chance = clamp((f.baseChance + f.groveChance * grove) * origin * sun, 0, 0.95);
  if (treeCellHash(cx, cz, 3) > chance) return null;

  const sizeR = treeCellHash(cx, cz, 4);
  const sapling = treeCellHash(cx, cz, 5) < 0.16;
  let height = sapling ? 2.2 + sizeR * 2.2 : 7.2 + sizeR * 5.2;
  if (!sapling && treeCellHash(cx, cz, 6) > 0.9) {
    height = 13.0 + treeCellHash(cx, cz, 7) * 2.0;
  }
  return {
    id: `${cx}:${cz}`,
    x,
    z,
    y,
    height,
    sapling,
    width: 0.86 + treeCellHash(cx, cz, 8) * 0.3,
    rotation: treeCellHash(cx, cz, 9) * Math.PI * 2,
    tint: treeCellHash(cx, cz, 10) * 2 - 1,
    radius: height * 0.032 + (sapling ? 0.16 : 0.24),
    maxHealth: TREE_MAX_HEALTH,
  };
}

function ensureActiveTrees(camX, camZ) {
  const cx = Math.floor(camX / TREE_CELL_SIZE);
  const cz = Math.floor(camZ / TREE_CELL_SIZE);
  if (cx === activeTreeCellX && cz === activeTreeCellZ) return;
  activeTreeCellX = cx;
  activeTreeCellZ = cz;

  const fadeEnd = currentPreset.treeFadeEnd;
  const range = Math.ceil((fadeEnd + TREE_CELL_SIZE) / TREE_CELL_SIZE);
  const maxDist = fadeEnd + TREE_CELL_SIZE;
  const trees = [];
  for (let gz = cz - range; gz <= cz + range; gz++) {
    for (let gx = cx - range; gx <= cx + range; gx++) {
      const tree = treeForCell(gx, gz);
      if (!tree) continue;
      if (Math.hypot(tree.x - camX, tree.z - camZ) > maxDist) continue;
      const damage = getTreeDamage(tree);
      if (damage.removed) continue;
      tree.damage = damage;
      trees.push(tree);
    }
  }
  activeTrees = trees;
  treeInstancesDirty = true;
}

function resolveTreeCollisions() {
  const PLAYER_RADIUS = 0.34;
  for (let i = 0; i < activeTrees.length; i++) {
    const tree = activeTrees[i];
    // A felled or falling trunk no longer blocks the walker.
    if (tree.damage && (tree.damage.health <= 0 || tree.damage.fall)) continue;
    const dx = player.x - tree.x;
    const dz = player.z - tree.z;
    const minDist = tree.radius + PLAYER_RADIUS;
    const distSq = dx * dx + dz * dz;
    if (distSq >= minDist * minDist) continue;
    const dist = Math.sqrt(distSq);
    if (dist > 1e-4) {
      const push = (minDist - dist) / dist;
      player.x += dx * push;
      player.z += dz * push;
      const nx = dx / dist;
      const nz = dz / dist;
      const into = player.vx * nx + player.vz * nz;
      if (into < 0) {
        player.vx -= into * nx;
        player.vz -= into * nz;
      }
    } else {
      player.x += minDist;
    }
  }
}

function findTreePunchTarget() {
  ensureActiveTrees(player.x, player.z);
  const eyeY = terrainHeight(player.x, player.z) + EYE_HEIGHT + player.jumpY;
  const cosPitch = Math.cos(player.pitch);
  const dirX = Math.sin(player.yaw) * cosPitch;
  const dirY = Math.sin(player.pitch);
  const dirZ = -Math.cos(player.yaw) * cosPitch;
  const horizSq = dirX * dirX + dirZ * dirZ;
  if (horizSq < 1e-5) return null;
  const horiz = Math.sqrt(horizSq);
  const ux = dirX / horiz;
  const uz = dirZ / horiz;

  let best = null;
  let bestT = Infinity;
  for (let i = 0; i < activeTrees.length; i++) {
    const tree = activeTrees[i];
    if (!tree.damage || tree.damage.health <= 0) continue;
    const toX = tree.x - player.x;
    const toZ = tree.z - player.z;
    if (Math.hypot(toX, toZ) > PUNCH_REACH + tree.radius + 1.2) continue;

    // Closest point on the horizontal aim ray to the trunk axis.
    const s0 = toX * ux + toZ * uz;
    if (s0 < 0.08) continue;
    const t = s0 / horiz;
    if (t > PUNCH_REACH || t >= bestT) continue;

    const yNorm = (eyeY + dirY * t - tree.y) / tree.height;
    const maxNorm = Math.min(0.86, 2.55 / tree.height);
    if (yNorm < 0.03 || yNorm > maxNorm) continue;

    const surfaceR = trunkRadiusNorm(yNorm) * tree.height * tree.width;
    const perp = Math.abs(toX * uz - toZ * ux);
    if (perp > surfaceR + 0.09) continue;

    // Pull the hit point to the front of the trunk where the ray meets the bark.
    const inside = Math.max(0, surfaceR * surfaceR - perp * perp);
    const sFront = Math.max(0.02, s0 - Math.sqrt(inside));
    const tFront = sFront / horiz;
    const frontY = eyeY + dirY * tFront;
    const frontNorm = (frontY - tree.y) / tree.height;
    if (frontNorm < 0.03 || frontNorm > maxNorm) continue;

    bestT = tFront;
    best = {
      tree,
      x: player.x + dirX * tFront,
      y: frontY,
      z: player.z + dirZ * tFront,
      yNorm: frontNorm,
      surfaceR: trunkRadiusNorm(frontNorm) * tree.height * tree.width,
    };
  }
  return best;
}

function resolveStrikeImpact() {
  if (state !== 'playing') return false;
  const target = findTreePunchTarget();
  if (!target) return false;
  const { tree, yNorm, surfaceR } = target;
  const damage = tree.damage;
  if (!damage || damage.health <= 0) return false;

  // Snap the wound centre onto the bark facing the walker.
  const relX = target.x - tree.x;
  const relZ = target.z - tree.z;
  const relLen = Math.hypot(relX, relZ) || 1;
  const px = tree.x + (relX / relLen) * surfaceR;
  const pz = tree.z + (relZ / relLen) * surfaceR;
  const cos = Math.cos(tree.rotation);
  const sin = Math.sin(tree.rotation);
  const wx = px - tree.x;
  const wz = pz - tree.z;
  const localX = wx * cos + wz * sin;
  const localZ = -wx * sin + wz * cos;
  const dentRadiusWorld = clamp(0.10 + tree.height * 0.005, 0.10, 0.17);
  const dent = {
    x: localX / tree.height,
    y: yNorm,
    z: localZ / tree.height,
    r: dentRadiusWorld / tree.height,
  };
  if (damage.dents.length < MAX_TREE_DENTS) damage.dents.push(dent);
  else damage.dents[damage.dents.length - 1] = dent;

  const bareHand = strike.toolId === null;
  damage.health = Math.max(0, damage.health - PUNCH_DAMAGE);
  treeInstancesDirty = true;
  playWoodHit();

  if (bareHand) {
    player.health = Math.max(0, player.health - PUNCH_RECOIL_DAMAGE);
    if (healthVital) {
      healthVital.classList.remove('is-hurt');
      void healthVital.offsetWidth;
      healthVital.classList.add('is-hurt');
    }
    if (player.health <= 0) {
      respawnAtClearing();
      showPickupToast('Ouch — your hands gave out. Back at the clearing.');
      return true;
    }
  }

  if (damage.health <= 0 && !damage.fall) {
    startTreeFall(tree, damage);
  }
  updateHud();
  return false;
}

// Trees topple directly away from the walker, pivoting about the ground-level
// base on a horizontal hinge axis. The crack holds on screen for a beat before
// the trunk starts to lean, accelerates like a felled tree, yields logs on
// impact, and leaves the fallen trunk lying for a short while before removal.
function startTreeFall(tree, damage) {
  let dirX = tree.x - player.x;
  let dirZ = tree.z - player.z;
  const len = Math.hypot(dirX, dirZ);
  if (len < 0.35) {
    dirX = Math.sin(player.yaw);
    dirZ = -Math.cos(player.yaw);
  } else {
    dirX /= len;
    dirZ /= len;
  }
  damage.fall = {
    time: 0,
    angle: 0,
    axisX: dirZ,
    axisZ: -dirX,
    crack: 1,
    logsAwarded: false,
    removed: false,
  };
  fallingTrees.add(tree.id);
  treeInstancesDirty = true;
  playTreeCrack();
  showPickupToast('Crack! The trunk splits — timber!');
}

function woodLogYield(damage) {
  if (damage.sapling) return 1;
  return Math.max(2, Math.min(5, Math.round(damage.height / 3)));
}

function awardTreeLogs(damage) {
  const count = woodLogYield(damage);
  const added = addItemsToInventory('logs', count);
  if (added > 0) {
    const total = countItemInPack('logs');
    showPickupToast(`Timber! +${added} Wood Logs added to pack · ×${total}`);
  } else {
    showPickupToast('Timber! Pack is full — no room for logs');
  }
  if (state === 'inventory') renderInventory();
}

function updateFallingTrees(dt) {
  if (fallingTrees.size === 0) return;
  let changed = false;
  for (const id of fallingTrees) {
    const damage = treeDamage.get(id);
    const fall = damage ? damage.fall : null;
    if (!fall || fall.removed) {
      fallingTrees.delete(id);
      continue;
    }
    fall.time += dt;
    const u = clamp((fall.time - TREE_FALL_CRACK_HOLD) / TREE_FALL_DURATION, 0, 1);
    // Slow start, then accelerating as gravity takes over.
    fall.angle = (Math.PI / 2) * Math.pow(u, 2.2);
    if (u >= 1 && !fall.logsAwarded) {
      fall.logsAwarded = true;
      playTreeFallImpact();
      awardTreeLogs(damage);
    }
    if (fall.logsAwarded
      && fall.time >= TREE_FALL_CRACK_HOLD + TREE_FALL_DURATION + TREE_FALL_LINGER) {
      fall.removed = true;
      damage.removed = true;
      fallingTrees.delete(id);
      const index = activeTrees.findIndex((tree) => tree.id === id);
      if (index !== -1) activeTrees.splice(index, 1);
    }
    changed = true;
  }
  if (changed) treeInstancesDirty = true;
}

/* --------------------------------------------------------------------------
   Ground pickups — stick piles and stones scattered across the meadow.
   Placements are deterministic per world cell; picked-up items are stowed
   in the pack and removed from the world until the walk or world resets.
   -------------------------------------------------------------------------- */

const PICKUP_CELL_SIZE = 4.5;
const PICKUP_RANGE = 21;
const PICKUP_INTERACT_RANGE = 2.65;
const PICKUP_DEFS = {
  sticks: { itemId: 'sticks', prompt: 'Pick up sticks' },
  stone: { itemId: 'stone', prompt: 'Pick up stone' },
  bandages: { itemId: 'bandages', prompt: 'Pick up bandages' },
  axe: { itemId: 'axe', prompt: 'Pick up axe' },
  pickaxe: { itemId: 'pickaxe', prompt: 'Pick up pickaxe' },
  knife: { itemId: 'knife', prompt: 'Pick up knife' },
  bow: { itemId: 'bow', prompt: 'Pick up bow' },
};
// Warm field-stone greys: the cool sky fill would turn neutral grey blue.
const PICKUP_STONE = {
  base: [0.44, 0.42, 0.36],
  light: [0.56, 0.53, 0.44],
  dark: [0.30, 0.29, 0.25],
  top: [0.67, 0.63, 0.52],
  pebble: [0.48, 0.45, 0.38],
  moss: [0.30, 0.35, 0.18],
};

// Friendly starter pickups sit in the spawn clearing: sticks and stone just
// ahead, with bandages and the hand tools a few steps further out.
const STARTER_PICKUPS = [
  { id: 'starter-sticks', kind: 'sticks', x: 0.85, z: -2.05, rotation: 0.65, scale: 1.06, seed: 0.31 },
  { id: 'starter-stone', kind: 'stone', x: -1.15, z: -2.05, rotation: 2.15, scale: 0.98, seed: 0.67 },
  { id: 'starter-bandages', kind: 'bandages', x: 1.55, z: -3.75, rotation: 0.85, scale: 1.02, seed: 0.44 },
  { id: 'starter-axe', kind: 'axe', x: -3.05, z: -3.55, rotation: 0.35, scale: 1.0, seed: 0.23 },
  { id: 'starter-pickaxe', kind: 'pickaxe', x: 3.25, z: -3.45, rotation: -0.55, scale: 1.0, seed: 0.78 },
  { id: 'starter-knife', kind: 'knife', x: -2.35, z: -5.45, rotation: 1.2, scale: 1.0, seed: 0.56 },
  { id: 'starter-bow', kind: 'bow', x: 4.35, z: -3.15, rotation: -0.8, scale: 1.0, seed: 0.91 },
];

let activePickups = [];
let activePickupCellX = NaN;
let activePickupCellZ = NaN;
let pickupInstancesDirty = true;
const collectedPickups = new Set();
let activeInteractTarget = null;
let interactPromptKey = '';

function pickupCellHash(cx, cz, salt) {
  const pickupSeed = worldLayout.pickupSeed;
  return hash2(
    cx * 2.137 + salt * 43.31 + 5.7 + pickupSeed * 0.613,
    cz * 2.137 - salt * 87.17 - 3.4 + pickupSeed * 1.117,
  );
}

function pickupNearTree(x, z) {
  const baseX = Math.floor(x / TREE_CELL_SIZE);
  const baseZ = Math.floor(z / TREE_CELL_SIZE);
  for (let dz = -1; dz <= 1; dz++) {
    for (let dx = -1; dx <= 1; dx++) {
      const tree = treeForCell(baseX + dx, baseZ + dz);
      if (!tree) continue;
      if (Math.hypot(tree.x - x, tree.z - z) < tree.radius + 0.7) return true;
    }
  }
  return false;
}

function pickupForCell(cx, cz) {
  const x = (cx + 0.14 + 0.72 * pickupCellHash(cx, cz, 1)) * PICKUP_CELL_SIZE;
  const z = (cz + 0.14 + 0.72 * pickupCellHash(cx, cz, 2)) * PICKUP_CELL_SIZE;
  const dist = Math.hypot(x, z);
  // Keep the spawn clearing open for the two starter pickups.
  if (dist < 4.0) return null;
  if (pickupCellHash(cx, cz, 3) > 0.46) return null;
  if (pickupNearTree(x, z)) return null;
  if (terrainHeight(x, z) < WATER_LEVEL + 0.12) return null;

  const forest = sampleForestField(x, z);
  const stickChance = 0.42 + 0.2 * smoothstepRange(0.34, 0.62, forest);
  const supplyRoll = pickupCellHash(cx, cz, 8);
  const kind = supplyRoll < 0.11
    ? 'bandages'
    : (pickupCellHash(cx, cz, 4) < stickChance ? 'sticks' : 'stone');
  const sizeRoll = pickupCellHash(cx, cz, 6);
  let scale;
  if (kind === 'stone') scale = 0.78 + sizeRoll * 0.24;
  else if (kind === 'bandages') scale = 0.9 + sizeRoll * 0.22;
  else scale = 0.92 + sizeRoll * 0.26;
  return {
    id: `pickup-${cx}-${cz}`,
    kind,
    x,
    z,
    rotation: pickupCellHash(cx, cz, 5) * Math.PI * 2,
    scale,
    seed: pickupCellHash(cx, cz, 7),
  };
}

function ensureActivePickups(camX, camZ) {
  const cx = Math.floor(camX / PICKUP_CELL_SIZE);
  const cz = Math.floor(camZ / PICKUP_CELL_SIZE);
  if (cx === activePickupCellX && cz === activePickupCellZ) return;
  activePickupCellX = cx;
  activePickupCellZ = cz;

  const list = [];
  for (const starter of STARTER_PICKUPS) {
    if (collectedPickups.has(starter.id)) continue;
    if (Math.hypot(starter.x - camX, starter.z - camZ) > PICKUP_RANGE + 2) continue;
    list.push(starter);
  }

  const range = Math.ceil(PICKUP_RANGE / PICKUP_CELL_SIZE);
  for (let gz = cz - range; gz <= cz + range; gz++) {
    for (let gx = cx - range; gx <= cx + range; gx++) {
      const pickup = pickupForCell(gx, gz);
      if (!pickup || collectedPickups.has(pickup.id)) continue;
      if (Math.hypot(pickup.x - camX, pickup.z - camZ) > PICKUP_RANGE) continue;
      list.push(pickup);
    }
  }

  activePickups = list;
  pickupInstancesDirty = true;
}

function findNearbyPickup() {
  const fx = Math.sin(player.yaw);
  const fz = -Math.cos(player.yaw);
  const playerY = terrainHeight(player.x, player.z);
  let best = null;
  let bestScore = Infinity;
  for (let i = 0; i < activePickups.length; i++) {
    const pickup = activePickups[i];
    const dx = pickup.x - player.x;
    const dz = pickup.z - player.z;
    const dist = Math.hypot(dx, dz);
    if (dist > PICKUP_INTERACT_RANGE) continue;
    if (Math.abs(terrainHeight(pickup.x, pickup.z) - playerY) > 1.3) continue;
    const facing = dist > 1e-3 ? (dx * fx + dz * fz) / dist : 1;
    // Very close pickups are reachable at your feet; further ones must be ahead.
    if (dist > 0.85 && facing < 0.1) continue;
    const score = dist - facing * 0.5;
    if (score < bestScore) {
      best = pickup;
      bestScore = score;
    }
  }
  return best;
}

function setActiveInteractTarget(target) {
  activeInteractTarget = target;
  const key = target ? target.id : '';
  if (key === interactPromptKey) return;
  interactPromptKey = key;
  if (target) {
    const def = PICKUP_DEFS[target.kind];
    interactPromptText.textContent = def.prompt;
    interactPrompt.setAttribute('aria-label', def.prompt);
    interactPrompt.hidden = false;
    interactBtn.classList.add('is-ready');
    interactBtn.setAttribute('aria-label', def.prompt);
  } else {
    interactPrompt.hidden = true;
    interactBtn.classList.remove('is-ready');
    interactBtn.setAttribute('aria-label', 'Interact — move near sticks or stones');
  }
}

function syncInteractTarget() {
  setActiveInteractTarget(state === 'playing' && !settingsOpen ? findNearbyPickup() : null);
}

function showPickupToast(message) {
  if (!pickupToast) return;
  pickupToast.textContent = message;
  pickupToast.classList.remove('is-visible');
  void pickupToast.offsetWidth;
  pickupToast.classList.add('is-visible');
}

function tryInteract() {
  if (state !== 'playing' || settingsOpen) return false;
  ensureActivePickups(player.x, player.z);
  const target = findNearbyPickup();
  if (!target) {
    setActiveInteractTarget(null);
    showPickupToast('Nothing in reach to pick up');
    return false;
  }
  const def = PICKUP_DEFS[target.kind];
  if (!addItemToInventory(def.itemId)) {
    showPickupToast('Pack is full');
    playDeny();
    return false;
  }

  playPickup();
  collectedPickups.add(target.id);
  const index = activePickups.indexOf(target);
  if (index !== -1) activePickups.splice(index, 1);
  pickupInstancesDirty = true;
  const item = ITEM_DEFS[def.itemId];
  const total = countItemInPack(def.itemId);
  showPickupToast(`${item.name} added to pack · ×${total}`);
  setActiveInteractTarget(findNearbyPickup());
  return true;
}

function resetPickups() {
  collectedPickups.clear();
  activePickups = [];
  activePickupCellX = NaN;
  activePickupCellZ = NaN;
  pickupInstancesDirty = true;
  setActiveInteractTarget(null);
}

function pushWorldBox(out, center, frame, sx, sy, sz, color) {
  const { ax, ay, az } = frame;
  out.push(
    ax[0] * sx, ax[1] * sx, ax[2] * sx, 0,
    ay[0] * sy, ay[1] * sy, ay[2] * sy, 0,
    az[0] * sz, az[1] * sz, az[2] * sz, 0,
    center[0], center[1], center[2], 1,
    color[0], color[1], color[2], 0,
  );
}

function pushSticksPickup(out, pickup) {
  const scale = pickup.scale || 1;
  const baseY = terrainHeight(pickup.x, pickup.z);
  const rng = mulberry32((Math.floor(pickup.seed * 1e9) ^ 0x51ed270b) >>> 0);
  const palette = [
    [0.51, 0.34, 0.18], [0.43, 0.28, 0.15], [0.61, 0.44, 0.24],
    [0.36, 0.23, 0.12], [0.56, 0.39, 0.21],
  ];
  // Two lower sticks cradle three crossed twigs to form a small, readable pile.
  const layers = [
    { dy: 0.032, len: 0.68, thick: 0.056, yaw: -0.16, tilt: 0.02, roll: 0.05, ox: -0.05, oz: 0.04 },
    { dy: 0.038, len: 0.62, thick: 0.052, yaw: 0.14, tilt: -0.03, roll: -0.04, ox: 0.06, oz: -0.05 },
    { dy: 0.082, len: 0.56, thick: 0.050, yaw: 0.72, tilt: 0.09, roll: 0.16, ox: -0.02, oz: 0.02 },
    { dy: 0.098, len: 0.52, thick: 0.048, yaw: -0.58, tilt: -0.08, roll: -0.14, ox: 0.03, oz: -0.01 },
    { dy: 0.132, len: 0.48, thick: 0.046, yaw: 1.48, tilt: 0.06, roll: 0.10, ox: 0.0, oz: 0.0 },
  ];
  for (const layer of layers) {
    const yaw = pickup.rotation + layer.yaw + (rng() - 0.5) * 0.3;
    const tilt = layer.tilt + (rng() - 0.5) * 0.14;
    const roll = layer.roll + (rng() - 0.5) * 0.18;
    const frame = rigAxes(tilt, yaw, roll);
    const ox = layer.ox + (rng() - 0.5) * 0.06;
    const oz = layer.oz + (rng() - 0.5) * 0.08;
    const center = [
      pickup.x + (frame.ax[0] * ox + frame.az[0] * oz) * scale,
      baseY + layer.dy * scale,
      pickup.z + (frame.ax[2] * ox + frame.az[2] * oz) * scale,
    ];
    const baseCol = palette[Math.floor(rng() * palette.length)];
    const tone = 0.9 + rng() * 0.22;
    const color = [
      clamp(baseCol[0] * tone, 0, 1),
      clamp(baseCol[1] * tone, 0, 1),
      clamp(baseCol[2] * tone, 0, 1),
    ];
    pushWorldBox(out, center, frame, layer.thick * scale, layer.thick * 0.92 * scale, layer.len * scale, color);
  }
  // A couple of dry leaves caught between the twigs.
  const leafFrame = rigAxes(0.03, pickup.rotation + 0.7, 0.06);
  pushWorldBox(
    out,
    [pickup.x + 0.21 * scale, baseY + 0.022 * scale, pickup.z - 0.15 * scale],
    leafFrame, 0.13 * scale, 0.018 * scale, 0.075 * scale, [0.38, 0.42, 0.19],
  );
  const leafFrame2 = rigAxes(-0.02, pickup.rotation - 0.8, -0.04);
  pushWorldBox(
    out,
    [pickup.x - 0.17 * scale, baseY + 0.02 * scale, pickup.z + 0.17 * scale],
    leafFrame2, 0.10 * scale, 0.016 * scale, 0.06 * scale, [0.52, 0.43, 0.18],
  );
}

function pushStonePickup(out, pickup) {
  const scale = pickup.scale || 1;
  const baseY = terrainHeight(pickup.x, pickup.z);
  const rng = mulberry32((Math.floor(pickup.seed * 1e9) ^ 0x2f6e2b1) >>> 0);
  const x = pickup.x;
  const z = pickup.z;
  const yaw = pickup.rotation;

  // Main boulder with a lighter shoulder, a shaded front and a sunlit crown.
  pushWorldBox(
    out,
    [x, baseY + 0.135 * scale, z],
    rigAxes(0.05, yaw, 0.06),
    0.46 * scale, 0.31 * scale, 0.40 * scale, PICKUP_STONE.base,
  );
  pushWorldBox(
    out,
    [x + 0.07 * scale, baseY + 0.245 * scale, z - 0.03 * scale],
    rigAxes(-0.08, yaw + 0.45, 0.10),
    0.32 * scale, 0.21 * scale, 0.28 * scale, PICKUP_STONE.light,
  );
  pushWorldBox(
    out,
    [x - 0.10 * scale, baseY + 0.095 * scale, z + 0.11 * scale],
    rigAxes(0.02, yaw - 0.55, -0.08),
    0.28 * scale, 0.18 * scale, 0.24 * scale, PICKUP_STONE.dark,
  );
  pushWorldBox(
    out,
    [x + 0.02 * scale, baseY + 0.29 * scale, z + 0.02 * scale],
    rigAxes(0.14, yaw + 1.1, -0.06),
    0.20 * scale, 0.09 * scale, 0.17 * scale, PICKUP_STONE.top,
  );
  if (rng() < 0.72) {
    pushWorldBox(
      out,
      [x - 0.08 * scale, baseY + 0.27 * scale, z - 0.08 * scale],
      rigAxes(0.09, yaw + 0.1, 0.12),
      0.20 * scale, 0.045 * scale, 0.16 * scale, PICKUP_STONE.moss,
    );
  }
  // A small companion pebble adds a natural, gathered look.
  const side = rng() < 0.5 ? -1 : 1;
  pushWorldBox(
    out,
    [x + side * 0.32 * scale, baseY + 0.055 * scale, z + 0.18 * scale],
    rigAxes(0.04, yaw + 2.2, 0.12),
    0.16 * scale, 0.11 * scale, 0.14 * scale, PICKUP_STONE.pebble,
  );
}

function pickupWorldRig(pickup) {
  return {
    c: Math.cos(pickup.rotation),
    s: Math.sin(pickup.rotation),
    ox: pickup.x,
    oy: terrainHeight(pickup.x, pickup.z),
    oz: pickup.z,
  };
}

function pushBandagesPickup(out, pickup) {
  const s = pickup.scale || 1;
  const rig = pickupWorldRig(pickup);
  const origin = [0, 0, 0];
  const cloth = [0.90, 0.87, 0.79];
  const clothShade = [0.73, 0.69, 0.60];
  const clothLight = [0.97, 0.95, 0.88];
  const red = [0.72, 0.19, 0.14];
  const frame = rigAxes(0.05, 0.12, 0.04);
  // A thick roll of linen with wrap bands and a loose strip resting on the grass.
  pushItemBox(out, rig, origin, frame, 0, 0.095 * s, 0, 0.27 * s, 0.17 * s, 0.18 * s, cloth);
  pushItemBox(out, rig, origin, frame, -0.085 * s, 0.095 * s, 0.004 * s, 0.105 * s, 0.185 * s, 0.186 * s, clothLight);
  pushItemBox(out, rig, origin, frame, 0.088 * s, 0.095 * s, 0, 0.1 * s, 0.155 * s, 0.17 * s, clothShade);
  for (const wrapX of [-0.032, 0.036]) {
    pushItemBox(out, rig, origin, frame, wrapX * s, 0.095 * s, 0.002 * s, 0.02 * s, 0.188 * s, 0.184 * s, clothShade);
  }
  pushItemBox(out, rig, origin, rigAxes(0.02, 0.1, -0.16), 0.02 * s, 0.018 * s, -0.22 * s, 0.11 * s, 0.022 * s, 0.26 * s, cloth);
  pushItemBox(out, rig, origin, rigAxes(0.02, 0.35, -0.16), 0.075 * s, 0.018 * s, -0.36 * s, 0.095 * s, 0.02 * s, 0.1 * s, clothLight);
  pushItemBox(out, rig, origin, frame, 0.02 * s, 0.183 * s, 0.01 * s, 0.026 * s, 0.012 * s, 0.085 * s, red);
  pushItemBox(out, rig, origin, frame, 0.02 * s, 0.183 * s, 0.01 * s, 0.085 * s, 0.012 * s, 0.026 * s, red);
}

function pushAxePickup(out, pickup) {
  const s = pickup.scale || 1;
  const rig = pickupWorldRig(pickup);
  pushAxeShape(out, rig, pickupLayOrigin(-0.165, s), PICKUP_LAY_FRAME, s);
}

function pushPickaxePickup(out, pickup) {
  const s = pickup.scale || 1;
  const rig = pickupWorldRig(pickup);
  pushPickaxeShape(out, rig, pickupLayOrigin(-0.14, s), PICKUP_LAY_FRAME, s);
}

function pushKnifePickup(out, pickup) {
  const s = pickup.scale || 1;
  const rig = pickupWorldRig(pickup);
  pushKnifeShape(out, rig, pickupLayOrigin(-0.13, s), PICKUP_LAY_FRAME, s);
}

function pushBowPickup(out, pickup) {
  const s = pickup.scale || 1;
  const x = pickup.x;
  const z = pickup.z;
  const baseY = terrainHeight(x, z);
  const yaw = pickup.rotation;
  const c = Math.cos(yaw);
  const sn = Math.sin(yaw);
  const local = (lx, ly, lz) => [
    x + (c * lx - sn * lz) * s,
    baseY + ly * s,
    z + (sn * lx + c * lz) * s,
  ];
  const C = BODY_COLORS;
  const identity = { c: 1, s: 0, ox: 0, oy: 0, oz: 0 };
  const steps = 16;
  let prev = null;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const lx = 0.145 * (1 - Math.sin(Math.PI * t));
    const lz = -0.44 + 0.88 * t;
    const point = local(lx, 0.06, lz);
    if (prev) {
      const i0 = i - 1;
      const color = i0 === 0 || i === steps ? C.woodDark : (i0 % 3 === 0 ? C.woodLight : C.wood);
      pushRigSegment(out, identity, prev, point, 0.032 * s, 0.038 * s, color);
    }
    prev = point;
  }
  pushRigSegment(
    out, identity,
    local(0.145, 0.062, -0.44),
    local(0.145, 0.062, 0.44),
    0.012 * s, 0.012 * s, [0.86, 0.82, 0.72],
  );
  const rig = pickupWorldRig(pickup);
  const origin = [0, 0, 0];
  const gripFrame = rigAxes(0, 0, 0);
  pushItemBox(out, rig, origin, gripFrame, 0, 0.064 * s, -0.036 * s, 0.058 * s, 0.056 * s, 0.052 * s, C.ropeDark);
  pushItemBox(out, rig, origin, gripFrame, 0, 0.064 * s, 0.038 * s, 0.058 * s, 0.056 * s, 0.052 * s, C.rope);
}

function buildPickupInstances() {
  const out = [];
  for (let i = 0; i < activePickups.length; i++) {
    const pickup = activePickups[i];
    if (collectedPickups.has(pickup.id)) continue;
    switch (pickup.kind) {
      case 'sticks': pushSticksPickup(out, pickup); break;
      case 'stone': pushStonePickup(out, pickup); break;
      case 'bandages': pushBandagesPickup(out, pickup); break;
      case 'axe': pushAxePickup(out, pickup); break;
      case 'pickaxe': pushPickaxePickup(out, pickup); break;
      case 'knife': pushKnifePickup(out, pickup); break;
      case 'bow': pushBowPickup(out, pickup); break;
      default: break;
    }
  }
  return new Float32Array(out);
}

function uploadPickupInstances(current) {
  const data = buildPickupInstances();
  const { gl, pickupMesh } = current;
  gl.bindBuffer(gl.ARRAY_BUFFER, pickupMesh.instanceBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, data.length ? data : new Float32Array(20), gl.DYNAMIC_DRAW);
  gl.bindBuffer(gl.ARRAY_BUFFER, null);
  pickupMesh.instanceCount = data.length / 20;
  pickupInstancesDirty = false;
}

/* --------------------------------------------------------------------------
   Spruce geometry & ground mesh
   -------------------------------------------------------------------------- */

/* --------------------------------------------------------------------------
   Spruce foliage atlas — painted needle sprays on a transparent canvas.
   Four variants share one 1024px atlas; each cell holds a feathery bough seen
   from above with a woody stem, fanned branchlets, combed needles and dark
   inner shading so the cards read as layered foliage instead of flat cones.
   -------------------------------------------------------------------------- */

function createSpruceFoliageTexture(gl, aniso) {
  const SIZE = 1024;
  const CELL = 512;
  const canvas = document.createElement('canvas');
  canvas.width = SIZE;
  canvas.height = SIZE;
  const ctx = canvas.getContext('2d');
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Deep forest green through warm sunlit olive.
  const palette = [
    [14, 28, 17], [19, 36, 20], [25, 45, 23], [32, 54, 27],
    [42, 66, 32], [54, 80, 38], [71, 95, 44], [95, 114, 54],
    [119, 134, 67],
  ];
  const variants = [
    { seed: 0x1a2b3c, spread: 1.0, phase: 0.4, warm: 0.02 },
    { seed: 0x7f4a12, spread: 0.95, phase: 1.7, warm: 0.06 },
    { seed: 0x55c3e1, spread: 1.05, phase: 2.9, warm: -0.01 },
    { seed: 0x9e3779, spread: 0.91, phase: 4.1, warm: 0.04 },
  ];

  const clamp01 = (v) => Math.max(0, Math.min(1, v));

  function drawSpray(ox, oy, variant) {
    const rng = mulberry32(variant.seed);
    ctx.save();
    ctx.beginPath();
    ctx.rect(ox, oy, CELL, CELL);
    ctx.clip();
    ctx.translate(ox, oy);

    const mainY = (t) => 256
      + Math.sin(t * 3.3 + variant.phase) * 7.5
      + Math.sin(t * 7.3 + variant.phase * 2.1) * 2.2;
    const mainAt = (t) => {
      const x = 10 + 492 * t;
      const eps = 0.004;
      const y0 = mainY(Math.max(0, t - eps));
      const y1 = mainY(Math.min(1, t + eps));
      return { x, y: mainY(t), ang: Math.atan2(y1 - y0, 492 * (Math.min(1, t + eps) - Math.max(0, t - eps))) };
    };

    const buildTwig = (x0, y0, ang0, len, curve, steps) => {
      const pts = [];
      let x = x0, y = y0;
      for (let i = 0; i <= steps; i++) {
        pts.push([x, y]);
        const u = i / steps;
        const a = ang0 + curve * u;
        x += (Math.cos(a) * len) / steps;
        y += (Math.sin(a) * len) / steps;
      }
      return pts;
    };

    const twigs = [];

    // Main woody stem, base (left) to tip (right).
    const mainPts = [];
    for (let i = 0; i <= 16; i++) mainPts.push([10 + 492 * (i / 16), mainY(i / 16)]);
    twigs.push({ pts: mainPts, kind: 0, w0: 4.6, w1: 1.5, tone: 0.42 });

    // Side boughs fanning to both sides of the stem.
    let side = -1;
    for (let t = 0.055; t < 0.945; t += 0.033 + rng() * 0.02) {
      side = -side;
      const base = mainAt(t);
      const env = Math.pow(Math.sin(Math.PI * clamp01(t)), 0.54);
      const len = env * (222 + rng() * 42) * variant.spread;
      if (len < 26) continue;
      const ang0 = base.ang + side * (0.82 + rng() * 0.36);
      const curve = -side * (0.24 + rng() * 0.26);
      const pts = buildTwig(base.x, base.y, ang0, len, curve, 6);
      const tone = clamp01(0.40 + (rng() - 0.5) * 0.38 + variant.warm + t * 0.10);
      twigs.push({ pts, kind: 1, w0: 2.15, w1: 0.72, tone, len });

      // Feathery tertiary twiglets off each bough.
      const count = 3 + (rng() < 0.45 ? 1 : 0);
      for (let k = 0; k < count; k++) {
        const s = 0.24 + (k + rng() * 0.45) / count * 0.66;
        const fi = clamp01(s) * (pts.length - 1);
        const i0 = Math.min(pts.length - 2, Math.floor(fi));
        const fu = fi - i0;
        const px = pts[i0][0] + (pts[i0 + 1][0] - pts[i0][0]) * fu;
        const py = pts[i0][1] + (pts[i0 + 1][1] - pts[i0][1]) * fu;
        const tang = Math.atan2(pts[i0 + 1][1] - pts[i0][1], pts[i0 + 1][0] - pts[i0][0]);
        const sgn = ((k + (side > 0 ? 0 : 1)) % 2 === 0) ? 1 : -1;
        const tAng = tang + sgn * (0.58 + rng() * 0.36);
        const tLen = len * (0.22 + rng() * 0.17) * (1.04 - s * 0.25);
        const tPts = buildTwig(px, py, tAng, tLen, -sgn * (0.15 + rng() * 0.22), 4);
        const tTone = clamp01(tone + (rng() - 0.5) * 0.24 + 0.04);
        twigs.push({ pts: tPts, kind: 2, w0: 1.25, w1: 0.55, tone: tTone, len: tLen });
      }
    }

    // Soft dark underlay so mip levels keep a dense silhouette.
    for (const twig of twigs) {
      ctx.strokeStyle = 'rgba(21, 36, 21, 0.34)';
      ctx.lineWidth = twig.kind === 0 ? 10 : twig.kind === 1 ? 4.6 : 3.0;
      ctx.beginPath();
      ctx.moveTo(twig.pts[0][0], twig.pts[0][1]);
      for (let i = 1; i < twig.pts.length; i++) ctx.lineTo(twig.pts[i][0], twig.pts[i][1]);
      ctx.stroke();
    }

    // Woody / green-brown twig strokes, tapering toward each tip.
    for (const twig of twigs) {
      const pts = twig.pts;
      for (let i = 0; i < pts.length - 1; i++) {
        const u = i / (pts.length - 1);
        const w = twig.w0 + (twig.w1 - twig.w0) * u;
        const alpha = twig.kind === 0 ? 0.96 : twig.kind === 1 ? 0.88 : 0.8;
        const r = twig.kind === 0 ? 58 : 45;
        const g = twig.kind === 0 ? 46 : 49;
        const b = twig.kind === 0 ? 31 : 29;
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
        ctx.lineWidth = w;
        ctx.beginPath();
        ctx.moveTo(pts[i][0], pts[i][1]);
        ctx.lineTo(pts[i + 1][0], pts[i + 1][1]);
        ctx.stroke();
      }
    }

    // Needles: fine strokes combed forward along every twig.
    const drawNeedles = (twig, spacing, scale) => {
      const pts = twig.pts;
      const pushNeedle = (x, y, ang, toneBase) => {
        for (const sgn of [-1, 1]) {
          if (rng() < 0.08) continue;
          const a = ang + sgn * (0.62 + rng() * 0.58);
          const nl = (6.4 + rng() * 7.0) * scale;
          const x2 = x + Math.cos(a) * nl;
          const y2 = y + Math.sin(a) * nl;
          const tone = clamp01(toneBase + (rng() - 0.5) * 0.48);
          let idx = Math.round(tone * (palette.length - 1) + (rng() * 1.5 - 0.75));
          if (rng() < 0.09) idx += 2;
          idx = Math.max(0, Math.min(palette.length - 1, idx));
          const c = palette[idx];
          ctx.strokeStyle = `rgba(${c[0]}, ${c[1]}, ${c[2]}, 0.94)`;
          ctx.lineWidth = 1.05 + rng() * 0.78;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }
      };
      for (let i = 0; i < pts.length - 1; i++) {
        const x0 = pts[i][0], y0 = pts[i][1];
        const dx = pts[i + 1][0] - x0, dy = pts[i + 1][1] - y0;
        const segLen = Math.hypot(dx, dy);
        if (segLen < 0.5) continue;
        const ang = Math.atan2(dy, dx);
        const along = 0.35 + rng() * spacing;
        for (let d = along; d < segLen; d += spacing * (0.82 + rng() * 0.36)) {
          const u = d / segLen;
          pushNeedle(x0 + dx * u, y0 + dy * u, ang, twig.tone);
        }
      }
      // Brighter tuft at the tip.
      const last = pts[pts.length - 1];
      const prev = pts[pts.length - 2];
      const tipAng = Math.atan2(last[1] - prev[1], last[0] - prev[0]);
      for (let k = 0; k < 4; k++) {
        const a = tipAng + (rng() - 0.5) * 0.9;
        const nl = (8 + rng() * 7) * scale;
        const tone = clamp01(twig.tone + 0.18 + rng() * 0.22);
        const c = palette[Math.min(palette.length - 1, Math.round(tone * (palette.length - 1)))];
        ctx.strokeStyle = `rgba(${c[0]}, ${c[1]}, ${c[2]}, 0.94)`;
        ctx.lineWidth = 1.1 + rng() * 0.6;
        ctx.beginPath();
        ctx.moveTo(last[0], last[1]);
        ctx.lineTo(last[0] + Math.cos(a) * nl, last[1] + Math.sin(a) * nl);
        ctx.stroke();
      }
    };

    for (const twig of twigs) {
      if (twig.kind === 0) drawNeedles(twig, 2.25, 1.14);
      else if (twig.kind === 1) drawNeedles(twig, 2.5, 1.0);
      else drawNeedles(twig, 2.7, 0.88);
    }

    ctx.restore();
  }

  for (let i = 0; i < variants.length; i++) {
    drawSpray((i % 2) * CELL, Math.floor(i / 2) * CELL, variants[i]);
  }

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, canvas);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  if (aniso) {
    const samples = anisotropySamples(gl, aniso);
    gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, samples);
  }
  gl.bindTexture(gl.TEXTURE_2D, null);
  return texture;
}

/* --------------------------------------------------------------------------
   Undergrowth atlas — painted ferns, broadleaf sprays, berries, wildflowers,
   reeds, lily pads and meadow seed heads on one 4 x 4 transparent canvas.
   Each cell is drawn root-at-bottom so cards grow upward from their base.
   -------------------------------------------------------------------------- */

function createVegetationTexture(gl, aniso) {
  const SIZE = 1024;
  const CELL = 256;
  const canvas = document.createElement('canvas');
  canvas.width = SIZE;
  canvas.height = SIZE;
  const ctx = canvas.getContext('2d');
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const leafShape = (x, y, len, width, angle, fill, vein) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(len * 0.24, -width, len * 0.72, -width * 0.92, len, 0);
    ctx.bezierCurveTo(len * 0.72, width * 0.92, len * 0.24, width, 0, 0);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    if (vein) {
      ctx.strokeStyle = vein;
      ctx.lineWidth = Math.max(1, width * 0.09);
      ctx.beginPath();
      ctx.moveTo(len * 0.06, 0);
      ctx.lineTo(len * 0.9, 0);
      ctx.stroke();
    }
    ctx.restore();
  };

  const bladeShape = (x0, y0, cx, cy, x1, y1, width, fill) => {
    ctx.beginPath();
    ctx.moveTo(x0 - width * 0.5, y0);
    ctx.quadraticCurveTo(cx - width * 0.45, cy, x1, y1);
    ctx.quadraticCurveTo(cx + width * 0.55, cy, x0 + width * 0.5, y0);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  };

  const beginCell = (index) => {
    const ox = (index % 4) * CELL;
    const oy = Math.floor(index / 4) * CELL;
    ctx.save();
    ctx.beginPath();
    ctx.rect(ox + 2, oy + 2, CELL - 4, CELL - 4);
    ctx.clip();
    ctx.translate(ox, oy);
  };

  // ---- 0: fern frond ----
  const paintFern = () => {
    beginCell(0);
    const rng = mulberry32(0x1f3a);
    const greens = ['#23411f', '#2d5124', '#39632a', '#477632', '#588a3b', '#6f9d49', '#82a957'];
    const stemX = (t) => 128 + Math.sin(t * 3.1 + 0.5) * 11 + (t - 0.5) * 5;
    const stemY = (t) => 248 - t * 234;
    ctx.strokeStyle = '#435f2a';
    for (let i = 0; i < 26; i++) {
      const t0 = i / 26, t1 = (i + 1) / 26;
      ctx.lineWidth = 5.2 - t0 * 3.2;
      ctx.beginPath();
      ctx.moveTo(stemX(t0), stemY(t0));
      ctx.lineTo(stemX(t1), stemY(t1));
      ctx.stroke();
    }
    const pairs = 16;
    for (let i = 0; i < pairs; i++) {
      const t = 0.06 + 0.86 * (i / (pairs - 1));
      const env = Math.pow(Math.sin(Math.PI * Math.pow(t, 0.82)), 0.72);
      const len = 13 + 88 * env;
      for (const side of [-1, 1]) {
        const sx = stemX(t);
        const sy = stemY(t);
        const ang = -Math.PI / 2 + side * (1.10 - 0.18 * t + (rng() - 0.5) * 0.12);
        const ex = sx + Math.cos(ang) * len;
        const ey = sy + Math.sin(ang) * len;
        ctx.strokeStyle = '#456329';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(ex, ey);
        ctx.stroke();
        const steps = Math.max(4, Math.round(len / 9.5));
        for (let k = 1; k <= steps; k++) {
          const u = k / steps;
          const px = sx + (ex - sx) * u;
          const py = sy + (ey - sy) * u;
          const lLen = (6 + 9 * env) * (1 - 0.45 * u) + 2.5;
          const lWid = 3.2 + 1.8 * env;
          for (const lside of [-1, 1]) {
            const la = ang + lside * (0.86 - 0.2 * u);
            const col = greens[Math.min(greens.length - 1, Math.floor(rng() * 3) + (t > 0.45 ? 2 : 1))];
            leafShape(px, py, lLen, lWid, la, col, null);
          }
        }
      }
    }
    leafShape(stemX(0.94), stemY(0.94), 20, 5, -Math.PI / 2, '#6f9d49', null);
    ctx.restore();
  };

  // ---- 1/2/3: broadleaf sprays (deep green, warm olive, berry shrub) ----
  const paintSpray = (index, variant) => {
    beginCell(index);
    const rng = mulberry32(0x51 + variant * 977);
    const palettes = {
      1: ['#23411f', '#2d5124', '#38632a', '#467530', '#558637', '#699a45'],
      2: ['#3a5520', '#486327', '#59742d', '#6b8434', '#7f953e', '#96a84d'],
      3: ['#1f3d20', '#274b25', '#315a29', '#3c6a2e', '#4a7b34', '#5d8c3d'],
    };
    const pal = palettes[variant];
    const phase = variant * 1.7 + 0.4;
    const stemX = (t) => 128 + Math.sin(t * 2.5 + phase) * 12;
    const stemY = (t) => 248 - t * 228;
    ctx.strokeStyle = variant === 2 ? '#66522d' : '#4a3b24';
    for (let i = 0; i < 18; i++) {
      const t0 = i / 18, t1 = (i + 1) / 18;
      ctx.lineWidth = 5.6 - t0 * 3.4;
      ctx.beginPath();
      ctx.moveTo(stemX(t0), stemY(t0));
      ctx.lineTo(stemX(t1), stemY(t1));
      ctx.stroke();
    }
    const pairs = variant === 3 ? 6 : 7;
    const berrySpots = [];
    for (let p = 0; p < pairs; p++) {
      const t = 0.10 + 0.80 * (p / (pairs - 1));
      const sx = stemX(t);
      const sy = stemY(t);
      for (const side of [-1, 1]) {
        const ang = -Math.PI / 2 + side * (1.02 - 0.22 * t + (rng() - 0.5) * 0.16);
        const len = (48 + 24 * rng()) * (1.12 - 0.38 * t);
        const wid = len * (0.46 + 0.12 * rng());
        const col = pal[Math.min(pal.length - 1, Math.floor(rng() * pal.length + 0.55))];
        const vein = variant === 2 ? 'rgba(60,72,28,0.5)' : 'rgba(16,34,16,0.5)';
        leafShape(sx + side * 2, sy, len, wid, ang, col, vein);
        // Side veins on the larger leaves.
        ctx.save();
        ctx.translate(sx + side * 2, sy);
        ctx.rotate(ang);
        ctx.strokeStyle = vein;
        ctx.lineWidth = 1.2;
        for (const f of [0.32, 0.52, 0.72]) {
          ctx.beginPath();
          ctx.moveTo(len * f, 0);
          ctx.lineTo(len * f + wid * 0.34, -wid * 0.42);
          ctx.lineTo(len * f + wid * 0.18, -wid * 0.62);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(len * f, 0);
          ctx.lineTo(len * f + wid * 0.34, wid * 0.42);
          ctx.lineTo(len * f + wid * 0.18, wid * 0.62);
          ctx.stroke();
        }
        ctx.restore();
        if (variant === 3) berrySpots.push([sx + side * (12 + rng() * 14), sy + 6 + rng() * 12]);
      }
    }
    leafShape(stemX(0.93), stemY(0.93), 46, 23, -Math.PI / 2, pal[4], variant === 2 ? 'rgba(40,52,18,0.5)' : 'rgba(14,30,14,0.5)');
    if (variant === 3) {
      for (const [bx, by] of berrySpots) {
        const flip = rng() < 0.5 ? 1 : -1;
        for (let b = 0; b < 2; b++) {
          const cx = bx + flip * (b * 9 + rng() * 4);
          const cy = by + b * 8 + rng() * 4;
          ctx.fillStyle = '#7c1f1c';
          ctx.beginPath();
          ctx.arc(cx, cy, 6.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#c33a2e';
          ctx.beginPath();
          ctx.arc(cx - 1.2, cy - 1.4, 4.6, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = 'rgba(255,225,205,0.72)';
          ctx.beginPath();
          ctx.arc(cx - 2.2, cy - 2.4, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.restore();
  };

  const paintDaisyCluster = (index) => {
    beginCell(index);
    const rng = mulberry32(0x4d41);
    const flowers = [
      { x: 128, y: 66, r: 30, rot: 0.2 },
      { x: 76, y: 108, r: 25, rot: 0.7 },
      { x: 181, y: 102, r: 26, rot: -0.4 },
      { x: 146, y: 148, r: 18, rot: 0.5 },
    ];
    const stems = [
      { sx: 116, sy: 250, cx: 104, cy: 160, ex: flowers[0].x, ey: flowers[0].y },
      { sx: 126, sy: 250, cx: 94, cy: 178, ex: flowers[1].x, ey: flowers[1].y },
      { sx: 138, sy: 250, cx: 162, cy: 180, ex: flowers[2].x, ey: flowers[2].y },
      { sx: 148, sy: 250, cx: 150, cy: 196, ex: flowers[3].x, ey: flowers[3].y },
    ];
    for (const s of stems) {
      ctx.strokeStyle = '#4b6b30';
      ctx.lineWidth = 4.2;
      ctx.beginPath();
      ctx.moveTo(s.sx, s.sy);
      ctx.quadraticCurveTo(s.cx, s.cy, s.ex, s.ey);
      ctx.stroke();
      const midX = 0.25 * s.sx + 0.5 * s.cx + 0.25 * s.ex;
      const midY = 0.25 * s.sy + 0.5 * s.cy + 0.25 * s.ey;
      for (const side of [-1, 1]) {
        const la = -Math.PI / 2 + side * (0.95 + rng() * 0.25);
        leafShape(midX, midY, 28 + rng() * 12, 10, la, side < 0 ? '#3f672c' : '#4e7a34', 'rgba(18,38,16,0.4)');
      }
    }
    for (const f of flowers) {
      for (let k = 0; k < 2; k++) {
        const start = f.rot + k * 0.3;
        const count = 10;
        for (let p = 0; p < count; p++) {
          const a = start + (p / count) * Math.PI * 2;
          ctx.save();
          ctx.translate(f.x, f.y);
          ctx.rotate(a);
          const len = f.r * (0.86 + rng() * 0.24);
          ctx.beginPath();
          ctx.moveTo(f.r * 0.18, 0);
          ctx.bezierCurveTo(len * 0.45, -f.r * 0.19, len * 0.8, -f.r * 0.16, len, 0);
          ctx.bezierCurveTo(len * 0.8, f.r * 0.16, len * 0.45, f.r * 0.19, f.r * 0.18, 0);
          ctx.closePath();
          ctx.fillStyle = k === 0 ? (p % 2 ? '#f7f3e6' : '#ece7d5') : '#dcd6c4';
          ctx.fill();
          ctx.restore();
        }
        if (k === 1) {
          ctx.fillStyle = '#e3ad32';
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r * 0.34, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#b97e1f';
          for (let d = 0; d < 7; d++) {
            const da = d * 0.9;
            ctx.beginPath();
            ctx.arc(f.x + Math.cos(da) * f.r * 0.16, f.y + Math.sin(da) * f.r * 0.16, 1.6, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }
    ctx.restore();
  };

  const paintButtercupCluster = () => {
    beginCell(5);
    const rng = mulberry32(0xb077);
    const flowers = [
      { x: 126, y: 74, r: 26, rot: 0.3 },
      { x: 72, y: 118, r: 22, rot: 0.9 },
      { x: 184, y: 112, r: 23, rot: 0.1 },
      { x: 132, y: 148, r: 17, rot: 0.6 },
    ];
    const stems = [
      { sx: 118, sy: 250, cx: 104, cy: 162, ex: flowers[0].x, ey: flowers[0].y },
      { sx: 128, sy: 250, cx: 90, cy: 182, ex: flowers[1].x, ey: flowers[1].y },
      { sx: 138, sy: 250, cx: 166, cy: 184, ex: flowers[2].x, ey: flowers[2].y },
      { sx: 144, sy: 250, cx: 146, cy: 198, ex: flowers[3].x, ey: flowers[3].y },
    ];
    for (const s of stems) {
      ctx.strokeStyle = '#4a702e';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(s.sx, s.sy);
      ctx.quadraticCurveTo(s.cx, s.cy, s.ex, s.ey);
      ctx.stroke();
      const midX = 0.25 * s.sx + 0.5 * s.cx + 0.25 * s.ex;
      const midY = 0.25 * s.sy + 0.5 * s.cy + 0.25 * s.ey;
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.translate(midX, midY);
        ctx.rotate(-Math.PI / 2 + side * (0.7 + rng() * 0.3));
        // Three-lobed buttercup leaf.
        for (const la of [-0.52, 0, 0.52]) {
          ctx.save();
          ctx.rotate(la);
          leafShape(0, 0, 28 + rng() * 8, 9.5, 0, side < 0 ? '#3d672b' : '#4c7b35', 'rgba(18,38,16,0.36)');
          ctx.restore();
        }
        ctx.restore();
      }
    }
    for (const f of flowers) {
      const petals = 6;
      for (let k = 0; k < 2; k++) {
        const start = f.rot + k * 0.28;
        for (let p = 0; p < petals; p++) {
          const a = start + (p / petals) * Math.PI * 2;
          ctx.save();
          ctx.translate(f.x, f.y);
          ctx.rotate(a);
          ctx.beginPath();
          ctx.ellipse(f.r * 0.66, 0, f.r * 0.46, f.r * 0.38, 0, 0, Math.PI * 2);
          ctx.fillStyle = k === 0 ? (p % 2 ? '#f8cf3e' : '#efbf28') : '#e3ac1c';
          ctx.fill();
          ctx.restore();
        }
      }
      ctx.fillStyle = '#b1771f';
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r * 0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e8c05c';
      ctx.beginPath();
      ctx.arc(f.x - 1.4, f.y - 1.6, f.r * 0.1, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  };

  const paintFireweedCluster = () => {
    beginCell(6);
    const rng = mulberry32(0xf1e7);
    const pinks = ['#d24a88', '#e27aa8', '#b63a75', '#ee9fc3', '#f3b8d3'];
    const stems = [
      { sx: 110, sy: 250, cx: 100, cy: 128, ex: 112, ey: 24 },
      { sx: 136, sy: 250, cx: 136, cy: 140, ex: 146, ey: 42 },
      { sx: 152, sy: 250, cx: 178, cy: 150, ex: 186, ey: 70 },
    ];
    for (const s of stems) {
      ctx.strokeStyle = '#456330';
      ctx.lineWidth = 4.4;
      ctx.beginPath();
      ctx.moveTo(s.sx, s.sy);
      ctx.quadraticCurveTo(s.cx, s.cy, s.ex, s.ey);
      ctx.stroke();
      // Narrow alternate leaves on the lower stem.
      for (let i = 0; i < 7; i++) {
        const t = 0.12 + i * 0.1;
        const it = 1 - t;
        const x = it * it * s.sx + 2 * it * t * s.cx + t * t * s.ex;
        const y = it * it * s.sy + 2 * it * t * s.cy + t * t * s.ey;
        const side = i % 2 ? 1 : -1;
        leafShape(x, y, 34 + rng() * 12, 8.5, -Math.PI / 2 + side * 0.95, i % 3 ? '#446b30' : '#567a37', 'rgba(20,40,16,0.35)');
      }
      // Blossom spikes down the upper stem.
      for (let i = 0; i < 16; i++) {
        const t = 0.42 + (i / 15) * 0.58;
        const it = 1 - t;
        const x = it * it * s.sx + 2 * it * t * s.cx + t * t * s.ex;
        const y = it * it * s.sy + 2 * it * t * s.cy + t * t * s.ey;
        const spread = 13 * (1 - 0.35 * t);
        for (const side of [-1, 1]) {
          const bx = x + side * (rng() * spread);
          const by = y + (rng() - 0.5) * 9;
          ctx.fillStyle = pinks[Math.floor(rng() * pinks.length)];
          ctx.beginPath();
          ctx.ellipse(bx, by, 6.5 + rng() * 3, 4.2 + rng() * 2, side * 0.5, 0, Math.PI * 2);
          ctx.fill();
          if (i > 9) {
            ctx.fillStyle = pinks[Math.floor(rng() * 3)];
            ctx.beginPath();
            ctx.arc(bx + side * 3, by - 3, 2.4 + rng() * 1.4, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      leafShape(s.ex, s.ey, 24, 7, -Math.PI / 2, '#6a9447', null);
    }
    ctx.restore();
  };

  const paintReeds = () => {
    beginCell(7);
    const rng = mulberry32(0x7eed);
    const bladeCols = ['#3f5b2a', '#4d6a30', '#5f7838', '#718544', '#889155', '#9d9c62'];
    for (let i = 0; i < 7; i++) {
      const baseX = 92 + i * 13 + (rng() - 0.5) * 8;
      const lean = (rng() - 0.5) * 95;
      const tipX = baseX + lean;
      const tipY = 22 + rng() * 55;
      const col = bladeCols[i % bladeCols.length];
      bladeShape(baseX, 250, baseX + lean * 0.35, 130, tipX, tipY, 11 + rng() * 7, col);
      ctx.strokeStyle = 'rgba(20,38,18,0.35)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(baseX, 246);
      ctx.quadraticCurveTo(baseX + lean * 0.35, 130, tipX, tipY + 4);
      ctx.stroke();
    }
    for (let s = 0; s < 3; s++) {
      const x0 = 108 + s * 30;
      const x1 = x0 + (rng() - 0.5) * 18;
      const topY = 30 + s * 9;
      const hy = 60 + s * 14;
      ctx.strokeStyle = '#5e6b39';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(x0, 250);
      ctx.lineTo(x1, topY);
      ctx.stroke();
      ctx.fillStyle = '#50351f';
      ctx.beginPath();
      ctx.ellipse(x1, hy, 8.5, 25, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#6d4a2c';
      ctx.beginPath();
      ctx.ellipse(x1 - 2.4, hy - 2, 3.6, 22, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#7a7446';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(x1, hy - 25);
      ctx.lineTo(x1, topY - 6);
      ctx.stroke();
    }
    ctx.restore();
  };

  const paintLilyPad = (cx, cy, r, notch, light, mid, dark, veins, droplets) => {
    ctx.save();
    ctx.translate(cx, cy);
    const start = notch + 0.17;
    const end = notch + Math.PI * 2 - 0.17;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(start) * r, Math.sin(start) * r);
    ctx.arc(0, 0, r, start, end, false);
    ctx.closePath();
    const grad = ctx.createRadialGradient(-r * 0.25, -r * 0.3, r * 0.08, 0, 0, r);
    grad.addColorStop(0, light);
    grad.addColorStop(0.58, mid);
    grad.addColorStop(1, dark);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = 'rgba(18,40,24,0.42)';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(205,228,164,0.32)';
    ctx.lineWidth = 1.7;
    for (let k = 0; k < veins; k++) {
      const a = (k / veins) * Math.PI * 2 + 0.25;
      let da = Math.atan2(Math.sin(a - notch), Math.cos(a - notch));
      if (Math.abs(da) < 0.3) continue;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * r * 0.12, Math.sin(a) * r * 0.12);
      ctx.lineTo(Math.cos(a) * r * 0.88, Math.sin(a) * r * 0.88);
      ctx.stroke();
      for (const side of [-0.32, 0.32]) {
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * r * 0.46, Math.sin(a) * r * 0.46);
        ctx.lineTo(Math.cos(a + side) * r * 0.74, Math.sin(a + side) * r * 0.74);
        ctx.stroke();
      }
    }
    for (const [dx, dy, dr] of droplets) {
      ctx.fillStyle = 'rgba(225,242,226,0.5)';
      ctx.beginPath();
      ctx.arc(dx * r, dy * r, dr, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  };

  const paintLilyPads = () => {
    beginCell(8);
    paintLilyPad(128, 130, 108, -0.65, '#6d9a55', '#4a7a44', '#2c5233', 16, [[-0.35, -0.28, 4.5], [0.18, 0.36, 3.2]]);
    ctx.restore();

    beginCell(9);
    paintLilyPad(100, 156, 88, 2.25, '#6d9a55', '#497843', '#2b4f31', 14, [[-0.35, 0.2, 3.6]]);
    // Water lily blossom lying on the pad's edge.
    const fx = 168, fy = 96;
    for (let ring = 0; ring < 2; ring++) {
      const count = ring === 0 ? 10 : 7;
      const len = ring === 0 ? 44 : 30;
      const wid = ring === 0 ? 15 : 12;
      for (let p = 0; p < count; p++) {
        const a = (p / count) * Math.PI * 2 + ring * 0.35;
        const col = ring === 0
          ? (p % 2 ? '#f5e4ea' : '#f0d0dd')
          : (p % 2 ? '#fbf3f5' : '#f7dbe6');
        leafShape(fx, fy, len, wid, a, col, 'rgba(200,130,158,0.35)');
      }
    }
    ctx.fillStyle = '#e9b737';
    ctx.beginPath();
    ctx.arc(fx, fy, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#c28e22';
    for (let d = 0; d < 7; d++) {
      const a = d * 0.9;
      ctx.beginPath();
      ctx.arc(fx + Math.cos(a) * 5, fy + Math.sin(a) * 5, 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  };

  const paintSeedHeads = () => {
    beginCell(10);
    const rng = mulberry32(0x5eed);
    const seeds = ['#b99a57', '#cbb170', '#a38446', '#d6c184'];
    for (let i = 0; i < 6; i++) {
      const sx = 108 + i * 8 + (rng() - 0.5) * 12;
      const lean = (i - 2.5) * 17 + (rng() - 0.5) * 18;
      const ex = sx + lean;
      const ey = 34 + rng() * 58;
      const cx = sx + lean * 0.3;
      const cy = 150;
      ctx.strokeStyle = i % 2 ? '#6b7a3d' : '#7e8846';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(sx, 250);
      ctx.quadraticCurveTo(cx, cy, ex, ey);
      ctx.stroke();
      for (let l = 0; l < 2; l++) {
        const t = 0.28 + l * 0.22;
        const it = 1 - t;
        const lx = it * it * sx + 2 * it * t * cx + t * t * ex;
        const ly = it * it * 250 + 2 * it * t * cy + t * t * ey;
        const side = l ? 1 : -1;
        leafShape(lx, ly, 38 + rng() * 12, 7.5, -Math.PI / 2 + side * 0.72, '#667e3d', null);
      }
      const ang = Math.atan2(ey - cy, ex - cx);
      ctx.save();
      ctx.translate(ex, ey);
      ctx.rotate(ang);
      const headLen = 30 + rng() * 14;
      ctx.fillStyle = seeds[Math.floor(rng() * seeds.length)];
      ctx.beginPath();
      ctx.ellipse(headLen * 0.42, 0, headLen * 0.62, 7.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(90,72,34,0.55)';
      ctx.lineWidth = 1.1;
      for (let b = 0; b < 9; b++) {
        const bx = headLen * (0.12 + b * 0.085);
        ctx.beginPath();
        ctx.moveTo(bx, -5);
        ctx.lineTo(bx + 4, -11);
        ctx.moveTo(bx, 5);
        ctx.lineTo(bx + 4, 11);
        ctx.stroke();
      }
      ctx.restore();
    }
    ctx.restore();
  };

  // ---- 11: leafy meadow herb (stems of opposite, pointed serrated leaves) ----
  const paintHerb = () => {
    beginCell(11);
    const rng = mulberry32(0x205e);
    const greens = ['#2c4d22', '#375e28', '#44702f', '#528237', '#639343', '#76a14f'];
    const stems = [
      { sx: 118, sy: 250, cx: 98, cy: 150, ex: 82, ey: 88 },
      { sx: 128, sy: 250, cx: 126, cy: 140, ex: 122, ey: 46 },
      { sx: 138, sy: 250, cx: 156, cy: 148, ex: 176, ey: 78 },
      { sx: 124, sy: 250, cx: 142, cy: 170, ex: 152, ey: 118 },
    ];
    for (const s of stems) {
      ctx.strokeStyle = '#48642f';
      ctx.lineWidth = 4.2;
      ctx.beginPath();
      ctx.moveTo(s.sx, s.sy);
      ctx.quadraticCurveTo(s.cx, s.cy, s.ex, s.ey);
      ctx.stroke();
      const pairs = 6;
      for (let p = 0; p < pairs; p++) {
        const t = 0.16 + 0.74 * (p / (pairs - 1));
        const it = 1 - t;
        const x = it * it * s.sx + 2 * it * t * s.cx + t * t * s.ex;
        const y = it * it * s.sy + 2 * it * t * s.cy + t * t * s.ey;
        const along = Math.atan2(
          2 * it * (s.cy - s.sy) + 2 * t * (s.ey - s.cy),
          2 * it * (s.cx - s.sx) + 2 * t * (s.ex - s.cx),
        );
        const len = (46 + 16 * rng()) * (1.06 - 0.34 * t);
        const wid = len * (0.25 + 0.06 * rng());
        for (const side of [-1, 1]) {
          const a = along + side * (0.92 + 0.12 * rng());
          const col = greens[Math.min(greens.length - 1, Math.floor(rng() * 3) + (side > 0 ? 1 : 2))];
          leafShape(x, y, len, wid, a, col, 'rgba(16,34,14,0.42)');
        }
      }
      // Pale bud cluster at the stem tip.
      for (let k = 0; k < 5; k++) {
        const bx = s.ex + (rng() - 0.5) * 18;
        const by = s.ey - 4 + (rng() - 0.5) * 16;
        ctx.fillStyle = k % 2 ? '#d9d8ad' : '#b9bd86';
        ctx.beginPath();
        ctx.arc(bx, by, 3.2 + rng() * 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  };

  // ---- 12: woodland mushroom cluster ----
  const paintMushrooms = () => {
    beginCell(12);
    const rng = mulberry32(0x3a5c);
    const shrooms = [
      { x: 102, base: 248, h: 112, r: 46, stem: 13, lean: -12 },
      { x: 156, base: 248, h: 78, r: 34, stem: 10, lean: 14 },
      { x: 78, base: 248, h: 58, r: 25, stem: 8, lean: -6 },
      { x: 184, base: 248, h: 48, r: 21, stem: 7, lean: 8 },
    ];
    for (const m of shrooms) {
      const capX = m.x + m.lean;
      const capY = m.base - m.h;
      // Tapered cream stem with a soft shadow side.
      ctx.fillStyle = '#d8c9a4';
      ctx.beginPath();
      ctx.moveTo(m.x - m.stem, m.base);
      ctx.quadraticCurveTo(m.x - m.stem * 0.55 + m.lean * 0.4, m.base - m.h * 0.55, capX - m.stem * 0.72, capY + 5);
      ctx.lineTo(capX + m.stem * 0.72, capY + 5);
      ctx.quadraticCurveTo(m.x + m.stem * 0.55 + m.lean * 0.4, m.base - m.h * 0.55, m.x + m.stem, m.base);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(126,100,66,0.38)';
      ctx.beginPath();
      ctx.ellipse(m.x + m.stem * 0.35, m.base - m.h * 0.42, m.stem * 0.34, m.h * 0.33, -0.08, 0, Math.PI * 2);
      ctx.fill();
      // Gills peeking under the cap rim.
      ctx.fillStyle = '#b79c76';
      ctx.beginPath();
      ctx.ellipse(capX, capY + 7, m.r * 0.86, m.r * 0.22, 0, 0, Math.PI * 2);
      ctx.fill();
      // Domed broadleaf cap with a lighter crown.
      const grad = ctx.createRadialGradient(capX - m.r * 0.28, capY - m.r * 0.36, m.r * 0.12, capX, capY, m.r * 1.05);
      grad.addColorStop(0, '#c27b45');
      grad.addColorStop(0.55, '#985a30');
      grad.addColorStop(1, '#5f3a22');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(capX - m.r, capY + 6);
      ctx.bezierCurveTo(capX - m.r, capY - m.r * 0.86, capX + m.r, capY - m.r * 0.86, capX + m.r, capY + 6);
      ctx.bezierCurveTo(capX + m.r * 0.5, capY + m.r * 0.22, capX - m.r * 0.5, capY + m.r * 0.22, capX - m.r, capY + 6);
      ctx.closePath();
      ctx.fill();
      for (let k = 0; k < 5; k++) {
        const sx = capX + (rng() - 0.5) * m.r * 1.3;
        const sy = capY - rng() * m.r * 0.5;
        ctx.fillStyle = 'rgba(235,208,162,0.42)';
        ctx.beginPath();
        ctx.arc(sx, sy, 1.8 + rng() * 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    // A few grass blades and moss tufts at the base.
    for (let i = 0; i < 7; i++) {
      const bx = 64 + i * 22 + (rng() - 0.5) * 12;
      const lean = (rng() - 0.5) * 26;
      bladeShape(bx, 250, bx + lean * 0.4, 222, bx + lean, 196 + rng() * 16, 7, i % 2 ? '#4c6b31' : '#5f7e3a');
    }
    ctx.restore();
  };

  paintFern();
  paintSpray(1, 1);
  paintSpray(2, 2);
  paintSpray(3, 3);
  paintDaisyCluster(4);
  paintButtercupCluster();
  paintFireweedCluster();
  paintReeds();
  paintLilyPads();
  paintSeedHeads();
  paintHerb();
  paintMushrooms();

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, canvas);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  if (aniso) {
    const samples = anisotropySamples(gl, aniso);
    gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, samples);
  }
  gl.bindTexture(gl.TEXTURE_2D, null);
  return texture;
}

/* --------------------------------------------------------------------------
   Spruce geometry & ground mesh
   The crown is built from individual drooping bough cards arranged in loose
   whorls around a bare, flared lower trunk, so the silhouette is open, ragged
   and asymmetric like a real Norway spruce instead of a solid cone.
   -------------------------------------------------------------------------- */

function buildSpruceGeometry() {
  const positions = [];
  const normals = [];
  const colors = [];
  const parts = [];
  const indices = [];
  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const mix = (a, b, t) => a + (b - a) * t;
  const smooth = (a, b, x) => {
    const t = clamp01((x - a) / (b - a));
    return t * t * (3 - 2 * t);
  };

  const pushVertex = (x, y, z, nx, ny, nz, r, g, b, kind, u, v, shade, variation) => {
    const len = Math.hypot(nx, ny, nz) || 1;
    positions.push(x, y, z);
    normals.push(nx / len, ny / len, nz / len);
    colors.push(r, g, b, kind);
    parts.push(u, v, shade, variation);
    return positions.length / 3 - 1;
  };

  // ----- Trunk: flared, buttressed base and a bare, dark-brown lower stem -----
  // The lower stem is finely tessellated so punched dents can cut real concave
  // holes into the bark; the hidden upper stem can stay coarse.
  const trunkSides = 28;
  const trunkControls = [
    { y: -0.055, r: 0.063, flare: 1.0, tone: 0.66, moss: 0.26 },
    { y: 0.005, r: 0.051, flare: 0.28, tone: 0.76, moss: 0.18 },
    { y: 0.075, r: 0.0445, flare: 0.09, tone: 0.86, moss: 0.09 },
    { y: 0.16, r: 0.040, flare: 0.03, tone: 0.93, moss: 0.03 },
    { y: 0.30, r: 0.0335, flare: 0.0, tone: 0.94, moss: 0.0 },
    { y: 0.46, r: 0.0275, flare: 0.0, tone: 0.92, moss: 0.0 },
    { y: 0.62, r: 0.0215, flare: 0.0, tone: 0.90, moss: 0.0 },
    { y: 0.78, r: 0.0145, flare: 0.0, tone: 0.88, moss: 0.0 },
    { y: 0.90, r: 0.0085, flare: 0.0, tone: 0.86, moss: 0.0 },
    { y: 1.0, r: 0.0022, flare: 0.0, tone: 0.84, moss: 0.0 },
  ];
  const trunkProfileAt = (y) => {
    for (let i = 0; i < trunkControls.length - 1; i++) {
      const a = trunkControls[i], b = trunkControls[i + 1];
      if (y <= b.y) {
        const t = clamp01((y - a.y) / Math.max(1e-6, b.y - a.y));
        return {
          y,
          r: mix(a.r, b.r, t), flare: mix(a.flare, b.flare, t),
          tone: mix(a.tone, b.tone, t), moss: mix(a.moss, b.moss, t),
        };
      }
    }
    return { ...trunkControls[trunkControls.length - 1], y };
  };
  const trunkYs = [-0.055, 0.005, 0.03];
  for (let y = 0.05; y < 0.455; y += 0.012) trunkYs.push(Math.round(y * 10000) / 10000);
  for (const y of [0.46, 0.62, 0.78, 0.90, 1.0]) trunkYs.push(y);
  const trunkRings = trunkYs.map(trunkProfileAt);
  const trunkIndex = [];
  for (let r = 0; r < trunkRings.length; r++) {
    const ring = trunkRings[r];
    const row = [];
    const bendX = Math.sin(ring.y * 4.3 + 0.4) * 0.0035;
    const bendZ = Math.cos(ring.y * 3.1 + 1.1) * 0.0028;
    for (let j = 0; j < trunkSides; j++) {
      const a = (j / trunkSides) * Math.PI * 2;
      const cs = Math.cos(a), sn = Math.sin(a);
      const knuckle = r === 0
        ? 1 + 0.16 * Math.sin(a * 3 + 0.7) + 0.08 * Math.sin(a * 5 + 2.1)
        : 1 + ring.flare * 0.35 * Math.sin(a * 4 + 0.3 + ring.y * 9);
      const rr = ring.r * knuckle;
      const jitter = 0.86 + 0.28 * hash2(j * 4.1 + r * 7.9, r * 3.3 + 2.7);
      const brown = [0.31 * ring.tone * jitter, 0.232 * ring.tone * jitter, 0.160 * ring.tone * jitter];
      const moss = [0.15, 0.19, 0.10];
      const shade = 0.86 + 0.14 * smooth(0.04, 0.45, ring.y);
      row.push(pushVertex(
        cs * rr + bendX, ring.y, sn * rr + bendZ,
        cs, ring.flare * 0.5, sn,
        mix(brown[0], moss[0], ring.moss),
        mix(brown[1], moss[1], ring.moss),
        mix(brown[2], moss[2], ring.moss),
        0, 0, 0, shade, 0,
      ));
    }
    trunkIndex.push(row);
  }
  for (let r = 0; r < trunkIndex.length - 1; r++) {
    for (let j = 0; j < trunkSides; j++) {
      const j2 = (j + 1) % trunkSides;
      const a = trunkIndex[r][j], b = trunkIndex[r][j2];
      const c = trunkIndex[r + 1][j], d = trunkIndex[r + 1][j2];
      indices.push(a, c, b, b, c, d);
    }
  }

  // A few broken, bare lower twigs on the visible trunk.
  const addStub = (az, y, len, droop, radius) => {
    const cs = Math.cos(az), sn = Math.sin(az);
    const trunkR = 0.040 * Math.pow(Math.max(0.05, 1 - y), 0.72);
    const p0 = [cs * trunkR * 0.8, y, sn * trunkR * 0.8];
    const p1 = [cs * (trunkR + len), y - droop, sn * (trunkR + len)];
    const dx = p1[0] - p0[0], dy = p1[1] - p0[1], dz = p1[2] - p0[2];
    const dl = Math.hypot(dx, dy, dz) || 1;
    const tx = dx / dl, ty = dy / dl, tz = dz / dl;
    // Build a perpendicular frame around the stub axis.
    let ax = -tz, ay = 0, az2 = tx;
    const al = Math.hypot(ax, ay, az2) || 1;
    ax /= al; az2 /= al;
    const bx = ty * az2 - tz * ay, by = tz * ax - tx * az2, bz = tx * ay - ty * ax;
    const sides = 4;
    const row0 = [], row1 = [];
    for (let j = 0; j < sides; j++) {
      const a = (j / sides) * Math.PI * 2;
      const ox = ax * Math.cos(a) + bx * Math.sin(a);
      const oy = ay * Math.cos(a) + by * Math.sin(a);
      const oz = az2 * Math.cos(a) + bz * Math.sin(a);
      const tone = 0.72 + 0.12 * hash2(j * 3.1 + y * 20, az * 2.3);
      row0.push(pushVertex(
        p0[0] + ox * radius, p0[1] + oy * radius, p0[2] + oz * radius,
        ox, oy, oz, 0.25 * tone, 0.195 * tone, 0.145 * tone, 0, 0, 0, 0.82, 0,
      ));
      row1.push(pushVertex(
        p1[0] + ox * radius * 0.35, p1[1] + oy * radius * 0.35, p1[2] + oz * radius * 0.35,
        ox, oy, oz, 0.22 * tone, 0.17 * tone, 0.125 * tone, 0, 0, 0, 0.78, 0,
      ));
    }
    for (let j = 0; j < sides; j++) {
      const j2 = (j + 1) % sides;
      indices.push(row0[j], row1[j], row0[j2], row0[j2], row1[j], row1[j2]);
    }
  };
  addStub(0.35, 0.070, 0.042, 0.013, 0.0048);
  addStub(2.15, 0.105, 0.050, 0.016, 0.0043);
  addStub(4.05, 0.062, 0.034, 0.011, 0.0045);
  addStub(1.25, 0.132, 0.046, 0.014, 0.0038);
  addStub(3.20, 0.090, 0.035, 0.010, 0.0039);
  addStub(5.25, 0.120, 0.055, 0.017, 0.0041);

  // ----- Crown: layered, drooping boughs on a loose golden-angle spiral -----
  const envKeys = [
    [0.00, 0.78], [0.08, 0.94], [0.18, 1.00], [0.32, 0.97], [0.46, 0.89],
    [0.60, 0.77], [0.73, 0.59], [0.85, 0.39], [0.94, 0.21], [1.00, 0.04],
  ];
  const envelope = (t) => {
    const tt = clamp01(t);
    for (let i = 0; i < envKeys.length - 1; i++) {
      const a = envKeys[i], b = envKeys[i + 1];
      if (tt <= b[0]) {
        const u = clamp01((tt - a[0]) / Math.max(1e-5, b[0] - a[0]));
        const su = u * u * (3 - 2 * u);
        return mix(a[1], b[1], su);
      }
    }
    return envKeys[envKeys.length - 1][1];
  };

  const RMAX = 0.255;
  const WIDTH_RATIO = 0.70;
  const PAD = 0.012;
  const yStart = 0.155;
  const yEnd = 0.990;
  const levels = 24;
  const golden = 2.399963229728653;
  const rng = mulberry32(0x5f3759df);

  const branchPoint = (b, s) => {
    const az = b.a + b.twist * s;
    const rr = b.startR + b.L * s;
    const yy = b.y + b.L * (b.rise * s - b.droop * s * s) + b.L * 0.04 * s * s * s * s;
    return [Math.cos(az) * rr, yy, Math.sin(az) * rr];
  };

  const addCard = (branch, cell, widthFactor, roll, baseShade, s0, s1, segments) => {
    const cellX = (cell % 2) * 0.5;
    const cellY = Math.floor(cell / 2) * 0.5;
    const warm = rng();
    const cr = 0.93 + 0.11 * warm + (rng() - 0.5) * 0.05;
    const cg = 0.98 + 0.05 * warm;
    const cb = 0.93 - 0.05 * warm;
    const seedVar = rng() * 2 - 1;
    const cardShade = baseShade * (0.87 + 0.22 * rng());
    const rows = [];
    for (let i = 0; i <= segments; i++) {
      const s = s0 + (s1 - s0) * (i / segments);
      const cT = branchPoint(branch, s);
      const eps = 0.015;
      const cA = branchPoint(branch, Math.max(0, s - eps));
      const cB = branchPoint(branch, Math.min(1, s + eps));
      let tx = cB[0] - cA[0], ty = cB[1] - cA[1], tz = cB[2] - cA[2];
      const tl = Math.hypot(tx, ty, tz) || 1;
      tx /= tl; ty /= tl; tz /= tl;

      const az = branch.a + branch.twist * s;
      const radx = Math.cos(az), radz = Math.sin(az);
      // Horizontal side vector, rolled around the branch axis for a fuller bough.
      let sx = -radz * Math.cos(roll);
      let sy = Math.sin(roll);
      let sz = radx * Math.cos(roll);
      const d = sx * tx + sy * ty + sz * tz;
      sx -= tx * d; sy -= ty * d; sz -= tz * d;
      const sl = Math.hypot(sx, sy, sz) || 1;
      sx /= sl; sy /= sl; sz /= sl;
      const nx = sy * tz - sz * ty;
      const ny = sz * tx - sx * tz;
      const nz = sx * ty - sy * tx;

      const halfW = 0.5 * branch.L * WIDTH_RATIO * widthFactor;
      const droopEdge = branch.L * 0.035 * Math.max(0, Math.cos(roll));
      const row = [];
      for (const q of [-1, 1]) {
        const px = cT[0] + sx * q * halfW;
        const py = cT[1] + sy * q * halfW - Math.abs(q) * droopEdge;
        const pz = cT[2] + sz * q * halfW;
        const u = cellX + (PAD + (1 - 2 * PAD) * s) * 0.5;
        const v = cellY + (PAD + (1 - 2 * PAD) * ((q + 1) * 0.5)) * 0.5;
        let shade = cardShade * (0.63 + 0.50 * s) * (1 - 0.05 * Math.abs(q));
        shade *= 1 + 0.13 * smooth(0.68, 1.0, s);
        const tip = smooth(0.55, 1.0, s);
        const vr = cr * (1 + 0.08 * tip);
        const vg = cg * (1 + 0.05 * tip);
        const vb = cb * (1 - 0.03 * tip);
        row.push(pushVertex(px, py, pz, nx, ny, nz, vr, vg, vb, 1, u, v, shade, seedVar));
      }
      rows.push(row);
    }
    for (let i = 0; i < segments; i++) {
      const a = rows[i][0], b = rows[i][1];
      const c = rows[i + 1][0], d = rows[i + 1][1];
      indices.push(a, b, c, c, b, d);
    }
  };

  for (let level = 0; level < levels; level++) {
    const t = clamp01((level + 0.5 + (rng() - 0.5) * 0.80) / levels);
    const y = yStart + (yEnd - yStart) * t;
    let count = Math.round(mix(7.2, 2.6, t) + (rng() - 0.5) * 1.5);
    count = Math.max(2, count);
    const baseAz = level * golden + (rng() - 0.5) * 0.9;
    for (let j = 0; j < count; j++) {
      const az = baseAz + (j / count) * Math.PI * 2 + (rng() - 0.5) * 0.50;
      if (rng() < 0.035 && t < 0.9) continue;
      let lenFactor = 0.78 + 0.44 * rng();
      const odd = rng();
      if (odd < 0.10) lenFactor *= 0.60;
      else if (odd > 0.90) lenFactor *= 1.16;
      // A slight lean in the crown silhouette so the two sides do not mirror.
      lenFactor *= 1 + 0.07 * Math.sin(az - 0.7);
      const L = Math.max(0.008, RMAX * envelope(t) * lenFactor);
      const rise = mix(0.04, 0.50, smooth(0.48, 1.0, t));
      const droop = mix(0.33, 0.05, smooth(0.0, 0.92, t));
      const twist = (rng() - 0.5) * 0.72;
      const startR = 0.045 * Math.pow(Math.max(0.05, 1 - y), 0.72) * 0.55;
      const branch = { y, t, a: az, L, rise, droop, twist, startR };
      const shadeMul = (0.80 + 0.20 * smooth(0.0, 0.85, t)) * (0.88 + 0.17 * rng());

      // Main bough plane, with a near-vertical crossing spray for volume.
      const mainCell = Math.floor(rng() * 4) % 4;
      const mainRoll = (rng() - 0.5) * 0.26;
      addCard(branch, mainCell, 1.0, mainRoll, shadeMul, 0.015, 1.0, 4);

      const crossCell = Math.floor(rng() * 4) % 4;
      const crossRoll = (rng() < 0.5 ? 1 : -1) * (0.92 + rng() * 0.38);
      addCard(branch, crossCell, 0.52, crossRoll, shadeMul * 0.84, 0.06, 0.98, 4);
    }
  }

  // ----- Pointed leader: three crossed tufts wrapping the very top -----
  const leaderCells = [0, 2, 1];
  for (let k = 0; k < 3; k++) {
    const cell = leaderCells[k];
    const cellX = (cell % 2) * 0.5;
    const cellY = Math.floor(cell / 2) * 0.5;
    const az = k * (Math.PI / 3) + 0.25;
    const sx = Math.cos(az), sz = Math.sin(az);
    const cellWarm = 0.96 + 0.08 * hash2(k * 3.7, 1.3);
    const rows = [];
    for (let i = 0; i <= 4; i++) {
      const s = i / 4;
      const y = mix(0.925, 1.018, s);
      const halfW = 0.032 * (1.08 - 0.18 * s);
      const row = [];
      for (const q of [-1, 1]) {
        const u = cellX + (PAD + (1 - 2 * PAD) * s) * 0.5;
        const v = cellY + (PAD + (1 - 2 * PAD) * ((q + 1) * 0.5)) * 0.5;
        const shade = (0.86 + 0.24 * s) * (1 - 0.05 * Math.abs(q));
        row.push(pushVertex(
          sx * q * halfW, y, sz * q * halfW,
          -sz, 0.35, sx,
          0.96 * cellWarm, 1.0, 0.93, 1, u, v, shade, 0.35,
        ));
      }
      rows.push(row);
    }
    for (let i = 0; i < 4; i++) {
      const a = rows[i][0], b = rows[i][1];
      const c = rows[i + 1][0], d = rows[i + 1][1];
      indices.push(a, b, c, c, b, d);
    }
  }

  return {
    positions: new Float32Array(positions),
    normals: new Float32Array(normals),
    colors: new Float32Array(colors),
    parts: new Float32Array(parts),
    indices: new Uint16Array(indices),
  };
}

function createTreeMesh(gl) {
  const geometry = buildSpruceGeometry();
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);

  const bindAttrib = (location, data, size) => {
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, size, gl.FLOAT, false, 0, 0);
  };
  bindAttrib(0, geometry.positions, 3);
  bindAttrib(1, geometry.normals, 3);
  bindAttrib(2, geometry.colors, 4);
  bindAttrib(5, geometry.parts, 4);

  const indexBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, geometry.indices, gl.STATIC_DRAW);

  // Instance stream: position (vec3) + height, width, rotation, tint (vec4),
  // up to eight punched dents (local centre xyz + radius w), a dent count and
  // the felling state (topple angle, hinge axis xz, crack amount).
  const instanceStride = 7 + MAX_TREE_DENTS * 4 + 1 + 4;
  const instanceBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, instanceBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, instanceStride * 4, gl.DYNAMIC_DRAW);
  gl.enableVertexAttribArray(3);
  gl.vertexAttribPointer(3, 3, gl.FLOAT, false, instanceStride * 4, 0);
  gl.vertexAttribDivisor(3, 1);
  gl.enableVertexAttribArray(4);
  gl.vertexAttribPointer(4, 4, gl.FLOAT, false, instanceStride * 4, 3 * 4);
  gl.vertexAttribDivisor(4, 1);
  for (let d = 0; d < MAX_TREE_DENTS; d++) {
    const location = 6 + d;
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, 4, gl.FLOAT, false, instanceStride * 4, (7 + d * 4) * 4);
    gl.vertexAttribDivisor(location, 1);
  }
  const dentCountOffset = 7 + MAX_TREE_DENTS * 4;
  gl.enableVertexAttribArray(14);
  gl.vertexAttribPointer(14, 1, gl.FLOAT, false, instanceStride * 4, dentCountOffset * 4);
  gl.vertexAttribDivisor(14, 1);
  gl.enableVertexAttribArray(15);
  gl.vertexAttribPointer(15, 4, gl.FLOAT, false, instanceStride * 4, (dentCountOffset + 1) * 4);
  gl.vertexAttribDivisor(15, 1);
  gl.bindVertexArray(null);

  return { vao, indexCount: geometry.indices.length, instanceBuffer, instanceCount: 0 };
}

function uploadTreeInstances(current) {
  const { gl, treeMesh } = current;
  const count = activeTrees.length;
  const stride = 7 + MAX_TREE_DENTS * 4 + 1 + 4;
  const data = new Float32Array(Math.max(1, count) * stride);
  for (let i = 0; i < count; i++) {
    const tree = activeTrees[i];
    const o = i * stride;
    data[o] = tree.x;
    data[o + 1] = tree.y;
    data[o + 2] = tree.z;
    data[o + 3] = tree.height;
    data[o + 4] = tree.width;
    data[o + 5] = tree.rotation;
    data[o + 6] = tree.tint;
    const dents = tree.damage ? tree.damage.dents : null;
    for (let d = 0; d < MAX_TREE_DENTS; d++) {
      const base = o + 7 + d * 4;
      const dent = dents && dents[d];
      if (dent) {
        data[base] = dent.x;
        data[base + 1] = dent.y;
        data[base + 2] = dent.z;
        data[base + 3] = dent.r;
      } else {
        data[base] = 0;
        data[base + 1] = -100;
        data[base + 2] = 0;
        data[base + 3] = 0;
      }
    }
    const dentCountOffset = o + 7 + MAX_TREE_DENTS * 4;
    data[dentCountOffset] = dents ? Math.min(dents.length, MAX_TREE_DENTS) : 0;
    const fall = tree.damage ? tree.damage.fall : null;
    data[dentCountOffset + 1] = fall ? fall.angle : 0;
    data[dentCountOffset + 2] = fall ? fall.axisX : 1;
    data[dentCountOffset + 3] = fall ? fall.axisZ : 0;
    data[dentCountOffset + 4] = fall ? fall.crack : 0;
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, treeMesh.instanceBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
  gl.bindBuffer(gl.ARRAY_BUFFER, null);
  treeMesh.instanceCount = count;
  treeInstancesDirty = false;
}

/* --------------------------------------------------------------------------
   First-person body rig
   The walker is assembled from instanced rounded boxes in a body-local frame:
   +X right, +Y up, -Z forward. The rig root sits on the ground under the
   player, so legs stay planted while shoulders and arms follow the head bob.
   Arms are posed in normalised screen space so they remain in view across
   every FOV and aspect ratio; items selected in the hotbar sit in the right
   hand.
   -------------------------------------------------------------------------- */

const BODY_COLORS = {
  skin: [0.82, 0.61, 0.47],
  jacket: [0.64, 0.39, 0.18],
  jacketLight: [0.73, 0.48, 0.24],
  jacketDark: [0.43, 0.26, 0.12],
  shirt: [0.84, 0.79, 0.67],
  scarf: [0.84, 0.62, 0.27],
  scarfDark: [0.68, 0.47, 0.20],
  trousers: [0.15, 0.19, 0.20],
  trousersDark: [0.10, 0.14, 0.16],
  boots: [0.28, 0.18, 0.11],
  bootToe: [0.34, 0.22, 0.14],
  sole: [0.09, 0.08, 0.07],
  belt: [0.20, 0.13, 0.09],
  brass: [0.90, 0.69, 0.31],
  wood: [0.43, 0.28, 0.15],
  woodLight: [0.58, 0.40, 0.21],
  woodDark: [0.25, 0.15, 0.08],
  iron: [0.15, 0.17, 0.17],
  glowWarm: [1.0, 0.76, 0.36],
  glowHot: [1.0, 0.93, 0.70],
  paper: [0.89, 0.83, 0.69],
  paperShade: [0.79, 0.72, 0.57],
  moss: [0.22, 0.32, 0.23],
  mossDark: [0.14, 0.22, 0.16],
  leaf: [0.25, 0.42, 0.19],
  leafLight: [0.39, 0.55, 0.25],
  petal: [0.97, 0.94, 0.85],
  pollen: [0.97, 0.75, 0.25],
  stone: [0.40, 0.45, 0.43],
  stoneDark: [0.25, 0.30, 0.29],
  stoneLight: [0.62, 0.67, 0.64],
  steel: [0.55, 0.60, 0.63],
  steelDark: [0.30, 0.34, 0.37],
  steelLight: [0.74, 0.79, 0.82],
  steelBright: [0.88, 0.92, 0.94],
  edge: [0.84, 0.87, 0.82],
  rope: [0.72, 0.55, 0.30],
  ropeDark: [0.42, 0.29, 0.15],
  feather: [0.93, 0.90, 0.81],
  featherDark: [0.16, 0.22, 0.29],
  rust: [0.76, 0.34, 0.18],
};

const RIG_X = [1, 0, 0];
const RIG_Y = [0, 1, 0];
const RIG_Z = [0, 0, 1];
const LEG_SEGMENT = 0.445;
const LEG_TOTAL = LEG_SEGMENT * 2;
const ANKLE_HEIGHT = 0.078;
const HIP_HEIGHT = ANKLE_HEIGHT + LEG_TOTAL;
// Shoulders and hips sit just behind the eye line; that keeps the chest from
// hiding the legs when the walker looks down at their own feet.
const BODY_BACK = 0.2;

// A unit rounded cube ([-0.5, 0.5]) built by projecting subdivided cube faces
// onto a rounded-box shell. Smooth normals come from the projection direction.
function createRoundedBoxGeometry(segments = 4, radius = 0.16) {
  const positions = [];
  const normals = [];
  const indices = [];
  const faces = [
    { n: [0, 0, 1], u: [1, 0, 0], v: [0, 1, 0] },
    { n: [0, 0, -1], u: [-1, 0, 0], v: [0, 1, 0] },
    { n: [1, 0, 0], u: [0, 0, -1], v: [0, 1, 0] },
    { n: [-1, 0, 0], u: [0, 0, 1], v: [0, 1, 0] },
    { n: [0, 1, 0], u: [1, 0, 0], v: [0, 0, -1] },
    { n: [0, -1, 0], u: [1, 0, 0], v: [0, 0, 1] },
  ];
  const inner = 1 - radius;

  for (const face of faces) {
    const base = positions.length / 3;
    for (let iy = 0; iy <= segments; iy++) {
      for (let ix = 0; ix <= segments; ix++) {
        const su = -1 + (2 * ix) / segments;
        const sv = -1 + (2 * iy) / segments;
        const px = face.n[0] + face.u[0] * su + face.v[0] * sv;
        const py = face.n[1] + face.u[1] * su + face.v[1] * sv;
        const pz = face.n[2] + face.u[2] * su + face.v[2] * sv;
        const cx = clamp(px, -inner, inner);
        const cy = clamp(py, -inner, inner);
        const cz = clamp(pz, -inner, inner);
        let dx = px - cx;
        let dy = py - cy;
        let dz = pz - cz;
        const length = Math.hypot(dx, dy, dz) || 1;
        dx /= length; dy /= length; dz /= length;
        positions.push(
          (cx + dx * radius) * 0.5,
          (cy + dy * radius) * 0.5,
          (cz + dz * radius) * 0.5,
        );
        normals.push(dx, dy, dz);
      }
    }
    for (let iy = 0; iy < segments; iy++) {
      for (let ix = 0; ix < segments; ix++) {
        const a = base + iy * (segments + 1) + ix;
        const b = a + 1;
        const c = a + segments + 1;
        const d = c + 1;
        indices.push(a, b, c, b, d, c);
      }
    }
  }

  return {
    positions: new Float32Array(positions),
    normals: new Float32Array(normals),
    indices: new Uint16Array(indices),
  };
}

function createBodyMesh(gl) {
  const geometry = createRoundedBoxGeometry();
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);

  const positionBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, geometry.positions, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);

  const normalBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, normalBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, geometry.normals, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(1);
  gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 0, 0);

  const indexBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, geometry.indices, gl.STATIC_DRAW);

  // Instance stream: 4x4 model matrix + rgba (rgb colour, a = emissive).
  const instanceBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, instanceBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, 20 * 4 * 128, gl.DYNAMIC_DRAW);
  const stride = 20 * 4;
  for (let column = 0; column < 4; column++) {
    const location = 3 + column;
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, 4, gl.FLOAT, false, stride, column * 16);
    gl.vertexAttribDivisor(location, 1);
  }
  gl.enableVertexAttribArray(7);
  gl.vertexAttribPointer(7, 4, gl.FLOAT, false, stride, 16 * 4);
  gl.vertexAttribDivisor(7, 1);

  gl.bindVertexArray(null);
  return { vao, indexCount: geometry.indices.length, instanceBuffer, instanceCount: 0 };
}

function uploadBodyInstances(current, data) {
  const { gl, bodyMesh } = current;
  gl.bindBuffer(gl.ARRAY_BUFFER, bodyMesh.instanceBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
  gl.bindBuffer(gl.ARRAY_BUFFER, null);
  bodyMesh.instanceCount = data.length / 20;
}

// Re-expresses instances authored in view-local coordinates (X right, Y up,
// -Z forward) in the walker's body-local frame.
function transformViewInstances(out, src, origin, right, up, forward) {
  const bx = -forward[0], by = -forward[1], bz = -forward[2];
  for (let i = 0; i < src.length; i += 20) {
    for (let col = 0; col < 3; col++) {
      const o = i + col * 4;
      const vx = src[o], vy = src[o + 1], vz = src[o + 2];
      out.push(
        right[0] * vx + up[0] * vy + bx * vz,
        right[1] * vx + up[1] * vy + by * vz,
        right[2] * vx + up[2] * vy + bz * vz,
        0,
      );
    }
    const px = src[i + 12], py = src[i + 13], pz = src[i + 14];
    out.push(
      origin[0] + right[0] * px + up[0] * py + bx * pz,
      origin[1] + right[1] * px + up[1] * py + by * pz,
      origin[2] + right[2] * px + up[2] * py + bz * pz,
      1,
      src[i + 16], src[i + 17], src[i + 18], src[i + 19],
    );
  }
}

/* --------------------------- rig math helpers --------------------------- */

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function rigRotX(v, angle) {
  const c = Math.cos(angle), s = Math.sin(angle);
  return [v[0], v[1] * c - v[2] * s, v[1] * s + v[2] * c];
}

function rigRotY(v, angle) {
  const c = Math.cos(angle), s = Math.sin(angle);
  return [v[0] * c + v[2] * s, v[1], -v[0] * s + v[2] * c];
}

function rigRotZ(v, angle) {
  const c = Math.cos(angle), s = Math.sin(angle);
  return [v[0] * c - v[1] * s, v[0] * s + v[1] * c, v[2]];
}

// Euler frame composed as yaw * pitch * roll.
function rigAxes(rx = 0, ry = 0, rz = 0) {
  const map = (v) => rigRotY(rigRotX(rigRotZ(v, rz), rx), ry);
  return { ax: map([1, 0, 0]), ay: map([0, 1, 0]), az: map([0, 0, 1]) };
}

function rotateRigAxes(frame, rx = 0, ry = 0, rz = 0) {
  const map = (v) => rigRotY(rigRotX(rigRotZ(v, rz), rx), ry);
  return { ax: map(frame.ax), ay: map(frame.ay), az: map(frame.az) };
}

// Writes one rounded-box instance. (ax, ay, az) are unit axes in body space
// and (sx, sy, sz) are the full box dimensions along those axes.
function pushRigPart(out, rig, cx, cy, cz, ax, ay, az, sx, sy, sz, color, emissive = 0) {
  const c = rig.c, s = rig.s;
  const bx = rig.ox + c * cx - s * cz;
  const by = rig.oy + cy;
  const bz = rig.oz + s * cx + c * cz;

  const x0 = (c * ax[0] - s * ax[2]) * sx;
  const x1 = ax[1] * sx;
  const x2 = (s * ax[0] + c * ax[2]) * sx;
  const y0 = (c * ay[0] - s * ay[2]) * sy;
  const y1 = ay[1] * sy;
  const y2 = (s * ay[0] + c * ay[2]) * sy;
  const z0 = (c * az[0] - s * az[2]) * sz;
  const z1 = az[1] * sz;
  const z2 = (s * az[0] + c * az[2]) * sz;

  out.push(
    x0, x1, x2, 0,
    y0, y1, y2, 0,
    z0, z1, z2, 0,
    bx, by, bz, 1,
    color[0], color[1], color[2], emissive,
  );
}

function pushRigBox(out, rig, cx, cy, cz, sx, sy, sz, color, emissive = 0) {
  pushRigPart(out, rig, cx, cy, cz, RIG_X, RIG_Y, RIG_Z, sx, sy, sz, color, emissive);
}

function rigSegmentAxes(a, b) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const dz = b[2] - a[2];
  const len = Math.hypot(dx, dy, dz) || 1e-5;
  const ay = [dx / len, dy / len, dz / len];
  // Project body-right onto the plane perpendicular to the segment.
  let ax = [1 - ay[0] * ay[0], -ay[0] * ay[1], -ay[0] * ay[2]];
  let axLen = Math.hypot(ax[0], ax[1], ax[2]);
  if (axLen < 1e-4) {
    ax = [0, 0, 1];
    axLen = 1;
  }
  ax = [ax[0] / axLen, ax[1] / axLen, ax[2] / axLen];
  const az = [
    ax[1] * ay[2] - ax[2] * ay[1],
    ax[2] * ay[0] - ax[0] * ay[2],
    ax[0] * ay[1] - ax[1] * ay[0],
  ];
  return { ax, ay, az, len };
}

function pushRigSegment(out, rig, a, b, width, depth, color, emissive = 0) {
  const { ax, ay, az, len } = rigSegmentAxes(a, b);
  pushRigPart(
    out, rig,
    (a[0] + b[0]) * 0.5, (a[1] + b[1]) * 0.5, (a[2] + b[2]) * 0.5,
    ax, ay, az, width, len, depth, color, emissive,
  );
}

function rigFramePoint(origin, frame, lx, ly, lz) {
  return [
    origin[0] + frame.ax[0] * lx + frame.ay[0] * ly + frame.az[0] * lz,
    origin[1] + frame.ax[1] * lx + frame.ay[1] * ly + frame.az[1] * lz,
    origin[2] + frame.ax[2] * lx + frame.ay[2] * ly + frame.az[2] * lz,
  ];
}

function pushItemBox(out, rig, origin, frame, lx, ly, lz, sx, sy, sz, color, emissive = 0) {
  const p = rigFramePoint(origin, frame, lx, ly, lz);
  pushRigPart(out, rig, p[0], p[1], p[2], frame.ax, frame.ay, frame.az, sx, sy, sz, color, emissive);
}

// A beam between two points in item-local space. Keeping the width axis tied
// to the item's own up axis lets curved shafts and blades stay consistently
// oriented whether they are held in view or laid out as a world pickup.
function pushItemBeam(out, rig, origin, frame, a, b, width, depth, color, emissive = 0) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const dz = b[2] - a[2];
  const len = Math.hypot(dx, dy, dz) || 1e-5;
  const ayL = [dx / len, dy / len, dz / len];
  // Local up (Y) projected onto the plane perpendicular to the beam; falls
  // back to local right (X) for vertical beams.
  let axL = [
    -ayL[0] * ayL[1],
    1 - ayL[1] * ayL[1],
    -ayL[1] * ayL[2],
  ];
  const axLen = Math.hypot(axL[0], axL[1], axL[2]);
  if (axLen < 1e-4) {
    axL = [1, 0, 0];
  } else {
    axL = [axL[0] / axLen, axL[1] / axLen, axL[2] / axLen];
  }
  const azL = [
    axL[1] * ayL[2] - axL[2] * ayL[1],
    axL[2] * ayL[0] - axL[0] * ayL[2],
    axL[0] * ayL[1] - axL[1] * ayL[0],
  ];
  const toBody = (v) => [
    frame.ax[0] * v[0] + frame.ay[0] * v[1] + frame.az[0] * v[2],
    frame.ax[1] * v[0] + frame.ay[1] * v[1] + frame.az[1] * v[2],
    frame.ax[2] * v[0] + frame.ay[2] * v[1] + frame.az[2] * v[2],
  ];
  const bx = toBody(axL);
  const by = toBody(ayL);
  const bz = toBody(azL);
  const center = rigFramePoint(
    origin, frame,
    (a[0] + b[0]) * 0.5,
    (a[1] + b[1]) * 0.5,
    (a[2] + b[2]) * 0.5,
  );
  pushRigPart(out, rig, center[0], center[1], center[2], bx, by, bz, width, len, depth, color, emissive);
}

// Samples a Y-ordered handle polyline (and its interpolated thickness) at y.
function sampleHandleAt(points, widths, depths, y) {
  let i = 0;
  while (i < points.length - 2 && y > points[i + 1][1]) i++;
  const p = points[i];
  const q = points[i + 1];
  const k = clamp((y - p[1]) / ((q[1] - p[1]) || 1e-5), 0, 1);
  return {
    x: p[0] + (q[0] - p[0]) * k,
    z: p[2] + (q[2] - p[2]) * k,
    w: widths[i] + (widths[i + 1] - widths[i]) * k,
    d: depths[i] + (depths[i + 1] - depths[i]) * k,
  };
}

// Builds a gently curved wooden shaft from overlapping rounded beams with a
// grain highlight strip and optional cord wrapping.
function pushCurvedHandle(out, rig, origin, frame, s, rawPoints, widths, depths, opts = {}) {
  const C = BODY_COLORS;
  const pts = rawPoints.map((p) => [p[0] * s, p[1] * s, p[2] * s]);
  const n = pts.length - 1;
  for (let i = 0; i < n; i++) {
    const a = pts[i].slice();
    const b = pts[i + 1].slice();
    const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
    const len = Math.hypot(dx, dy, dz) || 1;
    const ext = Math.min(len * 0.16, 0.012 * s);
    a[0] -= (dx / len) * ext; a[1] -= (dy / len) * ext; a[2] -= (dz / len) * ext;
    b[0] += (dx / len) * ext; b[1] += (dy / len) * ext; b[2] += (dz / len) * ext;
    const w = (widths[i] + widths[i + 1]) * 0.5 * s;
    const d = (depths[i] + depths[i + 1]) * 0.5 * s;
    pushItemBeam(out, rig, origin, frame, a, b, w, d, C.wood);
  }
  // Sunlit grain line down one flank of the shaft.
  const hx = (opts.highlightX ?? 0.012) * s;
  const hz = (opts.highlightZ ?? 0.016) * s;
  for (let i = 0; i < n; i++) {
    const a = [pts[i][0] + hx, pts[i][1] + 0.004 * s, pts[i][2] + hz];
    const b = [pts[i + 1][0] + hx, pts[i + 1][1] - 0.004 * s, pts[i + 1][2] + hz];
    const w = (widths[i] + widths[i + 1]) * 0.1 * s;
    pushItemBeam(out, rig, origin, frame, a, b, w, 0.012 * s, C.woodLight);
  }
  if (opts.wrap) {
    const { from, to, step, colors } = opts.wrap;
    let index = 0;
    for (let y = from; y <= to + 1e-4; y += step, index++) {
      const c = sampleHandleAt(rawPoints, widths, depths, y);
      const half = step * 0.46;
      const a = [c.x * s, (y - half) * s, c.z * s];
      const b = [c.x * s, (y + half) * s, c.z * s];
      pushItemBeam(
        out, rig, origin, frame, a, b,
        (c.w + 0.009) * s, (c.d + 0.008) * s,
        colors[index % colors.length],
      );
    }
  }
}

/* --------------------------- tool shapes --------------------------- */

const PICKUP_LAY_FRAME = { ax: [1, 0, 0], ay: [0, 0, 1], az: [0, -1, 0] };

function pickupLayOrigin(shiftZ, s) {
  return [0, 0.042 * s, shiftZ * s];
}

// A bearded axe: curved haft, lashing wraps, raised socket, hammer poll and
// a flared bit built from vertical slices that taper into a bright curved edge.
function pushAxeShape(out, rig, origin, frame, s = 1) {
  const C = BODY_COLORS;
  const P = (x, y, z = 0) => [x * s, y * s, z * s];
  const beam = (a, b, w, d, color, em = 0) =>
    pushItemBeam(out, rig, origin, frame, a, b, w * s, d * s, color, em);

  const rawHandle = [
    [0.008, -0.170, 0.010],
    [0.012, -0.135, 0.008],
    [0.015, -0.075, 0.002],
    [0.012, -0.010, -0.002],
    [0.004, 0.060, -0.002],
    [-0.007, 0.135, 0.002],
    [-0.012, 0.210, 0.008],
    [-0.008, 0.285, 0.011],
    [0.002, 0.350, 0.010],
    [0.006, 0.420, 0.006],
    [0.006, 0.458, 0.004],
  ];
  const widths = [0.046, 0.050, 0.046, 0.048, 0.045, 0.041, 0.044, 0.049, 0.056, 0.054, 0.046];
  const depths = [0.040, 0.042, 0.039, 0.041, 0.038, 0.035, 0.037, 0.042, 0.048, 0.046, 0.039];
  pushCurvedHandle(out, rig, origin, frame, s, rawHandle, widths, depths, {
    wrap: { from: -0.152, to: -0.018, step: 0.024, colors: [C.rope, C.ropeDark] },
  });

  // Rounded butt knob bound with a leather thong.
  const butt = sampleHandleAt(rawHandle, widths, depths, rawHandle[0][1]);
  beam(P(butt.x, -0.192, butt.z), P(butt.x, -0.158, butt.z), 0.060, 0.052, C.woodDark);
  beam(P(butt.x, -0.186, butt.z), P(butt.x, -0.170, butt.z), 0.066, 0.058, C.ropeDark);

  const headY = 0.392;
  const hx = sampleHandleAt(rawHandle, widths, depths, headY).x;

  // Socket hugging the shaft, with raised top and bottom bands.
  beam(P(hx, headY - 0.056, 0), P(hx, headY + 0.056, 0), 0.094, 0.072, C.steelDark);
  beam(P(hx, headY + 0.046, 0), P(hx, headY + 0.062, 0), 0.104, 0.080, C.steel);
  beam(P(hx, headY - 0.062, 0), P(hx, headY - 0.046, 0), 0.100, 0.078, C.steelDark);
  beam(P(hx, headY - 0.032, 0.004), P(hx, headY + 0.032, 0.004), 0.058, 0.072, C.steel);

  // Poll on the back of the head.
  beam(P(hx + 0.040, headY, 0), P(hx + 0.078, headY, 0), 0.086, 0.058, C.steelDark);
  beam(P(hx + 0.074, headY, 0), P(hx + 0.098, headY, 0), 0.074, 0.052, C.steel);
  beam(P(hx + 0.096, headY, 0), P(hx + 0.108, headY, 0), 0.060, 0.042, C.steelLight);

  // Bit: overlapping vertical slices swell the top and drop the beard, each
  // slice thinning toward the cutting edge.
  const slices = 18;
  const edgeX = hx - 0.270;
  for (let i = 0; i < slices; i++) {
    const t0 = i / slices;
    const t1 = (i + 1) / slices;
    const tc = (t0 + t1) * 0.5;
    const xa = hx - 0.034 - (hx - 0.034 - edgeX) * t0;
    const xb = hx - 0.034 - (hx - 0.034 - edgeX) * t1;
    const xc = (xa + xb) * 0.5;
    const top = headY + 0.056 + 0.075 * Math.pow(tc, 1.55);
    const bottom = headY - 0.056 - 0.098 * Math.pow(tc, 0.9);
    const thick = 0.066 - 0.052 * Math.pow(tc, 0.75);
    const color = tc < 0.14 ? C.steelDark
      : tc < 0.60 ? C.steel
      : tc < 0.88 ? C.steelLight : C.steelBright;
    beam(P(xc, bottom, 0), P(xc, top, 0), Math.abs(xb - xa) + 0.020, thick, color);
  }
  const topEdge = headY + 0.056 + 0.075;
  const bottomEdge = headY - 0.056 - 0.098;
  beam(
    P(edgeX - 0.004, bottomEdge - 0.003, 0),
    P(edgeX - 0.004, topEdge + 0.003, 0),
    0.022, 0.011, C.edge, 0.08,
  );

  // Cord lashings pinning the head to the haft.
  for (const [y, color] of [[0.314, C.rope], [0.290, C.ropeDark]]) {
    const c = sampleHandleAt(rawHandle, widths, depths, y);
    beam(P(c.x, y - 0.011, c.z), P(c.x, y + 0.011, c.z), c.w + 0.010, c.d + 0.009, color);
  }
}

// A pickaxe with a curved haft, double collar and twin tapering spikes that
// arc downward to bright points, each finished with a raised forged ridge.
function pushPickaxeShape(out, rig, origin, frame, s = 1) {
  const C = BODY_COLORS;
  const P = (x, y, z = 0) => [x * s, y * s, z * s];
  const beam = (a, b, w, d, color, em = 0) =>
    pushItemBeam(out, rig, origin, frame, a, b, w * s, d * s, color, em);

  const rawHandle = [
    [0.006, -0.170, 0.010],
    [0.011, -0.130, 0.006],
    [0.014, -0.070, 0.001],
    [0.011, -0.005, -0.002],
    [0.004, 0.065, -0.002],
    [-0.005, 0.140, 0.001],
    [-0.009, 0.215, 0.006],
    [-0.006, 0.290, 0.009],
    [0.002, 0.355, 0.009],
    [0.006, 0.420, 0.005],
    [0.006, 0.448, 0.004],
  ];
  const widths = [0.046, 0.050, 0.047, 0.049, 0.046, 0.043, 0.045, 0.050, 0.056, 0.054, 0.046];
  const depths = [0.040, 0.042, 0.040, 0.042, 0.039, 0.036, 0.038, 0.043, 0.048, 0.046, 0.040];
  pushCurvedHandle(out, rig, origin, frame, s, rawHandle, widths, depths, {
    wrap: { from: -0.152, to: -0.018, step: 0.024, colors: [C.rope, C.ropeDark] },
  });

  const butt = sampleHandleAt(rawHandle, widths, depths, rawHandle[0][1]);
  beam(P(butt.x, -0.192, butt.z), P(butt.x, -0.158, butt.z), 0.060, 0.052, C.woodDark);
  beam(P(butt.x, -0.186, butt.z), P(butt.x, -0.170, butt.z), 0.066, 0.058, C.ropeDark);

  const headY = 0.398;
  const hx = sampleHandleAt(rawHandle, widths, depths, headY).x;

  beam(P(hx, headY - 0.060, 0), P(hx, headY + 0.060, 0), 0.100, 0.074, C.steelDark);
  beam(P(hx, headY + 0.048, 0), P(hx, headY + 0.064, 0), 0.110, 0.082, C.steel);
  beam(P(hx, headY - 0.066, 0), P(hx, headY - 0.050, 0), 0.106, 0.080, C.steelDark);
  beam(P(hx, headY - 0.030, 0.004), P(hx, headY + 0.030, 0.004), 0.060, 0.078, C.steel);
  beam(P(hx, headY + 0.066, 0), P(hx, headY + 0.076, 0), 0.084, 0.064, C.steelLight);

  for (const side of [-1, 1]) {
    const segs = 12;
    let prev = null;
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const p = P(
        hx + side * (0.034 + 0.285 * t),
        headY - 0.016 * t - 0.112 * Math.pow(t, 2.2),
        0.002 * Math.sin(Math.PI * t),
      );
      if (prev) {
        const tc = (i - 0.5) / segs;
        const h = 0.098 - 0.086 * Math.pow(tc, 1.15);
        const d = 0.068 - 0.054 * Math.pow(tc, 0.75);
        const color = tc > 0.9 ? C.edge : tc > 0.62 ? C.steelLight : tc > 0.22 ? C.steel : C.steelDark;
        const em = tc > 0.9 ? 0.07 : 0;
        const a = prev.slice();
        const b = p.slice();
        const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
        const len = Math.hypot(dx, dy, dz) || 1;
        const ext = Math.min(len * 0.28, 0.012 * s);
        a[0] -= (dx / len) * ext; a[1] -= (dy / len) * ext; a[2] -= (dz / len) * ext;
        b[0] += (dx / len) * ext; b[1] += (dy / len) * ext; b[2] += (dz / len) * ext;
        pushItemBeam(out, rig, origin, frame, a, b, h * s, d * s, color, em);
        // Raised central ridge along the outer face of the spike.
        const ridgeA = [a[0], a[1], prev[2] + d * 0.46 * s];
        const ridgeB = [b[0], b[1], p[2] + d * 0.46 * s];
        pushItemBeam(out, rig, origin, frame, ridgeA, ridgeB, h * 0.26 * s, 0.014 * s, C.steelLight, tc > 0.75 ? 0.03 : 0);
      }
      prev = p;
    }
  }

  for (const [y, color] of [[0.318, C.rope], [0.294, C.ropeDark]]) {
    const c = sampleHandleAt(rawHandle, widths, depths, y);
    beam(P(c.x, y - 0.011, c.z), P(c.x, y + 0.011, c.z), c.w + 0.010, c.d + 0.009, color);
  }
}

// A drop-point knife: wrapped curved grip, steel butt cap, bevelled crossguard
// and a crescent blade with a bright cutting edge, spine strip and fuller.
function pushKnifeShape(out, rig, origin, frame, s = 1) {
  const C = BODY_COLORS;
  const P = (x, y, z = 0) => [x * s, y * s, z * s];
  const beam = (a, b, w, d, color, em = 0) =>
    pushItemBeam(out, rig, origin, frame, a, b, w * s, d * s, color, em);

  const rawHandle = [
    [-0.002, -0.098, 0.000],
    [0.004, -0.064, 0.000],
    [0.010, -0.026, 0.000],
    [0.010, 0.014, 0.000],
    [0.004, 0.050, 0.000],
    [0.000, 0.084, 0.000],
    [0.000, 0.102, 0.000],
  ];
  const widths = [0.040, 0.044, 0.047, 0.049, 0.045, 0.040, 0.036];
  const depths = [0.034, 0.037, 0.040, 0.042, 0.039, 0.035, 0.032];
  pushCurvedHandle(out, rig, origin, frame, s, rawHandle, widths, depths, {
    highlightX: 0.011,
    highlightZ: 0.014,
    wrap: { from: -0.078, to: 0.068, step: 0.021, colors: [C.rope, C.ropeDark] },
  });

  // Steel butt cap and thong loop.
  const butt = sampleHandleAt(rawHandle, widths, depths, rawHandle[0][1]);
  beam(P(butt.x, -0.126, butt.z), P(butt.x, -0.100, butt.z), 0.048, 0.040, C.woodDark);
  beam(P(butt.x, -0.138, butt.z), P(butt.x, -0.122, butt.z), 0.052, 0.044, C.steelDark);
  beam(P(butt.x, -0.147, butt.z), P(butt.x, -0.132, butt.z), 0.028, 0.028, C.ropeDark);

  // Crossguard with a light upper bevel and rounded quillon tips.
  beam(P(-0.064, 0.108, 0), P(0.064, 0.108, 0), 0.024, 0.050, C.steelDark);
  beam(P(-0.060, 0.119, 0), P(0.060, 0.119, 0), 0.008, 0.052, C.steelLight, 0.02);
  for (const side of [-1, 1]) {
    beam(P(side * 0.062, 0.092, 0), P(side * 0.062, 0.126, 0), 0.028, 0.052, C.steel);
  }
  // Ricasso joining guard and blade.
  beam(P(0, 0.110, 0), P(0, 0.146, 0), 0.074, 0.032, C.steelDark);

  // Blade profile: belly swells toward the middle and sweeps up to the point.
  const segs = 12;
  const profile = (t) => {
    const y = 0.126 + 0.278 * t;
    const taper = 1 - Math.pow(t, 2.7);
    const width = (0.078 + 0.022 * Math.sin(Math.PI * Math.pow(t, 0.72))) * taper;
    const cx = -0.002 - 0.016 * Math.pow(t, 2.5) + 0.005 * Math.sin(Math.PI * t);
    return {
      y,
      cx,
      width,
      spine: cx + width * 0.5,
      edge: cx - width * 0.5,
      depth: 0.028 - 0.014 * Math.pow(t, 1.15),
    };
  };
  for (let i = 0; i < segs; i++) {
    const t0 = i / segs;
    const t1 = (i + 1) / segs;
    const tc = (t0 + t1) * 0.5;
    const p0 = profile(t0);
    const p1 = profile(t1);
    const pc = profile(tc);
    const color = tc < 0.5 ? C.steel : tc < 0.86 ? C.steelLight : C.steelBright;
    const em = tc > 0.86 ? 0.025 : 0;
    const a = P(p0.cx, p0.y - 0.006, 0);
    const b = P(p1.cx, p1.y + 0.006, 0);
    pushItemBeam(out, rig, origin, frame, a, b, pc.width * s, pc.depth * s, color, em);
  }
  // Bright cutting edge and spine strip follow the blade's curves.
  for (let i = 0; i < segs; i++) {
    const t0 = i / segs;
    const t1 = (i + 1) / segs;
    const tc = (t0 + t1) * 0.5;
    const p0 = profile(t0);
    const p1 = profile(t1);
    const pc = profile(tc);
    const edgeA = P(p0.edge + 0.004, p0.y, 0);
    const edgeB = P(p1.edge + 0.004, p1.y + (i === segs - 1 ? 0.006 : 0), 0);
    pushItemBeam(out, rig, origin, frame, edgeA, edgeB, 0.014 * s, (pc.depth + 0.004) * s, C.edge, 0.06);
    const spineA = P(p0.spine - 0.006, p0.y, 0);
    const spineB = P(p1.spine - 0.006, p1.y, 0);
    pushItemBeam(out, rig, origin, frame, spineA, spineB, 0.014 * s, (pc.depth + 0.003) * s, C.steelLight, 0.02);
  }
  // Fullered centre line on the blade flat.
  for (let i = 0; i < 3; i++) {
    const t0 = 0.20 + i * 0.14;
    const t1 = t0 + 0.14;
    const p0 = profile(t0);
    const p1 = profile(t1);
    const tc = (t0 + t1) * 0.5;
    pushItemBeam(
      out, rig, origin, frame,
      P(p0.cx, p0.y, 0), P(p1.cx, p1.y, 0),
      0.009 * s, (profile(tc).depth + 0.003) * s, C.steelDark,
    );
  }
}

// Analytic two-bone IK in the forward/up plane. The knee always leads forward.
function solveLegIK(hip, forwardOffset, lift, side) {
  const targetY = ANKLE_HEIGHT + lift;
  let f = forwardOffset;
  let u = targetY - hip[1];
  let d = Math.hypot(f, u) || 0.001;
  const maxReach = LEG_TOTAL - 0.002;
  if (d > maxReach) {
    const k = maxReach / d;
    f *= k;
    u *= k;
    d = maxReach;
  }
  const cosA = clamp(d / (2 * LEG_SEGMENT), -1, 1);
  const sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
  const eF = f / d;
  const eU = u / d;
  // Perpendicular to the hip-to-ankle line pointing forward.
  const pF = -eU;
  const pU = eF;
  const kneeF = (eF * cosA + pF * sinA) * LEG_SEGMENT;
  const kneeY = hip[1] + (eU * cosA + pU * sinA) * LEG_SEGMENT;
  return {
    knee: [hip[0], kneeY, hip[2] - kneeF],
    ankle: [hip[0] + side * 0.024, hip[1] + u, hip[2] - f],
  };
}

// Builds a held tool around the right palm. `grip` is the palm centre and
// `fore` the unit forearm direction, both in view-local space. `swing` holds
// the 0..1 wind-up and strike weights for the tool-swing animation.
function pushHeldItem(out, rig, itemId, grip, fore, time, swing = null) {
  const C = BODY_COLORS;
  const localRig = { c: 1, s: 0, ox: 0, oy: 0, oz: 0 };
  const sway = reduceMotion
    ? 0
    : Math.sin(time * 1.3) * 0.006 + Math.sin(player.bobPhase) * 0.014 * clamp(player.strideAmount, 0, 1.2);
  const wind = swing ? swing.windup : 0;
  const ext = swing ? swing.extension : 0;
  const origin = [grip[0] - 0.008, grip[1] - 0.006, grip[2] - 0.014];

  if (itemId === 'axe') {
    const frame = rigAxes(
      -0.34 + sway * 0.4 + wind * 0.78 - ext * 1.15,
      0.12 + sway * 0.2 + wind * 0.06 - ext * 0.16,
      0.38 + sway + wind * 0.16 - ext * 0.28,
    );
    pushAxeShape(out, rig, origin, frame, 1);
    return;
  }

  if (itemId === 'pickaxe') {
    const frame = rigAxes(
      -0.32 + sway * 0.4 + wind * 0.78 - ext * 1.08,
      0.14 + sway * 0.2 + wind * 0.06 - ext * 0.14,
      0.34 + sway + wind * 0.16 - ext * 0.24,
    );
    pushPickaxeShape(out, rig, origin, frame, 1);
    return;
  }

  if (itemId === 'knife') {
    const frame = rigAxes(
      -0.22 + sway * 0.3 + wind * 0.34 - ext * 0.95,
      0.1 + sway * 0.2 + wind * 0.05 - ext * 0.24,
      0.6 + sway + wind * 0.22 - ext * 0.44,
    );
    pushKnifeShape(out, rig, origin, frame, 1);
    return;
  }

  if (itemId === 'bow') {
    const frame = rigAxes(
      -0.06 + sway * 0.3 + wind * 0.2 - ext * 0.34,
      0.22 + sway * 0.2 + wind * 0.05 - ext * 0.12,
      0.04 + sway * 0.6 + wind * 0.16 - ext * 0.3,
    );
    const points = [];
    const steps = 14;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const lx = 0.19 * (1 - Math.sin(Math.PI * t));
      const ly = -0.42 + t * 0.84;
      points.push(rigFramePoint(origin, frame, lx, ly, 0));
    }
    for (let i = 0; i < steps; i++) {
      const color = i === 0 || i === steps - 1 ? C.woodDark : (i % 3 === 0 ? C.woodLight : C.wood);
      pushRigSegment(out, localRig, points[i], points[i + 1], 0.032, 0.04, color);
    }
    // Taut cord runs between the two tips on the archer's side of the stave.
    const topTip = rigFramePoint(origin, frame, 0.19, 0.42, 0);
    const bottomTip = rigFramePoint(origin, frame, 0.19, -0.42, 0);
    pushRigSegment(out, localRig, topTip, bottomTip, 0.013, 0.015, [0.92, 0.88, 0.78]);
    // Leather grip wraps around the centre of the stave.
    pushItemBox(out, localRig, origin, frame, 0, 0, 0, 0.06, 0.18, 0.056, C.ropeDark);
    pushItemBox(out, localRig, origin, frame, 0, 0.038, 0, 0.064, 0.02, 0.06, C.rope);
    pushItemBox(out, localRig, origin, frame, 0, -0.038, 0, 0.064, 0.02, 0.06, C.rope);
    return;
  }

  if (itemId === 'bandages') {
    const frame = rigAxes(
      -0.26 + sway * 0.35 + wind * 0.45 - ext * 0.7,
      0.16 + sway * 0.2,
      0.54 + sway + wind * 0.12 - ext * 0.2,
    );
    const cloth = [0.90, 0.87, 0.79];
    const clothShade = [0.74, 0.70, 0.61];
    const clothLight = [0.97, 0.95, 0.88];
    const red = [0.72, 0.19, 0.14];
    pushItemBox(out, localRig, origin, frame, 0, 0.06, 0, 0.19, 0.145, 0.15, cloth);
    pushItemBox(out, localRig, origin, frame, -0.055, 0.06, 0.004, 0.085, 0.16, 0.158, clothLight);
    pushItemBox(out, localRig, origin, frame, 0.062, 0.06, 0, 0.072, 0.134, 0.142, clothShade);
    for (const wrapX of [-0.03, 0.024]) {
      pushItemBox(out, localRig, origin, frame, wrapX, 0.06, 0.002, 0.014, 0.162, 0.154, clothShade);
    }
    pushItemBox(out, localRig, origin, frame, 0.008, 0.06, 0.08, 0.024, 0.08, 0.012, red);
    pushItemBox(out, localRig, origin, frame, 0.008, 0.06, 0.08, 0.078, 0.026, 0.012, red);
    pushItemBox(out, localRig, origin, frame, 0.072, -0.052, 0.026, 0.048, 0.17, 0.022, cloth);
    pushItemBox(out, localRig, origin, frame, 0.088, -0.132, 0.03, 0.07, 0.045, 0.02, clothLight);
    return;
  }

  if (itemId === 'sticks') {
    // A loose sheaf of thin, crooked twigs held diagonally across the palm.
    // Each twig is two short segments with a kink so the bundle reads as
    // gathered kindling rather than parallel fingers.
    const baseRx = -0.3 + sway * 0.4 + wind * 0.7 - ext * 0.95;
    const baseRy = 0.18 + sway * 0.2 + wind * 0.05 - ext * 0.16;
    const baseRz = 0.98 + sway + wind * 0.16 - ext * 0.28;
    const base = rigAxes(baseRx, baseRy, baseRz);
    const twigs = [
      { ox: -0.03, oy: 0.06, oz: 0.008, rx: 0.04, ry: -0.07, rz: 0.24, len: 0.32, kink: -0.16, col: C.wood },
      { ox: -0.012, oy: 0.075, oz: -0.016, rx: 0.02, ry: 0.05, rz: 0.08, len: 0.37, kink: 0.12, col: C.woodLight },
      { ox: 0.01, oy: 0.07, oz: 0.016, rx: -0.03, ry: 0.08, rz: -0.04, len: 0.35, kink: 0.15, col: C.ropeDark },
      { ox: 0.03, oy: 0.058, oz: -0.002, rx: -0.05, ry: -0.06, rz: -0.22, len: 0.29, kink: -0.13, col: C.wood },
      { ox: 0.002, oy: 0.064, oz: 0.028, rx: 0.06, ry: 0.01, rz: 0.12, len: 0.26, kink: 0.18, col: C.woodLight },
    ];
    for (const twig of twigs) {
      const lower = rigAxes(baseRx + twig.rx, baseRy + twig.ry, baseRz + twig.rz);
      const upper = rigAxes(baseRx + twig.rx + twig.kink * 0.6, baseRy + twig.ry + twig.kink, baseRz + twig.rz + twig.kink * 1.4);
      const lowerLen = twig.len * 0.58;
      const upperLen = twig.len * 0.52;
      const start = rigFramePoint(origin, lower, twig.ox, twig.oy, twig.oz);
      pushRigPart(out, rig, start[0], start[1], start[2], lower.ax, lower.ay, lower.az, 0.017, lowerLen, 0.018, twig.col);
      // Bend the upper half from the lower half's tip so the kink stays joined.
      const joint = [
        start[0] + lower.ay[0] * lowerLen * 0.45,
        start[1] + lower.ay[1] * lowerLen * 0.45,
        start[2] + lower.ay[2] * lowerLen * 0.45,
      ];
      const upperCenter = [
        joint[0] + upper.ay[0] * upperLen * 0.46,
        joint[1] + upper.ay[1] * upperLen * 0.46,
        joint[2] + upper.ay[2] * upperLen * 0.46,
      ];
      pushRigPart(out, rig, upperCenter[0], upperCenter[1], upperCenter[2], upper.ax, upper.ay, upper.az, 0.014, upperLen, 0.015, twig.col);
      // A small snapped side nub sprouting near the upper end.
      const nub = [
        upperCenter[0] + upper.ax[0] * 0.022 + upper.ay[0] * upperLen * 0.28,
        upperCenter[1] + upper.ax[1] * 0.022 + upper.ay[1] * upperLen * 0.28,
        upperCenter[2] + upper.ax[2] * 0.022 + upper.ay[2] * upperLen * 0.28,
      ];
      pushRigPart(out, rig, nub[0], nub[1], nub[2], upper.ax, upper.ay, upper.az, 0.03, 0.011, 0.013, C.woodDark);
    }
    for (const wrapY of [-0.005, 0.03]) {
      pushItemBox(out, rig, origin, base, 0, wrapY, 0, 0.086, 0.014, 0.07, C.rope);
    }
    return;
  }

  if (itemId === 'logs') {
    // A rope-tied bundle of three short spruce logs cradled across the palm.
    const frame = rigAxes(
      -0.24 + sway * 0.35 + wind * 0.58 - ext * 0.92,
      0.17 + sway * 0.2 + wind * 0.05 - ext * 0.15,
      0.52 + sway + wind * 0.18 - ext * 0.3,
    );
    const cutWood = [0.80, 0.66, 0.43];
    const bundle = [
      { x: 0.0, y: 0.02, z: -0.055, len: 0.36, dia: 0.102, col: C.wood },
      { x: 0.012, y: 0.02, z: 0.052, len: 0.33, dia: 0.096, col: C.woodLight },
      { x: -0.006, y: 0.112, z: -0.002, len: 0.30, dia: 0.094, col: C.wood },
    ];
    for (const log of bundle) {
      pushItemBox(out, rig, origin, frame, log.x, log.y, log.z, log.len, log.dia, log.dia, log.col);
      const capX = log.len * 0.5 + 0.006;
      pushItemBox(out, rig, origin, frame, log.x - capX, log.y, log.z, 0.022, log.dia * 0.76, log.dia * 0.76, cutWood);
      pushItemBox(out, rig, origin, frame, log.x + capX, log.y, log.z, 0.022, log.dia * 0.76, log.dia * 0.76, cutWood);
      pushItemBox(out, rig, origin, frame, log.x - log.len * 0.24, log.y + log.dia * 0.42, log.z, log.len * 0.3, 0.012, log.dia * 0.62, C.woodDark);
    }
    pushItemBox(out, rig, origin, frame, -0.018, 0.066, 0.0, 0.038, 0.206, 0.225, C.rope);
    pushItemBox(out, rig, origin, frame, -0.018, 0.066, 0.0, 0.044, 0.012, 0.232, C.ropeDark);
    return;
  }

  if (itemId === 'stone') {
    const frame = rigAxes(
      -0.22 + sway * 0.35 + wind * 0.6 - ext * 0.9,
      0.12 + sway * 0.2 + wind * 0.05 - ext * 0.14,
      0.4 + sway + wind * 0.16 - ext * 0.28,
    );
    const heldStone = {
      base: [0.52, 0.50, 0.44],
      light: [0.65, 0.61, 0.51],
      dark: [0.36, 0.34, 0.29],
      moss: [0.34, 0.40, 0.21],
    };
    pushItemBox(out, rig, origin, frame, 0, 0.062, 0.008, 0.122, 0.102, 0.108, heldStone.base);
    pushItemBox(out, rig, origin, frame, 0.026, 0.094, -0.008, 0.082, 0.062, 0.076, heldStone.light);
    pushItemBox(out, rig, origin, frame, -0.032, 0.036, 0.018, 0.072, 0.058, 0.064, heldStone.dark);
    pushItemBox(out, rig, origin, frame, -0.014, 0.116, 0.012, 0.068, 0.026, 0.056, heldStone.moss);
  }
}

function buildBodyInstances(pose, tanHalfFov, aspect, now) {
  const c = Math.cos(pose.yaw), s = Math.sin(pose.yaw);
  const rootY = walkSurfaceY(player.x, player.z) + player.jumpY;
  const rig = {
    c, s,
    ox: player.x,
    oy: rootY,
    oz: player.z,
    eyeLift: pose.y - (rootY + EYE_HEIGHT),
    lateral: (pose.x - player.x) * c + (pose.z - player.z) * s,
  };
  // Backward on the XZ plane is (-sin yaw, cos yaw); shifting along it keeps
  // the hips behind the eye line without sliding the legs sideways as the
  // walker turns. (Adding +s*BODY_BACK drifted them left/right with yaw.)
  const torsoRig = {
    ...rig,
    ox: rig.ox - s * BODY_BACK,
    oz: rig.oz + c * BODY_BACK,
  };
  const out = [];

  const gait = clamp(player.strideAmount, 0, 1.5);
  const air = clamp(player.airAmount, 0, 1);
  const phase = player.bobPhase;
  const swing = Math.sin(phase);
  const cosPhase = Math.cos(phase);
  // The walker's body, hips and shoulders follow the camera's lateral head bob
  // exactly, so the legs stay centred beneath the view at every stride.
  const torsoX = rig.lateral;
  const torsoY = rig.eyeLift;
  const eyeY = EYE_HEIGHT + rig.eyeLift;
  const fovScale = clamp(tanHalfFov / 0.726543, 0.72, 1.4);
  const armAspect = clamp(aspect, 0.8, 2.3);
  const time = reduceMotion ? 0 : now / 1000;
  const breath = reduceMotion ? 0 : Math.sin(time * 1.45) * 0.005;
  const heldStack = hotbarItems[selectedSlot];
  const heldId = heldStack ? heldStack.id : null;
  const holding = heldId !== null;

  // The pelvis dips at full stride by exactly enough to keep the stance leg
  // planted, so IK never has to stretch or float a foot.
  const strideNow = 0.205 * gait * Math.abs(swing);
  const hipDrop = (LEG_TOTAL - Math.sqrt(Math.max(0.04, LEG_TOTAL * LEG_TOTAL - strideNow * strideNow))) * (1 - air);
  const hipY = HIP_HEIGHT - hipDrop + torsoY * 0.25;
  const hipZ = 0.008;

  // ---- Legs ----
  for (const side of [-1, 1]) {
    const hip = [torsoX + side * 0.092, hipY, hipZ];
    const gaitForward = -side * 0.205 * gait * swing;
    const swingSide = side === -1 ? cosPhase : -cosPhase;
    const gaitLift = 0.08 * gait * Math.pow(Math.max(0, swingSide), 1.45);
    const airForward = side === -1 ? 0.1 : -0.118;
    const airLift = side === -1 ? 0.085 : 0.12;
    const forward = gaitForward * (1 - air) + airForward * air;
    const lift = gaitLift * (1 - air) + airLift * air;
    const { knee, ankle } = solveLegIK(hip, forward, lift, side);

    pushRigSegment(out, torsoRig, hip, knee, 0.142, 0.156, BODY_COLORS.trousers);
    pushRigSegment(out, torsoRig, knee, ankle, 0.114, 0.125, BODY_COLORS.trousersDark);

    // Boot cuff follows the shin; the foot stays level on the ground and
    // pitches toe-down through the swing and jump tuck.
    const sdx = ankle[0] - knee[0], sdy = ankle[1] - knee[1], sdz = ankle[2] - knee[2];
    const sl = Math.hypot(sdx, sdy, sdz) || 1;
    const cuffTop = [ankle[0] + (sdx / sl) * 0.155, ankle[1] + (sdy / sl) * 0.155, ankle[2] + (sdz / sl) * 0.155];
    pushRigSegment(out, torsoRig, cuffTop, ankle, 0.128, 0.144, BODY_COLORS.boots);

    const footFrame = rigAxes(-lift * 1.05 - air * 0.16, 0, 0);
    const foot = rigFramePoint(ankle, footFrame, 0, -0.028, -0.068);
    pushRigPart(out, torsoRig, foot[0], foot[1], foot[2], footFrame.ax, footFrame.ay, footFrame.az, 0.124, 0.076, 0.252, BODY_COLORS.boots);
    const toe = rigFramePoint(ankle, footFrame, 0, -0.029, -0.162);
    pushRigPart(out, torsoRig, toe[0], toe[1], toe[2], footFrame.ax, footFrame.ay, footFrame.az, 0.114, 0.064, 0.068, BODY_COLORS.bootToe);
    const sole = rigFramePoint(ankle, footFrame, 0, -0.066, -0.068);
    pushRigPart(out, torsoRig, sole[0], sole[1], sole[2], footFrame.ax, footFrame.ay, footFrame.az, 0.13, 0.026, 0.26, BODY_COLORS.sole);
  }

  // ---- Arms, hands and held item ----
  // Camera basis in body-local space, including pitch and head-bob roll. The
  // hands and anything they hold are anchored in view space so they stay in
  // the lower corners whether the walker looks at the sky or at their boots.
  const sinPitch = Math.sin(pose.pitch);
  const cosPitch = Math.cos(pose.pitch);
  const sinRoll = Math.sin(pose.roll || 0);
  const cosRoll = Math.cos(pose.roll || 0);
  const camRight = [cosRoll, cosPitch * sinRoll, sinPitch * sinRoll];
  const camUp = [-sinRoll, cosPitch * cosRoll, sinPitch * cosRoll];
  const camForward = [0, sinPitch, -cosPitch];
  const camLocal = [rig.lateral, eyeY, 0];

  // Strike animation: bare hands throw alternating jabs (only the active arm
  // is drawn while the slot is empty); held tools wind up and chop or stab.
  const strikeLive = strike.active && strike.toolId === heldId;
  const punching = strikeLive && heldId === null;
  const toolSwinging = strikeLive && heldId !== null;
  const punchSide = strike.hand;
  let strikeExt = 0;
  let strikeWind = 0;
  if (strikeLive) {
    const p = clamp(strike.time / strike.duration, 0, 1);
    if (p < 0.2) {
      strikeWind = easeOutCubic(p / 0.2);
    } else if (p < 0.42) {
      const u = easeOutCubic((p - 0.2) / 0.22);
      strikeWind = 1 - u;
      strikeExt = u;
    } else if (p < 0.56) {
      strikeExt = 1;
    } else {
      strikeExt = 1 - easeInOutCubic((p - 0.56) / 0.44);
    }
  }
  const toolSwing = toolSwinging ? { extension: strikeExt, windup: strikeWind } : null;

  // Arms appear while a hotbar slot holds an item, and briefly during a bare
  // fist punch. Otherwise empty slots leave the view clear.
  let gripPoint = null;
  let foreDir = null;
  if (holding || punching) {
    for (const side of [-1, 1]) {
      const isPunchArm = punching && side === punchSide;
      if (!holding && !isPunchArm) continue;
      const shoulder = [torsoX + side * 0.235, 1.402 + torsoY, BODY_BACK + 0.004];

      // Normalised screen anchors: sx in half-widths, sy in half-heights,
      // depth in metres. This keeps the hands in view at every FOV and aspect.
      // The right hand sits a little lower while carrying a tool so its head
      // has room above the grip.
      let sx = side > 0 ? 0.43 : -0.47;
      let sy = side > 0 ? -0.6 : -0.755;
      let depth = side > 0 ? 0.555 : 0.525;

      if (holding) {
        const armSwing = side * swing * clamp(gait, 0, 1.3);
        const swingGain = side > 0 ? 0.5 : 1;
        depth += armSwing * 0.092 * swingGain;
        sy -= Math.abs(armSwing) * 0.028;
        sy += Math.sin(phase * 2 + 0.45) * 0.011 * clamp(gait, 0, 1.3);
        sy += breath * 0.45;
        sx += side * air * 0.05;
        sy -= air * 0.12;
        depth -= air * 0.03;
      }

      let armStraighten = 0;
      if (isPunchArm) {
        // Rise from the lower edge, cock back, then drive the fist toward the
        // crosshair before easing home.
        const baseSx = side * 0.52;
        const baseSy = -0.74;
        const baseDepth = 0.5;
        const windSx = side * 0.58;
        const windSy = -0.68;
        const windDepth = 0.42;
        const hitSx = side * 0.028;
        const hitSy = -0.145;
        const hitDepth = 0.76;
        sx = baseSx + (windSx - baseSx) * strikeWind + (hitSx - baseSx) * strikeExt;
        sy = baseSy + (windSy - baseSy) * strikeWind + (hitSy - baseSy) * strikeExt;
        depth = baseDepth + (windDepth - baseDepth) * strikeWind + (hitDepth - baseDepth) * strikeExt;
        armStraighten = strikeExt;
      } else if (toolSwinging && side > 0) {
        // Right hand leads the tool: wind up high/back, then chop down through
        // the centre (or snap forward for a knife stab).
        const baseSx = sx, baseSy = sy, baseDepth = depth;
        let windSx, windSy, windDepth, hitSx, hitSy, hitDepth;
        if (heldId === 'knife') {
          windSx = 0.44; windSy = -0.56; windDepth = 0.42;
          hitSx = 0.07; hitSy = -0.2; hitDepth = 0.8;
        } else if (heldId === 'bow') {
          windSx = 0.38; windSy = -0.34; windDepth = 0.48;
          hitSx = 0.25; hitSy = -0.52; hitDepth = 0.72;
        } else {
          windSx = 0.46; windSy = -0.18; windDepth = 0.44;
          hitSx = 0.13; hitSy = -0.52; hitDepth = 0.72;
        }
        sx = baseSx + (windSx - baseSx) * strikeWind + (hitSx - baseSx) * strikeExt;
        sy = baseSy + (windSy - baseSy) * strikeWind + (hitSy - baseSy) * strikeExt;
        depth = baseDepth + (windDepth - baseDepth) * strikeWind + (hitDepth - baseDepth) * strikeExt;
        armStraighten = strikeExt * 0.65;
      }

      const xc = sx * depth * tanHalfFov * armAspect;
      const yc = sy * depth * tanHalfFov;
      const wrist = [
        camLocal[0] + camRight[0] * xc + camUp[0] * yc + camForward[0] * depth,
        camLocal[1] + camRight[1] * xc + camUp[1] * yc + camForward[1] * depth,
        camLocal[2] + camRight[2] * xc + camUp[2] * yc + camForward[2] * depth,
      ];
      const mixT = 0.34 + armStraighten * 0.15;
      const elbowOut = side * (0.078 * fovScale + air * 0.05) * (1 - armStraighten * 0.82);
      const elbowDown = 0.185 * fovScale * (1 - armStraighten * 0.82);
      const elbow = [
        shoulder[0] + (wrist[0] - shoulder[0]) * mixT + camRight[0] * elbowOut - camUp[0] * elbowDown - camForward[0] * 0.022,
        shoulder[1] + (wrist[1] - shoulder[1]) * mixT + camRight[1] * elbowOut - camUp[1] * elbowDown - camForward[1] * 0.022,
        shoulder[2] + (wrist[2] - shoulder[2]) * mixT + camRight[2] * elbowOut - camUp[2] * elbowDown - camForward[2] * 0.022,
      ];

      pushRigSegment(out, rig, shoulder, elbow, 0.14, 0.148, BODY_COLORS.jacket);
      pushRigSegment(out, rig, elbow, wrist, 0.115, 0.126, BODY_COLORS.jacket);

      const fdx = wrist[0] - elbow[0], fdy = wrist[1] - elbow[1], fdz = wrist[2] - elbow[2];
      const fl = Math.hypot(fdx, fdy, fdz) || 1;
      const fore = [fdx / fl, fdy / fl, fdz / fl];

      // Elbow patch, knit cuff and rounded hand. A punching hand closes into a
      // slightly larger fist with a knuckle ridge.
      const patchEnd = [elbow[0] + fore[0] * 0.085, elbow[1] + fore[1] * 0.085, elbow[2] + fore[2] * 0.085];
      pushRigSegment(out, rig, elbow, patchEnd, 0.122, 0.134, BODY_COLORS.jacketDark);
      const cuffStart = [wrist[0] - fore[0] * 0.07, wrist[1] - fore[1] * 0.07, wrist[2] - fore[2] * 0.07];
      const cuffEnd = [wrist[0] + fore[0] * 0.005, wrist[1] + fore[1] * 0.005, wrist[2] + fore[2] * 0.005];
      pushRigSegment(out, rig, cuffStart, cuffEnd, 0.124, 0.134, BODY_COLORS.jacketDark);

      const rightHolding = side > 0 && holding;
      const isFist = isPunchArm;
      const handLength = isFist ? 0.098 : (rightHolding ? 0.108 : 0.12);
      const handWidth = isFist ? 0.112 : (rightHolding ? 0.094 : 0.08);
      const handDepth = isFist ? 0.118 : (rightHolding ? 0.104 : 0.088);
      const handEnd = [wrist[0] + fore[0] * handLength, wrist[1] + fore[1] * handLength, wrist[2] + fore[2] * handLength];
      pushRigSegment(out, rig, wrist, handEnd, handWidth, handDepth, BODY_COLORS.skin);
      if (isFist) {
        const knuckleEnd = [handEnd[0] + fore[0] * 0.022, handEnd[1] + fore[1] * 0.022, handEnd[2] + fore[2] * 0.022];
        pushRigSegment(out, rig, handEnd, knuckleEnd, 0.104, 0.108, BODY_COLORS.skin);
      }
      // Thumb resting on the inner side of the palm (tucked across a fist).
      const palm = [wrist[0] + fore[0] * 0.06, wrist[1] + fore[1] * 0.06, wrist[2] + fore[2] * 0.06];
      const thumbA = [palm[0] - side * (isFist ? 0.042 : 0.035), palm[1] + (isFist ? 0.024 : 0.006), palm[2] - 0.006];
      const thumbB = [palm[0] - side * (isFist ? 0.03 : 0.052), palm[1] + (isFist ? 0.008 : 0.028), palm[2] - 0.036];
      pushRigSegment(out, rig, thumbA, thumbB, 0.036, 0.04, BODY_COLORS.skin);

      if (side > 0 && holding) {
        gripPoint = [wrist[0] + fore[0] * 0.07, wrist[1] + fore[1] * 0.07 + 0.008, wrist[2] + fore[2] * 0.07 - 0.012];
        foreDir = fore;
      }
    }
  }

  if (holding && gripPoint && foreDir) {
    const rel = [
      gripPoint[0] - camLocal[0],
      gripPoint[1] - camLocal[1],
      gripPoint[2] - camLocal[2],
    ];
    const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const gripView = [dot(rel, camRight), dot(rel, camUp), -dot(rel, camForward)];
    const foreView = [dot(foreDir, camRight), dot(foreDir, camUp), -dot(foreDir, camForward)];
    const itemOut = [];
    pushHeldItem(itemOut, { c: 1, s: 0, ox: 0, oy: 0, oz: 0 }, heldId, gripView, foreView, time, toolSwing);
    // The view-space model is placed straight into the world, matching the
    // space the limb instances were written in.
    const toWorld = (v) => [c * v[0] - s * v[2], v[1], s * v[0] + c * v[2]];
    transformViewInstances(
      out, itemOut, [pose.x, pose.y, pose.z],
      toWorld(camRight), toWorld(camUp), toWorld(camForward),
    );
  }
  return new Float32Array(out);
}

function createGroundMesh(gl, program) {
  const positive = [];
  const rings = [
    { cells: 14, step: 1.5 },
    { cells: 10, step: 4.5 },
    { cells: 12, step: 12 },
    { cells: 14, step: 28 },
  ];
  let distance = 0;
  for (const ring of rings) {
    for (let i = 0; i < ring.cells; i++) {
      distance += ring.step;
      positive.push(distance);
    }
  }
  const coords = [];
  for (let i = positive.length - 1; i >= 0; i--) coords.push(-positive[i]);
  coords.push(0);
  for (const value of positive) coords.push(value);

  const n = coords.length;
  const vertices = new Float32Array(n * n * 2);
  for (let iz = 0; iz < n; iz++) {
    for (let ix = 0; ix < n; ix++) {
      const o = (iz * n + ix) * 2;
      vertices[o] = coords[ix];
      vertices[o + 1] = coords[iz];
    }
  }
  const indices = new Uint16Array((n - 1) * (n - 1) * 6);
  let k = 0;
  for (let iz = 0; iz < n - 1; iz++) {
    for (let ix = 0; ix < n - 1; ix++) {
      const a = iz * n + ix;
      const b = a + 1;
      const c = a + n;
      const d = c + 1;
      indices[k++] = a; indices[k++] = c; indices[k++] = b;
      indices[k++] = b; indices[k++] = c; indices[k++] = d;
    }
  }

  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const vbo = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
  gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
  const aOffset = gl.getAttribLocation(program, 'aOffset');
  gl.enableVertexAttribArray(aOffset);
  gl.vertexAttribPointer(aOffset, 2, gl.FLOAT, false, 0, 0);
  const ibo = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
  gl.bindVertexArray(null);

  return { vao, indexCount: indices.length };
}

// Camera-centred water table: finer rings near the walker for smooth banks,
// coarser rings far out where haze swallows the surface.
function createWaterMesh(gl, program) {
  const positive = [];
  const rings = [
    { cells: 12, step: 1.2 },
    { cells: 10, step: 3.2 },
    { cells: 12, step: 8.5 },
    { cells: 8, step: 25 },
    { cells: 6, step: 42 },
  ];
  let distance = 0;
  for (const ring of rings) {
    for (let i = 0; i < ring.cells; i++) {
      distance += ring.step;
      positive.push(distance);
    }
  }
  const coords = [];
  for (let i = positive.length - 1; i >= 0; i--) coords.push(-positive[i]);
  coords.push(0);
  for (const value of positive) coords.push(value);

  const n = coords.length;
  const vertices = new Float32Array(n * n * 2);
  for (let iz = 0; iz < n; iz++) {
    for (let ix = 0; ix < n; ix++) {
      const o = (iz * n + ix) * 2;
      vertices[o] = coords[ix];
      vertices[o + 1] = coords[iz];
    }
  }
  const indices = new Uint16Array((n - 1) * (n - 1) * 6);
  let k = 0;
  for (let iz = 0; iz < n - 1; iz++) {
    for (let ix = 0; ix < n - 1; ix++) {
      const a = iz * n + ix;
      const b = a + 1;
      const c = a + n;
      const d = c + 1;
      indices[k++] = a; indices[k++] = c; indices[k++] = b;
      indices[k++] = b; indices[k++] = c; indices[k++] = d;
    }
  }

  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const vbo = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
  gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
  const aOffset = gl.getAttribLocation(program, 'aOffset');
  gl.enableVertexAttribArray(aOffset);
  gl.vertexAttribPointer(aOffset, 2, gl.FLOAT, false, 0, 0);
  const ibo = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
  gl.bindVertexArray(null);

  return { vao, indexCount: indices.length };
}

function createPostColorTarget(gl, width, height, depth) {
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  const fbo = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);

  let depthBuffer = null;
  if (depth) {
    depthBuffer = gl.createRenderbuffer();
    gl.bindRenderbuffer(gl.RENDERBUFFER, depthBuffer);
    gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, width, height);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, depthBuffer);
  }
  const complete = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.bindRenderbuffer(gl.RENDERBUFFER, null);
  if (!complete) {
    gl.deleteFramebuffer(fbo);
    gl.deleteTexture(texture);
    if (depthBuffer) gl.deleteRenderbuffer(depthBuffer);
    return null;
  }
  return { fbo, texture, depthBuffer, width, height };
}

function disposePostTargets(renderer) {
  const { gl } = renderer;
  for (const key of ['sceneTarget', 'lightTarget']) {
    const target = renderer[key];
    if (!target) continue;
    gl.deleteFramebuffer(target.fbo);
    gl.deleteTexture(target.texture);
    if (target.depthBuffer) gl.deleteRenderbuffer(target.depthBuffer);
    renderer[key] = null;
  }
}

function ensurePostTargets(renderer, width, height) {
  if (!renderer.postEnabled) return false;
  const lightWidth = Math.max(1, Math.round(width * 0.25));
  const lightHeight = Math.max(1, Math.round(height * 0.25));
  const scene = renderer.sceneTarget;
  const light = renderer.lightTarget;
  if (
    scene && scene.width === width && scene.height === height &&
    light && light.width === lightWidth && light.height === lightHeight
  ) return true;

  disposePostTargets(renderer);
  const { gl } = renderer;
  renderer.sceneTarget = createPostColorTarget(gl, width, height, true);
  renderer.lightTarget = createPostColorTarget(gl, lightWidth, lightHeight, false);
  if (!renderer.sceneTarget || !renderer.lightTarget) {
    disposePostTargets(renderer);
    renderer.postEnabled = false;
    console.warn('Flat: lighting post-process unavailable; drawing directly.');
    return false;
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.bindTexture(gl.TEXTURE_2D, null);
  return true;
}

function createRenderer() {
  const gl = canvas.getContext('webgl2', {
    alpha: false,
    antialias: false,
    depth: true,
    stencil: false,
    powerPreference: 'high-performance',
    preserveDrawingBuffer: false,
  });
  if (!gl) throw new Error('WebGL 2 is not available.');

  const waterTerrainUniforms = [
    'uWaterOffset', 'uWaterPhase', 'uStarterPond', 'uWaterLevel', 'uWaterDepth',
  ];

  const skyProgram = createProgram(gl, SKY_VERTEX_SHADER, SKY_FRAGMENT_SHADER);
  const groundProgram = createProgram(gl, GROUND_VERTEX_SHADER, GROUND_FRAGMENT_SHADER);
  const grassProgram = createProgram(gl, GRASS_VERTEX_SHADER, GRASS_FRAGMENT_SHADER);
  const waterProgram = createProgram(gl, WATER_VERTEX_SHADER, WATER_FRAGMENT_SHADER);
  const vegProgram = createProgram(gl, VEG_VERTEX_SHADER, VEG_FRAGMENT_SHADER);
  const treeProgram = createProgram(gl, TREE_VERTEX_SHADER, TREE_FRAGMENT_SHADER);
  const bodyProgram = createProgram(gl, BODY_VERTEX_SHADER, BODY_FRAGMENT_SHADER);
  const lightProgram = createProgram(gl, POST_VERTEX_SHADER, LIGHT_FRAGMENT_SHADER);
  const postProgram = createProgram(gl, POST_VERTEX_SHADER, POST_FRAGMENT_SHADER);

  const skyUniforms = getUniforms(gl, skyProgram, [
    'uCamRight', 'uCamUp', 'uCamForward', 'uSunDir', 'uMoonDir', 'uSunHorizon',
    'uZenithCol', 'uHorizonCol', 'uGlowTint', 'uSunDiscCol', 'uMoonCol',
    'uSunVis', 'uMoonVis', 'uStarAlpha', 'uTwilight', 'uTime', 'uTanHalfFov', 'uAspect',
  ]);
  const groundUniforms = getUniforms(gl, groundProgram, [
    'uViewProj', 'uCamPos', 'uLightDir', 'uFlatLight', 'uSunHorizon',
    'uHorizonCol', 'uGlowTint', 'uGround', 'uTile', 'uLodBias', 'uFogDensity', 'uFogPower',
    'uGrassMacroOffset', 'uGrassMidOffset', 'uTime', ...waterTerrainUniforms,
  ]);
  const grassUniforms = getUniforms(gl, grassProgram, [
    'uViewProj', 'uCamPos', 'uSunHorizon', 'uTime', 'uPeriod',
    'uFadeStart', 'uFadeEnd', 'uWind', 'uWindDir',
    'uFogDensity', 'uFogPower', 'uHorizonCol', 'uGlowTint', 'uSceneLight',
    'uLightDir', 'uKeyColor', ...waterTerrainUniforms,
  ]);
  const waterUniforms = getUniforms(gl, waterProgram, [
    'uViewProj', 'uCamPos', 'uTime', 'uWind', 'uFadeStart', 'uFadeEnd',
    'uFogDensity', 'uFogPower', 'uHorizonCol', 'uGlowTint', 'uSunHorizon',
    'uLightDir', 'uKeyColor', 'uAmbientColor', 'uSceneLight', 'uZenithCol', 'uRipple',
    ...waterTerrainUniforms,
  ]);
  const vegUniforms = getUniforms(gl, vegProgram, [
    'uViewProj', 'uCamPos', 'uSunHorizon', 'uTime', 'uWind', 'uWindDir',
    'uFadeStart', 'uFadeEnd', 'uFogDensity', 'uFogPower', 'uHorizonCol', 'uGlowTint',
    'uAtlas', 'uLightDir', 'uKeyColor', 'uAmbientColor',
  ]);
  const treeUniforms = getUniforms(gl, treeProgram, [
    'uViewProj', 'uCamPos', 'uLightDir', 'uKeyColor', 'uAmbientColor', 'uSunHorizon',
    'uTime', 'uWind', 'uWindDir', 'uFadeStart', 'uFadeEnd',
    'uFogDensity', 'uFogPower', 'uHorizonCol', 'uGlowTint', 'uFoliageTex',
  ]);
  const bodyUniforms = getUniforms(gl, bodyProgram, [
    'uViewProj', 'uCamPos', 'uLightDir', 'uKeyColor', 'uAmbientColor', 'uBodyGlow',
    'uFogDensity', 'uFogPower', 'uHorizonCol',
  ]);
  const lightUniforms = getUniforms(gl, lightProgram, [
    'uScene', 'uTexel', 'uSunUv', 'uSunAmount', 'uGlowTint', 'uSunDiscCol', 'uAspect',
  ]);
  const postUniforms = getUniforms(gl, postProgram, [
    'uScene', 'uLight', 'uTwilight', 'uTime',
  ]);
  const postVao = gl.createVertexArray();

  // Fullscreen triangle for the sky.
  const skyVao = gl.createVertexArray();
  gl.bindVertexArray(skyVao);
  const skyBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, skyBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(skyProgram, 'aPos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
  gl.bindVertexArray(null);

  const groundMesh = createGroundMesh(gl, groundProgram);
  const waterMesh = createWaterMesh(gl, waterProgram);
  const grassLayers = GRASS_LAYERS.map((layer, index) => ({
    layer,
    mesh: createGrassMesh(gl, layer, worldGrassSeeds[index]),
  }));
  const vegMesh = createVegetationMesh(gl);
  const treeMesh = createTreeMesh(gl);
  const bodyMesh = createBodyMesh(gl);
  const pickupMesh = createBodyMesh(gl);

  const software = isSoftwareRenderer(gl);
  const aniso = software
    ? null
    : (gl.getExtension('EXT_texture_filter_anisotropic') ||
      gl.getExtension('WEBKIT_EXT_texture_filter_anisotropic'));
  const maxAniso = aniso ? (gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT) || 1) : 1;
  const groundTexture = createGroundTexture(gl, aniso);
  const treeFoliageTexture = createSpruceFoliageTexture(gl, aniso);
  const vegetationTexture = createVegetationTexture(gl, aniso);
  // Without anisotropic filtering a negative LOD bias keeps the mid-ground crisp.
  const lodBias = aniso ? 0 : -0.65;

  return {
    gl, skyProgram, groundProgram, grassProgram, waterProgram, vegProgram, treeProgram, bodyProgram,
    lightProgram, postProgram,
    skyUniforms, groundUniforms, grassUniforms, waterUniforms, vegUniforms, treeUniforms, bodyUniforms,
    lightUniforms, postUniforms, postVao,
    skyVao, groundMesh, waterMesh, grassLayers, vegMesh, treeMesh, bodyMesh, pickupMesh,
    groundTexture, treeFoliageTexture, vegetationTexture, lodBias,
    postEnabled: true, sceneTarget: null, lightTarget: null,
    software, aniso, maxAniso,
  };
}

function setWaterTerrainUniforms(gl, uniforms) {
  const offset = worldLayout.waterOffset;
  const phase = worldLayout.waterPhase;
  const pond = worldLayout.starterPond;
  gl.uniform2f(uniforms.uWaterOffset, offset[0], offset[1]);
  gl.uniform3f(uniforms.uWaterPhase, phase[0], phase[1], phase[2]);
  gl.uniform4f(uniforms.uStarterPond, pond[0], pond[1], pond[2], pond[2] > 0.5 ? 1 : 0);
  gl.uniform1f(uniforms.uWaterLevel, WATER_LEVEL);
  gl.uniform1f(uniforms.uWaterDepth, WATER_BASIN_DEPTH);
}

function applyQualityToRenderer() {
  if (!renderer) return;
  const { gl, aniso, groundTexture, treeFoliageTexture, vegetationTexture } = renderer;
  const samples = anisotropySamples(gl, aniso);
  if (aniso) {
    gl.bindTexture(gl.TEXTURE_2D, groundTexture);
    gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, samples);
    gl.bindTexture(gl.TEXTURE_2D, treeFoliageTexture);
    gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, samples);
    gl.bindTexture(gl.TEXTURE_2D, vegetationTexture);
    gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, samples);
  }
  renderer.lodBias = samples > 1 ? 0 : -0.65;
  // Force the forest cells to be gathered again for the new draw distance.
  activeTrees = [];
  activeTreeCellX = NaN;
  activeTreeCellZ = NaN;
  treeInstancesDirty = true;
  activeVegCellX = NaN;
  activeVegCellZ = NaN;
  vegInstancesDirty = true;
}

function applySettings() {
  currentPreset = QUALITY_PRESETS[settings.quality] || QUALITY_PRESETS.auto;
  player.fov = settings.fov;
  applyQualityToRenderer();
  resize();
  updateSettingsUI();
}

function initRenderer() {
  try {
    renderer = createRenderer();
    treeInstancesDirty = true;
    applyQualityToRenderer();
    graphicsNote.hidden = true;
    resize();
  } catch (error) {
    console.error('Flat: renderer failed to start.', error);
    renderer = null;
    graphicsNote.hidden = false;
  }
}

canvas.addEventListener('webglcontextlost', (event) => {
  event.preventDefault();
  contextLost = true;
});

canvas.addEventListener('webglcontextrestored', () => {
  contextLost = false;
  initRenderer();
});

/* --------------------------------------------------------------------------
   State
   -------------------------------------------------------------------------- */

let state = 'title'; // 'title' | 'playing' | 'paused' | 'inventory'
let viewWidth = 1;
let viewHeight = 1;
let compassWidth = 0;

const player = {
  x: 0,
  z: 0,
  yaw: 0,
  pitch: START_PITCH,
  vx: 0,
  vz: 0,
  vy: 0,
  jumpY: 0,
  grounded: true,
  bobPhase: 0,
  bobAmount: 0,
  strideAmount: 0,
  airAmount: 0,
  fov: BASE_FOV,
  health: MAX_HEALTH,
  stamina: MAX_STAMINA,
  staminaDelay: 0,
  exhausted: false,
};

// Ripple source on the water surface, fed by the wading walker each frame.
const waterRipple = { x: 0, z: 0, strength: 0 };

let walked = 0;
let playTime = 0;
let currentCycle = getCycleState(0);
let lastShownClock = '';
let jumpBuffer = 0;
let lastShownDistance = -1;
let lastShownHealth = -1;
let lastShownHealthPct = -1;
let lastShownStamina = -1;
let lastShownStaminaPct = -1;
let lastStaminaState = '';

const keys = new Set();
const touchMove = { x: 0, y: 0 };
const joy = { pointerId: null };
const look = { pointerId: null, type: 'mouse', x: 0, y: 0 };

const JOY_TRAVEL = 32;
const JOY_DEADZONE = 0.15;

let pointerLocked = false;
let lockedAt = 0;
let expectUnlock = false;

/* --------------------------------------------------------------------------
   Compass ribbon
   -------------------------------------------------------------------------- */

const COMPASS_PIXELS_PER_DEGREE = 2.4;
const COMPASS_LABELS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
const COMPASS_CARDINALS = new Set(['N', 'E', 'S', 'W']);

function buildCompass() {
  const fragment = document.createDocumentFragment();
  // Three full turns so the ribbon never runs out at either edge.
  for (let deg = -360; deg <= 720; deg += 15) {
    const normalized = ((deg % 360) + 360) % 360;
    const x = (deg + 360) * COMPASS_PIXELS_PER_DEGREE;

    const tick = document.createElement('i');
    tick.className = 'compass__tick' + (deg % 45 === 0 ? ' compass__tick--major' : '');
    tick.style.left = `${x}px`;
    fragment.appendChild(tick);

    if (deg % 45 === 0) {
      const text = COMPASS_LABELS[normalized / 45];
      const label = document.createElement('span');
      label.className = 'compass__label' + (COMPASS_CARDINALS.has(text) ? ' compass__label--cardinal' : '');
      label.textContent = text;
      label.style.left = `${x}px`;
      fragment.appendChild(label);
    }
  }
  compassTrack.appendChild(fragment);
}

let lastUserHeading = NaN;

function updateCompass(force = false) {
  if (!compassWidth) return;
  let heading = ((player.yaw * 180) / Math.PI) % 360;
  if (heading < 0) heading += 360;

  if (!force && Math.abs(heading - lastUserHeading) < 0.01) return;
  lastUserHeading = heading;
  const x = compassWidth / 2 - (heading + 360) * COMPASS_PIXELS_PER_DEGREE;
  compassTrack.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
}

/* --------------------------------------------------------------------------
   Mini map — a baked top-down chart of the whole 35 x 35 km island plus a
   live marker for the walker's position and heading. North is up, matching
   the compass ribbon, and the map refreshes when a new world seed changes the
   inland lakes and forest tint.
   -------------------------------------------------------------------------- */

const MINIMAP_SIZE = 448;
const MINIMAP_TAU = Math.PI * 2;
const minimapTerrain = document.createElement('canvas');
minimapTerrain.width = MINIMAP_SIZE;
minimapTerrain.height = MINIMAP_SIZE;
const minimapCtx = minimapCanvas ? minimapCanvas.getContext('2d') : null;
let minimapReady = false;
let minimapLastX = NaN;
let minimapLastZ = NaN;
let minimapLastYaw = NaN;
let minimapLastCoordText = '';
let minimapLastRegionText = '';

function buildMinimapTerrain() {
  if (!minimapCtx) return;
  const size = MINIMAP_SIZE;
  const terrainCtx = minimapTerrain.getContext('2d');
  if (!terrainCtx) return;
  const heights = new Float32Array(size * size);
  const edges = new Float32Array(size * size);
  const cell = WORLD_SIZE / size;
  const half = WORLD_HALF;
  const mixN = (a, b, t) => a + (b - a) * t;

  // Pass 1: sample the same height field the 3D island is built from.
  let idx = 0;
  for (let py = 0; py < size; py++) {
    const z = -half + (py + 0.5) * cell;
    for (let px = 0; px < size; px++, idx++) {
      const x = -half + (px + 0.5) * cell;
      edges[idx] = coastEdge(x, z);
      heights[idx] = terrainHeight(x, z);
    }
  }

  // Pass 2: paint sea, shelf, beaches, meadow, spruce woods, highlands and
  // lakes, with hill shading taken from neighbouring height samples.
  const image = terrainCtx.createImageData(size, size);
  const data = image.data;
  idx = 0;
  for (let py = 0; py < size; py++) {
    const z = -half + (py + 0.5) * cell;
    for (let px = 0; px < size; px++, idx++) {
      const x = -half + (px + 0.5) * cell;
      const h = heights[idx];
      const edge = edges[idx];
      let r;
      let g;
      let b;

      if (h <= WATER_LEVEL + 0.015) {
        const depth = Math.max(0, WATER_LEVEL - h);
        const shelf = 1 - smoothstepRange(0, 3.4, depth);
        if (edge > 0) {
          // Inland ponds and lake channels in the same teal family as the sea.
          r = 40 + 28 * shelf;
          g = 100 + 34 * shelf;
          b = 108 + 28 * shelf;
        } else {
          // Open sea deepening from a pale turquoise shelf to deep navy-teal.
          const mid = 1 - smoothstepRange(3, 14, depth);
          r = 12 + 16 * mid + 46 * shelf;
          g = 39 + 31 * mid + 44 * shelf;
          b = 51 + 30 * mid + 28 * shelf;
        }
      } else {
        const hn = clamp((h - 0.05) / 36, 0, 1);
        // Low meadow green warming into olive upland and pale rocky tops.
        let lr = 112;
        let lg = 139;
        let lb = 86;
        const upland = smoothstepRange(0.12, 0.72, hn);
        lr = mixN(lr, 137, upland);
        lg = mixN(lg, 139, upland);
        lb = mixN(lb, 96, upland);
        const peak = smoothstepRange(0.62, 0.98, hn);
        lr = mixN(lr, 163, peak);
        lg = mixN(lg, 155, peak);
        lb = mixN(lb, 125, peak);

        // Spruce groves, kept off the shoreline.
        const forest = smoothstepRange(0.4, 0.63, sampleForestField(x, z))
          * smoothstepRange(0.08, 0.3, edge);
        lr = mixN(lr, 57, forest * 0.52);
        lg = mixN(lg, 96, forest * 0.52);
        lb = mixN(lb, 76, forest * 0.52);

        // Hill shading: light from the north-west lifts seaward slopes.
        const hl = heights[py * size + Math.max(0, px - 1)];
        const hr = heights[py * size + Math.min(size - 1, px + 1)];
        const hu = heights[Math.max(0, py - 1) * size + px];
        const hd = heights[Math.min(size - 1, py + 1) * size + px];
        const slopeX = (hr - hl) / (2 * cell);
        const slopeZ = (hd - hu) / (2 * cell);
        const relief = clamp(0.98 + (slopeX + slopeZ) * 5.2, 0.74, 1.22);
        const mottle = 0.96 + 0.08 * valueNoise(x * 0.0009 + 31.7, z * 0.0009 - 12.4);
        const shade = relief * mottle;

        // Sandy beach band tracing the natural coastline.
        const sand = (1 - smoothstepRange(0.002, 0.012, edge)) * (1 - smoothstepRange(0.9, 1.15, hn));
        lr = mixN(lr, 208, sand * 0.86);
        lg = mixN(lg, 193, sand * 0.86);
        lb = mixN(lb, 146, sand * 0.86);

        r = lr * shade;
        g = lg * shade;
        b = lb * shade;
      }

      const o = idx * 4;
      data[o] = clamp(r, 0, 255);
      data[o + 1] = clamp(g, 0, 255);
      data[o + 2] = clamp(b, 0, 255);
      data[o + 3] = 255;
    }
  }
  terrainCtx.putImageData(image, 0, 0);

  // Faint 5 km divisions (seven cells span the 35 km chart).
  terrainCtx.save();
  terrainCtx.strokeStyle = 'rgba(243, 239, 227, 0.08)';
  terrainCtx.lineWidth = 1;
  for (let i = 1; i < 7; i++) {
    const p = Math.round((i / 7) * size) + 0.5;
    terrainCtx.beginPath();
    terrainCtx.moveTo(p, 0);
    terrainCtx.lineTo(p, size);
    terrainCtx.stroke();
    terrainCtx.beginPath();
    terrainCtx.moveTo(0, p);
    terrainCtx.lineTo(size, p);
    terrainCtx.stroke();
  }
  terrainCtx.strokeStyle = 'rgba(5, 16, 13, 0.36)';
  terrainCtx.lineWidth = Math.max(2, size * 0.014);
  terrainCtx.strokeRect(0, 0, size, size);
  terrainCtx.restore();

  minimapReady = true;
  minimapLastX = NaN;
  minimapLastZ = NaN;
  minimapLastYaw = NaN;
  minimapLastCoordText = '';
  minimapLastRegionText = '';
}

function formatChartCoords(x, z) {
  const km = (value) => (Math.abs(value) / 1000).toFixed(1);
  return `${x >= 0 ? 'E' : 'W'} ${km(x)} · ${z <= 0 ? 'N' : 'S'} ${km(z)}`;
}

function minimapRegionAt(x, z) {
  const edge = coastEdge(x, z);
  if (edge < -0.001) return 'Open sea';
  const height = terrainHeight(x, z);
  if (height < WATER_LEVEL - 0.03) return 'Lake';
  if (edge < 0.022) return 'Shoreline';
  if (highlandHeight(x, z) > 15) return 'Highlands';
  if (sampleForestField(x, z) > 0.54) return 'Sprucewood';
  return 'Meadow';
}

function drawMinimapMarker() {
  const size = MINIMAP_SIZE;
  const u = size / 448;
  const px = (clamp(player.x / WORLD_HALF, -1, 1) + 1) * 0.5 * size;
  const py = (clamp(player.z / WORLD_HALF, -1, 1) + 1) * 0.5 * size;

  minimapCtx.clearRect(0, 0, size, size);
  minimapCtx.drawImage(minimapTerrain, 0, 0);

  // Faint ring marking the spawning clearing at the chart's centre.
  minimapCtx.beginPath();
  minimapCtx.arc(size * 0.5, size * 0.5, 5.5 * u, 0, MINIMAP_TAU);
  minimapCtx.strokeStyle = 'rgba(243, 239, 227, 0.5)';
  minimapCtx.lineWidth = 2 * u;
  minimapCtx.stroke();

  minimapCtx.save();
  minimapCtx.translate(px, py);
  minimapCtx.rotate(player.yaw);

  // Soft golden view cone spreading ahead of the walker.
  const coneRadius = 92 * u;
  const cone = minimapCtx.createRadialGradient(0, 0, 3 * u, 0, 0, coneRadius);
  cone.addColorStop(0, 'rgba(255, 207, 92, 0.5)');
  cone.addColorStop(0.5, 'rgba(255, 207, 92, 0.18)');
  cone.addColorStop(1, 'rgba(255, 207, 92, 0)');
  minimapCtx.fillStyle = cone;
  minimapCtx.beginPath();
  minimapCtx.moveTo(0, 0);
  minimapCtx.arc(0, 0, coneRadius, -Math.PI / 2 - 0.58, -Math.PI / 2 + 0.58);
  minimapCtx.closePath();
  minimapCtx.fill();

  // Halo and pointed heading marker.
  minimapCtx.beginPath();
  minimapCtx.arc(0, 0, 29 * u, 0, MINIMAP_TAU);
  minimapCtx.strokeStyle = 'rgba(255, 207, 92, 0.42)';
  minimapCtx.lineWidth = 3 * u;
  minimapCtx.stroke();

  minimapCtx.beginPath();
  minimapCtx.moveTo(0, -28 * u);
  minimapCtx.lineTo(19 * u, 18 * u);
  minimapCtx.lineTo(0, 10 * u);
  minimapCtx.lineTo(-19 * u, 18 * u);
  minimapCtx.closePath();
  minimapCtx.fillStyle = '#ffcf5c';
  minimapCtx.strokeStyle = 'rgba(5, 16, 13, 0.92)';
  minimapCtx.lineWidth = 6 * u;
  minimapCtx.lineJoin = 'round';
  minimapCtx.stroke();
  minimapCtx.fill();

  minimapCtx.beginPath();
  minimapCtx.arc(0, 2 * u, 4.4 * u, 0, MINIMAP_TAU);
  minimapCtx.fillStyle = '#fff6d8';
  minimapCtx.fill();
  minimapCtx.restore();
}

function updateMinimap(force = false) {
  if (!minimapCtx) return;
  const coordText = formatChartCoords(player.x, player.z);
  if (force || coordText !== minimapLastCoordText) {
    minimapLastCoordText = coordText;
    if (minimapCoords) minimapCoords.textContent = coordText;
  }
  const regionText = minimapRegionAt(player.x, player.z);
  if (force || regionText !== minimapLastRegionText) {
    minimapLastRegionText = regionText;
    if (minimapRegion) minimapRegion.textContent = regionText;
  }
  if (!minimapReady) return;

  const moved = Math.abs(player.x - minimapLastX) + Math.abs(player.z - minimapLastZ);
  let turn = Math.abs(player.yaw - minimapLastYaw);
  if (turn > Math.PI) turn = MINIMAP_TAU - turn;
  if (!force && moved < 0.4 && turn < 0.0015) return;

  minimapLastX = player.x;
  minimapLastZ = player.z;
  minimapLastYaw = player.yaw;
  drawMinimapMarker();
}

/* --------------------------------------------------------------------------
   Formatting
   -------------------------------------------------------------------------- */

const distanceFormatter = new Intl.NumberFormat('en-US');

function formatDistance(meters) {
  return distanceFormatter.format(Math.floor(meters));
}

function formatClock(seconds) {
  const total = Math.max(0, Math.floor(seconds));
  const minutes = Math.floor(total / 60);
  return `${minutes}:${String(total % 60).padStart(2, '0')}`;
}

function formatHour(hours) {
  const wrapped = ((hours % 24) + 24) % 24;
  const h = Math.floor(wrapped);
  const m = Math.floor((wrapped - h) * 60);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function phaseName(hours) {
  if (hours >= 5 && hours < 7) return 'Dawn';
  if (hours >= 7 && hours < 11) return 'Morning';
  if (hours >= 11 && hours < 14) return 'Midday';
  if (hours >= 14 && hours < 17.5) return 'Afternoon';
  if (hours >= 17.5 && hours < 19.5) return 'Dusk';
  if (hours >= 19.5 && hours < 22) return 'Evening';
  return 'Night';
}

/* --------------------------------------------------------------------------
   HUD / overlays
   -------------------------------------------------------------------------- */

function setHudVisible(visible) {
  hud.classList.toggle('is-on', visible);
  hud.setAttribute('aria-hidden', visible ? 'false' : 'true');
}

function syncTouchControls() {
  const show = isTouchMode && state === 'playing';
  touchControls.hidden = !show;
  if (!show) resetJoystick();
}

function updateHud(force = false) {
  const shown = Math.floor(walked);
  if (force || shown !== lastShownDistance) {
    lastShownDistance = shown;
    hudDistance.textContent = formatDistance(walked);
  }
  const clock = formatHour(currentCycle.hours);
  if (force || clock !== lastShownClock) {
    lastShownClock = clock;
    hudTime.textContent = clock;
    hudPhase.textContent = phaseName(currentCycle.hours);
  }

  // ---- Health & stamina bars ----
  const healthShown = Math.round(player.health);
  const healthPct = Math.round(clamp(player.health / MAX_HEALTH, 0, 1) * 1000) / 10;
  if (force || healthShown !== lastShownHealth || healthPct !== lastShownHealthPct) {
    lastShownHealth = healthShown;
    lastShownHealthPct = healthPct;
    healthValue.textContent = String(healthShown);
    healthFill.style.width = `${healthPct.toFixed(1)}%`;
    healthBar.setAttribute('aria-valuenow', String(healthShown));
    healthVital.classList.toggle('is-low', healthShown <= MAX_HEALTH * 0.25);
  }
  const staminaShown = Math.round(player.stamina);
  const staminaPct = Math.round(clamp(player.stamina / MAX_STAMINA, 0, 1) * 1000) / 10;
  if (force || staminaShown !== lastShownStamina || staminaPct !== lastShownStaminaPct) {
    lastShownStamina = staminaShown;
    lastShownStaminaPct = staminaPct;
    staminaValue.textContent = String(staminaShown);
    staminaFill.style.width = `${staminaPct.toFixed(1)}%`;
    staminaBar.setAttribute('aria-valuenow', String(staminaShown));
  }
  const staminaState = player.exhausted ? 'is-exhausted' : (staminaShown <= MAX_STAMINA * 0.25 ? 'is-low' : '');
  if (force || staminaState !== lastStaminaState) {
    lastStaminaState = staminaState;
    staminaVital.classList.toggle('is-low', staminaState === 'is-low');
    staminaVital.classList.toggle('is-exhausted', staminaState === 'is-exhausted');
  }
  updateCompass(force);
  updateMinimap(force);
}

function populatePauseScreen() {
  pauseDistance.textContent = `${formatDistance(walked)} m`;
  pauseTime.textContent = formatClock(playTime);
  pauseTod.textContent = `${formatHour(currentCycle.hours)} · ${phaseName(currentCycle.hours)}`;
}

function updateFovSliderFill() {
  const ratio = (settings.fov - FOV_MIN) / (FOV_MAX - FOV_MIN);
  fovInput.style.setProperty('--fill', `${(ratio * 100).toFixed(1)}%`);
}

function updateSettingsUI() {
  fovInput.value = String(settings.fov);
  fovValue.textContent = `${settings.fov}°`;
  updateFovSliderFill();
  fpsSelect.value = String(settings.frameRate);
  qualitySelect.value = settings.quality;
  qualityNote.textContent = currentPreset.note;
  soundSelect.value = settings.sound ? 'on' : 'off';
}

function openSettings(origin) {
  if (settingsOpen) return;
  settingsOrigin = origin;
  settingsOpen = true;
  if (origin === 'title') startScreen.hidden = true;
  else pauseScreen.hidden = true;
  updateSettingsUI();
  settingsScreen.hidden = false;
  settingsBackBtn.focus({ preventScroll: true });
}

function closeSettings() {
  if (!settingsOpen) return;
  settingsOpen = false;
  settingsScreen.hidden = true;
  if (settingsOrigin === 'pause') {
    pauseScreen.hidden = false;
    pauseSettingsBtn.focus({ preventScroll: true });
  } else {
    startScreen.hidden = false;
    menuSettingsBtn.focus({ preventScroll: true });
  }
}

function resetSettings() {
  settings = { ...DEFAULT_SETTINGS };
  applySettings();
  if (settings.sound) unlockAudio();
  syncAudio();
  persistSettings();
}

function showHint() {
  if (isTouchMode) return;
  hudHint.classList.remove('is-visible');
  // Restart the CSS animation from the beginning.
  void hudHint.offsetWidth;
  hudHint.classList.add('is-visible');
}

function blurActiveElement() {
  const active = document.activeElement;
  if (active && typeof active.blur === 'function') active.blur();
}

function syncInventoryUI() {
  const selected = getSelectedItem();
  const selectedStack = getSelectedStack();
  const selectedName = stackDisplayName(selected, selectedStack ? selectedStack.count : 0);
  inventoryEquipped.textContent = selected ? selectedName : 'Empty';
  inventoryEquipped.classList.toggle('is-empty', !selected);
  inventoryCount.textContent = `${countPackedItems()} / ${INVENTORY_SIZE}`;
  const hotbarButtons = inventoryHotbar.children;
  for (let i = 0; i < hotbarButtons.length; i++) {
    const active = i === selectedSlot;
    hotbarButtons[i].classList.toggle('is-selected', active);
    hotbarButtons[i].setAttribute('aria-pressed', active ? 'true' : 'false');
  }
  const stackHint = selected && selected.maxStack > 1 && selectedStack.count > 1
    ? ` (${selectedStack.count}/${selected.maxStack})`
    : '';
  inventoryHint.textContent = selected
    ? `Hotbar slot ${selectedSlot + 1} (${selected.name}${stackHint}): click a pack slot to swap, stack or stow it.`
    : `Hotbar slot ${selectedSlot + 1} is empty: choose a hotbar slot, then click a pack slot to equip it.`;
}

function renderInventory() {
  inventoryGrid.innerHTML = inventoryItems.map((stack, index) => {
    const item = stack ? ITEM_DEFS[stack.id] : null;
    const number = String(index + 1).padStart(2, '0');
    const name = item ? item.name : 'Empty';
    const count = stack ? stack.count : 0;
    const max = item ? stackMax(item.id) : 1;
    const stackable = item && max > 1;
    const countLabel = stackable ? `, ${count} of ${max}` : '';
    const full = stackable && count >= max ? ' is-full' : '';
    return `<button class="inventory__slot${item ? ' is-filled' : ''}${full}" type="button" data-inv-slot="${index}" aria-label="Pack slot ${index + 1}: ${name}${countLabel}" title="${item ? `${item.name}${stackable ? ` × ${count} / ${max}` : ''} — ${item.detail}` : `Empty pack slot ${index + 1}`}">
      <span class="inventory__slot-num" aria-hidden="true">${number}</span>
      ${item ? `<span class="inventory__slot-icon" aria-hidden="true">${item.icon}</span><span class="inventory__slot-name" aria-hidden="true">${item.name}</span>` : ''}
      ${stackable ? `<span class="inventory__slot-count${full ? ' is-full' : ''}" aria-hidden="true">${count}</span>` : ''}
    </button>`;
  }).join('');
  inventoryHotbar.innerHTML = hotbarItems.map((stack, index) => {
    const item = stack ? ITEM_DEFS[stack.id] : null;
    const name = item ? item.name : 'Empty';
    const qty = stack && item && item.maxStack > 1 && stack.count > 1 ? ` ×${stack.count}` : '';
    return `<button class="inventory__hotbar-slot${item ? '' : ' is-empty'}" type="button" data-inv-hotbar="${index}" aria-label="Hotbar slot ${index + 1}: ${name}${qty}" aria-pressed="false" title="${name}${qty} (${index + 1})">
      <span class="inventory__hotbar-key" aria-hidden="true">${index + 1}</span>
      ${item ? `<span class="inventory__hotbar-icon" aria-hidden="true">${item.icon}</span>` : ''}
      ${renderCountBadge('inventory__hotbar-count', stack, item, true)}
    </button>`;
  }).join('');
  syncInventoryUI();
}

function swapInventorySlot(index) {
  if (state !== 'inventory') return;
  const stored = inventoryItems[index];
  const equipped = hotbarItems[selectedSlot];
  if (!stored && !equipped) return;
  if (stored && equipped && stored.id === equipped.id && stackMax(stored.id) > 1) {
    // Combining two stacks of the same item fills the pack slot first and
    // leaves any overflow in the equipped hotbar stack.
    const max = stackMax(stored.id);
    const total = stored.count + equipped.count;
    const packed = Math.min(max, total);
    const carried = total - packed;
    inventoryItems[index] = packed > 0 ? makeStack(stored.id, packed) : null;
    hotbarItems[selectedSlot] = carried > 0 ? makeStack(stored.id, carried) : null;
  } else {
    inventoryItems[index] = equipped;
    hotbarItems[selectedSlot] = stored;
  }
  renderHotbar();
  selectSlot(selectedSlot, true);
  renderInventory();
  const nextSlot = inventoryGrid.querySelector(`[data-inv-slot="${index}"]`);
  if (nextSlot) nextSlot.focus({ preventScroll: true });
}

function openInventory() {
  if (state !== 'playing' || settingsOpen) return;
  state = 'inventory';
  resetInputs();
  releasePointerLock();
  setHudVisible(false);
  syncTouchControls();
  renderInventory();
  inventoryScreen.hidden = false;
  inventoryCloseBtn.focus({ preventScroll: true });
}

function closeInventory() {
  if (state !== 'inventory') return;
  inventoryScreen.hidden = true;
  state = 'playing';
  enterPlayingUI();
}

/* --------------------------------------------------------------------------
   Game state transitions
   -------------------------------------------------------------------------- */

function applyWorldLayout(seed) {
  worldSeed = seed;
  worldLayout = deriveWorldLayout(seed);
  GRASS_FIELD.macroOffset = worldLayout.grassMacroOffset.slice();
  GRASS_FIELD.midOffset = worldLayout.grassMidOffset.slice();
  TREE_FOREST.macroOffset = worldLayout.forestMacroOffset.slice();
  TREE_FOREST.midOffset = worldLayout.forestMidOffset.slice();
  worldGrassSeeds = worldLayout.grassSeeds.slice();

  resetTreeDamage();
  resetVegetation();
  rebuildGrassLayers();
  resetPickups();
  buildMinimapTerrain();
  updateWorldLabels();
}

function resetWalk() {
  cancelStrike();
  resetLoadout();
  resetPickups();
  resetTreeDamage();
  player.x = 0;
  player.z = 0;
  player.yaw = 0;
  player.pitch = START_PITCH;
  player.vx = 0;
  player.vz = 0;
  player.vy = 0;
  player.jumpY = 0;
  player.grounded = true;
  player.bobPhase = 0;
  player.bobAmount = 0;
  player.strideAmount = 0;
  player.airAmount = 0;
  player.fov = settings.fov;
  player.health = MAX_HEALTH;
  player.stamina = MAX_STAMINA;
  player.staminaDelay = 0;
  player.exhausted = false;
  waterRipple.strength = 0;
  audioStepDistance = 0;

  walked = 0;
  playTime = 0;
  currentCycle = getCycleState(0);
  lastShownClock = '';
  jumpBuffer = 0;
  lastShownDistance = -1;
  lastShownHealth = -1;
  lastShownHealthPct = -1;
  lastShownStamina = -1;
  lastShownStaminaPct = -1;
  lastStaminaState = '';
  lastUserHeading = NaN;
  lastChartEdgeToast = -Infinity;
  updateHud(true);
}

// Waking at the clearing after a rough knock keeps the pack, the felled trees
// and everything gathered out in the world; only the walker starts over.
function respawnAtClearing() {
  cancelStrike();
  player.x = 0;
  player.z = 0;
  player.yaw = 0;
  player.pitch = START_PITCH;
  player.vx = 0;
  player.vz = 0;
  player.vy = 0;
  player.jumpY = 0;
  player.grounded = true;
  player.bobPhase = 0;
  player.bobAmount = 0;
  player.strideAmount = 0;
  player.airAmount = 0;
  player.fov = settings.fov;
  player.health = MAX_HEALTH;
  player.stamina = MAX_STAMINA;
  player.staminaDelay = 0;
  player.exhausted = false;
  waterRipple.strength = 0;
  jumpBuffer = 0;
  audioStepDistance = 0;
  lastShownHealth = -1;
  lastShownHealthPct = -1;
  lastShownStamina = -1;
  lastShownStaminaPct = -1;
  lastStaminaState = '';
  lastUserHeading = NaN;
  ensureActivePickups(player.x, player.z);
  syncInteractTarget();
  updateHud(true);
  playRespawn();
}

function requestPointerLock() {
  if (isTouchMode) return;
  if (typeof canvas.requestPointerLock !== 'function') return;
  if (document.pointerLockElement === canvas) return;
  try {
    const result = canvas.requestPointerLock();
    if (result && typeof result.catch === 'function') result.catch(() => {});
  } catch (error) {
    // Pointer lock is optional: drag-to-look still works without it.
  }
}

function releasePointerLock() {
  if (document.pointerLockElement !== canvas) return;
  expectUnlock = true;
  try {
    document.exitPointerLock();
  } catch (error) {
    expectUnlock = false;
  }
}

function enterPlayingUI() {
  unlockAudio();
  setHudVisible(true);
  syncTouchControls();
  // Refresh the pickup prompt immediately instead of waiting for the next
  // simulation frame (the first frame can be slow on software renderers).
  if (state === 'playing') {
    ensureActivePickups(player.x, player.z);
    syncInteractTarget();
  }
  blurActiveElement();
  if (!isTouchMode) requestPointerLock();
}

function startGame() {
  if (state !== 'title' || settingsOpen) return;
  startScreen.hidden = true;
  pauseScreen.hidden = true;
  state = 'playing';
  enterPlayingUI();
  showHint();
}

function createNewWorld() {
  if (state !== 'title' || settingsOpen) return;
  let seed;
  do {
    seed = Math.floor(100000 + Math.random() * 900000);
  } while (seed === worldSeed);
  applyWorldLayout(seed);
  persistWorld();
  resetWalk();
  startScreen.hidden = true;
  pauseScreen.hidden = true;
  state = 'playing';
  enterPlayingUI();
  showHint();
}

function returnToMenu() {
  if (state !== 'paused' || settingsOpen) return;
  state = 'title';
  resetInputs();
  releasePointerLock();
  pauseScreen.hidden = true;
  startScreen.hidden = false;
  setHudVisible(false);
  syncTouchControls();
  playBtn.focus({ preventScroll: true });
}

function resumeGame() {
  if (state !== 'paused' || settingsOpen) return;
  pauseScreen.hidden = true;
  state = 'playing';
  enterPlayingUI();
}

function pauseGame() {
  if (state !== 'playing' || settingsOpen) return;
  state = 'paused';
  resetInputs();
  releasePointerLock();
  setHudVisible(false);
  syncTouchControls();
  populatePauseScreen();
  pauseScreen.hidden = false;
  resumeBtn.focus({ preventScroll: true });
}

function restartWalk() {
  if (state !== 'paused' || settingsOpen) return;
  resetWalk();
  pauseScreen.hidden = true;
  state = 'playing';
  enterPlayingUI();
  showHint();
}

/* --------------------------------------------------------------------------
   Input
   -------------------------------------------------------------------------- */

function resetJoystick() {
  joy.pointerId = null;
  touchMove.x = 0;
  touchMove.y = 0;
  joystickKnob.style.transform = 'translate3d(0, 0, 0)';
}

function resetInputs() {
  keys.clear();
  jumpBuffer = 0;
  look.pointerId = null;
  resetJoystick();
  jumpBtn.classList.remove('is-pressed');
  interactBtn.classList.remove('is-pressed');
  cancelStrike();
}

function updateJoystickFromEvent(event) {
  const rect = joystick.getBoundingClientRect();
  const scale = rect.width / 136 || 1;
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  let dx = (event.clientX - centerX) / scale;
  let dy = (event.clientY - centerY) / scale;
  const distance = Math.hypot(dx, dy);
  if (distance > JOY_TRAVEL) {
    dx = (dx / distance) * JOY_TRAVEL;
    dy = (dy / distance) * JOY_TRAVEL;
  }

  joystickKnob.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;

  let nx = dx / JOY_TRAVEL;
  let ny = dy / JOY_TRAVEL;
  const magnitude = Math.hypot(nx, ny);
  if (magnitude <= JOY_DEADZONE) {
    touchMove.x = 0;
    touchMove.y = 0;
    return;
  }

  // Rescale past the deadzone so movement starts smoothly from zero.
  const strength = Math.min(1, (magnitude - JOY_DEADZONE) / (1 - JOY_DEADZONE)) / magnitude;
  nx *= strength;
  ny *= strength;
  touchMove.x = nx;
  touchMove.y = -ny; // screen-down is joystick-down; forward is positive
}

function endJoystick(event) {
  if (event.pointerId !== joy.pointerId) return;
  resetJoystick();
}

joystick.addEventListener('pointerdown', (event) => {
  if (state !== 'playing' || joy.pointerId !== null) return;
  event.preventDefault();
  event.stopPropagation();
  joy.pointerId = event.pointerId;
  try { joystick.setPointerCapture(event.pointerId); } catch (error) { /* no capture: still usable */ }
  updateJoystickFromEvent(event);
});

joystick.addEventListener('pointermove', (event) => {
  if (event.pointerId !== joy.pointerId) return;
  event.preventDefault();
  updateJoystickFromEvent(event);
});

joystick.addEventListener('pointerup', endJoystick);
joystick.addEventListener('pointercancel', endJoystick);
joystick.addEventListener('lostpointercapture', endJoystick);

function pressJump() {
  if (state !== 'playing') return;
  jumpBuffer = JUMP_BUFFER_TIME;
  jumpBtn.classList.add('is-pressed');
}

function releaseJump() {
  jumpBtn.classList.remove('is-pressed');
}

jumpBtn.addEventListener('pointerdown', (event) => {
  if (state !== 'playing') return;
  event.preventDefault();
  event.stopPropagation();
  pressJump();
});
jumpBtn.addEventListener('pointerup', releaseJump);
jumpBtn.addEventListener('pointercancel', releaseJump);
jumpBtn.addEventListener('pointerleave', releaseJump);

function pressPunch() {
  if (state !== 'playing') return;
  triggerStrike();
  punchBtn.classList.add('is-pressed');
}

function releasePunch() {
  punchBtn.classList.remove('is-pressed');
}

punchBtn.addEventListener('pointerdown', (event) => {
  if (state !== 'playing') return;
  event.preventDefault();
  event.stopPropagation();
  pressPunch();
});
punchBtn.addEventListener('pointerup', releasePunch);
punchBtn.addEventListener('pointercancel', releasePunch);
punchBtn.addEventListener('pointerleave', releasePunch);

function pressInteract() {
  if (state !== 'playing') return;
  interactBtn.classList.add('is-pressed');
  tryInteract();
}

function releaseInteract() {
  interactBtn.classList.remove('is-pressed');
}

interactBtn.addEventListener('pointerdown', (event) => {
  if (state !== 'playing') return;
  event.preventDefault();
  event.stopPropagation();
  pressInteract();
});
interactBtn.addEventListener('pointerup', releaseInteract);
interactBtn.addEventListener('pointercancel', releaseInteract);
interactBtn.addEventListener('pointerleave', releaseInteract);

interactPrompt.addEventListener('pointerdown', (event) => {
  if (state !== 'playing') return;
  event.preventDefault();
  event.stopPropagation();
  tryInteract();
});
interactPrompt.addEventListener('click', (event) => event.stopPropagation());

// Look controls: touch drag, mouse drag fallback, and captured-mouse look.
// While the mouse is captured, the left button throws a punch / swings instead.
canvas.addEventListener('pointerdown', (event) => {
  if (state !== 'playing') return;
  if (event.pointerType === 'mouse') {
    if (pointerLocked) {
      if (event.button === 0 && !event.ctrlKey && !event.metaKey && !event.altKey) {
        event.preventDefault();
        triggerStrike();
      }
      return;
    }
    if (event.button !== 0) return;
  }
  if (look.pointerId !== null) return;

  look.pointerId = event.pointerId;
  look.type = event.pointerType || 'mouse';
  look.x = event.clientX;
  look.y = event.clientY;
  try { canvas.setPointerCapture(event.pointerId); } catch (error) { /* ignore */ }
  event.preventDefault();
});

canvas.addEventListener('pointermove', (event) => {
  if (state !== 'playing' || event.pointerId !== look.pointerId) return;
  const dx = event.clientX - look.x;
  const dy = event.clientY - look.y;
  look.x = event.clientX;
  look.y = event.clientY;

  const sensitivity = look.type === 'touch' ? TOUCH_SENSITIVITY : DRAG_SENSITIVITY;
  player.yaw += dx * sensitivity;
  player.pitch = clamp(player.pitch - dy * sensitivity, -PITCH_LIMIT, PITCH_LIMIT);
  event.preventDefault();
});

function endLook(event) {
  if (event.pointerId === look.pointerId) look.pointerId = null;
}

canvas.addEventListener('pointerup', endLook);
canvas.addEventListener('pointercancel', endLook);
canvas.addEventListener('lostpointercapture', endLook);
canvas.addEventListener('contextmenu', (event) => event.preventDefault());

document.addEventListener('pointerlockchange', () => {
  const locked = document.pointerLockElement === canvas;
  if (locked) {
    // If the walk was paused before the lock request resolved, hand the mouse back.
    if (state !== 'playing') {
      expectUnlock = true;
      try { document.exitPointerLock(); } catch (error) { expectUnlock = false; }
      return;
    }
    pointerLocked = true;
    lockedAt = performance.now();
    expectUnlock = false;
    return;
  }

  const wasLocked = pointerLocked;
  pointerLocked = false;
  if (wasLocked && state === 'playing' && !expectUnlock && !isTouchMode) pauseGame();
  expectUnlock = false;
});

document.addEventListener('pointerlockerror', () => {
  pointerLocked = false;
});

document.addEventListener('mousemove', (event) => {
  if (state !== 'playing' || !pointerLocked) return;
  // Browsers can report a bogus jump right as the pointer gets captured.
  if (performance.now() - lockedAt < 60) return;

  const dx = event.movementX || 0;
  const dy = event.movementY || 0;
  if (!dx && !dy) return;

  player.yaw += dx * MOUSE_SENSITIVITY;
  player.pitch = clamp(player.pitch - dy * MOUSE_SENSITIVITY, -PITCH_LIMIT, PITCH_LIMIT);
});

window.addEventListener('keydown', (event) => {
  if (event.code === 'Escape' && settingsOpen) {
    event.preventDefault();
    closeSettings();
    return;
  }

  if (state === 'inventory') {
    if ((event.code === 'Escape' || event.code === 'KeyI') && !event.repeat) {
      event.preventDefault();
      closeInventory();
      return;
    }
    const packDigit = /^(?:Digit|Numpad)([1-9])$/.exec(event.code);
    if (packDigit && !event.repeat && Number(packDigit[1]) <= HOTBAR_SIZE) {
      event.preventDefault();
      selectSlot(Number(packDigit[1]) - 1);
    }
    return;
  }

  if (
    event.code === 'KeyI' &&
    state === 'playing' &&
    !settingsOpen &&
    !event.repeat &&
    !event.ctrlKey && !event.metaKey && !event.altKey
  ) {
    event.preventDefault();
    openInventory();
    return;
  }

  if (event.code === 'Enter' || event.code === 'NumpadEnter') {
    if (settingsOpen) return;
    if (state === 'title' || state === 'paused') {
      const onButton = event.target instanceof Element && event.target.closest('button');
      if (onButton) return; // let the focused button activate natively
      event.preventDefault();
      if (state === 'title') startGame();
      else resumeGame();
    }
    return;
  }

  if (state !== 'playing') return;
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  if (event.code === 'Space' || event.code.startsWith('Arrow')) event.preventDefault();
  if (event.repeat) return;

  if (event.code === 'Escape') {
    // Some browsers deliver Esc to the page, others only release pointer lock.
    // Handling both paths makes pausing reliable everywhere.
    pauseGame();
    return;
  }

  const digit = /^(?:Digit|Numpad)([1-9])$/.exec(event.code);
  if (digit && Number(digit[1]) <= HOTBAR_SIZE) {
    selectSlot(Number(digit[1]) - 1);
    return;
  }

  if (event.code === 'KeyF') {
    triggerStrike();
    return;
  }

  if (event.code === 'KeyE') {
    tryInteract();
    return;
  }

  keys.add(event.code);
  if (event.code === 'Space') jumpBuffer = JUMP_BUFFER_TIME;
});

window.addEventListener('keyup', (event) => {
  keys.delete(event.code);
});

window.addEventListener('blur', () => {
  keys.clear();
  if (state === 'playing' && !isTouchMode) pauseGame();
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden && state === 'playing') pauseGame();
  syncAudio();
});

playBtn.addEventListener('click', startGame);
newWorldBtn.addEventListener('click', createNewWorld);
menuSettingsBtn.addEventListener('click', () => openSettings('title'));
pauseSettingsBtn.addEventListener('click', () => openSettings('pause'));
menuBtn.addEventListener('click', returnToMenu);
resumeBtn.addEventListener('click', resumeGame);
restartBtn.addEventListener('click', restartWalk);
settingsBackBtn.addEventListener('click', closeSettings);
settingsResetBtn.addEventListener('click', resetSettings);
pauseBtn.addEventListener('click', (event) => {
  event.stopPropagation();
  pauseGame();
});
inventoryBtn.addEventListener('click', (event) => {
  event.stopPropagation();
  openInventory();
});
inventoryCloseBtn.addEventListener('click', closeInventory);

inventoryGrid.addEventListener('click', (event) => {
  const slot = event.target instanceof Element ? event.target.closest('[data-inv-slot]') : null;
  if (!slot) return;
  event.stopPropagation();
  swapInventorySlot(Number(slot.dataset.invSlot));
});

inventoryHotbar.addEventListener('click', (event) => {
  const slot = event.target instanceof Element ? event.target.closest('[data-inv-hotbar]') : null;
  if (!slot) return;
  event.stopPropagation();
  selectSlot(Number(slot.dataset.invHotbar));
});

hotbarSlotsEl.addEventListener('click', (event) => {
  const slot = event.target instanceof Element ? event.target.closest('.hotbar__slot') : null;
  if (!slot) return;
  event.stopPropagation();
  if (state !== 'playing') return;
  selectSlot(Number(slot.dataset.slot));
  blurActiveElement();
});

window.addEventListener('wheel', (event) => {
  if (state !== 'playing' || settingsOpen) return;
  const delta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
  if (Math.abs(delta) < 4) return;
  event.preventDefault();
  const now = performance.now();
  if (now - lastHotbarWheel < 90) return;
  lastHotbarWheel = now;
  selectSlot(selectedSlot + (delta > 0 ? 1 : -1));
}, { passive: false });

fovInput.addEventListener('input', () => {
  settings.fov = clamp(Math.round(Number(fovInput.value) || DEFAULT_SETTINGS.fov), FOV_MIN, FOV_MAX);
  player.fov = settings.fov;
  fovValue.textContent = `${settings.fov}°`;
  updateFovSliderFill();
  persistSettings();
});

fpsSelect.addEventListener('change', () => {
  settings.frameRate = Number(fpsSelect.value) || 0;
  persistSettings();
});

qualitySelect.addEventListener('change', () => {
  settings.quality = Object.prototype.hasOwnProperty.call(QUALITY_PRESETS, qualitySelect.value)
    ? qualitySelect.value
    : 'auto';
  applySettings();
  persistSettings();
});

soundSelect.addEventListener('change', () => {
  settings.sound = soundSelect.value === 'on';
  if (settings.sound) unlockAudio();
  syncAudio();
  persistSettings();
});

/* --------------------------------------------------------------------------
   Procedural sound — everything is synthesised with Web Audio: a slow wind
   bed, occasional birdsong by day and owl hoots after dusk, footsteps on
   earth or in water, pickups, tool swings, chopping, timber crashes and
   bandage rustles. No audio files are loaded and failures stay silent.
   -------------------------------------------------------------------------- */

let audio = null;
let audioStepDistance = 0;

function createAudioSystem() {
  if (audio) return audio;
  const AudioCtor = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtor) return null;
  let ctx;
  try {
    ctx = new AudioCtor();
  } catch (error) {
    return null;
  }
  try {
    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    const sfxBus = ctx.createGain();
    sfxBus.gain.value = 0.9;
    sfxBus.connect(master);

    // Three seconds of looping pink-ish noise covers wind, water, footfalls
    // and one-shot bursts at any random playback offset.
    const noise = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 3), ctx.sampleRate);
    const data = noise.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < data.length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99765 * b0 + white * 0.0990460;
      b1 = 0.96300 * b1 + white * 0.2965164;
      b2 = 0.57000 * b2 + white * 1.0526913;
      data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.22;
    }

    // Slow wind bed with drifting filter and gust bands.
    const wind = ctx.createBufferSource();
    wind.buffer = noise;
    wind.loop = true;
    const windFilter = ctx.createBiquadFilter();
    windFilter.type = 'bandpass';
    windFilter.frequency.value = 380;
    windFilter.Q.value = 0.65;
    const windGain = ctx.createGain();
    windGain.gain.value = 0.11;
    wind.connect(windFilter);
    windFilter.connect(windGain);
    windGain.connect(master);
    wind.start(0);
    const windLfo = ctx.createOscillator();
    windLfo.frequency.value = 0.061;
    const windLfoGain = ctx.createGain();
    windLfoGain.gain.value = 140;
    windLfo.connect(windLfoGain);
    windLfoGain.connect(windFilter.frequency);
    windLfo.start();
    const gustLfo = ctx.createOscillator();
    gustLfo.frequency.value = 0.043;
    const gustGain = ctx.createGain();
    gustGain.gain.value = 0.048;
    gustLfo.connect(gustGain);
    gustGain.connect(windGain.gain);
    gustLfo.start();

    // Water lapping fades in while wading and out on dry ground.
    const water = ctx.createBufferSource();
    water.buffer = noise;
    water.loop = true;
    const waterFilter = ctx.createBiquadFilter();
    waterFilter.type = 'bandpass';
    waterFilter.frequency.value = 1050;
    waterFilter.Q.value = 0.5;
    const waterGain = ctx.createGain();
    waterGain.gain.value = 0;
    water.connect(waterFilter);
    waterFilter.connect(waterGain);
    waterGain.connect(master);
    water.start(0);

    audio = {
      ctx,
      master,
      sfxBus,
      waterGain,
      noise,
      masterTarget: 0,
      waterTarget: 0,
      birdTimer: 2.2 + Math.random() * 3.2,
    };
    return audio;
  } catch (error) {
    try { ctx.close(); } catch (closeError) { /* ignore */ }
    return null;
  }
}

// Call from a user gesture (Play, Resume, a pointer press) so the browser
// lets the audio context start.
function unlockAudio() {
  if (!settings.sound) return;
  const system = createAudioSystem();
  if (!system) return;
  if (system.ctx.state === 'suspended') {
    const resumed = system.ctx.resume();
    if (resumed && typeof resumed.catch === 'function') resumed.catch(() => {});
  }
  syncAudio();
}

function syncAudio() {
  if (!audio) return;
  const { ctx, master, waterGain } = audio;
  const now = ctx.currentTime;
  let masterTarget = 0;
  if (settings.sound && !document.hidden) {
    masterTarget = state === 'playing' ? 0.62 : 0.2;
  }
  if (Math.abs(masterTarget - audio.masterTarget) > 0.001) {
    audio.masterTarget = masterTarget;
    master.gain.setTargetAtTime(masterTarget, now, masterTarget === 0 ? 0.05 : 0.18);
  }
  let waterTarget = 0;
  if (settings.sound && state === 'playing' && !document.hidden) {
    const depth = Math.max(0, waterDepthAt(player.x, player.z));
    if (depth > 0.02) waterTarget = clamp(0.03 + depth * 0.055, 0.03, 0.1);
  }
  if (Math.abs(waterTarget - audio.waterTarget) > 0.002) {
    audio.waterTarget = waterTarget;
    waterGain.gain.setTargetAtTime(waterTarget, now, 0.25);
  }
}

function updateAudio(dt) {
  if (!audio) return;
  syncAudio();
  if (state !== 'playing' || !settings.sound || document.hidden) return;
  if (audio.ctx.state !== 'running') return;
  audio.birdTimer -= dt;
  if (audio.birdTimer > 0) return;
  const hours = currentCycle.hours;
  if (hours >= 5.2 && hours < 20.4) {
    playChirp();
    audio.birdTimer = 2.8 + Math.random() * 6.5;
  } else {
    if (Math.random() < 0.6) playHoot();
    audio.birdTimer = 8 + Math.random() * 13;
  }
}

function audioNoiseBurst({
  duration = 0.15, type = 'bandpass', f0 = 800, f1 = 300,
  peak = 0.08, q = 1, attack = 0.01, delay = 0, rate = 1,
}) {
  if (!audio || !settings.sound) return;
  const ctx = audio.ctx;
  const start = ctx.currentTime + delay;
  const src = ctx.createBufferSource();
  src.buffer = audio.noise;
  src.loop = true;
  src.playbackRate.value = rate;
  const filter = ctx.createBiquadFilter();
  filter.type = type;
  filter.Q.value = q;
  filter.frequency.setValueAtTime(Math.max(20, f0), start);
  filter.frequency.exponentialRampToValueAtTime(Math.max(20, f1), start + duration);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), start + Math.min(attack, duration * 0.4));
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  src.connect(filter);
  filter.connect(gain);
  gain.connect(audio.sfxBus);
  src.start(start, Math.random() * 2);
  src.stop(start + duration + 0.04);
}

function audioTone({
  f0, f1 = f0, duration = 0.15, type = 'sine',
  peak = 0.06, attack = 0.008, delay = 0, pan = 0,
}) {
  if (!audio || !settings.sound) return;
  const ctx = audio.ctx;
  const start = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  osc.type = type;
  osc.frequency.setValueAtTime(Math.max(20, f0), start);
  if (f1 !== f0) osc.frequency.exponentialRampToValueAtTime(Math.max(20, f1), start + duration);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), start + Math.min(attack, duration * 0.5));
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain);
  if (pan && typeof ctx.createStereoPanner === 'function') {
    const panner = ctx.createStereoPanner();
    panner.pan.value = clamp(pan, -1, 1);
    gain.connect(panner);
    panner.connect(audio.sfxBus);
  } else {
    gain.connect(audio.sfxBus);
  }
  osc.start(start);
  osc.stop(start + duration + 0.05);
}

function playChirp() {
  if (!audio || !settings.sound) return;
  const notes = 2 + Math.floor(Math.random() * 3);
  const base = 2100 + Math.random() * 1500;
  const pan = Math.random() * 1.6 - 0.8;
  let delay = 0;
  for (let i = 0; i < notes; i++) {
    const f0 = base * (0.9 + Math.random() * 0.2);
    audioTone({
      f0, f1: f0 * (1.15 + Math.random() * 0.25), duration: 0.09 + Math.random() * 0.04,
      type: 'sine', peak: 0.032 + Math.random() * 0.014, attack: 0.02, delay, pan,
    });
    audioTone({
      f0: f0 * 1.01, f1: f0 * 0.92, duration: 0.07, type: 'sine',
      peak: 0.013, attack: 0.02, delay: delay + 0.045, pan,
    });
    delay += 0.11 + Math.random() * 0.09;
  }
}

function playHoot() {
  if (!audio || !settings.sound) return;
  const pan = Math.random() * 1.2 - 0.6;
  audioTone({ f0: 310, f1: 280, duration: 0.38, type: 'sine', peak: 0.05, attack: 0.08, pan });
  audioTone({ f0: 295, f1: 260, duration: 0.5, type: 'sine', peak: 0.045, attack: 0.1, delay: 0.55, pan });
  audioTone({ f0: 620, f1: 560, duration: 0.38, type: 'triangle', peak: 0.008, attack: 0.1, pan });
}

function playFootstep(inWater, intensity = 1) {
  if (!audio || !settings.sound) return;
  const v = clamp(intensity, 0.5, 1.4);
  if (inWater) {
    audioNoiseBurst({ duration: 0.24, type: 'bandpass', f0: 1000 + Math.random() * 400, f1: 360, peak: 0.075 * v, q: 0.7, attack: 0.015 });
    audioNoiseBurst({ duration: 0.12, type: 'highpass', f0: 1500, f1: 900, peak: 0.02 * v, q: 0.5, attack: 0.01, delay: 0.04 });
    audioTone({ f0: 180 + Math.random() * 60, f1: 80, duration: 0.09, type: 'sine', peak: 0.026 * v, attack: 0.01 });
  } else {
    audioNoiseBurst({ duration: 0.085, type: 'lowpass', f0: 520 + Math.random() * 160, f1: 160, peak: 0.058 * v, q: 0.8, attack: 0.008 });
    audioNoiseBurst({ duration: 0.05, type: 'bandpass', f0: 1600 + Math.random() * 500, f1: 800, peak: 0.017 * v, q: 1.1, attack: 0.005, delay: 0.01 });
    audioTone({ f0: 92 + Math.random() * 16, f1: 48, duration: 0.085, type: 'sine', peak: 0.042 * v, attack: 0.006 });
  }
}

function playSwing(kind) {
  if (!audio || !settings.sound) return;
  if (kind === 'knife') {
    audioNoiseBurst({ duration: 0.15, type: 'bandpass', f0: 2600, f1: 900, peak: 0.034, q: 1.4, attack: 0.03 });
  } else if (kind === 'axe' || kind === 'pickaxe') {
    audioNoiseBurst({ duration: 0.26, type: 'bandpass', f0: 760, f1: 210, peak: 0.05, q: 0.9, attack: 0.05 });
    audioTone({ f0: 150, f1: 70, duration: 0.16, type: 'sine', peak: 0.02, attack: 0.04, delay: 0.02 });
  } else if (kind === 'hand') {
    audioNoiseBurst({ duration: 0.14, type: 'bandpass', f0: 1200, f1: 420, peak: 0.028, q: 1.1, attack: 0.035 });
  } else {
    audioNoiseBurst({ duration: 0.22, type: 'bandpass', f0: 1050, f1: 340, peak: 0.04, q: 1.0, attack: 0.045 });
  }
}

function playWoodHit() {
  if (!audio || !settings.sound) return;
  audioTone({ f0: 145 + Math.random() * 25, f1: 58, duration: 0.16, type: 'triangle', peak: 0.11, attack: 0.004 });
  audioNoiseBurst({ duration: 0.11, type: 'lowpass', f0: 840, f1: 180, peak: 0.08, q: 0.9, attack: 0.004 });
  audioNoiseBurst({ duration: 0.055, type: 'bandpass', f0: 2300, f1: 1100, peak: 0.03, q: 1.2, attack: 0.003, delay: 0.005 });
}

function playTreeCrack() {
  if (!audio || !settings.sound) return;
  audioNoiseBurst({ duration: 0.16, type: 'highpass', f0: 1900, f1: 650, peak: 0.11, q: 0.7, attack: 0.003 });
  audioNoiseBurst({ duration: 0.22, type: 'bandpass', f0: 520, f1: 150, peak: 0.1, q: 1.1, attack: 0.004, delay: 0.03 });
  audioTone({ f0: 110, f1: 42, duration: 0.35, type: 'triangle', peak: 0.15, attack: 0.006 });
  audioNoiseBurst({ duration: 0.13, type: 'highpass', f0: 1500, f1: 500, peak: 0.07, q: 0.8, attack: 0.003, delay: 0.2 });
}

function playTreeFallImpact() {
  if (!audio || !settings.sound) return;
  audioTone({ f0: 72, f1: 28, duration: 0.55, type: 'sine', peak: 0.2, attack: 0.015 });
  audioNoiseBurst({ duration: 0.75, type: 'lowpass', f0: 760, f1: 90, peak: 0.18, q: 0.6, attack: 0.02 });
  audioNoiseBurst({ duration: 0.45, type: 'bandpass', f0: 1700, f1: 400, peak: 0.07, q: 0.7, attack: 0.02, delay: 0.03 });
  audioNoiseBurst({ duration: 0.3, type: 'bandpass', f0: 900, f1: 300, peak: 0.065, q: 0.8, attack: 0.02, delay: 0.16 });
  audioTone({ f0: 130, f1: 55, duration: 0.24, type: 'triangle', peak: 0.075, attack: 0.01, delay: 0.22 });
}

function playPickup() {
  if (!audio || !settings.sound) return;
  audioTone({ f0: 620, f1: 700, duration: 0.1, type: 'triangle', peak: 0.048, attack: 0.008 });
  audioTone({ f0: 930, f1: 1040, duration: 0.16, type: 'sine', peak: 0.042, attack: 0.008, delay: 0.07 });
  audioNoiseBurst({ duration: 0.08, type: 'bandpass', f0: 2400, f1: 1600, peak: 0.014, q: 0.8, attack: 0.01 });
}

function playDeny() {
  if (!audio || !settings.sound) return;
  audioTone({ f0: 230, f1: 170, duration: 0.12, type: 'triangle', peak: 0.038, attack: 0.01 });
  audioTone({ f0: 180, f1: 135, duration: 0.14, type: 'triangle', peak: 0.03, attack: 0.01, delay: 0.11 });
}

function playBandage() {
  if (!audio || !settings.sound) return;
  audioNoiseBurst({ duration: 0.28, type: 'bandpass', f0: 1900, f1: 850, peak: 0.034, q: 0.7, attack: 0.03 });
  audioNoiseBurst({ duration: 0.2, type: 'bandpass', f0: 1300, f1: 2100, peak: 0.024, q: 0.8, attack: 0.03, delay: 0.12 });
  audioTone({ f0: 520, f1: 620, duration: 0.22, type: 'sine', peak: 0.036, attack: 0.02, delay: 0.22 });
  audioTone({ f0: 780, f1: 880, duration: 0.34, type: 'sine', peak: 0.03, attack: 0.03, delay: 0.34 });
}

function playJump() {
  if (!audio || !settings.sound) return;
  audioNoiseBurst({ duration: 0.18, type: 'bandpass', f0: 480, f1: 920, peak: 0.03, q: 0.8, attack: 0.04 });
  audioTone({ f0: 160, f1: 230, duration: 0.12, type: 'sine', peak: 0.017, attack: 0.02 });
}

function playRespawn() {
  if (!audio || !settings.sound) return;
  audioTone({ f0: 330, f1: 220, duration: 0.5, type: 'sine', peak: 0.046, attack: 0.08 });
  audioTone({ f0: 220, f1: 165, duration: 0.7, type: 'sine', peak: 0.036, attack: 0.08, delay: 0.15 });
  audioNoiseBurst({ duration: 0.5, type: 'lowpass', f0: 500, f1: 160, peak: 0.036, q: 0.5, attack: 0.12 });
}

/* --------------------------------------------------------------------------
   Updates
   -------------------------------------------------------------------------- */

// Keep the walker inside the charted 35 x 35 km square. The edge lies in open
// sea all the way around the island, and nudging the walker back is silent
// except for a gentle reminder when they first touch the chart's border.
const CHART_LIMIT = WORLD_HALF - 3;
let lastChartEdgeToast = -Infinity;

function keepWalkerOnChart() {
  const min = -CHART_LIMIT;
  const max = CHART_LIMIT;
  let touched = false;
  if (player.x < min) { player.x = min; player.vx = 0; touched = true; }
  else if (player.x > max) { player.x = max; player.vx = 0; touched = true; }
  if (player.z < min) { player.z = min; player.vz = 0; touched = true; }
  else if (player.z > max) { player.z = max; player.vz = 0; touched = true; }
  if (touched) {
    const now = performance.now();
    if (now - lastChartEdgeToast > 4500) {
      lastChartEdgeToast = now;
      showPickupToast('Chart edge — open sea stretches no further. Turn back inland.');
    }
  }
}

function update(dt) {
  // ---- Felled trees cracking, toppling and yielding logs ----
  updateFallingTrees(dt);

  // ---- Strike timer (punch / held tool swing) ----
  if (strike.active) {
    strike.time += dt;
    if (!strike.hitApplied && strike.time >= strike.duration * STRIKE_IMPACT_AT) {
      strike.hitApplied = true;
      if (resolveStrikeImpact()) return;
    }
    if (strike.time >= strike.duration) {
      strike.active = false;
      strike.time = 0;
    }
  }

  // ---- Gather movement input ----
  let inputX = 0;
  let inputZ = 0;

  if (keys.has('KeyW') || keys.has('ArrowUp')) inputZ += 1;
  if (keys.has('KeyS') || keys.has('ArrowDown')) inputZ -= 1;
  if (keys.has('KeyD') || keys.has('ArrowRight')) inputX += 1;
  if (keys.has('KeyA') || keys.has('ArrowLeft')) inputX -= 1;
  inputX += touchMove.x;
  inputZ += touchMove.y;

  const inputLength = Math.hypot(inputX, inputZ);
  if (inputLength > 1) {
    inputX /= inputLength;
    inputZ /= inputLength;
  }
  const hasInput = inputLength > 0.001;

  // Running drains stamina; pushing the touch joystick fully sprints too.
  const runRequested = keys.has('ShiftLeft') || keys.has('ShiftRight') || (isTouchMode && inputLength > 0.92);
  if (player.exhausted && player.stamina >= STAMINA_EXHAUSTED_RECOVER) player.exhausted = false;
  const sprinting = runRequested && hasInput && !player.exhausted && player.stamina > 0;
  let maxSpeed = WALK_SPEED;
  if (isTouchMode && inputLength > 0.001) maxSpeed = TOUCH_SPEED;
  if (sprinting) maxSpeed = RUN_SPEED;
  // Wading drags on the legs; deep water slows the walker to a float.
  const wadeDrag = smoothstepRange(0.02, 0.85, Math.max(0, waterDepthAt(player.x, player.z)));
  maxSpeed *= 1 - 0.42 * wadeDrag;

  if (sprinting && player.grounded) {
    player.stamina = Math.max(0, player.stamina - STAMINA_SPRINT_DRAIN * dt);
    player.staminaDelay = STAMINA_REGEN_DELAY;
    if (player.stamina <= 0) player.exhausted = true;
  } else if (player.staminaDelay > 0) {
    player.staminaDelay = Math.max(0, player.staminaDelay - dt);
  } else if (player.stamina < MAX_STAMINA) {
    player.stamina = Math.min(MAX_STAMINA, player.stamina + STAMINA_REGEN_RATE * dt);
  }

  // ---- Move across the plane ----
  const sinYaw = Math.sin(player.yaw);
  const cosYaw = Math.cos(player.yaw);

  // Forward = (sin(yaw), -cos(yaw)); Right = (cos(yaw), sin(yaw)) on the XZ plane.
  const wishX = (cosYaw * inputX + sinYaw * inputZ) * maxSpeed;
  const wishZ = (sinYaw * inputX - cosYaw * inputZ) * maxSpeed;

  const responsiveness = player.grounded ? (hasInput ? 11 : 13) : 2.8;
  const blend = 1 - Math.exp(-responsiveness * dt);
  player.vx += (wishX - player.vx) * blend;
  player.vz += (wishZ - player.vz) * blend;

  if (!hasInput && Math.hypot(player.vx, player.vz) < 0.01) {
    player.vx = 0;
    player.vz = 0;
  }

  player.x += player.vx * dt;
  player.z += player.vz * dt;
  keepWalkerOnChart();

  // Trunks are solid: slide around them instead of walking through.
  if (state === 'playing') {
    ensureActiveTrees(player.x, player.z);
    resolveTreeCollisions();
    ensureActivePickups(player.x, player.z);
  }

  const speed = Math.hypot(player.vx, player.vz);
  walked += speed * dt;

  // ---- Water: wading slows the stride and sends rings across the surface ----
  const wadeDepth = Math.max(0, waterDepthAt(player.x, player.z));
  if (wadeDepth > 0.02) {
    waterRipple.x = player.x;
    waterRipple.z = player.z;
  }
  const rippleTarget = wadeDepth > 0.06 && player.grounded
    ? clamp(wadeDepth * 1.1, 0.18, 1.0) * clamp(speed / WALK_SPEED, 0, 1.25)
    : 0;
  waterRipple.strength += (rippleTarget - waterRipple.strength) * (1 - Math.exp(-7 * dt));
  if (waterRipple.strength < 0.001) waterRipple.strength = 0;

  // ---- Jump ----
  jumpBuffer = Math.max(0, jumpBuffer - dt);
  if (jumpBuffer > 0 && player.grounded && player.stamina >= STAMINA_JUMP_COST) {
    player.vy = JUMP_SPEED;
    player.grounded = false;
    jumpBuffer = 0;
    player.stamina = Math.max(0, player.stamina - STAMINA_JUMP_COST);
    player.staminaDelay = STAMINA_REGEN_DELAY;
    if (player.stamina <= 0) player.exhausted = true;
    playJump();
    audioStepDistance = 0;
  }

  if (!player.grounded) {
    player.vy -= GRAVITY * dt;
    player.jumpY += player.vy * dt;
    if (player.jumpY <= 0 && player.vy <= 0) {
      player.jumpY = 0;
      player.vy = 0;
      player.grounded = true;
      playFootstep(wadeDepth > 0.06, 1.15);
    }
  }

  // ---- Footfalls: one soft step per stride on soil or a splash in water ----
  if (player.grounded && speed > 0.35) {
    audioStepDistance += speed * dt;
    const strideLength = sprinting ? 1.8 : 1.35;
    if (audioStepDistance >= strideLength) {
      audioStepDistance -= strideLength;
      playFootstep(wadeDepth > 0.06, sprinting ? 1.15 : clamp(speed / WALK_SPEED, 0.55, 1));
    }
  } else if (speed < 0.1) {
    audioStepDistance = Math.min(audioStepDistance, 0.5);
  }

  // ---- Head bob (subtle, and disabled with reduced-motion preference) ----
  const bobTarget = reduceMotion || !player.grounded
    ? 0
    : clamp(speed / WALK_SPEED, 0, 1.55) * (sprinting ? 1.12 : 1);
  player.bobAmount += (bobTarget - player.bobAmount) * (1 - Math.exp(-9 * dt));
  if (player.grounded) player.bobPhase += speed * dt * 1.95;

  // Limb gait and airborne pose blend. Reduced motion keeps the rig still.
  const strideTarget = reduceMotion ? 0 : clamp(speed / WALK_SPEED, 0, 1.5);
  const airTarget = player.grounded ? 0 : 1;
  player.strideAmount += (strideTarget - player.strideAmount) * (1 - Math.exp(-10 * dt));
  player.airAmount += (airTarget - player.airAmount) * (1 - Math.exp(-13 * dt));

  // ---- Field of view ----
  const fovTarget = settings.fov + (sprinting ? SPRINT_FOV_BOOST : 0);
  player.fov += (fovTarget - player.fov) * (1 - Math.exp(-5.5 * dt));

  // ---- Nearby pickup prompt and touch Interact button ----
  syncInteractTarget();

  // ---- Clock, sky and HUD ----
  playTime += dt;
  currentCycle = getCycleState(playTime);
  updateHud();
}

/* --------------------------------------------------------------------------
   Camera
   -------------------------------------------------------------------------- */

function getCameraPose(now) {
  if (state === 'title') {
    const t = now / 1000;
    const drift = reduceMotion ? 0 : Math.sin(t * 0.115) * 0.05;
    const tilt = reduceMotion ? 0 : Math.sin(t * 0.09 + 0.8) * 0.006;
    return {
      x: 0,
      y: walkSurfaceY(0, 0) + EYE_HEIGHT,
      z: 0,
      yaw: drift,
      pitch: START_PITCH + tilt,
      roll: 0,
      fov: settings.fov,
    };
  }

  const sinYaw = Math.sin(player.yaw);
  const cosYaw = Math.cos(player.yaw);
  const bobLateral = Math.cos(player.bobPhase) * 0.026 * player.bobAmount;
  const bobVertical = Math.sin(player.bobPhase * 2) * 0.032 * player.bobAmount;
  const roll = Math.sin(player.bobPhase) * 0.0042 * player.bobAmount;

  return {
    x: player.x + cosYaw * bobLateral,
    y: walkSurfaceY(player.x, player.z) + EYE_HEIGHT + player.jumpY + bobVertical,
    z: player.z + sinYaw * bobLateral,
    yaw: player.yaw,
    pitch: player.pitch,
    roll,
    fov: player.fov,
  };
}

/* --------------------------------------------------------------------------
   Render
   -------------------------------------------------------------------------- */

function perspectiveMatrix(tanHalfFov, aspect, near, far) {
  const f = 1 / tanHalfFov;
  const nf = 1 / (near - far);
  // Column-major, OpenGL clip space (camera looks down -Z).
  return [
    f / aspect, 0, 0, 0,
    0, f, 0, 0,
    0, 0, (far + near) * nf, -1,
    0, 0, 2 * far * near * nf, 0,
  ];
}

function viewMatrix(ex, ey, ez, right, up, forward) {
  // Column-major orthonormal camera basis: X = right, Y = up, Z = -forward.
  return [
    right[0], up[0], -forward[0], 0,
    right[1], up[1], -forward[1], 0,
    right[2], up[2], -forward[2], 0,
    -(right[0] * ex + right[1] * ey + right[2] * ez),
    -(up[0] * ex + up[1] * ey + up[2] * ez),
    forward[0] * ex + forward[1] * ey + forward[2] * ez,
    1,
  ];
}

function multiplyMat4(a, b) {
  // Returns a * b for column-major 4x4 matrices.
  const out = new Float32Array(16);
  for (let col = 0; col < 4; col++) {
    for (let row = 0; row < 4; row++) {
      out[col * 4 + row] =
        a[row] * b[col * 4] +
        a[4 + row] * b[col * 4 + 1] +
        a[8 + row] * b[col * 4 + 2] +
        a[12 + row] * b[col * 4 + 3];
    }
  }
  return out;
}

function render(now) {
  if (!renderer || contextLost) return;

  const {
    gl, skyProgram, groundProgram, grassProgram, waterProgram, vegProgram, treeProgram, bodyProgram,
    skyUniforms, groundUniforms, grassUniforms, waterUniforms, vegUniforms, treeUniforms, bodyUniforms,
    lightUniforms, postUniforms,
    skyVao, groundMesh, waterMesh, grassLayers, vegMesh, treeMesh, bodyMesh, pickupMesh,
    groundTexture, treeFoliageTexture, vegetationTexture, lodBias,
  } = renderer;
  const pose = getCameraPose(now);

  const sinYaw = Math.sin(pose.yaw);
  const cosYaw = Math.cos(pose.yaw);
  const sinPitch = Math.sin(pose.pitch);
  const cosPitch = Math.cos(pose.pitch);

  const forwardX = sinYaw * cosPitch;
  const forwardY = sinPitch;
  const forwardZ = -cosYaw * cosPitch;

  let rightX = cosYaw;
  let rightY = 0;
  let rightZ = sinYaw;

  let upX = -sinYaw * sinPitch;
  let upY = cosPitch;
  let upZ = cosYaw * sinPitch;

  if (pose.roll) {
    const cr = Math.cos(pose.roll);
    const sr = Math.sin(pose.roll);
    const rX = rightX * cr + upX * sr;
    const rY = rightY * cr + upY * sr;
    const rZ = rightZ * cr + upZ * sr;
    const uX = upX * cr - rightX * sr;
    const uY = upY * cr - rightY * sr;
    const uZ = upZ * cr - rightZ * sr;
    rightX = rX; rightY = rY; rightZ = rZ;
    upX = uX; upY = uY; upZ = uZ;
  }

  const aspect = viewWidth / Math.max(1, viewHeight);
  let tanHalfFov = Math.tan(((pose.fov * Math.PI) / 180) / 2);
  // On tall portrait screens keep a comfortable horizontal view.
  if (aspect < 1.25) tanHalfFov = Math.max(tanHalfFov, 0.62 / aspect);

  const proj = perspectiveMatrix(tanHalfFov, aspect, NEAR_CLIP, FAR_CLIP);
  const view = viewMatrix(
    pose.x, pose.y, pose.z,
    [rightX, rightY, rightZ],
    [upX, upY, upZ],
    [forwardX, forwardY, forwardZ],
  );
  const viewProj = multiplyMat4(proj, view);

  // Render the world into an offscreen target when the lighting pass is available.
  const postActive = ensurePostTargets(renderer, canvas.width, canvas.height);
  gl.bindFramebuffer(gl.FRAMEBUFFER, postActive ? renderer.sceneTarget.fbo : null);
  gl.viewport(0, 0, canvas.width, canvas.height);
  gl.enable(gl.DEPTH_TEST);
  gl.depthFunc(gl.LEQUAL);
  gl.depthMask(true);
  gl.disable(gl.BLEND);
  gl.disable(gl.CULL_FACE);
  gl.clearDepth(1.0);
  gl.clear(gl.DEPTH_BUFFER_BIT);

  const cycle = currentCycle;
  const { palette, sunDir, moonDir, lightDir, glowDir, fogDensity } = cycle;
  const animTime = reduceMotion ? 0 : (now / 1000) % 3600;

  // ---- Pass 1: sky, sun, moon and stars (no depth write) ----
  gl.depthMask(false);
  gl.useProgram(skyProgram);
  gl.bindVertexArray(skyVao);
  gl.uniform3f(skyUniforms.uCamRight, rightX, rightY, rightZ);
  gl.uniform3f(skyUniforms.uCamUp, upX, upY, upZ);
  gl.uniform3f(skyUniforms.uCamForward, forwardX, forwardY, forwardZ);
  gl.uniform3f(skyUniforms.uSunDir, sunDir[0], sunDir[1], sunDir[2]);
  gl.uniform3f(skyUniforms.uMoonDir, moonDir[0], moonDir[1], moonDir[2]);
  gl.uniform3f(skyUniforms.uSunHorizon, glowDir[0], glowDir[1], glowDir[2]);
  gl.uniform3f(skyUniforms.uZenithCol, palette.zenith[0], palette.zenith[1], palette.zenith[2]);
  gl.uniform3f(skyUniforms.uHorizonCol, palette.horizon[0], palette.horizon[1], palette.horizon[2]);
  gl.uniform3f(skyUniforms.uGlowTint, palette.glow[0], palette.glow[1], palette.glow[2]);
  gl.uniform3f(skyUniforms.uSunDiscCol, palette.sunDisc[0], palette.sunDisc[1], palette.sunDisc[2]);
  gl.uniform3f(skyUniforms.uMoonCol, MOON_COLOR[0], MOON_COLOR[1], MOON_COLOR[2]);
  gl.uniform1f(skyUniforms.uSunVis, cycle.sunVis);
  gl.uniform1f(skyUniforms.uMoonVis, cycle.moonVis);
  gl.uniform1f(skyUniforms.uStarAlpha, cycle.starAlpha);
  gl.uniform1f(skyUniforms.uTwilight, cycle.twilight);
  gl.uniform1f(skyUniforms.uTime, animTime);
  gl.uniform1f(skyUniforms.uTanHalfFov, tanHalfFov);
  gl.uniform1f(skyUniforms.uAspect, aspect);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.depthMask(true);

  // ---- Pass 2: rolling textured terrain around the camera ----
  gl.useProgram(groundProgram);
  gl.bindVertexArray(groundMesh.vao);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, groundTexture);

  gl.uniformMatrix4fv(groundUniforms.uViewProj, false, viewProj);
  gl.uniform3f(groundUniforms.uCamPos, pose.x, pose.y, pose.z);
  gl.uniform3f(groundUniforms.uLightDir, lightDir[0], lightDir[1], lightDir[2]);
  gl.uniform3f(groundUniforms.uFlatLight, palette.flat[0], palette.flat[1], palette.flat[2]);
  gl.uniform3f(groundUniforms.uSunHorizon, glowDir[0], glowDir[1], glowDir[2]);
  gl.uniform3f(groundUniforms.uHorizonCol, palette.horizon[0], palette.horizon[1], palette.horizon[2]);
  gl.uniform3f(groundUniforms.uGlowTint, palette.glow[0], palette.glow[1], palette.glow[2]);
  gl.uniform1i(groundUniforms.uGround, 0);
  gl.uniform1f(groundUniforms.uTile, GROUND_TILE_METERS);
  gl.uniform1f(groundUniforms.uLodBias, lodBias);
  gl.uniform1f(groundUniforms.uFogDensity, fogDensity);
  gl.uniform1f(groundUniforms.uFogPower, FOG_POWER);
  gl.uniform2f(groundUniforms.uGrassMacroOffset, GRASS_FIELD.macroOffset[0], GRASS_FIELD.macroOffset[1]);
  gl.uniform2f(groundUniforms.uGrassMidOffset, GRASS_FIELD.midOffset[0], GRASS_FIELD.midOffset[1]);
  gl.uniform1f(groundUniforms.uTime, animTime);
  setWaterTerrainUniforms(gl, groundUniforms);

  gl.drawElements(gl.TRIANGLES, groundMesh.indexCount, gl.UNSIGNED_SHORT, 0);

  // ---- Pass 3: instanced spruce trees around the camera ----
  ensureActiveTrees(pose.x, pose.z);
  if (treeInstancesDirty) uploadTreeInstances(renderer);

  if (treeMesh.instanceCount > 0) {
    gl.useProgram(treeProgram);
    gl.bindVertexArray(treeMesh.vao);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, treeFoliageTexture);
    gl.uniform1i(treeUniforms.uFoliageTex, 0);
    gl.uniformMatrix4fv(treeUniforms.uViewProj, false, viewProj);
    gl.uniform3f(treeUniforms.uCamPos, pose.x, pose.y, pose.z);
    gl.uniform3f(treeUniforms.uLightDir, lightDir[0], lightDir[1], lightDir[2]);
    gl.uniform3f(treeUniforms.uKeyColor, palette.key[0], palette.key[1], palette.key[2]);
    gl.uniform3f(treeUniforms.uAmbientColor, palette.ambient[0], palette.ambient[1], palette.ambient[2]);
    gl.uniform3f(treeUniforms.uSunHorizon, glowDir[0], glowDir[1], glowDir[2]);
    gl.uniform1f(treeUniforms.uTime, animTime);
    gl.uniform1f(treeUniforms.uWind, reduceMotion ? 0 : 1);
    gl.uniform2f(treeUniforms.uWindDir, WIND_DIRECTION[0], WIND_DIRECTION[1]);
    gl.uniform1f(treeUniforms.uFadeStart, currentPreset.treeFadeStart);
    gl.uniform1f(treeUniforms.uFadeEnd, currentPreset.treeFadeEnd);
    gl.uniform1f(treeUniforms.uFogDensity, fogDensity);
    gl.uniform1f(treeUniforms.uFogPower, FOG_POWER);
    gl.uniform3f(treeUniforms.uHorizonCol, palette.horizon[0], palette.horizon[1], palette.horizon[2]);
    gl.uniform3f(treeUniforms.uGlowTint, palette.glow[0], palette.glow[1], palette.glow[2]);
    gl.drawElementsInstanced(gl.TRIANGLES, treeMesh.indexCount, gl.UNSIGNED_SHORT, 0, treeMesh.instanceCount);
  }

  // ---- Pass 3b: pickable stick piles and stones resting on the ground ----
  ensureActivePickups(pose.x, pose.z);
  if (pickupInstancesDirty) uploadPickupInstances(renderer);
  if (pickupMesh.instanceCount > 0) {
    gl.useProgram(bodyProgram);
    gl.bindVertexArray(pickupMesh.vao);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.depthMask(true);
    gl.disable(gl.CULL_FACE);
    gl.disable(gl.BLEND);
    gl.uniformMatrix4fv(bodyUniforms.uViewProj, false, viewProj);
    gl.uniform3f(bodyUniforms.uCamPos, pose.x, pose.y, pose.z);
    gl.uniform3f(bodyUniforms.uLightDir, lightDir[0], lightDir[1], lightDir[2]);
    gl.uniform3f(bodyUniforms.uKeyColor, palette.key[0], palette.key[1], palette.key[2]);
    gl.uniform3f(bodyUniforms.uAmbientColor, palette.ambient[0], palette.ambient[1], palette.ambient[2]);
    gl.uniform3f(bodyUniforms.uBodyGlow, 0, 0, 0);
    gl.uniform3f(bodyUniforms.uHorizonCol, palette.horizon[0], palette.horizon[1], palette.horizon[2]);
    gl.uniform1f(bodyUniforms.uFogDensity, fogDensity);
    gl.uniform1f(bodyUniforms.uFogPower, FOG_POWER);
    gl.drawElementsInstanced(gl.TRIANGLES, pickupMesh.indexCount, gl.UNSIGNED_SHORT, 0, pickupMesh.instanceCount);
  }

  // ---- Pass 3c: first-person walker (arms, legs and held item) ----
  // Drawn before the water so submerged legs show through the translucent
  // surface, while held arms above water still sit cleanly in front.
  if (state !== 'title') {
    const bodyInstances = buildBodyInstances(pose, tanHalfFov, aspect, now);
    if (bodyInstances.length > 0) {
      uploadBodyInstances(renderer, bodyInstances);
      gl.useProgram(bodyProgram);
      gl.bindVertexArray(bodyMesh.vao);
      gl.enable(gl.DEPTH_TEST);
      gl.depthFunc(gl.LEQUAL);
      gl.depthMask(true);
      gl.disable(gl.CULL_FACE);
      gl.disable(gl.BLEND);
      gl.uniformMatrix4fv(bodyUniforms.uViewProj, false, viewProj);
      gl.uniform3f(bodyUniforms.uCamPos, pose.x, pose.y, pose.z);
      gl.uniform3f(bodyUniforms.uLightDir, lightDir[0], lightDir[1], lightDir[2]);
      gl.uniform3f(bodyUniforms.uKeyColor, palette.key[0], palette.key[1], palette.key[2]);
      gl.uniform3f(bodyUniforms.uAmbientColor, palette.ambient[0], palette.ambient[1], palette.ambient[2]);
      gl.uniform3f(bodyUniforms.uBodyGlow, 0, 0, 0);
      gl.uniform3f(bodyUniforms.uHorizonCol, palette.horizon[0], palette.horizon[1], palette.horizon[2]);
      gl.uniform1f(bodyUniforms.uFogDensity, 0);
      gl.uniform1f(bodyUniforms.uFogPower, FOG_POWER);
      gl.drawElementsInstanced(gl.TRIANGLES, bodyMesh.indexCount, gl.UNSIGNED_SHORT, 0, bodyMesh.instanceCount);
    }
  }

  // ---- Pass 4: water surface over the carved basins ----
  gl.useProgram(waterProgram);
  gl.bindVertexArray(waterMesh.vao);
  gl.enable(gl.DEPTH_TEST);
  gl.depthFunc(gl.LEQUAL);
  gl.depthMask(false);
  gl.disable(gl.CULL_FACE);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  gl.uniformMatrix4fv(waterUniforms.uViewProj, false, viewProj);
  gl.uniform3f(waterUniforms.uCamPos, pose.x, pose.y, pose.z);
  gl.uniform1f(waterUniforms.uTime, animTime);
  gl.uniform1f(waterUniforms.uWind, reduceMotion ? 0.25 : 1);
  gl.uniform1f(waterUniforms.uFadeStart, WATER_FADE_START);
  gl.uniform1f(waterUniforms.uFadeEnd, WATER_FADE_END);
  gl.uniform1f(waterUniforms.uFogDensity, fogDensity);
  gl.uniform1f(waterUniforms.uFogPower, FOG_POWER);
  gl.uniform3f(waterUniforms.uHorizonCol, palette.horizon[0], palette.horizon[1], palette.horizon[2]);
  gl.uniform3f(waterUniforms.uGlowTint, palette.glow[0], palette.glow[1], palette.glow[2]);
  gl.uniform3f(waterUniforms.uSunHorizon, glowDir[0], glowDir[1], glowDir[2]);
  gl.uniform3f(waterUniforms.uLightDir, lightDir[0], lightDir[1], lightDir[2]);
  gl.uniform3f(waterUniforms.uKeyColor, palette.key[0], palette.key[1], palette.key[2]);
  gl.uniform3f(waterUniforms.uAmbientColor, palette.ambient[0], palette.ambient[1], palette.ambient[2]);
  gl.uniform3f(waterUniforms.uSceneLight, palette.scene[0], palette.scene[1], palette.scene[2]);
  gl.uniform3f(waterUniforms.uZenithCol, palette.zenith[0], palette.zenith[1], palette.zenith[2]);
  gl.uniform4f(
    waterUniforms.uRipple,
    waterRipple.x, waterRipple.z,
    reduceMotion ? waterRipple.strength * 0.5 : waterRipple.strength,
    0,
  );
  setWaterTerrainUniforms(gl, waterUniforms);
  gl.drawElements(gl.TRIANGLES, waterMesh.indexCount, gl.UNSIGNED_SHORT, 0);
  gl.disable(gl.BLEND);
  gl.depthMask(true);

  // ---- Pass 4b: ferns, sprays, wildflowers, reeds and lily pads ----
  ensureActiveVegetation(pose.x, pose.z);
  if (vegInstancesDirty) uploadVegetationInstances(renderer);
  if (vegMesh.instanceCount > 0) {
    gl.useProgram(vegProgram);
    gl.bindVertexArray(vegMesh.vao);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.depthMask(true);
    gl.disable(gl.CULL_FACE);
    gl.disable(gl.BLEND);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, vegetationTexture);
    gl.uniform1i(vegUniforms.uAtlas, 0);
    gl.uniformMatrix4fv(vegUniforms.uViewProj, false, viewProj);
    gl.uniform3f(vegUniforms.uCamPos, pose.x, pose.y, pose.z);
    gl.uniform3f(vegUniforms.uSunHorizon, glowDir[0], glowDir[1], glowDir[2]);
    gl.uniform1f(vegUniforms.uTime, animTime);
    gl.uniform1f(vegUniforms.uWind, reduceMotion ? 0.15 : 1);
    gl.uniform2f(vegUniforms.uWindDir, WIND_DIRECTION[0], WIND_DIRECTION[1]);
    gl.uniform1f(vegUniforms.uFadeStart, currentPreset.vegFadeStart);
    gl.uniform1f(vegUniforms.uFadeEnd, currentPreset.vegFadeEnd);
    gl.uniform1f(vegUniforms.uFogDensity, fogDensity);
    gl.uniform1f(vegUniforms.uFogPower, FOG_POWER);
    gl.uniform3f(vegUniforms.uHorizonCol, palette.horizon[0], palette.horizon[1], palette.horizon[2]);
    gl.uniform3f(vegUniforms.uGlowTint, palette.glow[0], palette.glow[1], palette.glow[2]);
    gl.uniform3f(vegUniforms.uLightDir, lightDir[0], lightDir[1], lightDir[2]);
    gl.uniform3f(vegUniforms.uKeyColor, palette.key[0], palette.key[1], palette.key[2]);
    gl.uniform3f(vegUniforms.uAmbientColor, palette.ambient[0], palette.ambient[1], palette.ambient[2]);
    gl.drawElementsInstanced(gl.TRIANGLES, vegMesh.indexCount, gl.UNSIGNED_SHORT, 0, vegMesh.instanceCount);
  }

  // ---- Pass 5: instanced grass tufts rooted in the ground ----
  gl.useProgram(grassProgram);
  gl.bindVertexArray(null);
  gl.depthFunc(gl.LEQUAL);

  gl.uniformMatrix4fv(grassUniforms.uViewProj, false, viewProj);
  gl.uniform3f(grassUniforms.uCamPos, pose.x, pose.y, pose.z);
  gl.uniform3f(grassUniforms.uSunHorizon, glowDir[0], glowDir[1], glowDir[2]);
  gl.uniform3f(grassUniforms.uLightDir, lightDir[0], lightDir[1], lightDir[2]);
  gl.uniform3f(grassUniforms.uKeyColor, palette.key[0], palette.key[1], palette.key[2]);
  gl.uniform1f(grassUniforms.uTime, animTime);
  gl.uniform1f(grassUniforms.uWind, reduceMotion ? 0.2 : 1);
  gl.uniform2f(grassUniforms.uWindDir, WIND_DIRECTION[0], WIND_DIRECTION[1]);
  gl.uniform1f(grassUniforms.uFogDensity, fogDensity);
  gl.uniform1f(grassUniforms.uFogPower, FOG_POWER);
  gl.uniform3f(grassUniforms.uHorizonCol, palette.horizon[0], palette.horizon[1], palette.horizon[2]);
  gl.uniform3f(grassUniforms.uGlowTint, palette.glow[0], palette.glow[1], palette.glow[2]);
  gl.uniform3f(grassUniforms.uSceneLight, palette.scene[0], palette.scene[1], palette.scene[2]);
  setWaterTerrainUniforms(gl, grassUniforms);

  for (const { layer, mesh } of grassLayers) {
    if (!currentPreset.farGrass && layer.far) continue;
    gl.uniform1f(grassUniforms.uPeriod, mesh.period);
    gl.uniform1f(grassUniforms.uFadeStart, layer.fadeStart);
    gl.uniform1f(grassUniforms.uFadeEnd, layer.fadeEnd);
    gl.bindVertexArray(mesh.vao);
    gl.drawElementsInstanced(gl.TRIANGLES, mesh.indexCount, gl.UNSIGNED_SHORT, 0, mesh.instances);
  }

  // ---- Pass 6: shader lighting post-process ----
  if (postActive) {
    const lightTarget = renderer.lightTarget;

    // Project the sun/moon glow direction into screen space for the light shafts.
    const sunForward = sunDir[0] * forwardX + sunDir[1] * forwardY + sunDir[2] * forwardZ;
    let sunUvX = 0.5;
    let sunUvY = 0.5;
    let sunAmount = 0;
    if (sunForward > 0.02) {
      const sunRight = sunDir[0] * rightX + sunDir[1] * rightY + sunDir[2] * rightZ;
      const sunUp = sunDir[0] * upX + sunDir[1] * upY + sunDir[2] * upZ;
      sunUvX = 0.5 + 0.5 * sunRight / (sunForward * tanHalfFov * aspect);
      sunUvY = 0.5 + 0.5 * sunUp / (sunForward * tanHalfFov);
      const edgeX = 1 - smoothstepRange(0.75, 1.65, Math.abs(sunUvX - 0.5) * 2);
      const edgeY = 1 - smoothstepRange(0.75, 1.65, Math.abs(sunUvY - 0.5) * 2);
      sunAmount = cycle.sunVis * clamp(sunDir[1] / 0.08, 0, 1) * edgeX * edgeY;
    }

    // Quarter-resolution light buffer: bloom + god rays from the scene colours.
    gl.bindFramebuffer(gl.FRAMEBUFFER, lightTarget.fbo);
    gl.viewport(0, 0, lightTarget.width, lightTarget.height);
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);
    gl.disable(gl.CULL_FACE);
    gl.useProgram(renderer.lightProgram);
    gl.bindVertexArray(renderer.postVao);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, renderer.sceneTarget.texture);
    gl.uniform1i(lightUniforms.uScene, 0);
    gl.uniform2f(lightUniforms.uTexel, 1 / canvas.width, 1 / canvas.height);
    gl.uniform2f(lightUniforms.uSunUv, sunUvX, sunUvY);
    gl.uniform1f(lightUniforms.uSunAmount, sunAmount);
    gl.uniform3f(lightUniforms.uGlowTint, palette.glow[0], palette.glow[1], palette.glow[2]);
    gl.uniform3f(lightUniforms.uSunDiscCol, palette.sunDisc[0], palette.sunDisc[1], palette.sunDisc[2]);
    gl.uniform1f(lightUniforms.uAspect, aspect);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    // Composite to the canvas: additive light, filmic shoulder, split tone, vignette.
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.useProgram(renderer.postProgram);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, renderer.sceneTarget.texture);
    gl.uniform1i(postUniforms.uScene, 0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, lightTarget.texture);
    gl.uniform1i(postUniforms.uLight, 1);
    gl.uniform1f(postUniforms.uTwilight, cycle.twilight);
    gl.uniform1f(postUniforms.uTime, animTime);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.activeTexture(gl.TEXTURE0);
  }

  gl.bindVertexArray(null);
}

/* --------------------------------------------------------------------------
   Resize & main loop
   -------------------------------------------------------------------------- */

function resize() {
  viewWidth = Math.max(1, root.clientWidth);
  viewHeight = Math.max(1, root.clientHeight);
  let dpr = Math.min(window.devicePixelRatio || 1, currentPreset.pixelRatioCap);
  // Software rasterisers stay at 1x or below even on high-DPI screens.
  if (renderer && renderer.software) dpr = Math.min(dpr, 1);
  const width = Math.max(1, Math.round(viewWidth * dpr));
  const height = Math.max(1, Math.round(viewHeight * dpr));

  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }

  compassWidth = compassWindow.clientWidth;
  lastUserHeading = NaN;
}

window.addEventListener('resize', resize);
window.addEventListener('orientationchange', resize);
if (typeof ResizeObserver === 'function') {
  new ResizeObserver(resize).observe(root);
}
if (window.visualViewport) {
  window.visualViewport.addEventListener('resize', resize);
}

let lastFrame = performance.now();
let lastLimitedFrame = -Infinity;

function frame(now) {
  if (settings.frameRate > 0) {
    const interval = 1000 / settings.frameRate;
    if (Number.isFinite(lastLimitedFrame) && now - lastLimitedFrame < interval - 0.5) {
      requestAnimationFrame(frame);
      return;
    }
    lastLimitedFrame = now;
  }

  const dt = Math.min(Math.max((now - lastFrame) / 1000, 0), 0.05);
  lastFrame = now;

  if (state === 'playing') update(dt);
  render(now);
  updateAudio(dt);

  requestAnimationFrame(frame);
}

/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */

buildCompass();
loadStoredState();
applyWorldLayout(worldSeed);
applySettings();
resetWalk();
setHudVisible(false);
initRenderer();
requestAnimationFrame(frame);
