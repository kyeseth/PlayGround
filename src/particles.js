import * as THREE from 'three';

// Lightweight GPU point-sprite particle pool with per-particle size and alpha.
export class ParticleSystem {
  constructor(scene, {
    max = 400, texture, blending = THREE.NormalBlending, depthWrite = false, renderOrder = 4,
  } = {}) {
    this.max = max;
    this.cursor = 0;
    this.pos = new Float32Array(max * 3);
    this.col = new Float32Array(max * 3);
    this.size = new Float32Array(max);
    this.alpha = new Float32Array(max);
    this.vel = new Float32Array(max * 3);
    this.life = new Float32Array(max);
    this.maxLife = new Float32Array(max);
    this.gravity = new Float32Array(max);
    this.drag = new Float32Array(max);
    this.size0 = new Float32Array(max);
    this.size1 = new Float32Array(max);
    this.alpha0 = new Float32Array(max);
    this.alpha1 = new Float32Array(max);

    for (let i = 0; i < max; i++) this.pos[i * 3 + 1] = -9999;

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    geo.setAttribute('aColor', new THREE.BufferAttribute(this.col, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1));
    geo.setAttribute('aAlpha', new THREE.BufferAttribute(this.alpha, 1));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 9999);

    this.material = new THREE.ShaderMaterial({
      uniforms: {
        uMap: { value: texture },
        uScale: { value: 600 },
        uAdditive: { value: blending === THREE.AdditiveBlending ? 1 : 0 },
      },
      vertexShader: /* glsl */ `
        attribute vec3 aColor;
        attribute float aSize;
        attribute float aAlpha;
        uniform float uScale;
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp(aSize * uScale / max(0.2, -mv.z), 1.0, 220.0);
          vColor = aColor;
          vAlpha = aAlpha;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform sampler2D uMap;
        uniform float uAdditive;
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          vec4 t = texture2D(uMap, gl_PointCoord);
          float a = t.a * vAlpha;
          if (a < 0.008) discard;
          vec3 c = mix(vColor * t.rgb, vColor * t.rgb * a, uAdditive);
          gl_FragColor = vec4(c, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
      transparent: true,
      depthWrite,
      blending,
    });

    this.points = new THREE.Points(geo, this.material);
    this.points.frustumCulled = false;
    this.points.renderOrder = renderOrder;
    scene.add(this.points);
    this.geo = geo;
    this._c = new THREE.Color();
  }

  emit(x, y, z, {
    count = 6, color = 0xffffff, colorJitter = 0.08, speed = 2.2, up = 1.6, spread = 0.4,
    size = 0.1, sizeEnd = null, life = 0.7, lifeJitter = 0.3, gravity = 9.5, drag = 0.6,
    alpha = 1, alphaEnd = 0, dir = null, radius = 0.08, additive = false,
  } = {}) {
    this._c.set(color);
    for (let n = 0; n < count; n++) {
      const i = this.cursor;
      this.cursor = (this.cursor + 1) % this.max;
      const theta = Math.random() * Math.PI * 2;
      const rr = Math.sqrt(Math.random()) * radius;
      this.pos[i * 3] = x + Math.cos(theta) * rr;
      this.pos[i * 3 + 1] = y + (Math.random() - 0.3) * radius;
      this.pos[i * 3 + 2] = z + Math.sin(theta) * rr;
      let vx, vy, vz;
      if (dir) {
        const sp = speed * (0.5 + Math.random());
        vx = dir.x * sp + (Math.random() - 0.5) * spread * 2.5;
        vy = dir.y * sp + Math.random() * up * 0.6;
        vz = dir.z * sp + (Math.random() - 0.5) * spread * 2.5;
      } else {
        const a = Math.random() * Math.PI * 2;
        const h = speed * (0.35 + Math.random() * 0.85);
        vx = Math.cos(a) * h * spread;
        vz = Math.sin(a) * h * spread;
        vy = up * (0.35 + Math.random() * 0.9);
      }
      this.vel[i * 3] = vx;
      this.vel[i * 3 + 1] = vy;
      this.vel[i * 3 + 2] = vz;
      const l = life * (1 - lifeJitter + Math.random() * lifeJitter * 2);
      this.life[i] = l;
      this.maxLife[i] = l;
      this.gravity[i] = gravity;
      this.drag[i] = drag;
      const jitter = 1 + (Math.random() - 0.5) * colorJitter * 2;
      this.col[i * 3] = this._c.r * jitter;
      this.col[i * 3 + 1] = this._c.g * jitter;
      this.col[i * 3 + 2] = this._c.b * jitter;
      this.size0[i] = size;
      this.size1[i] = sizeEnd == null ? size : sizeEnd;
      this.alpha0[i] = alpha;
      this.alpha1[i] = alphaEnd;
      this.size[i] = size;
      this.alpha[i] = alpha;
    }
  }

  update(dt, camera, viewportHeight) {
    const fov = camera.fov * Math.PI / 180;
    this.material.uniforms.uScale.value = (viewportHeight * 0.5) / Math.tan(fov * 0.5);
    for (let i = 0; i < this.max; i++) {
      if (this.life[i] <= 0) continue;
      this.life[i] -= dt;
      if (this.life[i] <= 0) {
        this.pos[i * 3 + 1] = -9999;
        this.alpha[i] = 0;
        continue;
      }
      const k = 1 - this.life[i] / this.maxLife[i];
      const d = Math.exp(-this.drag[i] * dt);
      this.vel[i * 3] *= d;
      this.vel[i * 3 + 1] = this.vel[i * 3 + 1] * d - this.gravity[i] * dt;
      this.vel[i * 3 + 2] *= d;
      this.pos[i * 3] += this.vel[i * 3] * dt;
      this.pos[i * 3 + 1] += this.vel[i * 3 + 1] * dt;
      this.pos[i * 3 + 2] += this.vel[i * 3 + 2] * dt;
      this.size[i] = this.size0[i] + (this.size1[i] - this.size0[i]) * k;
      this.alpha[i] = this.alpha0[i] + (this.alpha1[i] - this.alpha0[i]) * k;
    }
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.aColor.needsUpdate = true;
    this.geo.attributes.aSize.needsUpdate = true;
    this.geo.attributes.aAlpha.needsUpdate = true;
  }
}
