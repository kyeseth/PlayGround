/* ==========================================================================
   Flat. — a barebone first-person walk
   No libraries. WebGL 2 draws an endless flat forest floor (one ray-cast
   ground pass) with instanced 3D grass tufts scattered across it.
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

// Sky palette shared by the ground shader and the grass haze.
const HORIZON_COLOR = [0.867, 0.914, 0.874];
const SUN_TINT = [1.0, 0.85, 0.6];

// Ground texture & distance haze.
const GROUND_TEXTURE_URL = 'textures/ground.png';
const GROUND_TILE_METERS = 3.7;
const FOG_DENSITY = 0.0078;
const FOG_POWER = 1.35;
const NEAR_CLIP = 0.06;
const FAR_CLIP = 520;

// Grass layers. Each layer is a tile of tufts, built once at start-up and
// repeated in whole periods around the camera by the vertex shader. Every
// blade fades to zero before its tile wraps at the edge, so the meadow stays
// anchored to the ground and endless in every direction.
const GRASS_LAYERS = [
  {
    cellSize: 0.95,
    cells: 38, // period 36.1 m, covers +/-18.05 m; blades vanish by 16.5 m
    tufts: 2,
    blades: 7,
    segments: 3,
    seed: 11,
    fadeStart: 9.5,
    fadeEnd: 16.5,
    bare: 0.33, // lush clumps with worn, bare ground between them
    sparse: 1.2,
    size: 1.0,
  },
  {
    cellSize: 2.0,
    cells: 32, // period 64 m, covers +/-32 m; blades vanish by 29 m
    tufts: 3,
    blades: 4,
    segments: 2,
    seed: 29,
    fadeStart: 13.0,
    fadeEnd: 29.0,
    bare: 0.22, // gentle clumping so the near clumps dissolve into cover
    sparse: 1.35,
    size: 1.2,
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

const WIND_DIRECTION = (() => {
  const x = 0.83;
  const z = 0.56;
  const length = Math.hypot(x, z);
  return [x / length, z / length];
})();

/* --------------------------------------------------------------------------
   Shaders
   -------------------------------------------------------------------------- */

const GROUND_VERTEX_SHADER = `#version 300 es
in vec2 aPos;
out vec2 vNdc;

void main() {
  vNdc = aPos;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const GROUND_FRAGMENT_SHADER = `#version 300 es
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
uniform mat4 uViewProj;
uniform sampler2D uGround;
uniform float uTile;
uniform float uLodBias;
uniform float uFogDensity;
uniform float uFogPower;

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
    // Sampling is clamped far out where the haze is fully opaque anyway.
    vec2 p = uCamPos.xz + rd.xz * min(t, 420.0);

    // Forest floor: dirt, fallen leaves, gravel and sticks. Without hardware
    // anisotropic filtering a negative LOD bias keeps the mid-ground crisp.
    vec3 ground = texture(uGround, p / uTile, uLodBias).rgb;

    // Slow colour drifts keep the tiled floor from looking stamped down.
    float drift = vnoise(p * 0.062 + vec2(3.7, 1.9));
    ground *= 1.0 + (drift - 0.5) * 0.34;
    ground *= mix(vec3(1.04, 1.01, 0.95), vec3(0.96, 0.99, 0.98), smoothstep(0.25, 0.75, drift));
    // Gentle daylight lift so the floor sits well under the pale sky.
    ground = ground * 1.1 + vec3(0.014, 0.013, 0.006);

    // Distance haze swallows the plane at the horizon.
    float fog = 1.0 - exp(-pow(t * uFogDensity, uFogPower));
    col = mix(ground, horizonCol, fog);

    // Feed the true ground depth to the depth buffer so grass can root in it.
    vec3 worldPos = vec3(uCamPos.x + rd.x * t, 0.0, uCamPos.z + rd.z * t);
    vec4 clip = uViewProj * vec4(worldPos, 1.0);
    gl_FragDepth = clamp(clip.z / clip.w * 0.5 + 0.5, 0.0, 1.0);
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
    gl_FragDepth = 1.0;
  }

  col = clamp(col, 0.0, 1.0);

  // A whisper of dithering keeps the sky gradient free of banding.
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
uniform vec3 uSunTint;

out vec3 vColor;
out vec3 vFogColor;
out float vFog;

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

  float heading = aParams.x;
  float lean = aParams.y;
  float height = aParams.z * fade;
  float width = aParams.w * fade;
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

  vec3 worldPos = vec3(xz.x, y, xz.y);
  gl_Position = uViewProj * vec4(worldPos, 1.0);

  // Shading: darker roots, brighter tips, a warm lift on blades leaning sunward.
  vec3 col = mix(cDeep, cMid, smoothstep(0.0, 0.5, t));
  col = mix(col, cTip, smoothstep(0.45, 1.0, t));
  float sunFacing = dot(leanDir, normalize(uSunHorizon.xz + vec2(1e-5)));
  col *= mix(0.68, 1.0, smoothstep(0.0, 0.45, t));
  col *= 0.94 + 0.10 * sunFacing + 0.12 * t;

  // Horizon haze, matched to the ground shader's directional glow.
  float fog = 1.0 - exp(-pow(dist * uFogDensity, uFogPower));
  vec2 hd = normalize(toCam + vec2(1e-5));
  float sdH = max(dot(hd, normalize(uSunHorizon.xz + vec2(1e-5))), 0.0);
  float glow = pow(sdH, 64.0) * 0.08 + pow(sdH, 10.0) * 0.05;

  vColor = col;
  vFog = fog;
  vFogColor = uHorizonCol + uSunTint * glow;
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
   WebGL renderer
   -------------------------------------------------------------------------- */

let renderer = null;
let contextLost = false;
let maxDevicePixelRatio = 2;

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
        const samples = Math.min(8, gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT));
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
function buildGrassInstances(layer) {
  const period = layer.cells * layer.cellSize;
  const half = period / 2;
  const rand = mulberry32(layer.seed * 7919 + 101);
  const mix = (a, b, t) => a + (b - a) * t;
  const data = [];

  for (let cz = 0; cz < layer.cells; cz++) {
    for (let cx = 0; cx < layer.cells; cx++) {
      for (let t = 0; t < layer.tufts; t++) {
        const tx = (cx + 0.08 + 0.84 * rand()) * layer.cellSize - half;
        const tz = (cz + 0.08 + 0.84 * rand()) * layer.cellSize - half;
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

function createGrassMesh(gl, layer) {
  const { data, instances, period } = buildGrassInstances(layer);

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

  return { vao, indexCount: indices.length, instances, period };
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

  const groundProgram = createProgram(gl, GROUND_VERTEX_SHADER, GROUND_FRAGMENT_SHADER);
  const grassProgram = createProgram(gl, GRASS_VERTEX_SHADER, GRASS_FRAGMENT_SHADER);

  const groundUniforms = getUniforms(gl, groundProgram, [
    'uCamPos', 'uCamRight', 'uCamUp', 'uCamForward',
    'uSunDir', 'uSunHorizon', 'uTanHalfFov', 'uAspect',
    'uViewProj', 'uGround', 'uTile', 'uLodBias', 'uFogDensity', 'uFogPower',
  ]);
  const grassUniforms = getUniforms(gl, grassProgram, [
    'uViewProj', 'uCamPos', 'uSunHorizon', 'uTime', 'uPeriod',
    'uFadeStart', 'uFadeEnd', 'uWind', 'uWindDir',
    'uFogDensity', 'uFogPower', 'uHorizonCol', 'uSunTint',
  ]);

  // Fullscreen triangle for the ray-cast ground and sky.
  const groundVao = gl.createVertexArray();
  gl.bindVertexArray(groundVao);
  const groundBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, groundBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(groundProgram, 'aPos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
  gl.bindVertexArray(null);

  const grassLayers = GRASS_LAYERS.map((layer) => ({
    layer,
    mesh: createGrassMesh(gl, layer),
  }));

  const software = isSoftwareRenderer(gl);
  if (software) maxDevicePixelRatio = 1;
  const aniso = software
    ? null
    : (gl.getExtension('EXT_texture_filter_anisotropic') ||
      gl.getExtension('WEBKIT_EXT_texture_filter_anisotropic'));
  const groundTexture = createGroundTexture(gl, aniso);
  // Without anisotropic filtering a negative LOD bias keeps the mid-ground crisp.
  const lodBias = aniso ? 0 : -0.65;

  return {
    gl, groundProgram, grassProgram, groundUniforms, grassUniforms,
    groundVao, grassLayers, groundTexture, lodBias,
  };
}

function initRenderer() {
  try {
    renderer = createRenderer();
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
    gl, groundProgram, grassProgram, groundUniforms, grassUniforms,
    groundVao, grassLayers, groundTexture, lodBias,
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

  gl.viewport(0, 0, canvas.width, canvas.height);
  gl.enable(gl.DEPTH_TEST);
  gl.depthFunc(gl.LEQUAL);
  gl.depthMask(true);
  gl.disable(gl.BLEND);
  gl.disable(gl.CULL_FACE);
  gl.clearDepth(1.0);
  gl.clear(gl.DEPTH_BUFFER_BIT);

  // ---- Pass 1: sky + infinite textured ground (writes real depth) ----
  gl.useProgram(groundProgram);
  gl.bindVertexArray(groundVao);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, groundTexture);

  gl.uniform3f(groundUniforms.uCamPos, pose.x, pose.y, pose.z);
  gl.uniform3f(groundUniforms.uCamRight, rightX, rightY, rightZ);
  gl.uniform3f(groundUniforms.uCamUp, upX, upY, upZ);
  gl.uniform3f(groundUniforms.uCamForward, forwardX, forwardY, forwardZ);
  gl.uniform3f(groundUniforms.uSunDir, SUN_DIR[0], SUN_DIR[1], SUN_DIR[2]);
  gl.uniform3f(groundUniforms.uSunHorizon, SUN_HORIZON[0], SUN_HORIZON[1], SUN_HORIZON[2]);
  gl.uniform1f(groundUniforms.uTanHalfFov, tanHalfFov);
  gl.uniform1f(groundUniforms.uAspect, aspect);
  gl.uniformMatrix4fv(groundUniforms.uViewProj, false, viewProj);
  gl.uniform1i(groundUniforms.uGround, 0);
  gl.uniform1f(groundUniforms.uTile, GROUND_TILE_METERS);
  gl.uniform1f(groundUniforms.uLodBias, lodBias);
  gl.uniform1f(groundUniforms.uFogDensity, FOG_DENSITY);
  gl.uniform1f(groundUniforms.uFogPower, FOG_POWER);

  gl.drawArrays(gl.TRIANGLES, 0, 3);

  // ---- Pass 2: instanced grass tufts rooted in the ground ----
  gl.useProgram(grassProgram);
  gl.depthFunc(gl.LEQUAL);

  gl.uniformMatrix4fv(grassUniforms.uViewProj, false, viewProj);
  gl.uniform3f(grassUniforms.uCamPos, pose.x, pose.y, pose.z);
  gl.uniform3f(grassUniforms.uSunHorizon, SUN_HORIZON[0], SUN_HORIZON[1], SUN_HORIZON[2]);
  gl.uniform1f(grassUniforms.uTime, reduceMotion ? 0 : (now / 1000) % 3600);
  gl.uniform1f(grassUniforms.uWind, reduceMotion ? 0.2 : 1);
  gl.uniform2f(grassUniforms.uWindDir, WIND_DIRECTION[0], WIND_DIRECTION[1]);
  gl.uniform1f(grassUniforms.uFogDensity, FOG_DENSITY);
  gl.uniform1f(grassUniforms.uFogPower, FOG_POWER);
  gl.uniform3f(grassUniforms.uHorizonCol, HORIZON_COLOR[0], HORIZON_COLOR[1], HORIZON_COLOR[2]);
  gl.uniform3f(grassUniforms.uSunTint, SUN_TINT[0], SUN_TINT[1], SUN_TINT[2]);

  for (const { layer, mesh } of grassLayers) {
    gl.uniform1f(grassUniforms.uPeriod, mesh.period);
    gl.uniform1f(grassUniforms.uFadeStart, layer.fadeStart);
    gl.uniform1f(grassUniforms.uFadeEnd, layer.fadeEnd);
    gl.bindVertexArray(mesh.vao);
    gl.drawElementsInstanced(gl.TRIANGLES, mesh.indexCount, gl.UNSIGNED_SHORT, 0, mesh.instances);
  }
  gl.bindVertexArray(null);
}

/* --------------------------------------------------------------------------
   Resize & main loop
   -------------------------------------------------------------------------- */

function resize() {
  viewWidth = Math.max(1, root.clientWidth);
  viewHeight = Math.max(1, root.clientHeight);
  const dpr = Math.min(window.devicePixelRatio || 1, maxDevicePixelRatio);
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
