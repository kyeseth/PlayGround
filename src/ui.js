import {
  ITEMS, RESOURCE_ORDER, RECIPES, RECIPE_META, HOTBAR, TOOLS, PLAYER, TIME,
} from './config.js';
import { icon } from './icons.js';
import { formatTime, formatDuration, clamp } from './utils.js';

const FOOD_ITEMS = ['cooked_meat', 'canned_food', 'berries', 'raw_meat'];
const WATER_ITEMS = ['clean_water', 'dirty_water'];
const TOOL_ITEMS = ['hatchet', 'spear', 'rifle', 'torch'];
const TIPS = [
  'Hold SHIFT to sprint — it burns stamina fast.',
  'Open supply crates for scrap, ammo and tinned food.',
  'Raw meat and dirty water can be purified at any lit fire.',
  'Zombies see your torch from further away. Choose when to light it.',
  'A campfire warms you, cooks food and boils water. Keep it fed with wood.',
  'Barricades buy you time. Zombies have to smash through them first.',
];

export class UI {
  constructor(game) {
    this.game = game;
    this.hud = document.getElementById('hud-layer');
    this.menuLayer = document.getElementById('menu-layer');
    this.cache = {};
    this.bannerTimer = 0;
    this.tipIndex = 0;
    this.isTouchLayout = false;
    this._buildHud();
    this._buildScreens();
    this._bind();
    this._buildInventoryLists();
  }

  $(sel) { return document.querySelector(sel); }

  // -------------------------------------------------------------------------
  // HUD
  // -------------------------------------------------------------------------
  _buildHud() {
    const vital = (key, label, ico) => `
      <div class="vital vital-${key}" data-vital="${key}">
        <span class="v-ico">${icon(ico)}</span>
        <div class="v-main">
          <div class="v-top"><span class="v-label">${label}</span><span class="v-val" data-val="${key}">100</span></div>
          <div class="v-bar"><i data-bar="${key}"></i></div>
        </div>
      </div>`;

    this.hud.innerHTML = `
      <div class="hud" id="hud">
        <div class="hud-top-left">
          <section class="objective-card clip-corner">
            <div class="obj-head"><span class="obj-tag">OBJECTIVE</span><span class="obj-day" id="hud-day">DAY 1</span></div>
            <div class="obj-title"><span class="ico">${icon_('flag')}</span><span>Survive until rescue</span></div>
            <div class="obj-row"><span id="hud-period">AFTERNOON</span><span class="obj-clock" id="hud-clock">14:30</span></div>
            <div class="day-track" id="hud-daytrack">
              <span class="day-track-fill" id="hud-dayfill"></span>
              <span class="day-track-node" id="hud-daynode"></span>
              <span class="day-track-ticks"></span>
            </div>
            <div class="rescue-row"><span class="rescue-label">Rescue in</span><span class="rescue-time" id="hud-rescue">04:36</span></div>
          </section>
          <div class="vitals" id="hud-vitals">
            ${vital('health', 'HEALTH', 'heart')}
            ${vital('hunger', 'HUNGER', 'food')}
            ${vital('thirst', 'THIRST', 'drop')}
            ${vital('warmth', 'WARMTH', 'fire')}
          </div>
          <div class="status-tags" id="hud-status"></div>
        </div>

        <div class="hud-top-right">
          <div class="stat-chips">
            <div class="chip"><span class="chip-label">SLAIN</span><span class="chip-val" id="hud-kills">0</span></div>
            <div class="chip"><span class="chip-label">SCORE</span><span class="chip-val" id="hud-score">0</span></div>
          </div>
          <div class="sys-btns">
            <button class="icon-btn" id="btn-sound" aria-label="Toggle sound" title="Toggle sound">${icon('sound')}</button>
            <button class="icon-btn" id="btn-pause" aria-label="Pause game" title="Pause (Esc)">${icon('pause')}</button>
          </div>
        </div>

        <div class="banner" id="hud-banner">
          <div class="banner-line"></div>
          <div class="banner-title" id="banner-title"></div>
          <div class="banner-sub" id="banner-sub"></div>
          <div class="banner-line"></div>
        </div>

        <div class="toasts" id="hud-toasts"></div>
        <div class="feeds" id="hud-feeds"></div>

        <div class="crosshair" id="hud-crosshair">
          <span class="ch ch-t"></span><span class="ch ch-r"></span><span class="ch ch-b"></span><span class="ch ch-l"></span>
          <span class="ch-dot"></span>
          <span class="hitmark" id="hitmark"><i></i><i></i><i></i><i></i></span>
        </div>

        <div class="target-card" id="hud-target">
          <div class="target-top"><span class="target-tag" id="target-tag">INFECTED</span><span class="target-name" id="target-name">Walker</span></div>
          <div class="target-bar"><i id="target-fill"></i></div>
        </div>

        <button class="prompt" id="hud-prompt" type="button">
          <span class="key" id="prompt-key">E</span><span class="prompt-text" id="prompt-text">Open Supply Crate</span>
        </button>

        <div class="hud-bottom">
          <div class="weapon-card" id="hud-weapon">
            <div class="weapon-ico" id="weapon-ico"></div>
            <div class="weapon-main">
              <div class="weapon-name" id="weapon-name">BARE HANDS</div>
              <div class="weapon-sub" id="weapon-sub">Damage 12 · Reach 2.2m</div>
            </div>
            <div class="weapon-keys">
              <span><b>TAB</b> Craft</span><span><b>E</b> Use</span><span><b>ESC</b> Pause</span>
            </div>
          </div>
          <div class="tool-readout" id="hud-tool-readout">BARE HANDS</div>
          <div class="hotbar" id="hud-hotbar"></div>
        </div>

        <div class="hint-tip" id="hud-tip">${TIPS[0]}</div>

        <div class="touch-controls" id="touch-controls">
          <div class="look-zone" id="look-zone"></div>
          <div class="joy" id="joy"><span class="joy-ring"></span><span class="joy-knob" id="joy-knob"></span></div>
          <div class="tbtn tbtn-atk" id="tbtn-atk" role="button" aria-label="Attack">${icon('hatchet')}<span>ATTACK</span></div>
          <div class="tbtn tbtn-use" id="tbtn-use" role="button" aria-label="Interact">${icon('bag')}<span>USE</span></div>
          <div class="tbtn tbtn-jump" id="tbtn-jump" role="button" aria-label="Jump">${icon('run')}<span>JUMP</span></div>
          <div class="tbtn tbtn-sprint" id="tbtn-sprint" role="button" aria-label="Sprint">${icon('run')}<span>SPRINT</span></div>
          <div class="tbtn tbtn-crouch" id="tbtn-crouch" role="button" aria-label="Crouch">${icon('shield')}<span>CROUCH</span></div>
          <div class="tbtn tbtn-craft" id="tbtn-craft" role="button" aria-label="Craft">${icon('hammer')}<span>CRAFT</span></div>
        </div>
      </div>`;

    // Hotbar slots
    const hb = this.$('#hud-hotbar');
    hb.innerHTML = HOTBAR.map((slot, i) => `
      <button class="slot" data-slot="${i}" type="button" aria-label="${slot.label}">
        <span class="slot-key">${slot.slot}</span>
        <span class="slot-ico">${icon(slot.icon)}</span>
        <span class="slot-count" data-count="${i}"></span>
        <span class="slot-lock">${icon('lock')}</span>
      </button>`).join('');

    this.el = {
      hud: this.$('#hud'),
      day: this.$('#hud-day'), period: this.$('#hud-period'), clock: this.$('#hud-clock'),
      rescue: this.$('#hud-rescue'), dayFill: this.$('#hud-dayfill'), dayNode: this.$('#hud-daynode'),
      kills: this.$('#hud-kills'), score: this.$('#hud-score'),
      banner: this.$('#hud-banner'), bannerTitle: this.$('#banner-title'), bannerSub: this.$('#banner-sub'),
      toasts: this.$('#hud-toasts'), feeds: this.$('#hud-feeds'),
      crosshair: this.$('#hud-crosshair'), hitmark: this.$('#hitmark'),
      target: this.$('#hud-target'), targetTag: this.$('#target-tag'), targetName: this.$('#target-name'), targetFill: this.$('#target-fill'),
      prompt: this.$('#hud-prompt'), promptKey: this.$('#prompt-key'), promptText: this.$('#prompt-text'),
      weaponIco: this.$('#weapon-ico'), weaponName: this.$('#weapon-name'), weaponSub: this.$('#weapon-sub'),
      toolReadout: this.$('#hud-tool-readout'),
      tip: this.$('#hud-tip'), coldVignette: this.$('#cold-vignette'), damageFlash: this.$('#damage-flash'), healFlash: this.$('#heal-flash'),
      slots: [...hb.querySelectorAll('.slot')],
      bars: {}, vals: {}, slotCounts: [...hb.querySelectorAll('[data-count]')],
      btnSound: this.$('#btn-sound'), btnPause: this.$('#btn-pause'),
      joy: this.$('#joy'), joyKnob: this.$('#joy-knob'), lookZone: this.$('#look-zone'),
      tAtk: this.$('#tbtn-atk'), tUse: this.$('#tbtn-use'), tJump: this.$('#tbtn-jump'),
      tSprint: this.$('#tbtn-sprint'), tCrouch: this.$('#tbtn-crouch'), tCraft: this.$('#tbtn-craft'),
      tc: this.$('#touch-controls'),
    };
    for (const k of ['health', 'hunger', 'thirst', 'warmth']) {
      this.el.bars[k] = this.hud.querySelector(`[data-bar="${k}"]`);
      this.el.vals[k] = this.hud.querySelector(`[data-val="${k}"]`);
    }
  }

  // -------------------------------------------------------------------------
  // Screens (menu / inventory / pause / dead / victory)
  // -------------------------------------------------------------------------
  _buildScreens() {
    const controls = `
      <div class="ctrl"><kbd>W A S D</kbd><span>Move</span></div>
      <div class="ctrl"><kbd>Mouse</kbd><span>Look around</span></div>
      <div class="ctrl"><kbd>LMB</kbd><span>Attack / harvest</span></div>
      <div class="ctrl"><kbd>RMB</kbd><span>Cancel build</span></div>
      <div class="ctrl"><kbd>E</kbd><span>Interact / loot</span></div>
      <div class="ctrl"><kbd>SHIFT</kbd><span>Sprint</span></div>
      <div class="ctrl"><kbd>SPACE</kbd><span>Jump</span></div>
      <div class="ctrl"><kbd>C / CTRL</kbd><span>Crouch</span></div>
      <div class="ctrl"><kbd>1 – 9</kbd><span>Tools / quick use</span></div>
      <div class="ctrl"><kbd>TAB</kbd><span>Crafting &amp; bag</span></div>
      <div class="ctrl"><kbd>M</kbd><span>Mute audio</span></div>
      <div class="ctrl"><kbd>ESC</kbd><span>Pause / cancel</span></div>`;

    this.menuLayer.innerHTML = `
      <div class="screen menu active" id="screen-menu">
        <div class="menu-shade"></div>
        <div class="menu-content">
          <div class="menu-kicker"><span class="k-line"></span>SECTOR 07 · QUARANTINE VALLEY</div>
          <h1 class="menu-logo"><span class="logo-rot">ROT</span><span class="logo-wood">WOOD</span></h1>
          <div class="menu-tagline">THE VALLEY DOESN'T LET YOU LEAVE</div>
          <p class="menu-blurb">Scavenge the wreckage. Craft what you need. Keep a fire alive, keep your blood warm, and hold the camp for <b>three days</b> until the rescue beacon brings the chopper in.</p>
          <div class="menu-actions">
            <button id="btn-start" class="btn btn-primary" type="button"><span class="btn-ico">${icon('play')}</span><span class="btn-label">START</span></button>
            <button id="btn-howto" class="btn btn-ghost" type="button">HOW TO PLAY</button>
          </div>
          <div class="menu-howto" id="menu-howto">
            <div class="menu-controls">${controls}</div>
          </div>
          <div class="menu-footer">
            <span class="mf-badge">${icon('sun')} DAY 1 · 14:30</span>
            <span class="mf-item">${icon('flag')} Rescue at Day 3 · 06:00</span>
            <span class="mf-item">${icon('skull')} Hold out two nights</span>
          </div>
        </div>
        <div class="menu-side">
          <div class="menu-side-card">
            <span class="msc-tag">FIELD NOTES</span>
            <p id="menu-tip">${TIPS[0]}</p>
          </div>
        </div>
      </div>

      <div class="screen overlay" id="screen-inventory">
        <div class="inv-panel clip-corner">
          <header class="panel-head">
            <div><span class="kicker">FIELD KIT</span><h2>Inventory <em>&amp;</em> Crafting</h2></div>
            <button class="icon-btn" id="inv-close" type="button" aria-label="Close crafting">${icon('close')}</button>
          </header>
          <div class="inv-cols">
            <section class="inv-col">
              <h3 class="col-title">SUPPLIES</h3>
              <div class="inv-grid" id="inv-grid"></div>
              <div class="inv-status" id="inv-status"></div>
            </section>
            <section class="inv-col">
              <h3 class="col-title">CRAFTING <span class="col-note" id="craft-fire-note"></span></h3>
              <div class="craft-list" id="craft-list"></div>
            </section>
          </div>
          <footer class="panel-foot"><kbd>TAB</kbd> or <kbd>ESC</kbd> to return to the valley</footer>
        </div>
      </div>

      <div class="screen overlay" id="screen-pause">
        <div class="pause-panel clip-corner">
          <span class="kicker">CATCHING YOUR BREATH</span>
          <h2>Paused</h2>
          <div class="pause-stats" id="pause-stats"></div>
          <div class="pause-actions">
            <button id="btn-resume" class="btn btn-primary" type="button"><span class="btn-label">RESUME</span></button>
            <button id="btn-restart-pause" class="btn btn-ghost" type="button">RESTART RUN</button>
          </div>
          <div class="pause-controls">${controls}</div>
        </div>
      </div>

      <div class="screen overlay end-screen death" id="screen-dead">
        <div class="end-panel">
          <span class="kicker">RUN OVER</span>
          <h2 class="end-title">YOU DIED</h2>
          <p class="end-cause" id="dead-cause">The valley claimed you.</p>
          <div class="end-stats" id="dead-stats"></div>
          <button id="btn-retry" class="btn btn-primary" type="button"><span class="btn-label">TRY AGAIN</span></button>
        </div>
      </div>

      <div class="screen overlay end-screen victory" id="screen-victory">
        <div class="end-panel">
          <span class="kicker">BEACON LOCKED · EXTRACTION COMPLETE</span>
          <h2 class="end-title">RESCUED</h2>
          <p class="end-cause" id="victory-cause">The chopper breaks the treeline at dawn. You made it out.</p>
          <div class="end-stats" id="victory-stats"></div>
          <button id="btn-play-again" class="btn btn-primary" type="button"><span class="btn-label">PLAY AGAIN</span></button>
        </div>
      </div>`;

    this.screens = {
      menu: this.$('#screen-menu'), inventory: this.$('#screen-inventory'), pause: this.$('#screen-pause'),
      dead: this.$('#screen-dead'), victory: this.$('#screen-victory'),
    };
  }

  _bind() {
    const g = this.game;
    this.$('#btn-start').addEventListener('click', () => g.startRun());
    this.$('#btn-howto').addEventListener('click', () => {
      const m = this.$('#menu-howto');
      m.classList.toggle('open');
      this.$('#btn-howto').classList.toggle('active');
    });
    this.$('#inv-close').addEventListener('click', () => g.closeInventory());
    this.$('#btn-resume').addEventListener('click', () => g.resume());
    this.$('#btn-restart-pause').addEventListener('click', () => g.startRun());
    this.$('#btn-retry').addEventListener('click', () => g.startRun());
    this.$('#btn-play-again').addEventListener('click', () => g.startRun());
    this.el.btnPause.addEventListener('click', () => g.pause());
    this.el.btnSound.addEventListener('click', () => g.toggleMute());
    this.el.prompt.addEventListener('click', (e) => { e.preventDefault(); g.usePrompt(); });

    // Hotbar (tap / click)
    this.el.slots.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        g.hotbarAction(Number(btn.dataset.slot));
      });
    });

    // Recipe + inventory clicks via delegation
    this.$('#craft-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-craft]');
      if (btn) g.craft(btn.dataset.craft);
    });
    this.$('#inv-grid').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-item]');
      if (!btn) return;
      const id = btn.dataset.item;
      if (TOOL_ITEMS.includes(id)) g.equipFromInventory(id);
      else g.useItem(id);
    });
  }

  bindTouchControls() {
    const g = this.game;
    this.el.lookZone.addEventListener('pointerdown', (e) => g.touchLookStart(e));
    this.el.lookZone.addEventListener('pointermove', (e) => g.touchLookMove(e));
    this.el.lookZone.addEventListener('pointerup', (e) => g.touchLookEnd(e));
    this.el.lookZone.addEventListener('pointercancel', (e) => g.touchLookEnd(e));
    this.el.joy.addEventListener('pointerdown', (e) => g.touchJoyStart(e));
    this.el.joy.addEventListener('pointermove', (e) => g.touchJoyMove(e));
    this.el.joy.addEventListener('pointerup', (e) => g.touchJoyEnd(e));
    this.el.joy.addEventListener('pointercancel', (e) => g.touchJoyEnd(e));
    const press = (el, down, up) => {
      el.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); down(e); });
      if (up) {
        el.addEventListener('pointerup', (e) => { e.preventDefault(); up(e); });
        el.addEventListener('pointercancel', (e) => { e.preventDefault(); up(e); });
        el.addEventListener('pointerleave', (e) => { up(e); });
      }
    };
    press(this.el.tAtk, () => g.touchAttackDown(), () => g.touchAttackUp());
    press(this.el.tJump, () => g.touchJump());
    press(this.el.tSprint, () => g.touchToggle('sprint'));
    press(this.el.tCrouch, () => g.touchToggle('crouch'));
    press(this.el.tUse, () => g.usePrompt());
    press(this.el.tCraft, () => { if (g.state === 'playing') g.openInventory(); });
  }

  // -------------------------------------------------------------------------
  // Inventory & crafting lists
  // -------------------------------------------------------------------------
  _buildInventoryLists() {
    const grid = this.$('#inv-grid');
    const itemIds = [...RESOURCE_ORDER, ...TOOL_ITEMS];
    grid.innerHTML = itemIds.map((id) => {
      const it = ITEMS[id];
      return `<button class="inv-item" data-item="${id}" type="button" title="${it.desc}">
        <span class="ii-ico">${icon(it.icon)}</span>
        <span class="ii-body"><span class="ii-name">${it.name}</span><span class="ii-desc">${it.desc}</span></span>
        <span class="ii-count" data-icount="${id}">0</span>
        <span class="ii-use" data-iuse="${id}">USE</span>
      </button>`;
    }).join('');

    const groups = ['GEAR', 'SUPPLIES', 'COOKING'];
    const list = this.$('#craft-list');
    list.innerHTML = groups.map((grp) => {
      const rows = RECIPES.filter((r) => r.group === grp).map((r) => {
        const meta = RECIPE_META[r.id];
        const isTool = TOOL_ITEMS.includes(r.out) && !r.kit;
        const cost = Object.entries(r.cost).map(([id, n]) => {
          const it = ITEMS[id];
          return `<span class="cost-chip" data-cost="${r.id}:${id}" data-need="${n}">
            <span class="cc-ico">${icon(it.icon)}</span><span class="cc-txt"><b data-have>0</b>/${n}</span>
          </span>`;
        }).join('');
        return `<div class="recipe" data-recipe="${r.id}">
          <span class="r-ico">${icon(meta.icon)}</span>
          <div class="r-main">
            <div class="r-top"><span class="r-name">${meta.name}</span>${r.needFire ? '<span class="r-flag fire">NEEDS FIRE</span>' : ''}${isTool ? '<span class="r-flag">GEAR</span>' : ''}</div>
            <div class="r-blurb">${meta.blurb}</div>
            <div class="r-cost">${cost}</div>
          </div>
          <button class="btn btn-craft" type="button" data-craft="${r.id}">CRAFT</button>
        </div>`;
      }).join('');
      return `<div class="craft-group"><div class="craft-group-title">${grp}</div>${rows}</div>`;
    }).join('');

    this.invCountEls = {};
    for (const id of itemIds) this.invCountEls[id] = grid.querySelector(`[data-icount="${id}"]`);
    this.invItemEls = {};
    for (const id of itemIds) this.invItemEls[id] = grid.querySelector(`.inv-item[data-item="${id}"]`);
    this.recipeEls = {};
    for (const r of RECIPES) {
      const root = list.querySelector(`.recipe[data-recipe="${r.id}"]`);
      const chips = {};
      for (const id of Object.keys(r.cost)) {
        const chip = root.querySelector(`[data-cost="${r.id}:${id}"]`);
        chips[id] = { chip, have: chip.querySelector('[data-have]') };
      }
      this.recipeEls[r.id] = { root, chips, btn: root.querySelector('[data-craft]') };
    }
  }

  refreshInventory(game) {
    const inv = game.inventory;
    for (const id of Object.keys(this.invCountEls)) {
      const n = inv[id] || 0;
      this.invCountEls[id].textContent = n;
      const el = this.invItemEls[id];
      el.classList.toggle('empty', n <= 0 && !TOOL_ITEMS.includes(id));
      el.classList.toggle('owned', TOOL_ITEMS.includes(id) && n > 0);
      const useEl = el.querySelector('.ii-use');
      if (TOOL_ITEMS.includes(id)) useEl.textContent = n > 0 ? 'EQUIP' : 'LOCKED';
      else if (ITEMS[id].cat === 'food' || ITEMS[id].cat === 'drink' || ITEMS[id].cat === 'medical') useEl.textContent = 'USE';
      else useEl.textContent = '';
    }
    const nearFire = game.nearFire();
    this.$('#craft-fire-note').innerHTML = nearFire
      ? `<span class="fire-ok">${icon('fire')} Fire nearby — cooking &amp; boiling ready</span>`
      : `<span class="fire-no">${icon('fire')} No lit fire nearby for cooking</span>`;
    for (const r of RECIPES) {
      const ui = this.recipeEls[r.id];
      let ok = true;
      for (const [id, need] of Object.entries(r.cost)) {
        const have = inv[id] || 0;
        ui.chips[id].have.textContent = have;
        const enough = have >= need;
        ui.chips[id].chip.classList.toggle('lack', !enough);
        if (!enough) ok = false;
      }
      const isTool = TOOL_ITEMS.includes(r.out) && !r.kit;
      const owned = isTool && (inv[r.out] || 0) > 0;
      const needFire = r.needFire && !nearFire;
      ui.root.classList.toggle('locked', !ok || owned || needFire);
      if (owned) { ui.btn.textContent = 'OWNED'; ui.btn.disabled = true; }
      else if (needFire) { ui.btn.textContent = 'NEED FIRE'; ui.btn.disabled = true; }
      else if (!ok) { ui.btn.textContent = 'CRAFT'; ui.btn.disabled = true; }
      else { ui.btn.textContent = 'CRAFT'; ui.btn.disabled = false; }
    }
    this.$('#inv-status').innerHTML = `
      <div class="ist"><span>${icon('heart')} Health</span><b>${Math.round(game.player.health)}</b></div>
      <div class="ist"><span>${icon('food')} Hunger</span><b>${Math.round(game.player.hunger)}</b></div>
      <div class="ist"><span>${icon('drop')} Thirst</span><b>${Math.round(game.player.thirst)}</b></div>
      <div class="ist"><span>${icon('fire')} Warmth</span><b>${Math.round(game.player.warmth)}</b></div>`;
  }

  // -------------------------------------------------------------------------
  // Screen management
  // -------------------------------------------------------------------------
  showScreen(name) {
    for (const [k, el] of Object.entries(this.screens)) el.classList.toggle('active', k === name);
    const playing = name === null;
    this.hud.classList.toggle('visible', playing);
    this.el.hud.classList.toggle('playing', playing);
    this.menuLayer.classList.toggle('active', !playing);
  }

  hideBoot() {
    const boot = document.getElementById('boot-screen');
    if (!boot) return;
    boot.classList.add('done');
    setTimeout(() => boot.remove(), 900);
  }

  setMuted(m) {
    this.el.btnSound.innerHTML = icon(m ? 'mute' : 'sound');
    this.el.btnSound.classList.toggle('off', m);
  }

  // -------------------------------------------------------------------------
  // Toasts / feed / banner / flashes
  // -------------------------------------------------------------------------
  toast(text, tone = 'info', ico = null) {
    const el = document.createElement('div');
    el.className = `toast toast-${tone}`;
    el.innerHTML = `${ico ? `<span class="toast-ico">${icon(ico)}</span>` : ''}<span class="toast-text">${text}</span>`;
    this.el.toasts.appendChild(el);
    while (this.el.toasts.children.length > 4) this.el.toasts.firstChild.remove();
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 350); }, 2700);
  }

  feed(text, ico = null, tone = '') {
    const el = document.createElement('div');
    el.className = `feed ${tone}`;
    el.innerHTML = `${ico ? `<span class="feed-ico">${icon(ico)}</span>` : ''}<span>${text}</span>`;
    this.el.feeds.appendChild(el);
    while (this.el.feeds.children.length > 6) this.el.feeds.firstChild.remove();
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 320); }, 2300);
  }

  banner(title, sub = '', tone = 'info', dur = 3600) {
    this.el.banner.className = `banner show banner-${tone}`;
    this.el.bannerTitle.textContent = title;
    this.el.bannerSub.textContent = sub;
    clearTimeout(this.bannerTimer);
    this.bannerTimer = setTimeout(() => { this.el.banner.classList.remove('show'); }, dur);
  }

  hitMarker(kill = false) {
    const hm = this.el.hitmark;
    hm.classList.remove('show', 'kill');
    void hm.offsetWidth;
    hm.classList.add('show');
    if (kill) hm.classList.add('kill');
  }

  flashDamage() { this._flash(this.el.damageFlash, 'on'); }
  flashHeal() { this._flash(this.el.healFlash, 'on'); }
  _flash(el, cls) {
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
  }

  // -------------------------------------------------------------------------
  // HUD per-frame update
  // -------------------------------------------------------------------------
  _set(key, val, fn) {
    if (this.cache[key] === val) return false;
    this.cache[key] = val;
    fn(val);
    return true;
  }

  updateHud(game, aim) {
    const p = game.player;
    const env = game.env;

    // Vitals
    const setBar = (k, v) => {
      const c = Math.round(clamp(v, 0, 100));
      this._set(`bar-${k}`, c, () => {
        this.el.bars[k].style.transform = `scaleX(${c / 100})`;
        this.el.vals[k].textContent = c;
      });
    };
    setBar('health', p.health);
    setBar('hunger', p.hunger);
    setBar('thirst', p.thirst);
    setBar('warmth', p.warmth);
    const coldLvl = clamp((55 - p.warmth) / 55, 0, 1);
    this._set('cold', Math.round(coldLvl * 20), () => { this.el.coldVignette.style.opacity = (coldLvl * 0.95).toFixed(2); });
    const warmClass = p.warmth < 30 ? 'freezing' : p.warmth < 55 ? 'cold' : p.warmth > 80 ? 'warm' : 'ok';
    this._set('warm-class', warmClass, () => {
      this.hud.querySelector('.vital-warmth').dataset.state = warmClass;
    });
    const hpClass = p.health < 30 ? 'low' : 'ok';
    this._set('hp-class', hpClass, () => { this.hud.querySelector('.vital-health').dataset.state = hpClass; });

    // Clock / objective
    this._set('day', env.day, (v) => { this.el.day.textContent = `DAY ${v}`; });
    this._set('clock', formatTime(env.hour), (v) => { this.el.clock.textContent = v; });
    this._set('period', periodLabel(env), (v) => { this.el.period.textContent = v; });
    const rescueSec = Math.max(0, Math.ceil(game.rescueSeconds()));
    this._set('rescue', formatDuration(rescueSec), (v) => { this.el.rescue.textContent = v; });
    const dayFrac = ((env.hour / 24) * 100).toFixed(1);
    this._set('dayfill', dayFrac, (v) => { this.el.dayFill.style.width = `${v}%`; this.el.dayNode.style.left = `${v}%`; });
    this._set('nightmode', env.night ? 1 : 0, (v) => {
      const tr = this.$('#hud-daytrack');
      tr.classList.toggle('night', !!v);
      this.el.period.classList.toggle('night', !!v);
    });

    // Stats
    this._set('kills', game.kills, (v) => { this.el.kills.textContent = v; });
    this._set('score', game.score, (v) => { this.el.score.textContent = v; });

    // Status tags
    const tags = [];
    if (p.nearFire) tags.push(['WARMING', 'warm']);
    if (p.torchLit) tags.push(['TORCH LIT', 'warm']);
    if (p.wading) tags.push(['WADING', 'cold']);
    if (p.crouching) tags.push(['CROUCHED', 'plain']);
    if (p.sprinting) tags.push(['SPRINTING', 'plain']);
    if (p.health < 32) tags.push(['CRITICAL', 'danger']);
    if (p.warmth < 25) tags.push(['FREEZING', 'cold']);
    if (p.hunger < 22) tags.push(['STARVING', 'danger']);
    if (p.thirst < 22) tags.push(['DEHYDRATED', 'danger']);
    if (game.placementMode) tags.push(['PLACING — LMB CONFIRM · RMB CANCEL', 'build']);
    const tagKey = tags.map((t) => t[0]).join('|');
    this._set('tags', tagKey, () => {
      this.$('#hud-status').innerHTML = tags.map(([t, c]) => `<span class="tag tag-${c}">${t}</span>`).join('');
    });

    // Weapon / tool card
    const tool = game.activeTool;
    const slotHot = game.selectedSlot;
    this._set('tool', tool.id + ':' + slotHot + ':' + game.placementMode, () => {
      this.el.weaponIco.innerHTML = icon(tool.id === 'fists' ? 'heart' : (TOOLS[tool.id]?.id ? tool.id : 'hatchet'));
      this.el.weaponName.textContent = tool.name.toUpperCase();
      const reach = tool.ranged ? `${Math.round(tool.range)}m` : `${tool.range.toFixed(1)}m`;
      const extra = tool.ranged ? ` · Ammo ${game.count('ammo')}` : '';
      this.el.weaponSub.textContent = `Damage ${tool.damage} · Reach ${reach}${extra}`;
      let readout = tool.name.toUpperCase();
      if (game.placementMode) readout = game.placementMode === 'campfire' ? 'PLACE CAMPFIRE — LMB' : 'PLACE BARRICADE — LMB';
      this.el.toolReadout.textContent = readout;
    });
    if (tool.ranged) this._set('ammo', game.count('ammo'), () => {
      const reach = `${Math.round(tool.range)}m`;
      this.el.weaponSub.textContent = `Damage ${tool.damage} · Reach ${reach} · Ammo ${game.count('ammo')}`;
    });

    // Hotbar
    for (let i = 0; i < HOTBAR.length; i++) {
      const slot = HOTBAR[i];
      const cnt = game.hotbarCount(i);
      const locked = slot.type === 'tool' && cnt <= 0;
      const active = slot.type === 'tool'
        ? game.selectedSlot === i
        : slot.type === 'build' ? game.placementMode === (slot.item === 'campfire_kit' ? 'campfire' : 'barricade') : false;
      const key = `${cnt}|${locked ? 1 : 0}|${active ? 1 : 0}`;
      if (this.cache[`slot-${i}`] !== key) {
        this.cache[`slot-${i}`] = key;
        const el = this.el.slots[i];
        el.classList.toggle('locked', locked);
        el.classList.toggle('active', active);
        el.classList.toggle('empty', cnt <= 0 && slot.type !== 'tool');
        const cEl = this.el.slotCounts[i];
        if (slot.type === 'tool') cEl.textContent = '';
        else cEl.textContent = cnt > 0 ? cnt : '';
      }
    }

    // Crosshair
    this._set('xh', `${tool.ranged ? 'ranged' : ''}${game.attackCooldown > 0.02 || game.swingAnim > 0 ? ' busy' : ''}${aim && aim.target && aim.target.tone === 'enemy' ? ' enemy' : ''}`, (v) => {
      this.el.crosshair.className = `crosshair ${v}`;
    });

    // Target card
    const tgt = aim && aim.target;
    if (tgt) {
      this._set('tgt-key', `${tgt.label}|${tgt.tag}|${tgt.tone}|${Math.round((tgt.frac ?? 0) * 40)}`, () => {
        this.el.target.classList.add('show');
        this.el.target.dataset.tone = tgt.tone || 'plain';
        this.el.targetName.textContent = tgt.label;
        this.el.targetTag.textContent = tgt.tag || '';
        this.el.targetFill.style.transform = `scaleX(${clamp(tgt.frac ?? 1, 0, 1)})`;
      });
    } else {
      this._set('tgt-key', '', () => { this.el.target.classList.remove('show'); });
    }

    // Prompt
    const pr = aim && aim.prompt;
    if (pr) {
      const key = game.isTouchLayout && pr.mode !== 'attack' ? 'TAP' : (game.isTouchLayout ? 'ATK' : pr.key);
      this._set('prompt', `${pr.text}|${key}|${pr.mode}`, () => {
        this.el.prompt.classList.add('show');
        this.el.promptKey.textContent = key;
        this.el.promptText.textContent = pr.text;
      });
    } else {
      this._set('prompt', '', () => { this.el.prompt.classList.remove('show'); });
    }
  }

  // -------------------------------------------------------------------------
  // Pause / end screens
  // -------------------------------------------------------------------------
  _statsHtml(stats) {
    return `
      <div class="stat"><span class="stat-label">DAY REACHED</span><span class="stat-val">${stats.day}</span></div>
      <div class="stat"><span class="stat-label">TIME SURVIVED</span><span class="stat-val">${formatDuration(stats.time)}</span></div>
      <div class="stat"><span class="stat-label">ZOMBIES SLAIN</span><span class="stat-val">${stats.kills}</span></div>
      <div class="stat"><span class="stat-label">SCORE</span><span class="stat-val">${stats.score}</span></div>`;
  }

  showPause(stats) {
    this.$('#pause-stats').innerHTML = this._statsHtml(stats);
    this.showScreen('pause');
  }

  showDeath(stats) {
    this.$('#dead-cause').textContent = stats.cause || 'The valley claimed you.';
    this.$('#dead-stats').innerHTML = this._statsHtml(stats);
    this.showScreen('dead');
  }

  showVictory(stats) {
    this.$('#victory-stats').innerHTML = this._statsHtml(stats);
    this.showScreen('victory');
  }

  cycleTip() {
    this.tipIndex = (this.tipIndex + 1) % TIPS.length;
    const tip = this.$('#hud-tip');
    const menuTip = this.$('#menu-tip');
    if (tip) tip.textContent = TIPS[this.tipIndex];
    if (menuTip) menuTip.textContent = TIPS[this.tipIndex];
  }
}

function icon_(name) { return icon(name); }
