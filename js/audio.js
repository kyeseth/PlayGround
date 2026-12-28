// FRENZY — procedural WebAudio sound design + dark synth pulse. No audio files required.

const midi = m => 440 * Math.pow(2, (m - 69) / 12);

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.musicOn = false;
    this.intensity = 1;
    this.musicTimer = null;
    this.step = 0;
    this.nextStepTime = 0;
    this.musicLevel = 0.5;
  }

  init() {
    if (this.ctx) { this.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.72;
      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -18; comp.knee.value = 20; comp.ratio.value = 5; comp.attack.value = 0.004; comp.release.value = 0.18;
      this.master.connect(comp); comp.connect(this.ctx.destination);
      this.sfxGain = this.ctx.createGain(); this.sfxGain.gain.value = 0.8; this.sfxGain.connect(this.master);
      this.musicGain = this.ctx.createGain(); this.musicGain.gain.value = 0; this.musicGain.connect(this.master);
      // shared noise buffer
      const len = Math.floor(this.ctx.sampleRate * 1.2);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      this.noiseBuf = buf;
    } catch { this.ctx = null; }
  }

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
  }

  setMuted(m) {
    this.muted = m;
    if (!this.ctx) return;
    this.master.gain.setTargetAtTime(m ? 0 : 0.72, this.ctx.currentTime, 0.03);
  }

  setIntensity(n) {
    this.intensity = Math.max(1, Math.min(5, n));
  }

  duck(on) {
    if (!this.ctx) return;
    this.musicGain.gain.setTargetAtTime(on ? 0.1 : 0.5, this.ctx.currentTime, 0.12);
  }

  /* ---------------- low-level synth helpers ---------------- */
  tone(type, f0, f1, dur, gain, delay = 0, dest = null) {
    const c = this.ctx; if (!c) return;
    const t = c.currentTime + Math.max(0, delay);
    const o = c.createOscillator(); const g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(Math.max(20, f0), t);
    if (f1 && f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + Math.min(0.012, dur * 0.3));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest || this.sfxGain);
    o.start(t); o.stop(t + dur + 0.03);
  }

  noise(dur, gain, type = 'bandpass', f0 = 1000, f1 = null, q = 0.9, delay = 0, dest = null, attack = 0.004) {
    const c = this.ctx; if (!c) return;
    const t = c.currentTime + Math.max(0, delay);
    const src = c.createBufferSource(); src.buffer = this.noiseBuf; src.loop = true;
    const flt = c.createBiquadFilter(); flt.type = type; flt.Q.value = q;
    flt.frequency.setValueAtTime(Math.max(30, f0), t);
    if (f1) flt.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + Math.min(attack, dur * 0.3));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(flt); flt.connect(g); g.connect(dest || this.sfxGain);
    src.start(t, Math.random() * 0.5); src.stop(t + dur + 0.05);
  }

  /* ---------------- one-shot game sounds ---------------- */
  play(name) {
    if (!this.ctx) return;
    this.resume();
    switch (name) {
      case 'pistol':
        this.noise(0.11, 0.5, 'bandpass', 2100, 700, 0.7);
        this.noise(0.035, 0.3, 'highpass', 3600, null, 0.8);
        this.tone('triangle', 210, 62, 0.12, 0.42);
        break;
      case 'shotgun':
        this.noise(0.34, 0.85, 'lowpass', 2400, 260, 0.6);
        this.noise(0.08, 0.35, 'bandpass', 1500, 500, 0.7);
        this.tone('sine', 135, 36, 0.3, 0.62);
        this.tone('square', 84, 42, 0.16, 0.14);
        break;
      case 'empty':
        this.tone('square', 1250, 760, 0.03, 0.07);
        this.noise(0.025, 0.08, 'highpass', 2800);
        break;
      case 'reload':
        this.noise(0.035, 0.16, 'bandpass', 2400, null, 2, 0.0);
        this.tone('square', 650, 480, 0.025, 0.04, 0.01);
        this.noise(0.045, 0.2, 'bandpass', 1700, null, 2, 0.36);
        this.tone('triangle', 900, 1100, 0.03, 0.05, 0.38);
        break;
      case 'reloadDone':
        this.noise(0.04, 0.22, 'bandpass', 1900, null, 2);
        this.tone('triangle', 740, 980, 0.06, 0.1);
        break;
      case 'melee':
        this.noise(0.16, 0.24, 'bandpass', 480, 1900, 1.1);
        this.tone('sine', 280, 170, 0.12, 0.08);
        break;
      case 'meleeHit':
        this.noise(0.1, 0.34, 'bandpass', 650, 260, 0.8);
        this.tone('triangle', 150, 64, 0.1, 0.3);
        this.tone('square', 820, 500, 0.035, 0.05);
        break;
      case 'hit':
        this.noise(0.055, 0.22, 'bandpass', 760, 420, 1.2);
        break;
      case 'kill':
        this.noise(0.2, 0.3, 'lowpass', 900, 250, 0.8);
        this.tone('sawtooth', 200, 62, 0.2, 0.1);
        break;
      case 'bone':
        this.noise(0.05, 0.18, 'highpass', 900, null, 2);
        break;
      case 'hurt':
        this.noise(0.22, 0.42, 'lowpass', 1300, 300, 0.9);
        this.tone('sawtooth', 170, 68, 0.24, 0.28);
        break;
      case 'dash':
        this.noise(0.19, 0.24, 'bandpass', 600, 2400, 0.8);
        this.tone('sine', 320, 520, 0.12, 0.05);
        break;
      case 'throw':
        this.noise(0.18, 0.16, 'bandpass', 520, 1400, 1.6);
        break;
      case 'ignite':
        this.noise(0.5, 0.42, 'lowpass', 1500, 180, 0.7);
        this.tone('sine', 110, 32, 0.42, 0.5);
        this.noise(0.6, 0.16, 'highpass', 1400, 2600, 0.6, 0.08);
        break;
      case 'growl':
        this.tone('sawtooth', 86, 58, 0.22, 0.045);
        this.noise(0.18, 0.05, 'bandpass', 420, 260, 2.2);
        break;
      case 'roar':
        this.tone('sawtooth', 68, 42, 0.7, 0.26);
        this.tone('square', 46, 30, 0.62, 0.16, 0.03);
        this.noise(0.65, 0.3, 'lowpass', 620, 140, 0.9);
        break;
      case 'scream': {
        const t = this.ctx.currentTime;
        for (let i = 0; i < 3; i++) {
          const o = this.ctx.createOscillator(); const g = this.ctx.createGain();
          const vib = this.ctx.createOscillator(); const vg = this.ctx.createGain();
          o.type = i === 0 ? 'sawtooth' : 'triangle';
          const base = i === 0 ? 720 : i === 1 ? 1080 : 540;
          o.frequency.setValueAtTime(base * 0.72, t);
          o.frequency.exponentialRampToValueAtTime(base * 1.42, t + 0.34);
          o.frequency.exponentialRampToValueAtTime(base * 0.82, t + 0.95);
          vib.frequency.value = 27 + i * 3; vg.gain.value = 26 + i * 8;
          vib.connect(vg); vg.connect(o.frequency);
          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(0.1 / (i + 1), t + 0.06);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 1.0);
          o.connect(g); g.connect(this.sfxGain);
          o.start(t); vib.start(t); o.stop(t + 1.03); vib.stop(t + 1.03);
        }
        this.noise(0.9, 0.13, 'bandpass', 1400, 2300, 1.8);
        break;
      }
      case 'slam':
        this.noise(0.5, 0.7, 'lowpass', 800, 110, 0.8);
        this.tone('sine', 95, 28, 0.5, 0.7);
        this.noise(0.2, 0.3, 'bandpass', 1300, 500, 1);
        break;
      case 'pickup':
        this.tone('sine', 760, 760, 0.08, 0.14); this.tone('sine', 1140, 1140, 0.12, 0.12, 0.065);
        break;
      case 'pickupBig':
        this.tone('triangle', 523, 523, 0.12, 0.13); this.tone('triangle', 659, 659, 0.12, 0.13, 0.08); this.tone('triangle', 784, 784, 0.2, 0.14, 0.16);
        break;
      case 'waveStart':
        this.tone('sawtooth', 98, 96, 0.65, 0.17); this.tone('sawtooth', 146.8, 146.8, 0.65, 0.12, 0.16);
        this.noise(0.28, 0.12, 'bandpass', 2000, 800, 1.3, 0.0);
        this.tone('sine', 392, 392, 0.3, 0.06, 0.44);
        break;
      case 'waveClear':
        this.tone('triangle', 392, 392, 0.2, 0.12); this.tone('triangle', 493.9, 493.9, 0.2, 0.12, 0.12); this.tone('triangle', 587.3, 587.3, 0.34, 0.13, 0.24);
        break;
      case 'win':
        [392, 493.9, 587.3, 784, 987.8].forEach((f, i) => this.tone('triangle', f, f, i === 4 ? 1.3 : 0.42, 0.16, i * 0.17));
        this.tone('sine', 98, 98, 1.6, 0.18, 0.1); this.tone('sine', 146.8, 146.8, 1.6, 0.13, 0.1);
        break;
      case 'lose':
        this.tone('sawtooth', 146.8, 110, 1.1, 0.2); this.tone('sawtooth', 98, 73.4, 1.5, 0.22, 0.28); this.tone('sine', 55, 32, 1.8, 0.32, 0.4);
        this.noise(1.3, 0.16, 'lowpass', 700, 120, 0.7, 0.3);
        break;
      case 'ui':
        this.tone('square', 520, 680, 0.045, 0.05);
        break;
      default: break;
    }
  }

  /* ---------------- dark synth pulse ---------------- */
  startMusic() {
    if (!this.ctx) return;
    this.resume();
    if (this.musicOn) return;
    this.musicOn = true;
    this.step = 0;
    this.nextStepTime = this.ctx.currentTime + 0.08;
    this.musicGain.gain.cancelScheduledValues(this.ctx.currentTime);
    this.musicGain.gain.setTargetAtTime(this.musicLevel, this.ctx.currentTime, 0.35);
    this.musicTimer = setInterval(() => this._tick(), 45);
  }

  stopMusic(fade = 0.4) {
    this.musicOn = false;
    if (this.musicTimer) { clearInterval(this.musicTimer); this.musicTimer = null; }
    if (this.ctx) this.musicGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, fade / 3);
  }

  _tick() {
    if (!this.ctx || !this.musicOn) return;
    const c = this.ctx;
    if (c.state !== 'running') return;
    const stepDur = 0.305 - (this.intensity - 1) * 0.009;
    while (this.nextStepTime < c.currentTime + 0.16) {
      this._scheduleStep(this.step, this.nextStepTime, stepDur);
      this.step++;
      this.nextStepTime += stepDur;
    }
  }

  _scheduleStep(step, t, stepDur) {
    const c = this.ctx, dest = this.musicGain;
    const s = step % 16, bar = Math.floor(step / 16) % 4;
    const roots = [38, 34, 43, 45]; // D, Bb, G, A
    const chordSets = [[50, 53, 57], [46, 50, 53], [43, 47, 50], [45, 49, 52]];
    const bassMap = { 0: 0, 2: 0, 3: 0, 6: 3, 8: 0, 10: 0, 11: -2, 14: -5, 15: -4 };
    if (s === 0 || s === 4 || s === 8 || s === 12) this._mkKick(t, s === 0 ? 0.5 : 0.34);
    const bass = bassMap[s];
    if (bass !== undefined) {
      const note = roots[bar] + bass;
      this._mkBass(t, midi(note), stepDur * 1.7, s === 0 ? 0.15 : 0.11);
    }
    // ticking hats, denser with intensity
    if (s % 2 === 0 || (s % 4 === 3 && this.intensity >= 3)) {
      this._mkHat(t, s % 4 === 2 ? 0.035 + this.intensity * 0.006 : 0.022, s % 4 === 2 ? 7200 : 6000);
    }
    // pad chord each half-bar
    if (s === 0) {
      chordSets[bar].forEach((n, i) => this._mkPad(t, midi(n - 0), 16 * stepDur, 0.032, i));
      this._mkPad(t, midi(roots[bar] - 12), 16 * stepDur, 0.04, 3);
    }
    // sparse radio-static / high pings when things get tense
    if (this.intensity >= 3 && (s === 7 || s === 15)) {
      this._mkPad(t, midi(chordSets[bar][2] + 12), stepDur * 2.5, 0.02, 2, 'sine');
    }
  }

  _mkKick(t, gain) {
    const c = this.ctx; const o = c.createOscillator(); const g = c.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(115, t); o.frequency.exponentialRampToValueAtTime(38, t + 0.16);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(gain, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
    o.connect(g); g.connect(this.musicGain); o.start(t); o.stop(t + 0.28);
  }

  _mkBass(t, freq, dur, gain) {
    const c = this.ctx; const o = c.createOscillator(); const o2 = c.createOscillator(); const f = c.createBiquadFilter(); const g = c.createGain();
    o.type = 'sawtooth'; o2.type = 'square'; o.frequency.value = freq; o2.frequency.value = freq * 0.5;
    f.type = 'lowpass'; f.frequency.setValueAtTime(360, t); f.frequency.exponentialRampToValueAtTime(150, t + dur); f.Q.value = 3;
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(gain, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(f); o2.connect(f); f.connect(g); g.connect(this.musicGain);
    o.start(t); o2.start(t); o.stop(t + dur + 0.04); o2.stop(t + dur + 0.04);
  }

  _mkHat(t, gain, freq) {
    const c = this.ctx; const src = c.createBufferSource(); src.buffer = this.noiseBuf;
    const f = c.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = freq;
    const g = c.createGain(); g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
    src.connect(f); f.connect(g); g.connect(this.musicGain); src.start(t, Math.random()); src.stop(t + 0.06);
  }

  _mkPad(t, freq, dur, gain, idx = 0, type = 'triangle') {
    const c = this.ctx; const o = c.createOscillator(); const f = c.createBiquadFilter(); const g = c.createGain();
    o.type = type; o.frequency.value = freq * (1 + (idx - 1.5) * 0.0018);
    f.type = 'lowpass'; f.frequency.value = 520 + idx * 90;
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(gain, t + 0.7); g.gain.setValueAtTime(gain, t + dur - 0.5); g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.25);
    o.connect(f); f.connect(g); g.connect(this.musicGain); o.start(t); o.stop(t + dur + 0.35);
  }
}
