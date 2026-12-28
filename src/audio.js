// All sound in ROTWOOD is synthesised in the browser with the Web Audio API.
export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.muted = false;
    this.volume = 0.7;
    this.ambientGain = null;
    this.nightGain = null;
    this.started = false;
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      this.ctx = new AC();
    } catch { return; }
    const ctx = this.ctx;
    this.master = ctx.createGain();
    this.master.gain.value = this.muted ? 0 : this.volume;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.knee.value = 18;
    comp.ratio.value = 5;
    comp.attack.value = 0.004;
    comp.release.value = 0.18;
    this.master.connect(comp);
    comp.connect(ctx.destination);

    // white noise buffer used by wind, impacts and footsteps
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    this.noiseBuf = buf;
    this._startAmbient();
    this.started = true;
  }

  _startAmbient() {
    const ctx = this.ctx;
    // layered wind bed
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    src.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 380;
    lp.Q.value = 0.4;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 70;
    this.ambientGain = ctx.createGain();
    this.ambientGain.gain.value = 0.085;
    src.connect(lp); lp.connect(hp); hp.connect(this.ambientGain); this.ambientGain.connect(this.master);
    src.start(0);
    // slow gust modulation
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.09;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 130;
    lfo.connect(lfoGain); lfoGain.connect(lp.frequency);
    lfo.start(0);
    const lfo2 = ctx.createOscillator();
    lfo2.frequency.value = 0.13;
    const lfo2g = ctx.createGain();
    lfo2g.gain.value = 0.028;
    lfo2.connect(lfo2g); lfo2g.connect(this.ambientGain.gain);
    lfo2.start(0);

    // high leaf rustle
    const leaf = ctx.createBufferSource();
    leaf.buffer = this.noiseBuf;
    leaf.loop = true;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 2100;
    bp.Q.value = 0.5;
    const lg = ctx.createGain();
    lg.gain.value = 0.016;
    leaf.connect(bp); bp.connect(lg); lg.connect(this.master);
    leaf.start(0);
    const lfo3 = ctx.createOscillator();
    lfo3.frequency.value = 0.21;
    const lfo3g = ctx.createGain();
    lfo3g.gain.value = 0.01;
    lfo3.connect(lfo3g); lfo3g.connect(lg.gain);
    lfo3.start(0);

    // night drone
    this.nightGain = ctx.createGain();
    this.nightGain.gain.value = 0;
    this.nightGain.connect(this.master);
    const o1 = ctx.createOscillator();
    o1.type = 'triangle';
    o1.frequency.value = 49;
    const o2 = ctx.createOscillator();
    o2.type = 'sine';
    o2.frequency.value = 73.4;
    const nlp = ctx.createBiquadFilter();
    nlp.type = 'lowpass';
    nlp.frequency.value = 180;
    const og = ctx.createGain();
    og.gain.value = 0.55;
    o1.connect(nlp); o2.connect(nlp); nlp.connect(og); og.connect(this.nightGain);
    o1.start(0); o2.start(0);
  }

  setMuted(m) {
    this.muted = m;
    if (this.master) this.master.gain.setTargetAtTime(m ? 0 : this.volume, this.ctx.currentTime, 0.05);
  }

  setVolume(v) {
    this.volume = v;
    if (this.master && !this.muted) this.master.gain.setTargetAtTime(v, this.ctx.currentTime, 0.05);
  }

  setNight(n) {
    if (this.nightGain) this.nightGain.gain.setTargetAtTime(0.05 * n, this.ctx.currentTime, 1.2);
  }

  // ---- low level voices --------------------------------------------------
  _tone({ freq = 440, end = null, type = 'sine', dur = 0.15, gain = 0.1, attack = 0.005, delay = 0, curve = 2, detune = 0 }) {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime + delay;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(Math.max(20, freq), t);
    if (detune) o.detune.value = detune;
    if (end != null) o.frequency.exponentialRampToValueAtTime(Math.max(20, end), t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(this.master);
    o.start(t); o.stop(t + dur + 0.03);
  }

  _noise({ dur = 0.12, gain = 0.1, type = 'lowpass', freq = 800, end = null, q = 0.8, delay = 0, attack = 0.004, curve = 2, rate = 1 }) {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    src.loop = true;
    src.playbackRate.value = rate;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.setValueAtTime(Math.max(30, freq), t);
    if (end != null) f.frequency.exponentialRampToValueAtTime(Math.max(30, end), t + dur);
    f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f); f.connect(g); g.connect(this.master);
    const maxOff = Math.max(0, this.noiseBuf.duration - dur * rate - 0.02);
    src.start(t, Math.random() * maxOff, dur + 0.05);
  }

  // ---- public sfx --------------------------------------------------------
  ui() { this._tone({ freq: 540, end: 700, type: 'triangle', dur: 0.06, gain: 0.045 }); }

  step(surface = 'dirt', running = false) {
    const g = running ? 0.075 : 0.05;
    if (surface === 'water') {
      this._noise({ dur: 0.2, gain: g * 1.3, type: 'bandpass', freq: 520 + Math.random() * 280, end: 260, q: 0.9 });
      this._noise({ dur: 0.12, gain: g * 0.6, type: 'highpass', freq: 1600, delay: 0.03 });
    } else {
      this._noise({ dur: 0.085, gain: g * (0.85 + Math.random() * 0.3), type: 'lowpass', freq: 360 + Math.random() * 220, end: 140, q: 0.7 });
      this._tone({ freq: 75 + Math.random() * 20, end: 45, type: 'sine', dur: 0.06, gain: g * 0.65 });
      this._noise({ dur: 0.05, gain: g * 0.25, type: 'highpass', freq: 2300, delay: 0.01 });
    }
  }

  swing() {
    this._noise({ dur: 0.19, gain: 0.085, type: 'bandpass', freq: 320, end: 1100, q: 1.3 });
  }

  collect() { this._tone({ freq: 520 + Math.random() * 80, end: 760, type: 'sine', dur: 0.07, gain: 0.045 }); }

  craft() {
    this._noise({ dur: 0.09, gain: 0.11, type: 'highpass', freq: 1700, q: 0.7 });
    this._tone({ freq: 330, end: 260, type: 'triangle', dur: 0.16, gain: 0.12 });
    this._tone({ freq: 640, end: 520, type: 'triangle', dur: 0.13, gain: 0.06, delay: 0.1 });
  }

  harvest(kind, depleted) {
    if (kind === 'tree' || kind === 'deadtree') {
      this._tone({ freq: 120 + Math.random() * 25, end: 62, type: 'sine', dur: 0.14, gain: 0.2 });
      this._noise({ dur: 0.08, gain: 0.13, type: 'bandpass', freq: 750, end: 300, q: 0.8 });
      if (depleted) {
        this._noise({ dur: 0.55, gain: 0.16, type: 'lowpass', freq: 900, end: 150, q: 0.6, delay: 0.55 });
        this._tone({ freq: 70, end: 38, type: 'sine', dur: 0.5, gain: 0.22, delay: 0.62 });
      }
    } else if (kind === 'rock') {
      this._tone({ freq: 290 + Math.random() * 40, end: 190, type: 'square', dur: 0.06, gain: 0.055 });
      this._noise({ dur: 0.08, gain: 0.14, type: 'bandpass', freq: 1500, end: 600, q: 1.2 });
      this._tone({ freq: 110, end: 60, type: 'sine', dur: 0.1, gain: 0.12 });
    } else if (kind === 'scrap') {
      this._tone({ freq: 620, end: 470, type: 'triangle', dur: 0.35, gain: 0.085 });
      this._tone({ freq: 930, end: 760, type: 'square', dur: 0.2, gain: 0.03 });
      this._noise({ dur: 0.16, gain: 0.13, type: 'bandpass', freq: 2300, end: 900, q: 1.4 });
    } else {
      this._noise({ dur: 0.16, gain: 0.08, type: 'highpass', freq: 1700, q: 0.5 });
      this._noise({ dur: 0.1, gain: 0.045, type: 'bandpass', freq: 900, q: 0.8, delay: 0.08 });
    }
  }

  hitZombie(head = false, killed = false) {
    this._tone({ freq: head ? 150 : 115, end: 48, type: 'sine', dur: 0.14, gain: 0.24 });
    this._noise({ dur: 0.12, gain: 0.17, type: 'lowpass', freq: 820, end: 240, q: 0.9 });
    this._noise({ dur: 0.07, gain: 0.09, type: 'bandpass', freq: head ? 1100 : 700, q: 1.2, delay: 0.015 });
    if (killed) this.zombieDeath();
  }

  shoot() {
    this._noise({ dur: 0.28, gain: 0.42, type: 'lowpass', freq: 4200, end: 320, q: 0.6 });
    this._noise({ dur: 0.06, gain: 0.25, type: 'highpass', freq: 1900, q: 0.5 });
    this._tone({ freq: 125, end: 42, type: 'sine', dur: 0.22, gain: 0.34 });
    this._noise({ dur: 0.5, gain: 0.085, type: 'lowpass', freq: 900, end: 180, q: 0.4, delay: 0.09 });
  }

  dryFire() { this._tone({ freq: 900, end: 500, type: 'square', dur: 0.035, gain: 0.035 }); }

  hurt() {
    this._tone({ freq: 95, end: 48, type: 'sine', dur: 0.22, gain: 0.28 });
    this._noise({ dur: 0.17, gain: 0.15, type: 'bandpass', freq: 520, end: 190, q: 1.0 });
    this._tone({ freq: 160, end: 100, type: 'sawtooth', dur: 0.16, gain: 0.05, delay: 0.02 });
  }

  groan(type = 'walker', pan = 0, distant = false) {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const base = type === 'brute' ? 58 : type === 'runner' ? 135 : 88;
    const dur = type === 'runner' ? 0.55 : 0.85 + Math.random() * 0.35;
    const f0 = base * (0.85 + Math.random() * 0.3);
    const o = ctx.createOscillator();
    o.type = type === 'runner' ? 'sawtooth' : 'sawtooth';
    o.frequency.setValueAtTime(f0, t);
    o.frequency.linearRampToValueAtTime(f0 * (0.72 + Math.random() * 0.2), t + dur * 0.6);
    o.frequency.linearRampToValueAtTime(f0 * (0.55 + Math.random() * 0.2), t + dur);
    const vib = ctx.createOscillator();
    vib.frequency.value = 5.5 + Math.random() * 3;
    const vg = ctx.createGain();
    vg.gain.value = f0 * 0.05;
    vib.connect(vg); vg.connect(o.frequency);
    const f1 = ctx.createBiquadFilter();
    f1.type = 'bandpass';
    f1.frequency.setValueAtTime(type === 'brute' ? 260 : 430, t);
    f1.frequency.linearRampToValueAtTime(type === 'brute' ? 340 : 620, t + dur * 0.4);
    f1.frequency.linearRampToValueAtTime(240, t + dur);
    f1.Q.value = 2.6;
    const g = ctx.createGain();
    const vol = distant ? 0.05 : 0.11;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.12);
    g.gain.setValueAtTime(vol * 0.8, t + dur * 0.55);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    let node = g;
    if (ctx.createStereoPanner) {
      const p = ctx.createStereoPanner();
      p.pan.value = Math.max(-1, Math.min(1, pan));
      g.connect(p); node = p;
    }
    o.connect(f1); f1.connect(g); node.connect(this.master);
    o.start(t); vib.start(t); o.stop(t + dur + 0.05); vib.stop(t + dur + 0.05);
    // noise breath
    this._noise({ dur: dur * 0.7, gain: vol * 0.35, type: 'bandpass', freq: 700, end: 350, q: 1.5 });
  }

  zombieDeath() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this._tone({ freq: 150, end: 55, type: 'sawtooth', dur: 0.55, gain: 0.1, attack: 0.02 });
    this._noise({ dur: 0.35, gain: 0.1, type: 'lowpass', freq: 600, end: 160, q: 0.8 });
  }

  zAttack() {
    this._noise({ dur: 0.15, gain: 0.11, type: 'bandpass', freq: 450, end: 220, q: 1.1 });
    this._tone({ freq: 110, end: 70, type: 'sawtooth', dur: 0.18, gain: 0.06 });
  }

  eat() {
    this._noise({ dur: 0.11, gain: 0.09, type: 'bandpass', freq: 1200, q: 0.9 });
    this._noise({ dur: 0.1, gain: 0.07, type: 'bandpass', freq: 850, q: 0.9, delay: 0.12 });
    this._tone({ freq: 420, end: 560, type: 'sine', dur: 0.12, gain: 0.045, delay: 0.3 });
  }

  drink() {
    for (let i = 0; i < 3; i++) this._tone({ freq: 260 + i * 30, end: 180, type: 'sine', dur: 0.14, gain: 0.08, delay: i * 0.17 });
    this._noise({ dur: 0.32, gain: 0.035, type: 'lowpass', freq: 500, q: 0.6 });
  }

  bandage() {
    this._noise({ dur: 0.42, gain: 0.075, type: 'highpass', freq: 1300, end: 2300, q: 0.5 });
    this._noise({ dur: 0.2, gain: 0.06, type: 'bandpass', freq: 700, q: 0.8, delay: 0.3 });
    this._tone({ freq: 330, end: 440, type: 'sine', dur: 0.25, gain: 0.04, delay: 0.45 });
  }

  place() {
    this._tone({ freq: 105, end: 52, type: 'sine', dur: 0.18, gain: 0.25 });
    this._noise({ dur: 0.14, gain: 0.14, type: 'lowpass', freq: 600, end: 180, q: 0.7 });
  }

  fireLight() {
    this._noise({ dur: 0.7, gain: 0.13, type: 'lowpass', freq: 250, end: 1500, q: 0.5 });
  }

  fireOut() {
    this._noise({ dur: 0.7, gain: 0.1, type: 'highpass', freq: 2200, end: 700, q: 0.5 });
  }

  deny() { this._tone({ freq: 180, end: 140, type: 'square', dur: 0.09, gain: 0.04 }); }

  nightfall() {
    this._tone({ freq: 73.4, end: 55, type: 'sawtooth', dur: 2.2, gain: 0.085, attack: 0.35 });
    this._tone({ freq: 110, end: 82.4, type: 'sine', dur: 2.4, gain: 0.07, attack: 0.4, delay: 0.2 });
    this._noise({ dur: 1.8, gain: 0.05, type: 'lowpass', freq: 280, q: 0.6 });
  }

  rescue() {
    const notes = [261.6, 329.6, 392, 523.3, 659.3, 784];
    notes.forEach((f, i) => {
      this._tone({ freq: f, type: 'triangle', dur: 1.6, gain: 0.075, attack: 0.06, delay: i * 0.14 });
      this._tone({ freq: f * 0.5, type: 'sine', dur: 2.0, gain: 0.06, attack: 0.08, delay: i * 0.14 });
    });
  }

  death() {
    this._tone({ freq: 110, end: 42, type: 'sawtooth', dur: 2.0, gain: 0.16, attack: 0.05 });
    this._tone({ freq: 164, end: 55, type: 'sine', dur: 2.4, gain: 0.12, attack: 0.08, delay: 0.1 });
    this._noise({ dur: 1.8, gain: 0.1, type: 'lowpass', freq: 500, end: 90, q: 0.6 });
  }
}
