import * as THREE from 'three';
import { TIME } from './config.js';
import { clamp, lerp, smoothstep } from './utils.js';

// Colour script for the valley across a full day. Everything is interpolated
// between dusk, golden hour and deep night palettes.
const C = {
  dayZenith: new THREE.Color(0x3d6f9f),
  dayHorizon: new THREE.Color(0xe6bf8e),
  dayFog: new THREE.Color(0xc8b18c),
  dayGround: new THREE.Color(0x86785e),
  dayHemiSky: new THREE.Color(0xa7c2df),
  dayHemiGround: new THREE.Color(0x6a583f),
  daySun: new THREE.Color(0xffd8a4),
  dayCloudLit: new THREE.Color(0xffe0b8),
  dayCloudDark: new THREE.Color(0x82737a),

  goldZenith: new THREE.Color(0x4e6d90),
  goldHorizon: new THREE.Color(0xf4aa5d),
  goldFog: new THREE.Color(0xd09a65),
  goldGround: new THREE.Color(0x80664c),
  goldHemiSky: new THREE.Color(0xe2ad7c),
  goldHemiGround: new THREE.Color(0x5c4632),
  goldSun: new THREE.Color(0xffb063),
  goldCloudLit: new THREE.Color(0xffb26c),
  goldCloudDark: new THREE.Color(0x6a5560),

  nightZenith: new THREE.Color(0x050a14),
  nightHorizon: new THREE.Color(0x142133),
  nightFog: new THREE.Color(0x0f1724),
  nightGround: new THREE.Color(0x0a0e15),
  nightHemiSky: new THREE.Color(0x33476b),
  nightHemiGround: new THREE.Color(0x15130f),
  nightSun: new THREE.Color(0x7f96c2),
  nightCloudLit: new THREE.Color(0x3c4b63),
  nightCloudDark: new THREE.Color(0x111925),
};

export function createEnv() {
  return {
    elapsed: 0,
    hour: TIME.startHour,
    day: 1,
    night: false,
    dayFactor: 1,
    nightAmt: 0,
    justNightfall: false,
    sunDir: new THREE.Vector3(0, 1, 0),
    lightDir: new THREE.Vector3(0, 1, 0),
    moonDir: new THREE.Vector3(0, 1, 0),
    sunColor: new THREE.Color(),
    zenith: new THREE.Color(),
    horizon: new THREE.Color(),
    fogColor: new THREE.Color(),
    groundColor: new THREE.Color(),
    hemiSky: new THREE.Color(),
    hemiGround: new THREE.Color(),
    cloudLit: new THREE.Color(),
    cloudDark: new THREE.Color(),
    sunIntensity: 3,
    moonIntensity: 0,
    hemiIntensity: 1,
    fogDensity: 0.01,
    exposure: 1.05,
    lightWarmth: 0.5,
  };
}

function mix3(out, a, b, t) {
  out.copy(a).lerp(b, t);
  return out;
}

// Convert elapsed run time into in-world clock, lighting rig and palette.
export function updateEnv(env, elapsed) {
  env.elapsed = elapsed;
  const totalHours = TIME.startHour + (elapsed / TIME.dayLength) * 24;
  env.day = Math.floor(totalHours / 24) + 1;
  env.hour = ((totalHours % 24) + 24) % 24;
  env.night = env.hour >= TIME.nightStart || env.hour < TIME.nightEnd;

  const a = ((env.hour - 6) / 12) * Math.PI;
  const elev = Math.sin(a); // -1 .. 1
  const cosA = Math.cos(a);

  // dayFactor: 1 in full daylight, 0 deep night, with long dusk/dawn shoulders
  const dayF = smoothstep(-0.30, 0.08, elev);
  env.dayFactor = dayF;
  env.nightAmt = 1 - dayF;

  // lowSun peaks when the sun hangs near the horizon (Rust golden hour)
  const lowSun = clamp(1 - smoothstep(0.06, 0.62, Math.max(elev, 0)), 0, 1);
  env.lightWarmth = lowSun;

  // Sky sun direction: stylised low arc so sunset lingers over the valley.
  const skyY = elev > 0 ? 0.055 + 0.54 * Math.pow(elev, 2.2) : elev * 0.42;
  env.sunDir.set(cosA * 0.9, skyY, -0.70 - 0.14 * cosA).normalize();

  // Directional light comes from slightly higher so shadows stay usable.
  env.lightDir.set(cosA * 0.9, Math.max(skyY, 0.14) + 0.06, -0.70 - 0.14 * cosA).normalize();

  // Moon roughly opposite the sun, kept above the horizon at night.
  env.moonDir.set(-cosA * 0.75, Math.max(-elev, 0.22) + 0.2, 0.55 + 0.1 * cosA).normalize();

  // Palette
  if (lowSun > 0) {
    mix3(env.zenith, C.dayZenith, C.goldZenith, lowSun * 0.75);
    mix3(env.horizon, C.dayHorizon, C.goldHorizon, lowSun * 0.88);
    mix3(env.fogColor, C.dayFog, C.goldFog, lowSun * 0.82);
    mix3(env.groundColor, C.dayGround, C.goldGround, lowSun * 0.8);
    mix3(env.hemiSky, C.dayHemiSky, C.goldHemiSky, lowSun * 0.85);
    mix3(env.hemiGround, C.dayHemiGround, C.goldHemiGround, lowSun * 0.8);
    mix3(env.sunColor, C.daySun, C.goldSun, lowSun * 0.95);
    mix3(env.cloudLit, C.dayCloudLit, C.goldCloudLit, lowSun * 0.9);
    mix3(env.cloudDark, C.dayCloudDark, C.goldCloudDark, lowSun * 0.8);
  } else {
    env.zenith.copy(C.dayZenith);
    env.horizon.copy(C.dayHorizon);
    env.fogColor.copy(C.dayFog);
    env.groundColor.copy(C.dayGround);
    env.hemiSky.copy(C.dayHemiSky);
    env.hemiGround.copy(C.dayHemiGround);
    env.sunColor.copy(C.daySun);
    env.cloudLit.copy(C.dayCloudLit);
    env.cloudDark.copy(C.dayCloudDark);
  }

  // Fade toward night palette. Use a slightly sharper curve at night.
  const nightMix = 1 - dayF;
  env.zenith.lerp(C.nightZenith, nightMix);
  env.horizon.lerp(C.nightHorizon, nightMix);
  env.fogColor.lerp(C.nightFog, nightMix);
  env.groundColor.lerp(C.nightGround, nightMix);
  env.hemiSky.lerp(C.nightHemiSky, nightMix);
  env.hemiGround.lerp(C.nightHemiGround, nightMix);
  env.cloudLit.lerp(C.nightCloudLit, nightMix);
  env.cloudDark.lerp(C.nightCloudDark, nightMix);

  env.sunIntensity = 3.25 * smoothstep(-0.02, 0.24, elev);
  env.moonIntensity = 0.62 * Math.pow(nightMix, 1.2);
  env.hemiIntensity = lerp(0.42, 1.12, dayF);
  env.fogDensity = lerp(0.0165, 0.0102, dayF);
  env.exposure = lerp(1.14, 1.02, dayF);

  return env;
}

export function periodLabel(env) {
  if (env.night) return 'NIGHTFALL';
  if (env.hour < 7.5) return 'DAWN';
  if (env.hour >= 17) return 'GOLDEN HOUR';
  if (env.hour >= 12) return 'AFTERNOON';
  return 'DAYLIGHT';
}
