import * as THREE from 'three';
import { WORLD } from './config.js';
import { clamp, fbm, hash2, lerp, smoothstep, TAU, valueNoise } from './utils.js';

const _c = new THREE.Color();
const _c2 = new THREE.Color();

// The dirt road that cuts through the valley.
export function pathZ(x) {
  return 3.9 + Math.sin(x * 0.055 + 0.2) * 4.2 + Math.sin(x * 0.13 + 0.4) * 1.15;
}

function rawRoll(x, z) {
  return (
    Math.sin(x * 0.052 + 0.3) * Math.cos(z * 0.048 - 0.4) * 2.0 +
    Math.sin(x * 0.125 + 1.7) * Math.cos(z * 0.108 - 0.6) * 0.85 +
    Math.sin((x + z) * 0.034 + 0.8) * 1.25 +
    (fbm((x + 90) * 0.028, (z + 90) * 0.028, 3) - 0.5) * 2.4
  );
}

// Height without the pond depression (used to anchor the water plane).
export function terrainBaseHeight(x, z) {
  let h = rawRoll(x, z);
  const db = Math.hypot(x - WORLD.base.x, z - WORLD.base.z);
  const flat = 1 - smoothstep(15, 29, db);
  h = lerp(h, 0, flat);
  const r = Math.hypot(x, z);
  const rim = smoothstep(61, 98, r);
  h += rim * rim * 26 + rim * (fbm((x + 20) * 0.055, (z - 15) * 0.055, 3) - 0.45) * 13;
  return h;
}

export function terrainHeightAt(x, z) {
  let h = terrainBaseHeight(x, z);
  const dp = Math.hypot(x - WORLD.pond.x, z - WORLD.pond.z);
  const basin = 1 - smoothstep(2.4, 7.9, dp + (valueNoise(x * 0.25, z * 0.25) - 0.5) * 1.2);
  h -= basin * 2.15;
  return h;
}

// ---------------------------------------------------------------------------
// Terrain mesh
// ---------------------------------------------------------------------------
const PALETTE = {
  grassA: new THREE.Color(0xa29c6e),
  grassB: new THREE.Color(0x838a5e),
  dry: new THREE.Color(0xb3a173),
  dirt: new THREE.Color(0x9c8362),
  path: new THREE.Color(0xb29a76),
  baseDirt: new THREE.Color(0x907858),
  rock: new THREE.Color(0x958f85),
  highRock: new THREE.Color(0x857f77),
  mud: new THREE.Color(0x6c5a44),
};

export function buildTerrain(scene, groundTex) {
  const SIZE = 240, SEG = 156;
  const geo = new THREE.PlaneGeometry(SIZE, SIZE, SEG, SEG);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const h = terrainHeightAt(x, z);
    pos.setY(i, h);

    const n1 = fbm(x * 0.045 + 11.3, z * 0.045 - 3.1, 3);
    const n2 = fbm(x * 0.11 - 7.1, z * 0.11 + 5.4, 3);
    const n3 = valueNoise(x * 0.9, z * 0.9);

    // grass base with large patchy variation
    _c.copy(PALETTE.grassA).lerp(PALETTE.grassB, smoothstep(0.32, 0.68, n1));
    _c.lerp(PALETTE.dry, smoothstep(0.52, 0.8, n2) * 0.62);
    _c.lerp(PALETTE.dirt, smoothstep(0.6, 0.82, fbm(x * 0.075 + 10, z * 0.075 - 4, 3)) * 0.55);

    // dirt road with noisy shoulders
    const pz = pathZ(x);
    const pathDist = Math.abs(z - pz) + (n2 - 0.5) * 1.3 + (n3 - 0.5) * 0.5;
    const pathMask = (1 - smoothstep(1.15, 2.65, pathDist)) * (0.82 + 0.18 * n3);
    _c.lerp(PALETTE.path, clamp(pathMask, 0, 1) * 0.95);

    // swept dirt around the camp
    const db = Math.hypot(x - WORLD.base.x, z - WORLD.base.z);
    const baseMask = 1 - smoothstep(7.5, 13.5, db + (n2 - 0.5) * 4.5);
    _c.lerp(PALETTE.baseDirt, baseMask * 0.88);

    // muddy banks around the pond
    const dp = Math.hypot(x - WORLD.pond.x, z - WORLD.pond.z);
    const mudMask = 1 - smoothstep(5.2, 9.6, dp + (n1 - 0.5) * 2.2);
    _c.lerp(PALETTE.mud, mudMask * 0.86);

    // rock on steep ground, rim and high mountains
    const r = Math.hypot(x, z);
    const eps = 1.4;
    const dx = terrainHeightAt(x + eps, z) - terrainHeightAt(x - eps, z);
    const dz = terrainHeightAt(x, z + eps) - terrainHeightAt(x, z - eps);
    const slope = Math.sqrt(dx * dx + dz * dz) / (2 * eps);
    let rockMask = smoothstep(0.24, 0.58, slope);
    rockMask = Math.max(rockMask, smoothstep(55, 68, r) * 0.85);
    const rim = smoothstep(60, 82, r);
    rockMask = Math.max(rockMask, rim * 0.9);
    _c2.copy(PALETTE.rock).lerp(PALETTE.highRock, smoothstep(0.45, 0.8, n2 + rim * 0.3));
    _c.lerp(_c2, clamp(rockMask, 0, 1));

    // subtle luminance breakup
    const b = 0.88 + 0.24 * n3;
    colors[i * 3] = _c.r * b;
    colors[i * 3 + 1] = _c.g * b;
    colors[i * 3 + 2] = _c.b * b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  geo.computeBoundingSphere();

  const mat = new THREE.MeshStandardMaterial({
    map: groundTex,
    bumpMap: groundTex,
    bumpScale: 0.55,
    vertexColors: true,
    roughness: 0.97,
    metalness: 0,
    color: 0xffffff,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  mesh.name = 'terrain';
  scene.add(mesh);
  return mesh;
}

// ---------------------------------------------------------------------------
// Sky dome with procedural clouds, sun disc, moon and stars
// ---------------------------------------------------------------------------
export function buildSky(scene, starTex) {
  const uniforms = {
    uSunDir: { value: new THREE.Vector3(0, 1, 0) },
    uMoonDir: { value: new THREE.Vector3(0, 1, 0) },
    uZenith: { value: new THREE.Color(0x3d6f9f) },
    uHorizon: { value: new THREE.Color(0xe6bf8e) },
    uGround: { value: new THREE.Color(0x86785e) },
    uSunColor: { value: new THREE.Color(0xffd8a4) },
    uCloudLit: { value: new THREE.Color(0xffe0b8) },
    uCloudDark: { value: new THREE.Color(0x82737a) },
    uNight: { value: 0 },
    uTime: { value: 0 },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    side: THREE.BackSide,
    depthWrite: false,
    depthTest: false,
    fog: false,
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uSunDir, uMoonDir, uZenith, uHorizon, uGround, uSunColor, uCloudLit, uCloudDark;
      uniform float uNight, uTime;
      varying vec3 vDir;

      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
                   mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
      }
      float fbm(vec2 p) {
        float v = 0.0; float a = 0.5;
        for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + vec2(13.7, 7.1); a *= 0.5; }
        return v;
      }

      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        float up = clamp(h, 0.0, 1.0);
        float sd = max(dot(d, uSunDir), 0.0);

        vec3 col = mix(uHorizon, uZenith, pow(up, 0.43));
        // warm sun-side horizon glow
        col = mix(col, uSunColor * 1.06, exp(-abs(h) * 6.5) * pow(sd, 2.6) * 0.62 * (1.0 - uNight * 0.86));
        if (h < 0.0) col = mix(col, uGround, smoothstep(0.0, -0.17, h));

        // layered cloud deck projected on the dome
        vec2 cp = d.xz / (max(h, 0.02) + 0.22) * 1.1 + vec2(uTime * 0.006, 0.0);
        float f1 = fbm(cp * 1.3 + vec2(4.1, 2.3));
        float f2 = fbm(cp * 3.1 - vec2(1.7, 5.2));
        float cover = smoothstep(0.47, 0.70, f1 * 0.75 + f2 * 0.32);
        float mask = smoothstep(0.012, 0.13, h) * (1.0 - smoothstep(0.58, 0.98, up));
        float lit = pow(sd, 2.3);
        vec3 cCol = mix(uCloudDark, uCloudLit, clamp(0.25 + lit * 0.9 + (f2 - 0.5) * 0.55, 0.0, 1.0));
        col = mix(col, cCol, cover * mask * 0.68);

        // sun: disc + bloom + faint corona
        vec3 sun = uSunColor * (pow(sd, 1800.0) * 26.0 + pow(sd, 160.0) * 1.1 + pow(sd, 28.0) * 0.28 + pow(sd, 6.0) * 0.08);
        col += sun * smoothstep(-0.06, 0.02, uSunDir.y);

        // moon at night
        float md = max(dot(d, uMoonDir), 0.0);
        vec3 moon = vec3(0.72, 0.82, 1.0) * (pow(md, 2800.0) * 12.0 + pow(md, 130.0) * 0.38 + pow(md, 14.0) * 0.07);
        col += moon * uNight;

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(400, 32, 18), mat);
  sky.frustumCulled = false;
  sky.renderOrder = -100;
  scene.add(sky);

  // Stars
  const starCount = 850;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const a = Math.random() * TAU;
    const y = 0.05 + Math.random() * 0.95;
    const rr = Math.sqrt(1 - y * y);
    starPos[i * 3] = Math.cos(a) * rr * 380;
    starPos[i * 3 + 1] = y * 380;
    starPos[i * 3 + 2] = Math.sin(a) * rr * 380;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({
    map: starTex, size: 2.1, sizeAttenuation: false, transparent: true, opacity: 0,
    depthWrite: false, blending: THREE.AdditiveBlending, color: 0xdbe7ff, fog: false,
  });
  const stars = new THREE.Points(starGeo, starMat);
  stars.frustumCulled = false;
  stars.renderOrder = -90;
  scene.add(stars);

  return { sky, stars, starMat, uniforms };
}

// ---------------------------------------------------------------------------
// Pond surface (animated stylised shader)
// ---------------------------------------------------------------------------
export function buildWater(scene, waterLevel) {
  const uniforms = {
    uTime: { value: 0 },
    uDeep: { value: new THREE.Color(0x1c3132) },
    uShallow: { value: new THREE.Color(0x3f5b53) },
    uSky: { value: new THREE.Color(0x8fa6b5) },
    uSunDir: { value: new THREE.Vector3(0, 1, 0) },
    uSunColor: { value: new THREE.Color(0xffd8a4) },
    uFogColor: { value: new THREE.Color(0xc8b18c) },
    uFogDensity: { value: 0.01 },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    vertexShader: /* glsl */ `
      uniform float uTime;
      varying vec3 vWorld;
      void main() {
        vec3 p = position;
        vec4 wp = modelMatrix * vec4(p, 1.0);
        wp.y += sin(wp.x * 1.6 + uTime * 1.2) * 0.025 + cos(wp.z * 1.9 - uTime * 0.9) * 0.02;
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime, uFogDensity;
      uniform vec3 uDeep, uShallow, uSky, uSunDir, uSunColor, uFogColor;
      varying vec3 vWorld;
      void main() {
        vec2 p = vWorld.xz;
        float t = uTime;
        float h = sin(p.x * 1.45 + t * 1.1) * 0.5 + sin(p.y * 1.95 - t * 0.8) * 0.38 + sin((p.x + p.y) * 2.9 + t * 1.7) * 0.12;
        float dx = cos(p.x * 1.45 + t * 1.1) * 1.45 * 0.5 + cos((p.x + p.y) * 2.9 + t * 1.7) * 2.9 * 0.12;
        float dz = cos(p.y * 1.95 - t * 0.8) * 1.95 * 0.38 + cos((p.x + p.y) * 2.9 + t * 1.7) * 2.9 * 0.12;
        vec3 n = normalize(vec3(-dx * 0.085, 1.0, -dz * 0.085));
        vec3 viewDir = normalize(cameraPosition - vWorld);
        float fres = pow(1.0 - max(dot(viewDir, n), 0.0), 3.0);
        vec3 col = mix(uDeep, uShallow, 0.5 + 0.5 * h);
        col = mix(col, uSky, clamp(fres * 0.85, 0.0, 0.85));
        float spec = pow(max(dot(reflect(-viewDir, n), uSunDir), 0.0), 110.0);
        col += uSunColor * spec * 2.6;
        float glint = pow(max(dot(reflect(-viewDir, n), uSunDir), 0.0), 14.0);
        col += uSunColor * glint * 0.18;
        float dist = length(cameraPosition - vWorld);
        float fog = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
        col = mix(col, uFogColor, clamp(fog, 0.0, 1.0));
        gl_FragColor = vec4(col, 0.9);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  const geo = new THREE.PlaneGeometry(21, 21, 40, 40);
  geo.rotateX(-Math.PI / 2);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(WORLD.pond.x, waterLevel, WORLD.pond.z);
  mesh.renderOrder = 2;
  scene.add(mesh);
  return { mesh, uniforms };
}

// ---------------------------------------------------------------------------
// Instanced grass tufts & reeds
// ---------------------------------------------------------------------------
function makeTuftGeometry(rng, blades = 5) {
  const positions = [];
  const normals = [];
  for (let b = 0; b < blades; b++) {
    const a = rng() * Math.PI;
    const ox = (rng() - 0.5) * 0.26, oz = (rng() - 0.5) * 0.26;
    const w = 0.032 + rng() * 0.028;
    const h = 0.28 + rng() * 0.4;
    const leanX = (rng() - 0.5) * 0.24, leanZ = (rng() - 0.5) * 0.24;
    const dx = Math.cos(a) * w, dz = Math.sin(a) * w;
    const tipX = ox + leanX, tipZ = oz + leanZ;
    positions.push(ox - dx, 0, oz - dz, ox + dx, 0, oz + dz, tipX, h, tipZ);
    // second triangle backface unnecessary with DoubleSide; add a narrower mid segment for curve
    positions.push(tipX, h, tipZ, ox + dx * 0.55 + leanX * 0.4, h * 0.55, oz + dz * 0.55 + leanZ * 0.4, ox - dx * 0.55 + leanX * 0.4, h * 0.55, oz - dz * 0.55 + leanZ * 0.4);
    for (let k = 0; k < 6; k++) normals.push(0, 1, 0);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  return g;
}

export function buildGrass(scene, rng, waterLevel, count = 2600) {
  const geo = makeTuftGeometry(rng, 6);
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, metalness: 0, side: THREE.DoubleSide });
  const mesh = new THREE.InstancedMesh(geo, mat, count);
  mesh.castShadow = false;
  mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  const dummy = new THREE.Object3D();
  const palette = [0x969867, 0xada873, 0x7f8759, 0xb7a674, 0x8e8556, 0x6e7850].map((h) => new THREE.Color(h));
  const grassAvoid = (x, z) => {
    const db = Math.hypot(x - WORLD.base.x, z - WORLD.base.z);
    if (db < 10.5) return true;
    if (Math.abs(z - pathZ(x)) < 2.0) return true;
    const dp = Math.hypot(x - WORLD.pond.x, z - WORLD.pond.z);
    if (dp < 6.2 && terrainHeightAt(x, z) < waterLevel + 0.05) return true;
    if (dp < 3.2) return true;
    return false;
  };
  let placed = 0, guard = 0;
  while (placed < count && guard < count * 30) {
    guard++;
    const rr = Math.sqrt(rng()) * 66;
    const a = rng() * TAU;
    const x = Math.cos(a) * rr;
    const z = Math.sin(a) * rr;
    if (grassAvoid(x, z)) continue;
    const y = terrainHeightAt(x, z);
    dummy.position.set(x, y - 0.02, z);
    dummy.rotation.set(0, rng() * TAU, 0);
    const s = 0.65 + rng() * 1.15;
    dummy.scale.set(s, s * (0.75 + rng() * 0.7), s);
    dummy.updateMatrix();
    mesh.setMatrixAt(placed, dummy.matrix);
    _c.copy(palette[Math.floor(rng() * palette.length)]);
    _c.multiplyScalar(0.85 + rng() * 0.3);
    mesh.setColorAt(placed, _c);
    placed++;
  }
  mesh.count = placed;
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  scene.add(mesh);

  // Reeds along the pond shore (taller, darker)
  const reedGeo = makeTuftGeometry(rng, 4);
  const reedMesh = new THREE.InstancedMesh(reedGeo, mat.clone(), 150);
  reedMesh.castShadow = false;
  reedMesh.frustumCulled = false;
  let rp = 0, rg = 0;
  while (rp < 150 && rg < 4000) {
    rg++;
    const a = rng() * TAU;
    const rr = 5.2 + rng() * 2.9;
    const x = WORLD.pond.x + Math.cos(a) * rr;
    const z = WORLD.pond.z + Math.sin(a) * rr;
    const y = terrainHeightAt(x, z);
    if (y < waterLevel - 0.18 || y > waterLevel + 0.55) continue;
    dummy.position.set(x, y - 0.03, z);
    dummy.rotation.set(0, rng() * TAU, 0);
    const s = 1.3 + rng() * 1.1;
    dummy.scale.set(s * 0.8, s * 1.9, s * 0.8);
    dummy.updateMatrix();
    reedMesh.setMatrixAt(rp, dummy.matrix);
    _c.setHex(rng() > 0.5 ? 0x8f8a5a : 0x777a50).multiplyScalar(0.85 + rng() * 0.3);
    reedMesh.setColorAt(rp, _c);
    rp++;
  }
  reedMesh.count = rp;
  reedMesh.instanceMatrix.needsUpdate = true;
  if (reedMesh.instanceColor) reedMesh.instanceColor.needsUpdate = true;
  scene.add(reedMesh);
  return mesh;
}

// ---------------------------------------------------------------------------
// Distant background forest (instanced, with simple colliders returned)
// ---------------------------------------------------------------------------
export function buildDistantForest(scene, rng, count = 52) {
  const trunkGeo = new THREE.CylinderGeometry(0.24, 0.5, 5.2, 6);
  const coneGeos = [
    new THREE.ConeGeometry(2.35, 3.4, 8),
    new THREE.ConeGeometry(1.85, 3.0, 8),
    new THREE.ConeGeometry(1.25, 2.6, 8),
  ];
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5a4734, roughness: 1 });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, flatShading: true });
  const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, count);
  const cones = coneGeos.map((g) => new THREE.InstancedMesh(g, leafMat, count));
  trunks.castShadow = true;
  cones.forEach((c) => { c.castShadow = true; c.receiveShadow = true; });
  const dummy = new THREE.Object3D();
  const palette = [0x5b684e, 0x687254, 0x536048, 0x747452, 0x616a4f].map((h) => new THREE.Color(h));
  const positions = [];
  let placed = 0, guard = 0;
  while (placed < count && guard < count * 40) {
    guard++;
    const a = rng() * TAU;
    const rr = 56 + rng() * 27;
    const x = Math.cos(a) * rr, z = Math.sin(a) * rr;
    if (Math.abs(z - pathZ(x)) < 3.4) continue;
    const y = terrainHeightAt(x, z);
    const s = 0.9 + rng() * 0.65;
    positions.push({ x, z, r: 0.75 * s });
    const yaw = rng() * TAU;
    dummy.position.set(x, y + 2.2 * s, z);
    dummy.rotation.set(0, yaw, 0);
    dummy.scale.set(s, s, s);
    dummy.updateMatrix();
    trunks.setMatrixAt(placed, dummy.matrix);
    const col = palette[Math.floor(rng() * palette.length)].clone().multiplyScalar(0.85 + rng() * 0.3);
    const layers = [
      { y: 4.2, x: 0, z: 0, sx: 1 },
      { y: 6.1, x: (rng() - 0.5) * 0.4, z: (rng() - 0.5) * 0.4, sx: 0.95 },
      { y: 7.8, x: (rng() - 0.5) * 0.3, z: (rng() - 0.5) * 0.3, sx: 0.9 },
    ];
    for (let i = 0; i < 3; i++) {
      const l = layers[i];
      dummy.position.set(x + l.x * s, y + l.y * s, z + l.z * s);
      dummy.rotation.set(0, yaw + i * 1.1, 0);
      dummy.scale.set(s * l.sx, s * (0.95 + i * 0.05), s * l.sx);
      dummy.updateMatrix();
      cones[i].setMatrixAt(placed, dummy.matrix);
      cones[i].setColorAt(placed, col);
    }
    placed++;
  }
  trunks.count = placed;
  cones.forEach((c) => {
    c.count = placed;
    c.instanceMatrix.needsUpdate = true;
    if (c.instanceColor) c.instanceColor.needsUpdate = true;
    c.frustumCulled = false;
    scene.add(c);
  });
  trunks.instanceMatrix.needsUpdate = true;
  trunks.frustumCulled = false;
  scene.add(trunks);
  return positions;
}

// ---------------------------------------------------------------------------
// Floating dust motes around the camera
// ---------------------------------------------------------------------------
export function buildDust(scene, particleTex) {
  const count = 220;
  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 34;
    positions[i * 3 + 1] = 0.5 + Math.random() * 6.5;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 34;
    seeds[i] = Math.random() * 100;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    map: particleTex, size: 0.085, transparent: true, opacity: 0.5, depthWrite: false,
    color: 0xffe2b4, blending: THREE.AdditiveBlending, sizeAttenuation: true, fog: true,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  points.renderOrder = 3;
  scene.add(points);
  return { points, positions, seeds, count };
}
