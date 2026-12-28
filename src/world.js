import * as THREE from 'three';
import { WORLD } from './config.js';
import * as TX from './textures.js';
import { mulberry32, clamp, lerp, TAU } from './utils.js';
import { ParticleSystem } from './particles.js';
import {
  terrainHeightAt, terrainBaseHeight, buildTerrain, buildSky, buildWater, buildGrass,
  buildDistantForest, buildDust, pathZ,
} from './terrain.js';
import { buildWorldContent, worldContentMethods } from './world-content.js';

export { pathZ };

const _col = new THREE.Color();

export class World {
  constructor(scene) {
    this.scene = scene;
    this.rng = mulberry32(20261228);
    this.colliders = [];
    this.aimMeshes = [];
    this.harvestNodes = [];
    this.interactables = [];
    this.fires = [];
    this.barricades = [];
    this.onFireOut = null;
    this.time = 0;

    this._buildTextures();
    this._buildMaterials();

    this.fog = new THREE.FogExp2(0xc8b18c, 0.011);
    scene.fog = this.fog;

    // World geometry
    this.waterLevel = terrainBaseHeight(WORLD.pond.x, WORLD.pond.z) - 1.02;
    this.terrain = buildTerrain(scene, this.tex.ground);
    this.sky = buildSky(scene, this.tex.star);
    this.water = buildWater(scene, this.waterLevel);
    buildGrass(scene, this.rng, this.waterLevel, 2400);
    const forest = buildDistantForest(scene, this.rng, 52);
    for (const p of forest) this.addCollider(p.x, p.z, p.r, { kind: 'bgTree' });
    this.dust = buildDust(scene, this.tex.particle);

    // Particle pools
    this.debris = new ParticleSystem(scene, { max: 520, texture: this.tex.particle, renderOrder: 4 });
    this.smoke = new ParticleSystem(scene, { max: 300, texture: this.tex.smoke, renderOrder: 5 });
    this.glow = new ParticleSystem(scene, { max: 360, texture: this.tex.particle, blending: THREE.AdditiveBlending, renderOrder: 6 });

    this._buildLights();
    buildWorldContent(this);
  }

  // -------------------------------------------------------------------------
  terrainHeightAt(x, z) { return terrainHeightAt(x, z); }

  isWaterAt(x, z) {
    const dp = Math.hypot(x - WORLD.pond.x, z - WORLD.pond.z);
    return dp < 8.5 && terrainHeightAt(x, z) < this.waterLevel - 0.02;
  }

  addCollider(x, z, r, extra = {}) {
    const c = { x, z, r, active: true, kind: 'prop', ...extra };
    this.colliders.push(c);
    return c;
  }

  addLocalCollider(group, lx, lz, r, extra = {}) {
    const cos = Math.cos(group.rotation.y), sin = Math.sin(group.rotation.y);
    const x = group.position.x + lx * cos + lz * sin;
    const z = group.position.z - lx * sin + lz * cos;
    return this.addCollider(x, z, r, extra);
  }

  registerAim(mesh, type, data) {
    mesh.userData.aim = { type, data };
    this.aimMeshes.push(mesh);
  }

  // -------------------------------------------------------------------------
  _buildTextures() {
    const t = this.tex = {};
    t.ground = TX.makeGroundTextures();
    t.ground.repeat.set(36, 36);
    t.wood = TX.makeWoodTexture();
    t.bark = TX.makeBarkTexture();
    t.rust = TX.makeMetalTexture({ base: '#8d8176', rust: 0.64, ribs: 14, seed: 11 });
    t.roof = TX.makeMetalTexture({ base: '#98948b', rust: 0.48, ribs: 20, seed: 17 });
    t.container = TX.makeMetalTexture({ base: '#5d7b77', rust: 0.62, ribs: 16, seed: 23 });
    t.containerDoor = TX.makeMetalTexture({ base: '#55716e', rust: 0.74, ribs: 16, seed: 29, bottomGrime: 0.5 });
    t.drum = TX.makeMetalTexture({ base: '#6d5040', rust: 0.86, ribs: 0, seed: 31 });
    t.drumBlue = TX.makeMetalTexture({ base: '#4e6670', rust: 0.56, ribs: 0, seed: 37, rustColor: [152, 84, 46] });
    t.car = TX.makeMetalTexture({ base: '#7b5140', rust: 0.92, ribs: 0, seed: 41, bottomGrime: 0.5 });
    t.concrete = TX.makeConcreteTexture();
    t.clothTarp = TX.makeClothTexture({ base: '#837e64', seed: 23 });
    t.clothRed = TX.makeClothTexture({ base: '#8c4d3a', seed: 41, blood: 0.2 });
    t.skin = TX.makeSkinTexture();
    t.rock = TX.makeRockTexture();
    t.foliage = TX.makeFoliageTexture();
    t.glow = TX.makeGlowTexture();
    t.glowBlue = TX.makeGlowTexture('rgba(225,240,255,1)', 'rgba(120,160,255,0.6)', 'rgba(60,90,200,0)');
    t.flame = TX.makeFlameTexture();
    t.smoke = TX.makeSmokeTexture();
    t.star = TX.makeStarTexture();
    t.particle = TX.makeParticleTexture();
    t.roadSign = TX.makeRoadSignTexture();
    t.billboard = TX.makeSignBoardTexture(
      [{ text: 'QUARANTINE', size: 84 }, { text: 'NO EXIT  ·  SECTOR 07', size: 38 }],
      { bg: '#5d5c4e', fg: '#dad0b4', seed: 5 },
    );
    t.towerSign = TX.makeSignBoardTexture(
      [{ text: 'RESCUE BEACON', size: 50 }, { text: 'HOLD OUT UNTIL DAWN', size: 30 }],
      { bg: '#374846', fg: '#d8d3c0', seed: 9 },
    );
    t.stencilA = TX.makeStencilTexture('ROTWOOD 07');
    t.stencilB = TX.makeStencilTexture('FREIGHT', { alpha: 0.5 });
    t.crateLabel = TX.makeStencilTexture('SUPPLY', { color: '#2a2118', alpha: 0.82, w: 256, h: 112, font: '700 76px Impact, "Arial Narrow", sans-serif' });
    t.crateLabelMed = TX.makeStencilTexture('MED', { color: '#3a1a14', alpha: 0.86, w: 256, h: 112, font: '700 86px Impact, "Arial Narrow", sans-serif' });
  }

  _buildMaterials() {
    const t = this.tex;
    const std = (o) => new THREE.MeshStandardMaterial(o);
    const M = this.M = {};
    M.wood = std({ map: t.wood, bumpMap: t.wood, bumpScale: 0.035, roughness: 0.9 });
    M.woodDark = std({ map: t.wood, color: 0x978a7e, bumpMap: t.wood, bumpScale: 0.035, roughness: 0.93 });
    M.woodLight = std({ map: t.wood, color: 0xfff4e2, roughness: 0.88 });
    M.poleWood = std({ map: t.wood, color: 0x857c70, roughness: 0.96 });
    M.rustRed = std({ color: 0x8a3d2d, roughness: 0.72, metalness: 0.25 });
    M.bark = std({ map: t.bark, roughness: 1 });
    M.barkDark = std({ map: t.bark, color: 0x8f8a84, roughness: 1 });
    M.deadWood = std({ map: t.bark, color: 0xb7b0a6, roughness: 1 });
    M.pineA = std({ map: t.foliage, color: 0x7c875f, roughness: 1, flatShading: true });
    M.pineB = std({ map: t.foliage, color: 0x667550, roughness: 1, flatShading: true });
    M.pineC = std({ map: t.foliage, color: 0x8b8b5c, roughness: 1, flatShading: true });
    M.bushLeaf = std({ map: t.foliage, color: 0x5e7150, roughness: 1, flatShading: true });
    M.moss = std({ color: 0x6e7345, roughness: 1, flatShading: true });
    M.berry = std({ color: 0xb52328, roughness: 0.42, emissive: 0x350505 });
    M.metalDark = std({ map: t.rust, color: 0x77726c, metalness: 0.55, roughness: 0.68, bumpMap: t.rust, bumpScale: 0.04 });
    M.metalGrey = std({ map: t.roof, color: 0xb5b0a6, metalness: 0.58, roughness: 0.6, bumpMap: t.roof, bumpScale: 0.04 });
    M.metalRust = std({ map: t.rust, metalness: 0.45, roughness: 0.78, bumpMap: t.rust, bumpScale: 0.05 });
    M.roof = std({ map: t.roof, color: 0xd0cbc1, metalness: 0.5, roughness: 0.65, bumpMap: t.roof, bumpScale: 0.06 });
    M.container = std({ map: t.container, metalness: 0.4, roughness: 0.74, bumpMap: t.container, bumpScale: 0.07 });
    M.containerDoor = std({ map: t.containerDoor, metalness: 0.45, roughness: 0.72, bumpMap: t.containerDoor, bumpScale: 0.07 });
    M.drum = std({ map: t.drum, roughness: 0.8, metalness: 0.45 });
    M.drumBlue = std({ map: t.drumBlue, roughness: 0.7, metalness: 0.45 });
    M.car = std({ map: t.car, bumpMap: t.car, bumpScale: 0.06, metalness: 0.4, roughness: 0.78 });
    M.concrete = std({ map: t.concrete, bumpMap: t.concrete, bumpScale: 0.05, roughness: 0.95 });
    M.rock = std({ map: t.rock, bumpMap: t.rock, bumpScale: 0.08, roughness: 0.96, flatShading: true });
    M.rockDark = std({ map: t.rock, color: 0x9a948c, bumpMap: t.rock, bumpScale: 0.08, roughness: 0.96, flatShading: true });
    M.clothTarp = std({ map: t.clothTarp, bumpMap: t.clothTarp, bumpScale: 0.03, roughness: 1, side: THREE.DoubleSide });
    M.clothRed = std({ map: t.clothRed, roughness: 1, side: THREE.DoubleSide });
    M.rubber = std({ color: 0x1b1b1a, roughness: 0.94 });
    M.glass = std({ color: 0x17242a, roughness: 0.16, metalness: 0.4, transparent: true, opacity: 0.74 });
    M.waterDark = std({ color: 0x223a35, roughness: 0.12, metalness: 0.4 });
    M.puddle = std({ color: 0x263a3b, roughness: 0.08, metalness: 0.55, transparent: true, opacity: 0.78 });
    M.ash = std({ color: 0x2a2621, roughness: 1 });
    M.coalBed = std({ color: 0x240f08, emissive: 0xff5a1a, emissiveIntensity: 1.4, roughness: 0.95 });
    M.emberGlow = std({ color: 0x1b0c07, emissive: 0xff5e1a, emissiveIntensity: 2.0, roughness: 0.8 });
    M.emissiveRed = std({ color: 0x380604, emissive: 0xff2f1a, emissiveIntensity: 3.5, roughness: 0.4 });
    M.lanternGlass = std({ color: 0x5a3b18, emissive: 0xffb45e, emissiveIntensity: 2.3, roughness: 0.3, transparent: true, opacity: 0.9 });
    M.bottle = std({ color: 0x31503a, roughness: 0.22, metalness: 0.1, transparent: true, opacity: 0.85 });
    M.paper = std({ color: 0xc5ba9e, roughness: 0.92 });
  }

  _buildLights() {
    this.hemi = new THREE.HemisphereLight(0xa7c2df, 0x6a583f, 1.05);
    this.scene.add(this.hemi);

    const sun = this.sun = new THREE.DirectionalLight(0xffd8a4, 3.1);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    const sc = sun.shadow.camera;
    sc.left = -36; sc.right = 36; sc.top = 36; sc.bottom = -36; sc.near = 1; sc.far = 145;
    sc.updateProjectionMatrix();
    sun.shadow.bias = -0.00045;
    sun.shadow.normalBias = 0.045;
    this.scene.add(sun);
    this.scene.add(sun.target);

    const moon = this.moon = new THREE.DirectionalLight(0x8fa6d8, 0);
    this.scene.add(moon);
    this.scene.add(moon.target);

    this.lanternLight = new THREE.PointLight(0xffb45e, 0, 10, 2);
    this.scene.add(this.lanternLight);
  }

  // -------------------------------------------------------------------------
  applyEnv(env, camera, focus) {
    const sky = this.sky;
    sky.sky.position.copy(camera.position);
    sky.stars.position.copy(camera.position);
    const u = sky.uniforms;
    u.uSunDir.value.copy(env.sunDir);
    u.uMoonDir.value.copy(env.moonDir);
    u.uZenith.value.copy(env.zenith);
    u.uHorizon.value.copy(env.horizon);
    u.uGround.value.copy(env.groundColor);
    u.uSunColor.value.copy(env.sunColor);
    u.uCloudLit.value.copy(env.cloudLit);
    u.uCloudDark.value.copy(env.cloudDark);
    u.uNight.value = env.nightAmt;
    u.uTime.value = this.time;
    sky.starMat.opacity = Math.pow(env.nightAmt, 1.5) * 0.95;

    this.fog.color.copy(env.fogColor);
    this.fog.density = env.fogDensity;

    this.sun.color.copy(env.sunColor);
    this.sun.intensity = env.sunIntensity;
    this.sun.position.copy(focus).addScaledVector(env.lightDir, 58);
    this.sun.target.position.copy(focus);
    this.sun.target.updateMatrixWorld();

    this.moon.position.copy(focus).addScaledVector(env.moonDir, 52);
    this.moon.target.position.copy(focus);
    this.moon.target.updateMatrixWorld();
    this.moon.intensity = env.moonIntensity;

    this.hemi.color.copy(env.hemiSky);
    this.hemi.groundColor.copy(env.hemiGround);
    this.hemi.intensity = env.hemiIntensity;

    const w = this.water.uniforms;
    w.uTime.value = this.time;
    w.uDeep.value.setHex(0x1c3132).lerp(_col.setHex(0x070d15), env.nightAmt);
    w.uShallow.value.setHex(0x46635a).lerp(_col.setHex(0x152333), env.nightAmt);
    w.uSky.value.copy(env.horizon).lerp(env.zenith, 0.45);
    w.uSunDir.value.copy(env.lightDir);
    w.uSunColor.value.copy(env.sunColor).multiplyScalar(0.35 + env.dayFactor * 0.65);
    w.uFogColor.value.copy(env.fogColor);
    w.uFogDensity.value = env.fogDensity;
  }

  updateContent(dt, elapsed, env, camera, renderer) {
    worldContentMethods.updateContent.call(this, dt, elapsed, env, camera, renderer);
  }

  update(dt, elapsed, env, camera, focus, renderer) {
    this.time = elapsed;
    this.applyEnv(env, camera, focus);
    this.updateContent(dt, elapsed, env, camera, renderer);

    // Particles
    const h = renderer.domElement.clientHeight || window.innerHeight;
    this.debris.update(dt, camera, h);
    this.smoke.update(dt, camera, h);
    this.glow.update(dt, camera, h);

    // Floating dust around the camera
    if (this.dust) {
      const { positions, seeds, count } = this.dust;
      const cx = camera.position.x, cy = camera.position.y, cz = camera.position.z;
      for (let i = 0; i < count; i++) {
        let x = positions[i * 3], y = positions[i * 3 + 1], z = positions[i * 3 + 2];
        const s = seeds[i];
        x += dt * (0.25 + (s % 1) * 0.35);
        y += Math.sin(elapsed * 0.6 + s) * dt * 0.12;
        z += dt * 0.12 * Math.cos(elapsed * 0.3 + s);
        if (x - cx > 17) x -= 34; else if (x - cx < -17) x += 34;
        if (z - cz > 17) z -= 34; else if (z - cz < -17) z += 34;
        if (y - cy > 7.5) y -= 7; else if (y - cy < -1) y += 7;
        positions[i * 3] = x; positions[i * 3 + 1] = y; positions[i * 3 + 2] = z;
      }
      this.dust.points.geometry.attributes.position.needsUpdate = true;
    }
  }

  reset() {
    worldContentMethods.resetContent.call(this);
  }
}

Object.assign(World.prototype, worldContentMethods);
