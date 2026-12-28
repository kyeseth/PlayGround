/* ==========================================================================
   Flat. — a barebone first-person walk
   No libraries. One full-screen WebGL 2 pass draws an endless flat world.
   ========================================================================== */

const byId = (id) => document.getElementById(id);

const root = byId('game');
const canvas = byId('world');
const hud = byId('hud');
const hudDistance = byId('hud-distance');
const hudHint = byId('hud-hint');
const compassWindow = byId('compass-window');
const compassTrack = byId('compass-track');
const startScreen = byId('start-screen');
const pauseScreen = byId('pause-screen');
const startBtn = byId('start-btn');
const resumeBtn = byId('resume-btn');
const restartBtn = byId('restart-btn');
const pauseBtn = byId('pause-btn');
const pauseDistance = byId('pause-distance');
const pauseTime = byId('pause-time');
const touchControls = byId('touch-controls');
const joystick = byId('joystick');
const joystickKnob = byId('joystick-knob');
const jumpBtn = byId('jump-btn');
const graphicsNote = byId('graphics-note');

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

const SUN_DIR = (() => {
  const x = 0.42;
  const y = 0.215;
  const z = -0.88;
  const length = Math.hypot(x, y, z);
  return [x / length, y / length, z / length];
})();

const SUN_HORIZON = (() => {
  const length = Math.hypot(SUN_DIR[0], SUN_DIR[2]);
  return [SUN_DIR[0] / length, 0, SUN_DIR[2] / length];
})();

/* --------------------------------------------------------------------------
   Shaders
   -------------------------------------------------------------------------- */

const VERTEX_SHADER = `#version 300 es
in vec2 aPos;
out vec2 vNdc;

void main() {
  vNdc = aPos;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;

in vec2 vNdc;
out vec4 outColor;

uniform vec3 uCamPos;
uniform vec3 uCamRight;
uniform vec3 uCamUp;
uniform vec3 uCamForward;
uniform vec3 uSunDir;
uniform vec3 uSunHorizon;
uniform float uTanHalfFov;
uniform float uAspect;

const float TILE = 2.4;

float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  // Camera ray for this pixel.
  vec3 rd = normalize(
    uCamForward
    + uCamRight * (vNdc.x * uAspect * uTanHalfFov)
    + uCamUp * (vNdc.y * uTanHalfFov)
  );

  // Palette: warm ivory, deep sea-green, pale horizon haze, soft sun.
  vec3 zenith = vec3(0.192, 0.431, 0.639);
  vec3 horizon = vec3(0.867, 0.914, 0.874);
  vec3 sunTint = vec3(1.0, 0.85, 0.60);

  // The haze at the horizon is shared by ground and sky, so they meet seamlessly.
  vec3 rdFlat = normalize(vec3(rd.x, 0.0, rd.z) + vec3(0.0, 0.0, 1e-6));
  float sdH = max(dot(rdFlat, uSunHorizon), 0.0);
  float horizonGlow = pow(sdH, 64.0) * 0.08 + pow(sdH, 10.0) * 0.05;
  vec3 horizonCol = horizon + sunTint * horizonGlow;

  float sd = max(dot(rd, uSunDir), 0.0001);
  vec3 col;

  if (rd.y < -0.00001) {
    // Infinite flat plane at y = 0.
    float t = -uCamPos.y / rd.y;
    vec2 p = uCamPos.xz + rd.xz * t;
    vec2 uv = p / TILE;

    // Screen-space footprint lets us anti-alias the checker and its seams.
    vec2 fw = max(fwidth(uv), vec2(1e-5));
    float px = max(fw.x, fw.y);
    float detail = 1.0 - smoothstep(0.16, 0.58, px);

    vec3 lightTile = vec3(0.898, 0.873, 0.796);
    vec3 darkTile = vec3(0.251, 0.439, 0.392);
    vec3 avgTile = mix(lightTile, darkTile, 0.5);

    vec2 cell = floor(uv);
    float checker = mod(cell.x + cell.y, 2.0);
    vec3 tile = mix(lightTile, darkTile, checker);
    vec3 ground = mix(avgTile, tile, detail);

    // Thin pale joints between every tile.
    vec2 f = fract(uv);
    vec2 dSeam = min(f, 1.0 - f) / fw;
    float seam = 1.0 - smoothstep(0.0, 1.45, min(dSeam.x, dSeam.y));
    ground = mix(ground, vec3(0.945, 0.925, 0.85), seam * 0.15 * detail);

    // Faint guide lines every eight tiles (19.2 m).
    vec2 dMajor = abs(fract(uv / 8.0 + 0.5) - 0.5) * 8.0 / fw;
    float major = 1.0 - smoothstep(0.0, 2.0, min(dMajor.x, dMajor.y));
    major *= 1.0 - smoothstep(0.24, 0.46, px);
    ground = mix(ground, vec3(0.95, 0.93, 0.85), major * 0.34 * detail);

    // Distance haze swallows the plane at the horizon.
    float fog = 1.0 - exp(-pow(t * 0.0078, 1.35));
    col = mix(ground, horizonCol, fog);
  } else {
    // Clear sky gradient.
    float h = clamp(rd.y, 0.0, 1.0);
    float grad = 1.0 - pow(1.0 - h, 2.35);
    vec3 sky = mix(horizonCol, zenith, grad);

    // Soft halo hugging the sun; fades to zero right at the horizon.
    float above = smoothstep(0.0, 0.05, rd.y);
    float glow = (pow(sd, 1200.0) * 0.25 + pow(sd, 200.0) * 0.08 + pow(sd, 32.0) * 0.05) * above;
    sky += sunTint * glow;

    // Small, bright sun disc.
    float disc = smoothstep(0.99958, 0.99980, sd);
    sky = mix(sky, vec3(1.0, 0.92, 0.70), disc);
    sky += sunTint * pow(sd, 2400.0) * 0.2;

    col = sky;
  }

  col = clamp(col, 0.0, 1.0);

  // A whisper of dithering keeps the sky gradient free of banding.
  float dither = (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
  outColor = vec4(col + dither, 1.0);
}
`;

/* --------------------------------------------------------------------------
   WebGL renderer
   -------------------------------------------------------------------------- */

let renderer = null;
let contextLost = false;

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

function createRenderer() {
  const gl = canvas.getContext('webgl2', {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: 'high-performance',
    preserveDrawingBuffer: false,
  });
  if (!gl) throw new Error('WebGL 2 is not available.');

  const vertex = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
  const fragment = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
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

  const uniforms = {};
  for (const name of [
    'uCamPos', 'uCamRight', 'uCamUp', 'uCamForward',
    'uSunDir', 'uSunHorizon', 'uTanHalfFov', 'uAspect',
  ]) {
    uniforms[name] = gl.getUniformLocation(program, name);
  }

  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(program, 'aPos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
  gl.bindVertexArray(null);

  return { gl, program, uniforms, vao };
}

function initRenderer() {
  try {
    renderer = createRenderer();
    graphicsNote.hidden = true;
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

let state = 'title'; // 'title' | 'playing' | 'paused'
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
  fov: BASE_FOV,
};

let walked = 0;
let playTime = 0;
let jumpBuffer = 0;
let lastShownDistance = -1;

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
  updateCompass(force);
}

function populatePauseScreen() {
  pauseDistance.textContent = `${formatDistance(walked)} m`;
  pauseTime.textContent = formatClock(playTime);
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

/* --------------------------------------------------------------------------
   Game state transitions
   -------------------------------------------------------------------------- */

function resetWalk() {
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
  player.fov = BASE_FOV;

  walked = 0;
  playTime = 0;
  jumpBuffer = 0;
  lastShownDistance = -1;
  lastUserHeading = NaN;
  updateHud(true);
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
  setHudVisible(true);
  syncTouchControls();
  blurActiveElement();
  if (!isTouchMode) requestPointerLock();
}

function startGame() {
  if (state !== 'title') return;
  resetWalk();
  startScreen.hidden = true;
  pauseScreen.hidden = true;
  state = 'playing';
  enterPlayingUI();
  showHint();
}

function resumeGame() {
  if (state !== 'paused') return;
  pauseScreen.hidden = true;
  state = 'playing';
  enterPlayingUI();
}

function pauseGame() {
  if (state !== 'playing') return;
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
  if (state !== 'paused') return;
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

// Look controls: touch drag, mouse drag fallback, and captured-mouse look.
canvas.addEventListener('pointerdown', (event) => {
  if (state !== 'playing') return;
  if (event.pointerType === 'mouse') {
    if (pointerLocked || event.button !== 0) return;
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
  if (event.code === 'Enter' || event.code === 'NumpadEnter') {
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
});

startBtn.addEventListener('click', startGame);
resumeBtn.addEventListener('click', resumeGame);
restartBtn.addEventListener('click', restartWalk);
pauseBtn.addEventListener('click', (event) => {
  event.stopPropagation();
  pauseGame();
});

/* --------------------------------------------------------------------------
   Updates
   -------------------------------------------------------------------------- */

function update(dt) {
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

  const wantRun = keys.has('ShiftLeft') || keys.has('ShiftRight');
  let maxSpeed = WALK_SPEED;
  if (isTouchMode && inputLength > 0.001) maxSpeed = TOUCH_SPEED;
  if (wantRun) maxSpeed = RUN_SPEED;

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

  const speed = Math.hypot(player.vx, player.vz);
  walked += speed * dt;

  // ---- Jump ----
  jumpBuffer = Math.max(0, jumpBuffer - dt);
  if (jumpBuffer > 0 && player.grounded) {
    player.vy = JUMP_SPEED;
    player.grounded = false;
    jumpBuffer = 0;
  }

  if (!player.grounded) {
    player.vy -= GRAVITY * dt;
    player.jumpY += player.vy * dt;
    if (player.jumpY <= 0 && player.vy <= 0) {
      player.jumpY = 0;
      player.vy = 0;
      player.grounded = true;
    }
  }

  // ---- Head bob (subtle, and disabled with reduced-motion preference) ----
  const bobTarget = reduceMotion || !player.grounded
    ? 0
    : clamp(speed / WALK_SPEED, 0, 1.55) * (wantRun ? 1.12 : 1);
  player.bobAmount += (bobTarget - player.bobAmount) * (1 - Math.exp(-9 * dt));
  if (player.grounded) player.bobPhase += speed * dt * 1.95;

  // ---- Field of view ----
  const fovTarget = BASE_FOV + (wantRun && hasInput ? SPRINT_FOV_BOOST : 0);
  player.fov += (fovTarget - player.fov) * (1 - Math.exp(-5.5 * dt));

  // ---- Clock and HUD ----
  playTime += dt;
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
      y: EYE_HEIGHT,
      z: 0,
      yaw: drift,
      pitch: START_PITCH + tilt,
      roll: 0,
      fov: BASE_FOV,
    };
  }

  const sinYaw = Math.sin(player.yaw);
  const cosYaw = Math.cos(player.yaw);
  const bobLateral = Math.cos(player.bobPhase) * 0.026 * player.bobAmount;
  const bobVertical = Math.sin(player.bobPhase * 2) * 0.032 * player.bobAmount;
  const roll = Math.sin(player.bobPhase) * 0.0042 * player.bobAmount;

  return {
    x: player.x + cosYaw * bobLateral,
    y: EYE_HEIGHT + player.jumpY + bobVertical,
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

function render(now) {
  if (!renderer || contextLost) return;

  const { gl, program, uniforms, vao } = renderer;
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

  gl.viewport(0, 0, canvas.width, canvas.height);
  gl.useProgram(program);
  gl.bindVertexArray(vao);

  gl.uniform3f(uniforms.uCamPos, pose.x, pose.y, pose.z);
  gl.uniform3f(uniforms.uCamRight, rightX, rightY, rightZ);
  gl.uniform3f(uniforms.uCamUp, upX, upY, upZ);
  gl.uniform3f(uniforms.uCamForward, forwardX, forwardY, forwardZ);
  gl.uniform3f(uniforms.uSunDir, SUN_DIR[0], SUN_DIR[1], SUN_DIR[2]);
  gl.uniform3f(uniforms.uSunHorizon, SUN_HORIZON[0], SUN_HORIZON[1], SUN_HORIZON[2]);
  gl.uniform1f(uniforms.uTanHalfFov, tanHalfFov);
  gl.uniform1f(uniforms.uAspect, aspect);

  gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.bindVertexArray(null);
}

/* --------------------------------------------------------------------------
   Resize & main loop
   -------------------------------------------------------------------------- */

function resize() {
  viewWidth = Math.max(1, root.clientWidth);
  viewHeight = Math.max(1, root.clientHeight);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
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

function frame(now) {
  const dt = Math.min(Math.max((now - lastFrame) / 1000, 0), 0.05);
  lastFrame = now;

  if (state === 'playing') update(dt);
  render(now);

  requestAnimationFrame(frame);
}

/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */

buildCompass();
resize();
resetWalk();
setHudVisible(false);
initRenderer();
requestAnimationFrame(frame);
