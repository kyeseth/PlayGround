import '@fontsource/oswald/500.css';
import '@fontsource/oswald/600.css';
import '@fontsource/oswald/700.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import './style.css';

import * as THREE from 'three';
import {
  WORLD, TIME, PLAYER, ITEMS, RECIPES, RECIPE_META, TOOLS, HOTBAR, NODES, START_INVENTORY,
} from './config.js';
import { World } from './world.js';
import { ZombieManager } from './zombies.js';
import { createEnv, updateEnv, periodLabel } from './environment.js';
import { AudioEngine } from './audio.js';
import { UI } from './ui.js';
import { ViewModel } from './viewmodel.js';
import { terrainHeightAt } from './terrain.js';
import {
  clamp, lerp, damp, smoothstep, formatTime, formatDuration, TAU,
} from './utils.js';

const FOOD_ITEMS = ['cooked_meat', 'canned_food', 'berries', 'raw_meat'];
const WATER_ITEMS = ['clean_water', 'dirty_water'];
const TOOL_ITEMS = ['hatchet', 'spear', 'rifle', 'torch'];
const RESCUE_TOTAL_HOURS = (TIME.rescueDay - 1) * 24 + TIME.rescueHour;
const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _fwd = new THREE.Vector3();
const _focus = new THREE.Vector3();
const _center = new THREE.Vector2(0, 0);

class Game {
  constructor() {
    this.viewport = document.getElementById('viewport');
    this.isTouchLayout = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window || window.innerWidth <= 820;
    this.state = 'menu';
    this.frame = 0;
    this.runTime = 0;
    this.menuTime = 0;
    this.deadT = 0;
    this.kills = 0;
    this.score = 0;
    this.selectedSlot = 0;
    this.activeToolId = 'fists';
    this.activeTool = TOOLS.fists;
    this.attackCooldown = 0;
    this.swingAnim = 0;
    this.pendingHit = null;
    this.placementMode = null;
    this.placementValid = true;
    this.trauma = 0;
    this.aim = { target: null, prompt: null };
    this.locked = false;
    this.waveTimer = 42;
    this.audioEnvTimer = 0;
    this.tipTimer = 0;

    this.keys = new Set();
    this.jumpQueued = false;
    this.lookDX = 0;
    this.lookDY = 0;
    this.touch = {
      x: 0, y: 0, sprint: false, crouch: false, attackHeld: false,
      joyId: null, joyCx: 0, joyCy: 0, joyR: 46, lookId: null, lookX: 0, lookY: 0,
    };
    this.mouse = { down: false };

    this._setupRenderer();
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(72, window.innerWidth / window.innerHeight, 0.07, 340);
    this.camera.rotation.order = 'YXZ';
    this.scene.add(this.camera);

    this.world = new World(this.scene);
    this.world.onFireOut = (f) => {
      if (f && f.kind === 'campfire') {
        this.audio.fireOut();
        this.ui?.toast('A campfire burned out', 'warn', 'fire');
      }
    };
    this.zombies = new ZombieManager(this.scene, this.world, this);
    this.audio = new AudioEngine();
    this.ui = new UI(this);
    this.viewModel = new ViewModel(this.camera, this.world);
    this.raycaster = new THREE.Raycaster();
    this.raycaster.far = 80;

    this.env = createEnv();
    this.menuEnv = createEnv();
    this.menuFocus = new THREE.Vector3(2, 1.5, 4);
    this.player = this._newPlayer();

    this._setupPlacementGhosts();
    this._bindEvents();
    this.ui.bindTouchControls();
    this._applyTouchLayout();
    window.addEventListener('resize', () => this._onResize());

    this._resetRunState();
    this.state = 'menu';
    this.ui.showScreen('menu');
    this.ui.hideBoot();

    this.clock = new THREE.Clock();
    this._loop = this._loop.bind(this);
    requestAnimationFrame(this._loop);
  }

  // -------------------------------------------------------------------------
  // Setup
  // -------------------------------------------------------------------------
  _setupRenderer() {
    const r = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance', stencil: false });
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    r.setSize(window.innerWidth, window.innerHeight);
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFSoftShadowMap;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.05;
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.domElement.id = 'game-canvas';
    this.viewport.appendChild(r.domElement);
    this.renderer = r;
  }

  _newPlayer() {
    return {
      pos: new THREE.Vector3(WORLD.spawn.x, terrainHeightAt(WORLD.spawn.x, WORLD.spawn.z), WORLD.spawn.z),
      vx: 0, vz: 0, velY: 0, yaw: WORLD.spawn.yaw, pitch: WORLD.spawn.pitch,
      onGround: true, crouching: false, sprinting: false, eyeH: PLAYER.eyeHeight,
      health: PLAYER.maxHealth, hunger: 82, thirst: 76, warmth: 88, stamina: PLAYER.maxStamina,
      staminaDelay: 0, bobPhase: 0, moveAmt: 0, stepTimer: 0, landDip: 0,
      wading: false, wadingDepth: 0, nearFire: false, torchLit: false,
      healLeft: 0, lastHurt: -99, recoilPitch: 0, shiver: 0, alive: true, warm: 0,
    };
  }

  _setupPlacementGhosts() {
    const mkGhost = (color) => new THREE.MeshStandardMaterial({
      color, transparent: true, opacity: 0.55, roughness: 0.8, depthWrite: false,
      emissive: color, emissiveIntensity: 0.35,
    });
    const camp = new THREE.Group();
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.72, 0.16, 16), mkGhost(0x9fd36a));
    ring.position.y = 0.08;
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.4, 0.5, 10), mkGhost(0x9fd36a));
    core.position.y = 0.26;
    camp.add(ring, core);
    camp.visible = false;
    this.scene.add(camp);
    this.ghostCampfire = camp;

    const bar = new THREE.Mesh(new THREE.BoxGeometry(3.1, 1.75, 0.24), mkGhost(0x9fd36a));
    bar.visible = false;
    this.scene.add(bar);
    this.ghostBarricade = bar;
    this.ghostMats = [ring.material, core.material, bar.material];
  }

  _applyTouchLayout() {
    document.body.classList.toggle('touch-layout', this.isTouchLayout);
  }

  _onResize() {
    const w = window.innerWidth, h = window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
    const touchNow = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window || w <= 820;
    if (touchNow !== this.isTouchLayout) {
      this.isTouchLayout = touchNow;
      this._applyTouchLayout();
    }
  }

  // -------------------------------------------------------------------------
  // Input
  // -------------------------------------------------------------------------
  _requestLock() {
    if (this.isTouchLayout) return;
    const c = this.renderer.domElement;
    try {
      const p = c.requestPointerLock?.();
      if (p && p.catch) p.catch(() => {});
    } catch { /* pointer lock unavailable (headless / automated capture) */ }
  }

  _exitLock() {
    if (document.pointerLockElement) {
      try { document.exitPointerLock(); } catch { /* ignore */ }
    }
  }

  _bindEvents() {
    const canvas = this.renderer.domElement;

    document.addEventListener('pointerlockchange', () => {
      const isLocked = document.pointerLockElement === canvas;
      if (this.locked && !isLocked && this.state === 'playing') this.pause();
      this.locked = isLocked;
    });

    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    canvas.addEventListener('mousedown', (e) => {
      if (this.state !== 'playing' || this.isTouchLayout) return;
      if (document.pointerLockElement !== canvas) {
        this._requestLock();
        return;
      }
      if (e.button === 0) this.tryAttack();
      else if (e.button === 2 && this.placementMode) this.cancelPlacement();
    });

    document.addEventListener('mousemove', (e) => {
      if (this.state !== 'playing' || document.pointerLockElement !== canvas) return;
      const p = this.player;
      const mx = clamp(e.movementX || 0, -90, 90);
      const my = clamp(e.movementY || 0, -90, 90);
      p.yaw -= mx * 0.0021;
      p.pitch = clamp(p.pitch - my * 0.0019, -1.42, 1.42);
      this.lookDX += mx;
      this.lookDY += my;
    });

    window.addEventListener('keydown', (e) => {
      if (e.code === 'Tab' || e.code === 'Space' || e.code.startsWith('Arrow')) {
        if (this.state === 'playing' || this.state === 'inventory') e.preventDefault();
      }
      if (e.code === 'KeyM' && !e.repeat) { this.toggleMute(); return; }
      if (e.code === 'Tab' || e.code === 'KeyI') {
        if (e.repeat) return;
        if (this.state === 'playing') { e.preventDefault(); this.openInventory(); }
        else if (this.state === 'inventory') { e.preventDefault(); this.closeInventory(); }
        return;
      }
      if (e.code === 'Escape') {
        if (e.repeat) return;
        if (this.state === 'playing') {
          if (this.placementMode) this.cancelPlacement();
          else this.pause();
        } else if (this.state === 'inventory') this.closeInventory();
        else if (this.state === 'paused') this.resume();
        return;
      }
      if (this.state !== 'playing') return;

      if (e.code === 'KeyE' && !e.repeat) { this.interact(); return; }
      if (e.code === 'Space' && !e.repeat) { this.jumpQueued = true; }
      if (e.code === 'KeyP' && !e.repeat) { this.pause(); return; }
      if (e.code.startsWith('Digit') && !e.repeat) {
        const n = Number(e.code.slice(5));
        if (n >= 1 && n <= HOTBAR.length) this.hotbarAction(n - 1);
      }
      this.keys.add(e.code);
    });

    window.addEventListener('keyup', (e) => { this.keys.delete(e.code); });

    window.addEventListener('blur', () => {
      this.keys.clear();
      this.touch.sprint = false; this.touch.crouch = false; this.touch.attackHeld = false;
      this.touch.x = 0; this.touch.y = 0;
      if (this.state === 'playing' && this.runTime > 0.5) this.pause();
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && this.state === 'playing') this.pause();
    });

    canvas.addEventListener('wheel', (e) => {
      if (this.state !== 'playing') return;
      e.preventDefault();
      this.cycleTool(e.deltaY > 0 ? 1 : -1);
    }, { passive: false });
  }

  // ---- Touch look / joystick -----------------------------------------------
  touchLookStart(e) {
    if (this.state !== 'playing' || this.touch.lookId !== null) return;
    this.touch.lookId = e.pointerId;
    this.touch.lookX = e.clientX; this.touch.lookY = e.clientY;
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* ignore */ }
  }
  touchLookMove(e) {
    if (this.touch.lookId !== e.pointerId || this.state !== 'playing') return;
    const dx = e.clientX - this.touch.lookX, dy = e.clientY - this.touch.lookY;
    this.touch.lookX = e.clientX; this.touch.lookY = e.clientY;
    const p = this.player;
    p.yaw -= dx * 0.0044;
    p.pitch = clamp(p.pitch - dy * 0.0038, -1.42, 1.42);
    this.lookDX += dx * 1.5; this.lookDY += dy * 1.5;
  }
  touchLookEnd(e) { if (this.touch.lookId === e.pointerId) this.touch.lookId = null; }

  touchJoyStart(e) {
    if (this.state !== 'playing') return;
    e.preventDefault();
    const el = this.ui.el.joy;
    const r = el.getBoundingClientRect();
    this.touch.joyId = e.pointerId;
    this.touch.joyCx = r.left + r.width / 2;
    this.touch.joyCy = r.top + r.height / 2;
    this.touch.joyR = r.width * 0.36;
    try { el.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    this._joyUpdate(e.clientX, e.clientY);
  }
  touchJoyMove(e) {
    if (this.touch.joyId !== e.pointerId) return;
    e.preventDefault();
    this._joyUpdate(e.clientX, e.clientY);
  }
  touchJoyEnd(e) {
    if (this.touch.joyId !== e.pointerId) return;
    this.touch.joyId = null; this.touch.x = 0; this.touch.y = 0;
    this.ui.el.joyKnob.style.transform = 'translate(-50%, -50%)';
  }
  _joyUpdate(cx, cy) {
    const dx = cx - this.touch.joyCx, dy = cy - this.touch.joyCy;
    const r = this.touch.joyR || 46;
    const d = Math.hypot(dx, dy);
    const k = d > r ? r / d : 1;
    const jx = (dx * k) / r, jy = (dy * k) / r;
    const dz = 0.16;
    this.touch.x = Math.abs(jx) < dz ? 0 : jx;
    this.touch.y = Math.abs(jy) < dz ? 0 : -jy;
    this.ui.el.joyKnob.style.transform = `translate(calc(-50% + ${(dx * k).toFixed(1)}px), calc(-50% + ${(dy * k).toFixed(1)}px))`;
  }
  touchAttackDown() { this.touch.attackHeld = true; this.tryAttack(); }
  touchAttackUp() { this.touch.attackHeld = false; }
  touchJump() { this.jumpQueued = true; }
  touchToggle(kind) {
    if (this.state !== 'playing') return;
    this.touch[kind] = !this.touch[kind];
    const el = kind === 'sprint' ? this.ui.el.tSprint : this.ui.el.tCrouch;
    el.classList.toggle('on', this.touch[kind]);
    this.audio.ui();
  }

  // -------------------------------------------------------------------------
  // Run state / overlays
  // -------------------------------------------------------------------------
  _resetRunState() {
    this.runTime = 0;
    this.deadT = 0;
    this.kills = 0;
    this.score = 0;
    this.selectedSlot = 0;
    this.attackCooldown = 0;
    this.swingAnim = 0;
    this.pendingHit = null;
    this.trauma = 0;
    this.placementMode = null;
    this.ghostCampfire.visible = false;
    this.ghostBarricade.visible = false;
    this.waveTimer = 42;
    this.lookDX = 0; this.lookDY = 0;
    this.keys.clear();
    this.jumpQueued = false;
    this.touch.x = 0; this.touch.y = 0; this.touch.sprint = false; this.touch.crouch = false; this.touch.attackHeld = false;
    if (this.ui?.el) {
      this.ui.el.tSprint.classList.remove('on');
      this.ui.el.tCrouch.classList.remove('on');
    }

    const p = this.player = this._newPlayer();
    p.health = PLAYER.maxHealth; p.hunger = 82; p.thirst = 76; p.warmth = 88; p.stamina = PLAYER.maxStamina;

    this.inventory = { ...START_INVENTORY };
    this.env = createEnv();
    updateEnv(this.env, 0);
    this.audio.setNight(0);

    this.world.reset();
    this.zombies.reset();
    this._updateActiveTool();

    this.camera.position.set(p.pos.x, p.pos.y + p.eyeH, p.pos.z);
    this.camera.rotation.set(p.pitch, p.yaw, 0);
    this.camera.fov = 72;
    this.camera.updateProjectionMatrix();
    this.ui.cache = {};
    this.aim = { target: null, prompt: null };
  }

  startRun() {
    this.audio.init();
    this.audio.ui();
    this._resetRunState();
    this.state = 'playing';
    this.ui.cache = {};
    this.ui.showScreen(null);
    this.ui.refreshInventory(this);
    this.ui.banner('DAY 1 — HOLD OUT UNTIL RESCUE', 'Gather supplies, craft tools and keep a fire alive. Rescue arrives Day 3 at 06:00.', 'info', 4200);
    setTimeout(() => {
      if (this.state === 'playing' && this.runTime < 8) {
        this.ui.toast('Press TAB to craft · E to interact · LMB to strike', 'info', 'hammer');
      }
    }, 1400);
    this._requestLock();
  }

  pause() {
    if (this.state !== 'playing') return;
    this.state = 'paused';
    this.keys.clear();
    this.touch.attackHeld = false;
    this._exitLock();
    this.audio.ui();
    this.ui.showPause(this._stats());
  }

  resume() {
    if (this.state !== 'paused') return;
    this.state = 'playing';
    this.ui.showScreen(null);
    this.audio.ui();
    this._requestLock();
  }

  openInventory() {
    if (this.state !== 'playing') return;
    this.state = 'inventory';
    this.keys.clear();
    this.touch.attackHeld = false;
    if (this.placementMode) this.cancelPlacement();
    this._exitLock();
    this.audio.ui();
    this.ui.refreshInventory(this);
    this.ui.showScreen('inventory');
  }

  closeInventory() {
    if (this.state !== 'inventory') return;
    this.state = 'playing';
    this.ui.showScreen(null);
    this.audio.ui();
    this._requestLock();
  }

  toggleMute() {
    this.audio.init();
    this.audio.setMuted(!this.audio.muted);
    this.ui.setMuted(this.audio.muted);
    if (!this.audio.muted) this.audio.ui();
  }

  _stats() {
    return {
      day: this.env.day, time: this.runTime, kills: this.kills, score: this.score,
      cause: this._cause || 'The valley claimed you.',
    };
  }

  // -------------------------------------------------------------------------
  // Main loop
  // -------------------------------------------------------------------------
  _loop() {
    requestAnimationFrame(this._loop);
    const dt = Math.min(this.clock.getDelta(), 0.05);
    this.frame += dt;

    if (this.state === 'playing') {
      this.runTime += dt;
      this._updateEnvAndClock(dt);
      this._updatePlayer(dt);
      this._updateSurvival(dt);
      this._updateTimers(dt);
      this._updatePlacement();
      this.world.playerPos = this.player.pos;
      this.zombies.update(dt, this.runTime, this.env, this);
      this._computeAim();
      this.world.update(dt, this.runTime, this.env, this.camera, _focus.set(this.player.pos.x, this.player.pos.y + 1, this.player.pos.z), this.renderer);
      this._updateAudioEnv(dt);
      this.ui.updateHud(this, this.aim);

      // Viewmodel follows camera
      this.viewModel.update(dt, {
        hide: !!this.placementMode || this.camera.fov < 0,
        time: this.runTime, moveAmt: this.player.moveAmt, sprinting: this.player.sprinting,
        bobPhase: this.player.bobPhase, crouching: this.player.crouching,
        lookDX: this.lookDX, lookDY: this.lookDY,
      });
      this.lookDX = 0; this.lookDY = 0;

      if (this.touch.attackHeld) this.tryAttack();
      this._checkVictory();
      this._updateTip(dt);
    } else if (this.state === 'menu') {
      this.menuTime += dt;
      updateEnv(this.menuEnv, 25 + this.menuTime * 0.5);
      this._updateMenuCamera(dt);
      this.world.playerPos = { x: 999, z: 999 };
      this.world.update(dt, this.menuEnv.elapsed + 12, this.menuEnv, this.camera, _focus.set(0, 1.2, -6), this.renderer);
      this.renderer.toneMappingExposure = this.menuEnv.exposure;
    } else if (this.state === 'dead' || this.state === 'victory') {
      this.deadT += dt;
      this.world.playerPos = this.player.pos;
      this.world.update(dt * 0.4, this.runTime, this.env, this.camera, _focus.set(this.player.pos.x, this.player.pos.y + 1, this.player.pos.z), this.renderer);
      const p = this.player;
      if (p.alive) {
        // Death camera: sink toward the ground and roll sideways
        const k = smoothstep(0, 1.1, this.deadT);
        const ground = terrainHeightAt(p.pos.x, p.pos.z);
        this.camera.position.y = damp(this.camera.position.y, ground + 0.38, 4.5, dt);
        this.camera.rotation.z = damp(this.camera.rotation.z, 0.62 * k * (this._deathRoll || 1), 3.2, dt);
        this.camera.position.x = p.pos.x;
        this.camera.position.z = p.pos.z;
        this.camera.rotation.y = damp(this.camera.rotation.y, p.yaw + 0.25 * k, 2, dt);
        this.camera.rotation.x = damp(this.camera.rotation.x, clamp(p.pitch - 0.22, -1.4, 1.4), 2.5, dt);
      } else {
        // Victory camera: gentle lift toward the beacon
        const k = smoothstep(0, 2.2, this.deadT);
        this.camera.position.x = damp(this.camera.position.x, p.pos.x, 1.5, dt);
        this.camera.position.z = damp(this.camera.position.z, p.pos.z, 1.5, dt);
        this.camera.position.y = damp(this.camera.position.y, p.pos.y + p.eyeH + 1.4 * k, 1.6, dt);
        _v1.set(WORLD.radioTower.x, terrainHeightAt(WORLD.radioTower.x, WORLD.radioTower.z) + 10.5, WORLD.radioTower.z);
        _v2.copy(_v1).sub(this.camera.position).normalize();
        p.yaw = damp(p.yaw, Math.atan2(-_v2.x, -_v2.z), 1.6, dt);
        p.pitch = damp(p.pitch, Math.asin(clamp(_v2.y, -1, 1)), 1.6, dt);
        this.camera.rotation.set(p.pitch, p.yaw, 0);
      }
      this.camera.updateMatrixWorld(true);
    } else {
      // Paused / inventory: frozen frame
      this.world.playerPos = this.player.pos;
    }

    this.renderer.render(this.scene, this.camera);
  }

  _updateMenuCamera(dt) {
    const t = this.menuTime;
    const ground = terrainHeightAt(4.4, 13.6);
    this.camera.position.set(4.2 + Math.sin(t * 0.11) * 0.9, ground + 2.55 + Math.sin(t * 0.17) * 0.12, 13.4 + Math.cos(t * 0.09) * 0.5);
    this.camera.lookAt(-0.8 + Math.sin(t * 0.07) * 0.5, ground + 1.5, -8.5);
    this.camera.fov = 58;
    this.camera.updateProjectionMatrix();
    this.camera.updateMatrixWorld(true);
    this.renderer.toneMappingExposure = this.menuEnv.exposure;
  }

  _updateTip(dt) {
    this.tipTimer += dt;
    if (this.tipTimer > 14) {
      this.tipTimer = 0;
      this.ui.cycleTip();
    }
  }

  // -------------------------------------------------------------------------
  // Environment & events
  // -------------------------------------------------------------------------
  _updateEnvAndClock(dt) {
    const env = this.env;
    const prevNight = env.night;
    const prevDay = env.day;
    updateEnv(env, this.runTime);
    this.renderer.toneMappingExposure = env.exposure;

    if (!prevNight && env.night) this._onNightfall();
    else if (prevNight && !env.night) this._onDawn(prevDay, env.day);

    if (env.night) {
      this.waveTimer -= dt;
      if (this.waveTimer <= 0 && env.nightAmt > 0.55) {
        this.waveTimer = 40 + Math.random() * 12;
        if (this.zombies.aliveCount < 18) {
          const n = this.zombies.spawnWave(2 + env.day, this.player.pos, env, 17, 28);
          if (n > 0) {
            this.ui.toast(`A horde approaches — ${n} infected`, 'danger', 'skull');
            this.audio.nightfall();
          }
        }
      }
    }
  }

  _onNightfall() {
    const env = this.env;
    this.ui.banner(`NIGHTFALL — DAY ${env.day}`, 'The horde stirs. Keep a fire between you and the dark.', 'danger', 4200);
    this.audio.nightfall();
    this.audio.setNight(1);
    const n = this.zombies.spawnWave(3 + env.day, this.player.pos, env, 16, 26);
    if (n > 0) this.ui.toast(`${n} infected caught your scent`, 'danger', 'skull');
    this.waveTimer = 38;
  }

  _onDawn(prevDay, day) {
    this.audio.setNight(0);
    if (day > prevDay) {
      const left = Math.max(0, this.rescueSeconds());
      this.ui.banner(`DAWN — DAY ${day}`, `You survived the night. Rescue in ${formatDuration(left)}.`, 'good', 4200);
      this.audio.fireLight();
      this.ui.toast(`Day ${day} — keep going`, 'good', 'sun');
    }
  }

  _updateAudioEnv(dt) {
    this.audioEnvTimer -= dt;
    if (this.audioEnvTimer <= 0) {
      this.audioEnvTimer = 0.5;
      this.audio.setNight(this.env.nightAmt);
    }
  }

  rescueSeconds() {
    const totalHours = TIME.startHour + (this.runTime / TIME.dayLength) * 24;
    return Math.max(0, (RESCUE_TOTAL_HOURS - totalHours) * (TIME.dayLength / 24));
  }

  _checkVictory() {
    const totalHours = TIME.startHour + (this.runTime / TIME.dayLength) * 24;
    if (totalHours >= RESCUE_TOTAL_HOURS) this._win();
  }

  _win() {
    if (this.state !== 'playing') return;
    this.state = 'victory';
    this.player.alive = false;
    this._deathRoll = 1;
    this.deadT = 0;
    this._exitLock();
    this.keys.clear();
    this.touch.attackHeld = false;
    this.audio.rescue();
    // Distress flare near the beacon tower
    const tx = WORLD.radioTower.x, tz = WORLD.radioTower.z;
    const ty = terrainHeightAt(tx, tz) + 3.2;
    this.world.glow.emit(tx, ty, tz, { count: 46, color: 0xff5a3a, speed: 2.4, up: 9, spread: 0.8, size: 0.32, sizeEnd: 0.04, life: 2.6, lifeJitter: 0.35, gravity: -1.2, drag: 0.5, alpha: 1, alphaEnd: 0, radius: 0.5 });
    this.world.smoke.emit(tx, ty, tz, { count: 26, color: 0xb85a44, speed: 0.8, up: 4, spread: 0.6, size: 0.6, sizeEnd: 3.2, life: 3.4, gravity: -0.5, drag: 0.4, alpha: 0.5, alphaEnd: 0, radius: 0.5 });
    this.ui.showVictory(this._stats());
  }

  die(cause) {
    if (this.state !== 'playing') return;
    this._cause = cause;
    this.state = 'dead';
    this.player.alive = false;
    this.player.health = 0;
    this._deathRoll = Math.random() < 0.5 ? 1 : -1;
    this.deadT = 0;
    this._exitLock();
    this.keys.clear();
    this.touch.attackHeld = false;
    this.audio.death();
    // drop held viewmodel out of sight
    this.viewModel.root.visible = false;
    this.ui.showDeath(this._stats());
  }

  // -------------------------------------------------------------------------
  // Player controller
  // -------------------------------------------------------------------------
  _updatePlayer(dt) {
    const p = this.player;
    const k = this.keys;

    let mx = 0, mz = 0;
    if (k.has('KeyW') || k.has('ArrowUp')) mz += 1;
    if (k.has('KeyS') || k.has('ArrowDown')) mz -= 1;
    if (k.has('KeyD') || k.has('ArrowRight')) mx += 1;
    if (k.has('KeyA') || k.has('ArrowLeft')) mx -= 1;
    mx += this.touch.x; mz += this.touch.y;
    const mag = Math.hypot(mx, mz);
    if (mag > 1) { mx /= mag; mz /= mag; }
    const moving = mag > 0.08;

    p.crouching = k.has('KeyC') || k.has('ControlLeft') || this.touch.crouch;
    const wantSprint = k.has('ShiftLeft') || k.has('ShiftRight') || this.touch.sprint;
    p.sprinting = wantSprint && !p.crouching && moving && p.stamina > 0.5 && p.wadingDepth < 0.6;

    // Stamina
    if (p.sprinting) {
      p.stamina = Math.max(0, p.stamina - PLAYER.staminaSprint * dt);
      p.staminaDelay = 0.75;
      if (p.stamina <= 0) p.sprinting = false;
    } else {
      p.staminaDelay = Math.max(0, p.staminaDelay - dt);
      if (p.staminaDelay <= 0) p.stamina = Math.min(PLAYER.maxStamina, p.stamina + (p.crouching ? 22 : 14) * dt);
    }

    // Movement direction relative to yaw (camera looks down -Z at yaw 0)
    const sinY = Math.sin(p.yaw), cosY = Math.cos(p.yaw);
    const fx = -sinY, fz = -cosY;
    const rx = cosY, rz = -sinY;
    let wishX = rx * mx + fx * mz;
    let wishZ = rz * mx + fz * mz;
    const wl = Math.hypot(wishX, wishZ);
    if (wl > 1) { wishX /= wl; wishZ /= wl; }

    let speed = p.crouching ? PLAYER.crouchSpeed : p.sprinting ? PLAYER.sprintSpeed : PLAYER.walkSpeed;
    if (p.wadingDepth > 0.05) speed *= lerp(1, 0.56, clamp(p.wadingDepth / 0.85, 0, 1));
    if (p.hunger <= 0 || p.thirst <= 0) speed *= 0.88;

    p.vx = damp(p.vx, wishX * speed, p.onGround ? 12 : 3.5, dt);
    p.vz = damp(p.vz, wishZ * speed, p.onGround ? 12 : 3.5, dt);
    p.pos.x += p.vx * dt;
    p.pos.z += p.vz * dt;
    this._resolvePlayerCollisions();

    // World boundary
    const rr = Math.hypot(p.pos.x, p.pos.z);
    if (rr > WORLD.playRadius) {
      p.pos.x = (p.pos.x / rr) * WORLD.playRadius;
      p.pos.z = (p.pos.z / rr) * WORLD.playRadius;
    }

    // Jump & gravity
    if (this.jumpQueued) {
      this.jumpQueued = false;
      if (p.onGround && p.stamina >= 6 && p.wadingDepth < 0.45) {
        p.velY = PLAYER.jumpSpeed;
        p.stamina -= 6;
        p.staminaDelay = 0.6;
        p.onGround = false;
        this.audio.step('dirt', false);
      }
    }
    p.velY -= PLAYER.gravity * dt;
    p.pos.y += p.velY * dt;
    const ground = terrainHeightAt(p.pos.x, p.pos.z);
    if (p.pos.y <= ground) {
      if (!p.onGround && p.velY < -5) {
        p.landDip = Math.min(0.24, -p.velY * 0.024);
        this.audio.step(p.wading ? 'water' : 'dirt', false);
      }
      p.pos.y = ground; p.velY = 0; p.onGround = true;
    } else if (p.pos.y > ground + 0.06) {
      p.onGround = false;
    }

    // Wading state
    p.wadingDepth = this.world.isWaterAt(p.pos.x, p.pos.z) ? Math.max(0, this.world.waterLevel - terrainHeightAt(p.pos.x, p.pos.z)) : 0;
    p.wading = p.wadingDepth > 0.08;

    // Head bob / footsteps
    const speedNow = Math.hypot(p.vx, p.vz);
    p.moveAmt = damp(p.moveAmt, clamp(speedNow / PLAYER.walkSpeed, 0, 1.4), 10, dt);
    if (p.onGround && speedNow > 0.45) {
      const bobRate = p.sprinting ? 11.5 : p.crouching ? 6.2 : 8.4;
      p.bobPhase += dt * bobRate * clamp(speedNow / (p.sprinting ? PLAYER.sprintSpeed : PLAYER.walkSpeed), 0.55, 1.3);
      p.stepTimer -= dt;
      if (p.stepTimer <= 0) {
        p.stepTimer = p.sprinting ? 0.31 : p.crouching ? 0.62 : 0.45;
        this.audio.step(p.wading ? 'water' : 'dirt', p.sprinting);
        if (p.wading) {
          this.world.debris.emit(p.pos.x, this.world.waterLevel + 0.05, p.pos.z, {
            count: 7, color: 0xbfd6d8, speed: 2.0, up: 1.6, spread: 0.8, size: 0.06, life: 0.5, gravity: 9, radius: 0.2,
          });
        }
      }
    } else {
      p.stepTimer = Math.min(p.stepTimer, 0.1);
    }

    p.eyeH = damp(p.eyeH, p.crouching ? PLAYER.crouchHeight : PLAYER.eyeHeight, 10, dt);
    p.landDip = damp(p.landDip, 0, 9, dt);
    p.torchLit = this.activeToolId === 'torch' && this.count('torch') > 0;

    this._applyCamera(dt);
  }

  _resolvePlayerCollisions() {
    const p = this.player;
    const cols = this.world.colliders;
    for (let iter = 0; iter < 2; iter++) {
      for (let i = 0; i < cols.length; i++) {
        const c = cols[i];
        if (!c.active) continue;
        const dx = p.pos.x - c.x, dz = p.pos.z - c.z;
        const minD = c.r + PLAYER.radius;
        const d2 = dx * dx + dz * dz;
        if (d2 < minD * minD) {
          const d = Math.sqrt(d2) || 0.0001;
          p.pos.x = c.x + (dx / d) * minD;
          p.pos.z = c.z + (dz / d) * minD;
        }
      }
    }
  }

  _applyCamera(dt) {
    const p = this.player;
    this.trauma = Math.max(0, this.trauma - dt * 1.5);
    const sh = this.trauma * this.trauma;
    const t = this.frame;
    const shakePitch = Math.sin(t * 71) * 0.024 * sh;
    const shakeYaw = Math.sin(t * 57 + 1.3) * 0.022 * sh;
    const shakeRoll = Math.sin(t * 43 + 0.7) * 0.03 * sh;
    const shiver = p.warmth < 28 ? (1 - p.warmth / 28) * 0.006 * Math.sin(t * 37) : 0;

    const sinY = Math.sin(p.yaw), cosY = Math.cos(p.yaw);
    const bobMul = p.sprinting ? 1.45 : p.crouching ? 0.7 : 1;
    const bobY = Math.sin(p.bobPhase * 2) * 0.032 * p.moveAmt * bobMul;
    const bobSide = Math.cos(p.bobPhase) * 0.026 * p.moveAmt * bobMul;
    this.camera.position.set(
      p.pos.x + cosY * bobSide,
      p.pos.y + p.eyeH + bobY - p.landDip,
      p.pos.z - sinY * bobSide,
    );
    p.recoilPitch = damp(p.recoilPitch, 0, 11, dt);
    this.camera.rotation.set(p.pitch + shakePitch + p.recoilPitch, p.yaw + shakeYaw, shakeRoll + shiver);
    const targetFov = 72 + (p.sprinting ? 4.2 : 0) - (p.crouching ? 1.5 : 0);
    if (Math.abs(this.camera.fov - targetFov) > 0.02) {
      this.camera.fov = damp(this.camera.fov, targetFov, 6, dt);
      this.camera.updateProjectionMatrix();
    }
    this.camera.updateMatrixWorld(true);
  }

  // -------------------------------------------------------------------------
  // Survival simulation
  // -------------------------------------------------------------------------
  _updateSurvival(dt) {
    const p = this.player;
    const env = this.env;

    // Hunger / thirst
    p.hunger = Math.max(0, p.hunger - PLAYER.hungerDrain * (1 + (p.sprinting ? 0.4 : 0)) * dt);
    p.thirst = Math.max(0, p.thirst - PLAYER.thirstDrain * (1 + (p.sprinting ? 0.5 : 0)) * dt);

    // Warmth
    let bestHeat = 0;
    let nearFire = false;
    for (const f of this.world.fires) {
      if (!f.active) continue;
      const d = Math.hypot(f.x - p.pos.x, f.z - p.pos.z);
      const r = f.radius + 1.2;
      if (d < r) {
        nearFire = true;
        bestHeat = Math.max(bestHeat, 1 - clamp(d / r, 0, 1));
      }
    }
    p.nearFire = nearFire;
    const exposure = 0.13 + env.nightAmt * 1.05;
    let warmthDelta = -PLAYER.warmthDrain * exposure * (p.wading ? 2.2 : 1);
    if (p.torchLit) warmthDelta += 5.5;
    if (nearFire) warmthDelta += 9 + bestHeat * 19;
    p.warmth = clamp(p.warmth + warmthDelta * dt, 0, 100);
    p.warm = warmthDelta > 0.5 ? 1 : 0;

    // Deprivation damage
    let dmg = 0;
    if (p.hunger <= 0) dmg += 0.85;
    if (p.thirst <= 0) dmg += 1.15;
    if (p.warmth <= 0) dmg += 0.7;
    if (dmg > 0) {
      p.health = Math.max(0, p.health - dmg * dt);
      if (p.health <= 0) {
        const cause = p.warmth <= 0 && env.nightAmt > 0.4 ? 'You froze to death in the dark.'
          : p.thirst <= 0 ? 'You died of thirst.' : p.hunger <= 0 ? 'You starved in the valley.' : 'The valley claimed you.';
        this.die(cause);
        return;
      }
    }

    // Bandage heal-over-time + slow natural recovery
    if (p.healLeft > 0) {
      const h = Math.min(p.healLeft, 8.5 * dt);
      p.health = Math.min(PLAYER.maxHealth, p.health + h);
      p.healLeft -= h;
    } else if (p.hunger > 40 && p.thirst > 40 && p.warmth > 25 && p.health < PLAYER.maxHealth && this.runTime - p.lastHurt > 5) {
      p.health = Math.min(PLAYER.maxHealth, p.health + 0.55 * dt);
    }

    // Threshold warnings
    this._warn('hunger', p.hunger < 22, "You're starving — eat something", 26);
    this._warn('thirst', p.thirst < 22, "You're dehydrated — drink something", 26);
    this._warn('warmth', p.warmth < 24, "You're freezing — get to a fire or light a torch", 26);
    this._warn('health', p.health < 30, 'You are badly hurt — use a bandage', 24);
  }

  _warn(key, cond, text, cooldown) {
    const w = this._warnings || (this._warnings = {});
    if (!cond) { w[key] = 0; return; }
    w[key] = (w[key] || 0) - 1 / 60;
    if (w[key] <= 0) {
      w[key] = cooldown;
      this.audio.deny();
      this.ui.toast(text, 'warn', key === 'warmth' ? 'fire' : key === 'health' ? 'heart' : key === 'thirst' ? 'drop' : 'food');
    }
  }

  _updateTimers(dt) {
    if (this.attackCooldown > 0) this.attackCooldown = Math.max(0, this.attackCooldown - dt);
    if (this.swingAnim > 0) this.swingAnim = Math.max(0, this.swingAnim - dt);
    if (this.pendingHit) {
      this.pendingHit.t -= dt;
      if (this.pendingHit.t <= 0) {
        const tool = this.pendingHit.tool;
        this.pendingHit = null;
        this._resolveMeleeHit(tool);
      }
    }
    if (this.player.healLeft > 0) {
      // health bar glow handled by UI; nothing else
    }
  }

  // -------------------------------------------------------------------------
  // Aim, prompts & interaction
  // -------------------------------------------------------------------------
  _nearPond() {
    return Math.hypot(this.player.pos.x - WORLD.pond.x, this.player.pos.z - WORLD.pond.z) < 10.8;
  }

  _computeAim() {
    this.raycaster.setFromCamera(_center, this.camera);
    this.raycaster.far = 64;
    const aimHits = this.raycaster.intersectObjects(this.world.aimMeshes, false);
    let worldPick = null;
    for (const h of aimHits) {
      if (h.distance > 3.35) break;
      const a = h.object.userData.aim;
      if (!a) continue;
      const d = a.data;
      let ok = false;
      if (a.type === 'node') ok = d.active && d.state === 'alive';
      else if (a.type === 'crate') ok = d.aimActive && !d.opened;
      else if (a.type === 'water') ok = d.aimActive && d.charges > 0;
      else if (a.type === 'barricade') ok = d.aimActive && !d.dead;
      if (!ok) continue;
      worldPick = { type: a.type, data: d, dist: h.distance, point: h.point };
      break;
    }

    const zMeshes = this.zombies.getHitMeshes();
    let zPick = null;
    if (zMeshes.length) {
      const zHits = this.raycaster.intersectObjects(zMeshes, false);
      const limit = this.activeTool.ranged ? 62 : 26;
      for (const h of zHits) {
        if (h.distance > limit) break;
        const z = h.object.userData.zombie;
        if (!z || !z.alive) continue;
        zPick = { type: 'zombie', data: z, dist: h.distance, point: h.point, part: h.object.userData.part };
        break;
      }
    }

    let target = null, prompt = null;
    const zombieCloser = zPick && (!worldPick || zPick.dist < worldPick.dist);
    if (zombieCloser) {
      const z = zPick.data;
      const tag = z.type === 'brute' ? 'BRUTE · INFECTED' : z.type === 'runner' ? 'RUNNER · INFECTED' : 'INFECTED';
      target = { label: z.cfg.name, tag, frac: clamp(z.hp / z.maxHp, 0, 1), tone: 'enemy' };
    } else if (worldPick) {
      const d = worldPick.data;
      if (worldPick.type === 'node') {
        target = { label: d.cfg.name, tag: 'RESOURCE', frac: clamp(d.hp / d.maxHp, 0, 1), tone: 'resource' };
        prompt = { key: 'LMB', text: `${d.cfg.action} ${d.cfg.name}`, mode: 'attack', action: 'attack' };
      } else if (worldPick.type === 'crate') {
        target = { label: d.label, tag: 'SUPPLY CACHE', frac: 1, tone: 'loot' };
        prompt = { key: 'E', text: `Open ${d.label}`, mode: 'interact', action: 'crate', data: d };
      } else if (worldPick.type === 'water') {
        target = { label: 'Water Barrel', tag: 'WATER', frac: d.charges / d.maxCharges, tone: 'loot' };
        prompt = { key: 'E', text: 'Collect Dirty Water', mode: 'interact', action: 'water', data: d };
      } else if (worldPick.type === 'barricade') {
        target = { label: 'Barricade', tag: 'DEFENSE', frac: d.hp / d.maxHp, tone: 'ally' };
      }
    }

    if (!target && !prompt) {
      let best = null, bd = 3.1;
      for (const f of this.world.fires) {
        if (f.permanent) continue;
        const dist = Math.hypot(f.x - this.player.pos.x, f.z - this.player.pos.z);
        if (dist < bd) { bd = dist; best = f; }
      }
      if (best && this.count('wood') > 0) {
        target = { label: 'Campfire', tag: best.active ? 'FIRE' : 'EMBERS', frac: clamp(best.fuel / best.maxFuel, 0, 1), tone: 'fire' };
        prompt = { key: 'E', text: `Add Wood (${this.count('wood')})`, mode: 'interact', action: 'fuel', data: best };
      } else if (this._nearPond()) {
        prompt = { key: 'E', text: 'Collect Dirty Water', mode: 'interact', action: 'pond' };
      }
    }
    this.aim = { target, prompt };
  }

  usePrompt() {
    if (this.state !== 'playing') return;
    const pr = this.aim && this.aim.prompt;
    if (!pr) return;
    if (pr.mode === 'attack') this.tryAttack();
    else this.interact();
  }

  interact() {
    if (this.state !== 'playing') return;
    const pr = this.aim && this.aim.prompt;
    if (!pr) return;
    if (pr.mode === 'attack') { this.tryAttack(); return; }
    switch (pr.action) {
      case 'crate': {
        const loot = this.world.openCrate(pr.data);
        if (!loot) return;
        this.audio.craft();
        const parts = [];
        for (const [id, n] of Object.entries(loot)) {
          this.addItem(id, n);
          parts.push(`${ITEMS[id].name} ×${n}`);
          this.ui.feed(`+${n} ${ITEMS[id].name}`, ITEMS[id].icon, 'loot');
        }
        this.ui.toast(`${pr.data.label}: ${parts.join(', ')}`, 'loot', 'bag');
        this.zombies.alertNoise(pr.data.x, pr.data.z, 5);
        break;
      }
      case 'water': {
        if (!this.world.useWaterBarrel(pr.data)) return;
        this.addItem('dirty_water', 1);
        this.audio.collect();
        this.ui.feed('+1 Dirty Water', 'dirtyWater', 'loot');
        this.ui.toast('Filled a bottle — boil it on a fire before drinking', 'info', 'water');
        break;
      }
      case 'pond': {
        this.addItem('dirty_water', 1);
        this.audio.collect();
        this.ui.feed('+1 Dirty Water', 'dirtyWater', 'loot');
        this.ui.toast('Bottled pond water — boil it on a fire before drinking', 'info', 'water');
        break;
      }
      case 'fuel': {
        const f = pr.data;
        if (this.count('wood') <= 0) { this.audio.deny(); return; }
        this.addItem('wood', -1);
        f.fuel = Math.min(f.maxFuel, f.fuel + 75);
        f.active = true;
        f.smokeTimer = 0;
        this.audio.place();
        this.world.debris.emit(f.x, f.y + 0.4, f.z, { count: 10, color: 0xd9b27d, speed: 2.6, up: 1.8, spread: 0.8, size: 0.075, life: 0.7, gravity: 8.5, radius: 0.3 });
        this.ui.feed('-1 Wood', 'wood');
        this.ui.toast('Campfire stoked', 'good', 'fire');
        break;
      }
      default: break;
    }
  }

  onBarricadeDestroyed() {
    this.ui.toast('A barricade was smashed to splinters!', 'danger', 'barricade');
    this.audio.harvest('scrap', true);
  }

  // -------------------------------------------------------------------------
  // Inventory, items, crafting
  // -------------------------------------------------------------------------
  count(id) { return this.inventory[id] || 0; }
  addItem(id, n) { if (!n) return; this.inventory[id] = Math.max(0, this.count(id) + n); }

  nearFire() {
    const p = this.player;
    for (const f of this.world.fires) {
      if (f.active && Math.hypot(f.x - p.pos.x, f.z - p.pos.z) < f.radius * 0.95 + 1.0) return true;
    }
    return false;
  }

  hotbarCount(i) {
    const slot = HOTBAR[i];
    if (!slot) return 0;
    if (slot.type === 'tool') return this.count(slot.item);
    if (slot.type === 'consume') {
      if (slot.id === 'bandage') return this.count('bandage');
      if (slot.id === 'food') return FOOD_ITEMS.reduce((s, id) => s + this.count(id), 0);
      if (slot.id === 'water') return WATER_ITEMS.reduce((s, id) => s + this.count(id), 0);
    }
    return this.count(slot.item);
  }

  _updateActiveTool() {
    const slot = HOTBAR[this.selectedSlot];
    let id = 'fists';
    if (slot && slot.type === 'tool' && this.count(slot.item) > 0) id = slot.item;
    this.activeToolId = id;
    this.activeTool = TOOLS[id];
    this.player.torchLit = id === 'torch';
    this.viewModel.setTool(id);
  }

  selectTool(i) {
    const slot = HOTBAR[i];
    if (!slot || slot.type !== 'tool') return;
    if (this.count(slot.item) <= 0) {
      this.audio.deny();
      this.ui.toast(`${ITEMS[slot.item].name} locked — craft it in the bag (TAB)`, 'warn', 'lock');
      return;
    }
    this.cancelPlacement(true);
    this.selectedSlot = i;
    this._updateActiveTool();
    this.audio.ui();
  }

  cycleTool(dir) {
    const owned = [];
    for (let i = 0; i < HOTBAR.length; i++) {
      if (HOTBAR[i].type === 'tool' && this.count(HOTBAR[i].item) > 0) owned.push(i);
    }
    if (!owned.length) {
      this.audio.deny();
      this.ui.toast('Bare hands only — craft a tool in the bag (TAB)', 'warn', 'lock');
      return;
    }
    const cur = owned.indexOf(this.selectedSlot);
    const next = owned[(cur + dir + owned.length) % owned.length];
    this.cancelPlacement(true);
    this.selectedSlot = next;
    this._updateActiveTool();
    this.audio.ui();
  }

  equipFromInventory(id) {
    if (this.count(id) <= 0) return;
    const idx = HOTBAR.findIndex((h) => h.type === 'tool' && h.item === id);
    if (idx >= 0) {
      this.cancelPlacement(true);
      this.selectedSlot = idx;
      this._updateActiveTool();
      this.ui.toast(`${ITEMS[id].name} equipped`, 'info', ITEMS[id].icon);
    }
    this.closeInventory();
  }

  hotbarAction(i) {
    if (this.state !== 'playing') return;
    const slot = HOTBAR[i];
    if (!slot) return;
    if (slot.type === 'tool') { this.selectTool(i); return; }
    if (slot.type === 'consume') {
      if (slot.id === 'bandage') this.useItem('bandage');
      else if (slot.id === 'food') this.useBestFood();
      else if (slot.id === 'water') this.useBestWater();
      return;
    }
    if (slot.type === 'build') {
      const kind = slot.item === 'campfire_kit' ? 'campfire' : 'barricade';
      if (this.placementMode === kind) this.cancelPlacement();
      else this.enterPlacement(kind);
    }
  }

  useBestFood() {
    const id = FOOD_ITEMS.find((it) => this.count(it) > 0);
    if (!id) {
      this.audio.deny();
      this.ui.toast('No food — loot crates or pick berries from bushes', 'warn', 'food');
      return;
    }
    this.useItem(id);
  }

  useBestWater() {
    const id = WATER_ITEMS.find((it) => this.count(it) > 0);
    if (!id) {
      this.audio.deny();
      this.ui.toast('No water — fill up at the pond or a water barrel', 'warn', 'drop');
      return;
    }
    this.useItem(id);
  }

  useItem(id) {
    const p = this.player;
    const it = ITEMS[id];
    if (!it) return false;
    if (this.count(id) <= 0) {
      if (this.state === 'inventory') { this.audio.deny(); this.ui.toast(`No ${it.name} in your bag`, 'warn'); }
      return false;
    }
    if (id === 'bandage') {
      if (p.health >= PLAYER.maxHealth - 0.5) { this.audio.deny(); this.ui.toast('Health is already full', 'info', 'heart'); return false; }
      this.addItem(id, -1);
      p.healLeft = Math.min(45, p.healLeft + 34);
      this.audio.bandage();
      this.ui.flashHeal();
      this.ui.feed('Bandage applied', 'bandage', 'heal');
    } else if (FOOD_ITEMS.includes(id)) {
      if (p.hunger >= 99) { this.audio.deny(); this.ui.toast("You're full", 'info', 'food'); return false; }
      this.addItem(id, -1);
      this.audio.eat();
      this.ui.feed(`-1 ${it.name}`, it.icon);
      if (id === 'berries') p.hunger = Math.min(100, p.hunger + 9);
      else if (id === 'canned_food') p.hunger = Math.min(100, p.hunger + 38);
      else if (id === 'cooked_meat') { p.hunger = Math.min(100, p.hunger + 46); p.health = Math.min(PLAYER.maxHealth, p.health + 8); this.ui.flashHeal(); }
      else if (id === 'raw_meat') {
        p.hunger = Math.min(100, p.hunger + 15);
        p.health = Math.max(0, p.health - 6);
        this.ui.toast('Raw meat turns your stomach — cook it next time', 'warn', 'food');
      }
    } else if (WATER_ITEMS.includes(id)) {
      if (p.thirst >= 99) { this.audio.deny(); this.ui.toast("You're not thirsty", 'info', 'drop'); return false; }
      this.addItem(id, -1);
      this.audio.drink();
      this.ui.feed(`-1 ${it.name}`, it.icon);
      if (id === 'clean_water') p.thirst = Math.min(100, p.thirst + 46);
      else {
        p.thirst = Math.min(100, p.thirst + 22);
        p.health = Math.max(0, p.health - 6);
        this.ui.toast('Dirty water made you sick — boil it next time', 'warn', 'drop');
      }
    } else {
      return false;
    }
    if (p.health <= 0) this.die(id === 'raw_meat' ? 'You ate something you shouldn\'t have.' : 'You drank from the wrong puddle.');
    if (this.state === 'inventory') this.ui.refreshInventory(this);
    return true;
  }

  craft(id) {
    if (this.state !== 'inventory') return false;
    const r = RECIPES.find((x) => x.id === id);
    if (!r) return false;
    const meta = RECIPE_META[id];
    const isTool = TOOL_ITEMS.includes(r.out) && !r.kit;
    if (isTool && this.count(r.out) > 0) { this.audio.deny(); return false; }
    if (r.needFire && !this.nearFire()) {
      this.audio.deny();
      this.ui.toast('You need a lit fire nearby to cook', 'warn', 'fire');
      return false;
    }
    for (const [it, n] of Object.entries(r.cost)) {
      if (this.count(it) < n) { this.audio.deny(); return false; }
    }
    for (const [it, n] of Object.entries(r.cost)) this.addItem(it, -n);
    const n = r.yield || 1;
    this.addItem(r.out, n);
    this.audio.craft();
    this.ui.feed(`+${n} ${ITEMS[r.out].name}`, ITEMS[r.out].icon, 'craft');
    this.ui.toast(`${meta.name} crafted`, 'good', meta.icon);
    this.ui.refreshInventory(this);
    return true;
  }

  // -------------------------------------------------------------------------
  // Building / placement
  // -------------------------------------------------------------------------
  enterPlacement(kind) {
    const item = kind === 'campfire' ? 'campfire_kit' : 'barricade_kit';
    if (this.count(item) <= 0) {
      this.audio.deny();
      this.ui.toast(`No ${ITEMS[item].name} — craft one in the bag (TAB)`, 'warn', 'hammer');
      return;
    }
    this.placementMode = kind;
    this.audio.ui();
  }

  cancelPlacement(silent = false) {
    if (!this.placementMode) return;
    this.placementMode = null;
    this.ghostCampfire.visible = false;
    this.ghostBarricade.visible = false;
    if (!silent) this.audio.ui();
  }

  _updatePlacement() {
    if (!this.placementMode) return;
    const p = this.player;
    const fx = -Math.sin(p.yaw), fz = -Math.cos(p.yaw);
    const x = p.pos.x + fx * 2.7, z = p.pos.z + fz * 2.7;
    const y = terrainHeightAt(x, z);
    const isCamp = this.placementMode === 'campfire';
    const camp = this.ghostCampfire, bar = this.ghostBarricade;
    camp.visible = isCamp; bar.visible = !isCamp;
    const g = isCamp ? camp : bar;
    g.position.set(x, y, z);
    g.rotation.y = p.yaw;

    let valid = true;
    if (Math.hypot(x, z) > WORLD.playRadius - 2.5) valid = false;
    if (y < this.world.waterLevel + 0.15 || this.world.isWaterAt(x, z)) valid = false;
    const rad = isCamp ? 0.72 : 1.45;
    for (const c of this.world.colliders) {
      if (!c.active) continue;
      if (Math.hypot(x - c.x, z - c.z) < c.r + rad + 0.2) { valid = false; break; }
    }
    this.placementValid = valid;
    this.placementPos = { x, y, z };
    const col = valid ? 0x9fd36a : 0xff5a45;
    for (const m of this.ghostMats) {
      m.color.setHex(col);
      m.emissive.setHex(col);
    }
  }

  tryPlace() {
    if (!this.placementMode) return;
    if (!this.placementValid || !this.placementPos) {
      this.audio.deny();
      this.ui.toast('Can\'t place that here', 'warn');
      return;
    }
    const kind = this.placementMode;
    const item = kind === 'campfire' ? 'campfire_kit' : 'barricade_kit';
    if (this.count(item) <= 0) { this.cancelPlacement(); return; }
    const { x, z } = this.placementPos;
    this.addItem(item, -1);
    if (kind === 'campfire') {
      const fire = this.world.placeCampfire(x, z);
      fire.phase = Math.random() * TAU;
      this.audio.fireLight();
      this.ui.toast('Campfire lit — burns for 3 minutes. Press E near it to add wood.', 'good', 'campfire');
    } else {
      this.world.placeBarricade(x, z, this.player.yaw);
      this.audio.place();
      this.ui.toast('Barricade deployed', 'good', 'barricade');
    }
    this.ui.feed(`-1 ${ITEMS[item].name}`, ITEMS[item].icon);
    this.placementMode = null;
    this.ghostCampfire.visible = false;
    this.ghostBarricade.visible = false;
  }

  // -------------------------------------------------------------------------
  // Combat
  // -------------------------------------------------------------------------
  tryAttack() {
    if (this.state !== 'playing') return;
    if (this.placementMode) { this.tryPlace(); return; }
    if (this.attackCooldown > 0) return;
    const p = this.player;
    const tool = this.activeTool;

    if (tool.ranged) {
      if (this.count('ammo') <= 0) {
        this.audio.dryFire();
        this.attackCooldown = 0.35;
        this.ui.toast('Out of ammo — craft Scrap Ammo in the bag (TAB)', 'warn', 'ammo');
        return;
      }
      this.addItem('ammo', -1);
      this.attackCooldown = tool.cooldown;
      this.swingAnim = 0.22;
      this.viewModel.fireRifle();
      this.audio.shoot();
      p.pitch = clamp(p.pitch + 0.028, -1.42, 1.42);
      p.recoilPitch += 0.055;
      this.trauma = Math.min(1, this.trauma + 0.38);
      this._resolveGunShot(tool);
      this.zombies.alertNoise(p.pos.x, p.pos.z, tool.alertRadius || 38);
      return;
    }

    if (p.stamina < tool.stamina * 0.4) {
      this.audio.deny();
      this.ui.toast('Too exhausted to swing — catch your breath', 'warn');
      this.attackCooldown = 0.3;
      return;
    }
    this.attackCooldown = tool.cooldown;
    this.swingAnim = tool.swing;
    p.stamina = Math.max(0, p.stamina - tool.stamina);
    p.staminaDelay = 0.85;
    this.audio.swing();
    this.viewModel.swing(tool.swing);
    this.pendingHit = { t: tool.swing * 0.42, tool };
    this.zombies.alertNoise(p.pos.x, p.pos.z, 5.5);
  }

  _resolveMeleeHit(tool) {
    const p = this.player;
    this.raycaster.setFromCamera(_center, this.camera);
    const zMeshes = this.zombies.getHitMeshes();
    let hit = null;
    if (zMeshes.length) {
      const hits = this.raycaster.intersectObjects(zMeshes, false);
      for (const h of hits) {
        if (h.distance > tool.range + 0.55) break;
        const z = h.object.userData.zombie;
        if (z && z.alive) { hit = h; break; }
      }
    }
    if (!hit) {
      // Forgiving frontal cone when the crosshair misses a limb
      this.camera.getWorldDirection(_fwd);
      let bestD = tool.range + 0.35;
      for (const z of this.zombies.zombies) {
        if (!z.alive) continue;
        const dx = z.x - p.pos.x, dz = z.z - p.pos.z;
        const d = Math.hypot(dx, dz) || 0.001;
        if (d > bestD) continue;
        const dot = (dx / d) * _fwd.x + (dz / d) * _fwd.z;
        const flat = Math.hypot(_fwd.x, _fwd.z) || 0.001;
        if (dot / flat > 0.7 && Math.abs(_fwd.y) < 0.75) {
          bestD = d;
          hit = { object: z.torso, point: _v1.set(z.x, z.y + 1.25, z.z).clone() };
        }
      }
    }
    if (hit) {
      const z = hit.object.userData.zombie;
      if (z && z.alive) {
        const head = hit.object.userData.part === 'head';
        const dmg = tool.damage * (head ? 1.45 : 1);
        this.hitZombie(z, dmg, { head, knock: tool.knock, point: hit.point, stagger: tool.id === 'spear' ? 0.42 : 0.26 });
        if (tool.fire) {
          this.world.glow.emit(hit.point.x, hit.point.y, hit.point.z, { count: 12, color: 0xff8a3a, speed: 2.6, up: 2.0, spread: 0.8, size: 0.08, sizeEnd: 0.01, life: 0.45, gravity: -1.5, drag: 0.7, radius: 0.15 });
        }
        return;
      }
    }

    // Harvest nodes
    const aimHits = this.raycaster.intersectObjects(this.world.aimMeshes, false);
    for (const h of aimHits) {
      if (h.distance > tool.range + 0.65) break;
      const a = h.object.userData.aim;
      if (!a || a.type !== 'node') continue;
      const node = a.data;
      if (!(node.active && node.state === 'alive')) continue;
      this._harvestNode(node, tool, h.point);
      return;
    }
  }

  _harvestNode(node, tool, point) {
    const res = this.world.hitNode(node, tool, this, point);
    if (!res) return;
    this.addItem(res.item, res.count);
    this.ui.feed(`+${res.count} ${ITEMS[res.item].name}`, ITEMS[res.item].icon, 'loot');
    if (res.bonus > 0 && res.bonusItem) {
      this.addItem(res.bonusItem, res.bonus);
      this.ui.feed(`+${res.bonus} ${ITEMS[res.bonusItem].name}`, ITEMS[res.bonusItem].icon, 'loot');
    }
    if (res.depleted) this.ui.toast(`${res.name} depleted`, 'info', ITEMS[res.item].icon);
    this.zombies.alertNoise(node.x, node.z, 7);
  }

  _resolveGunShot(tool) {
    this.raycaster.setFromCamera(_center, this.camera);
    this.raycaster.far = tool.range;
    const zMeshes = this.zombies.getHitMeshes();
    const hits = this.raycaster.intersectObjects([...zMeshes, ...this.world.aimMeshes], false);
    let hit = null;
    for (const h of hits) {
      if (h.distance > tool.range) break;
      const ud = h.object.userData;
      if (ud.zombie) {
        if (!ud.zombie.alive) continue;
        hit = { kind: 'zombie', h };
        break;
      }
      if (ud.aim) {
        const a = ud.aim, d = a.data;
        let ok = false;
        if (a.type === 'node') ok = d.active && d.state === 'alive';
        else if (a.type === 'crate') ok = d.aimActive && !d.opened;
        else if (a.type === 'water') ok = d.aimActive && d.charges > 0;
        else if (a.type === 'barricade') ok = d.aimActive && !d.dead;
        if (!ok) continue;
        hit = { kind: 'aim', h, a };
        break;
      }
    }

    this.camera.getWorldDirection(_fwd);
    const muzzle = this.viewModel.getMuzzleWorld(_v1.set(0, 0, 0)).clone();
    const endPoint = hit ? hit.h.point.clone() : this.camera.position.clone().addScaledVector(_fwd, tool.range);
    const dir = endPoint.clone().sub(muzzle).normalize();
    this.world.glow.emit(muzzle.x, muzzle.y, muzzle.z, {
      count: 4, color: 0xffd28a, speed: 34, up: 0, spread: 0.015, size: 0.06, sizeEnd: 0.008,
      life: 0.16, lifeJitter: 0.1, gravity: 0, drag: 0, alpha: 1, alphaEnd: 0, dir, radius: 0.02,
    });

    if (hit && hit.kind === 'zombie') {
      const z = hit.h.object.userData.zombie;
      const head = hit.h.object.userData.part === 'head';
      const dmg = tool.damage * (head ? (tool.headMult || 2) : 1);
      this.world.glow.emit(endPoint.x, endPoint.y, endPoint.z, {
        count: head ? 16 : 10, color: 0xff7a3a, speed: 3.4, up: 1.2, spread: 0.7, size: 0.07,
        sizeEnd: 0.01, life: 0.4, gravity: 7, radius: 0.12,
      });
      this.hitZombie(z, dmg, { head, knock: tool.knock, point: hit.h.point, stagger: 0.55 });
    } else if (hit && hit.kind === 'aim') {
      if (hit.a.type === 'node') this._harvestNode(hit.a.data, tool, hit.h.point);
      this.world.debris.emit(endPoint.x, endPoint.y, endPoint.z, {
        count: 6, color: 0xcfc6b0, speed: 2.4, up: 1.4, spread: 0.7, size: 0.06, life: 0.5, gravity: 8, radius: 0.1,
      });
    } else {
      this.world.debris.emit(endPoint.x, endPoint.y, endPoint.z, {
        count: 5, color: 0x9c8a6c, speed: 2.2, up: 1.4, spread: 0.7, size: 0.06, life: 0.5, gravity: 8, radius: 0.1,
      });
    }
  }

  hitZombie(z, dmg, { head = false, knock = 0, point = null, stagger = 0.26 } = {}) {
    if (!z || !z.alive) return false;
    const p = this.player;
    z.hp -= dmg;
    z.hitFlash = 1;
    z.staggerT = Math.max(z.staggerT, stagger);
    z.chaseTimer = 9;
    const dx = z.x - p.pos.x, dz = z.z - p.pos.z;
    const d = Math.hypot(dx, dz) || 0.001;
    z.knock.x += (dx / d) * knock;
    z.knock.z += (dz / d) * knock;

    const px = point ? point.x : z.x, py = point ? point.y : z.y + 1.2, pz = point ? point.z : z.z;
    this.world.debris.emit(px, py, pz, {
      count: head ? 15 : 9, color: 0x7a1a12, speed: 3.2, up: 1.9, spread: 0.85, size: 0.075,
      life: 0.65, gravity: 11, radius: 0.16,
    });
    this.world.glow.emit(px, py, pz, {
      count: head ? 7 : 4, color: 0xff7a3a, speed: 2.4, up: 1.2, spread: 0.6, size: 0.055,
      sizeEnd: 0.01, life: 0.3, gravity: 6, radius: 0.12,
    });

    const killed = z.hp <= 0;
    if (killed) {
      z.alive = false;
      z.deadT = 0;
      z.state = 'dead';
      z.knock.set(0, 0, 0);
      this.kills++;
      const sc = z.cfg.score;
      this.score += sc;
      this.audio.hitZombie(head, true);
      this.ui.toast(`${z.cfg.name} slain · +${sc}`, 'kill', 'skull');
      if (this.count('ammo') < 2 && Math.random() < 0.35) {
        this.addItem('ammo', 1);
        this.ui.feed('+1 Scrap Ammo', 'ammo', 'loot');
      }
    } else {
      this.audio.hitZombie(head, false);
    }
    this.ui.hitMarker(killed);
    this.trauma = Math.min(1, this.trauma + (killed ? 0.16 : 0.1));
    return killed;
  }

  hurtPlayer(dmg, z) {
    if (this.state !== 'playing' || !this.player.alive) return;
    const p = this.player;
    const mult = 1 + (this.env.day - 1) * 0.12;
    p.health = Math.max(0, p.health - dmg * mult);
    p.lastHurt = this.runTime;
    this.trauma = Math.min(1, this.trauma + 0.5);
    this.ui.flashDamage();
    this.audio.hurt();
    if (z) {
      // small shove away from the attacker
      const dx = p.pos.x - z.x, dz = p.pos.z - z.z;
      const d = Math.hypot(dx, dz) || 0.001;
      p.vx += (dx / d) * 2.4; p.vz += (dz / d) * 2.4;
    }
    if (p.health <= 0) {
      const name = z && z.cfg ? z.cfg.name : 'zombie';
      this.die(z && z.type === 'brute' ? 'Beaten down by a Brute.' : `Torn apart by a ${name}.`);
    }
  }
}

new Game();
