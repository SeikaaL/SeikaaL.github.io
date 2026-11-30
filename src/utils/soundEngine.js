// Procedural Web Audio API Sound Engine — Zero external assets required!
// Produces cozy indie-game sound effects and optional soft lo-fi chord ambience.

class CozySoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.lofiTimer = null;
    this.lofiPlaying = false;
    this.rainNode = null;
    this.rainGain = null;
    this.chordIndex = 0;
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setMuted(muted) {
    this.muted = muted;
    if (muted && this.lofiPlaying) {
      this.stopLofi();
    }
  }

  playTone({ freq = 440, endFreq = null, duration = 0.08, type = 'triangle', volume = 0.12, delay = 0 }) {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  click() {
    this.playTone({ freq: 520, endFreq: 380, duration: 0.045, type: 'triangle', volume: 0.09 });
  }

  openApp() {
    this.playTone({ freq: 440, duration: 0.07, type: 'sine', volume: 0.1, delay: 0 });
    this.playTone({ freq: 660, duration: 0.1, type: 'triangle', volume: 0.1, delay: 0.055 });
  }

  closeApp() {
    this.playTone({ freq: 520, duration: 0.06, type: 'sine', volume: 0.08, delay: 0 });
    this.playTone({ freq: 340, duration: 0.08, type: 'triangle', volume: 0.07, delay: 0.045 });
  }

  lampSwitch() {
    this.playTone({ freq: 880, endFreq: 260, duration: 0.04, type: 'square', volume: 0.05 });
  }

  coffeeSip() {
    this.playTone({ freq: 360, endFreq: 680, duration: 0.14, type: 'sine', volume: 0.09, delay: 0 });
    this.playTone({ freq: 587, duration: 0.1, type: 'triangle', volume: 0.08, delay: 0.12 });
    this.playTone({ freq: 880, duration: 0.16, type: 'sine', volume: 0.09, delay: 0.2 });
  }

  slimeBoop() {
    this.playTone({ freq: 290, endFreq: 640, duration: 0.11, type: 'sine', volume: 0.12, delay: 0 });
    this.playTone({ freq: 640, endFreq: 460, duration: 0.09, type: 'triangle', volume: 0.08, delay: 0.09 });
  }

  pixelPaint() {
    const notes = [523, 587, 659, 784, 880];
    const freq = notes[Math.floor(Math.random() * notes.length)];
    this.playTone({ freq, duration: 0.045, type: 'square', volume: 0.04 });
  }

  coin() {
    this.playTone({ freq: 988, duration: 0.07, type: 'square', volume: 0.06, delay: 0 });
    this.playTone({ freq: 1319, duration: 0.15, type: 'square', volume: 0.06, delay: 0.06 });
  }

  hit() {
    this.playTone({ freq: 190, endFreq: 75, duration: 0.2, type: 'sawtooth', volume: 0.09 });
  }

  questComplete() {
    const melody = [523.25, 659.25, 783.99, 1046.5];
    melody.forEach((f, idx) => {
      this.playTone({
        freq: f,
        duration: idx === 3 ? 0.28 : 0.11,
        type: 'triangle',
        volume: 0.11,
        delay: idx * 0.085,
      });
    });
  }

  weatherCycle() {
    this.playTone({ freq: 392, duration: 0.12, type: 'sine', volume: 0.08, delay: 0 });
    this.playTone({ freq: 493.88, duration: 0.15, type: 'sine', volume: 0.08, delay: 0.08 });
  }

  // Gentle procedural Lo-Fi Fender-Rhodes-like warm chord loop
  playLofiChord() {
    if (this.muted || !this.lofiPlaying) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    // Cozy jazzy seventh chords (Fmaj7 -> Em7 -> Dm7 -> Cmaj7)
    const progression = [
      [174.61, 220.0, 261.63, 329.63],
      [164.81, 196.0, 246.94, 293.66],
      [146.83, 174.61, 220.0, 261.63],
      [130.81, 164.81, 196.0, 246.94],
    ];
    const chord = progression[this.chordIndex % progression.length];
    this.chordIndex += 1;

    const now = ctx.currentTime;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(720, now);
    filter.connect(ctx.destination);

    chord.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      // Slight warm detune for lo-fi tape feel
      osc.frequency.setValueAtTime(freq + (i % 2 === 0 ? 0.4 : -0.3), now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.028, now + 0.25 + i * 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.35);

      osc.connect(gain);
      gain.connect(filter);
      osc.start(now + i * 0.035);
      osc.stop(now + 2.45);
    });
  }

  startLofi() {
    if (this.muted) return false;
    this.ensureContext();
    if (this.lofiPlaying) return true;
    this.lofiPlaying = true;
    this.playLofiChord();
    this.lofiTimer = window.setInterval(() => {
      this.playLofiChord();
    }, 2400);
    return true;
  }

  stopLofi() {
    this.lofiPlaying = false;
    if (this.lofiTimer) {
      window.clearInterval(this.lofiTimer);
      this.lofiTimer = null;
    }
  }

  toggleLofi() {
    if (this.lofiPlaying) {
      this.stopLofi();
      this.click();
      return false;
    }
    if (this.muted) {
      this.muted = false;
    }
    this.startLofi();
    return true;
  }
}

export const soundEngine = new CozySoundEngine();
