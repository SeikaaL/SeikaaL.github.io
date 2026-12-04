// Procedural Web Audio API Sound Engine — Zero external assets required!
// Includes cozy indie-game SFX, soft Lo-Fi chord loop, and gentle rain ambience.

class CozySoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.lofiTimer = null;
    this.lofiPlaying = false;
    this.rainSource = null;
    this.rainGain = null;
    this.rainPlaying = false;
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
    if (muted) {
      if (this.lofiPlaying) this.stopLofi();
      if (this.rainPlaying) this.stopRain();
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

  equipDecor() {
    this.playTone({ freq: 587.33, duration: 0.08, type: 'sine', volume: 0.09, delay: 0 });
    this.playTone({ freq: 880, duration: 0.14, type: 'triangle', volume: 0.1, delay: 0.07 });
  }

  weatherCycle() {
    this.playTone({ freq: 392, duration: 0.12, type: 'sine', volume: 0.08, delay: 0 });
    this.playTone({ freq: 493.88, duration: 0.15, type: 'sine', volume: 0.08, delay: 0.08 });
  }

  // Gentle Procedural Rain Ambience (Soft filtered pink noise)
  startRain() {
    if (this.muted || this.rainPlaying) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const bufferSize = ctx.sampleRate * 3;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);

    // Pink-noise filter coefficients for warm natural rain texture
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    let b3 = 0;
    let b4 = 0;
    let b5 = 0;
    let b6 = 0;
    for (let i = 0; i < bufferSize; i += 1) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.08;
      b6 = white * 0.115926;
    }

    const source = ctx.createBufferSource();
    source.buffer = noiseBuffer;
    source.loop = true;

    const highpass = ctx.createBiquadFilter();
    highpass.type = 'highpass';
    highpass.frequency.setValueAtTime(320, ctx.currentTime);

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(1650, ctx.currentTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.065, ctx.currentTime + 0.7);

    source.connect(highpass);
    highpass.connect(lowpass);
    lowpass.connect(gain);
    gain.connect(ctx.destination);
    source.start();

    this.rainSource = source;
    this.rainGain = gain;
    this.rainPlaying = true;
  }

  stopRain() {
    if (!this.rainPlaying) return;
    const src = this.rainSource;
    const gain = this.rainGain;
    this.rainSource = null;
    this.rainGain = null;
    this.rainPlaying = false;

    if (this.ctx && gain && src) {
      const now = this.ctx.currentTime;
      try {
        gain.gain.cancelScheduledValues(now);
        gain.gain.setValueAtTime(gain.gain.value, now);
        gain.gain.linearRampToValueAtTime(0.0001, now + 0.35);
        window.setTimeout(() => {
          try {
            src.stop();
            src.disconnect();
          } catch {
            // ignore already stopped source
          }
        }, 380);
      } catch {
        try {
          src.stop();
        } catch {
          // ignore
        }
      }
    }
  }

  // Gentle procedural Lo-Fi Fender-Rhodes-like warm chord loop
  playLofiChord() {
    if (this.muted || !this.lofiPlaying) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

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
