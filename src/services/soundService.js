/**
 * Synthesizes gentle, native-feeling call tones using the Web Audio API
 * without external audio file dependencies.
 */
class SoundService {
  constructor() {
    this.ctx = null;
    this.intervalId = null;
  }

  _getContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  _playTone(freq, duration, volume = 0.06, type = 'sine', delay = 0) {
    const ctx = this._getContext();
    if (!ctx) return;

    const startTime = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  startRingback() {
    this.stop();
    const pulse = () => {
      this._playTone(440, 0.35, 0.04, 'sine', 0);
      this._playTone(480, 0.35, 0.03, 'sine', 0);
    };
    pulse();
    this.intervalId = setInterval(pulse, 2200);
  }

  startIncomingRing() {
    this.stop();
    const chime = () => {
      this._playTone(587.33, 0.18, 0.07, 'triangle', 0);
      this._playTone(783.99, 0.22, 0.07, 'triangle', 0.18);
      this._playTone(987.77, 0.3, 0.06, 'triangle', 0.36);
    };
    chime();
    this.intervalId = setInterval(chime, 2000);
  }

  playConnected() {
    this.stop();
    this._playTone(523.25, 0.1, 0.05, 'sine', 0);
    this._playTone(659.25, 0.14, 0.05, 'sine', 0.09);
  }

  playEnded() {
    this.stop();
    this._playTone(440, 0.12, 0.05, 'sine', 0);
    this._playTone(329.63, 0.18, 0.05, 'sine', 0.11);
  }

  stop() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
}

export const soundService = new SoundService();
