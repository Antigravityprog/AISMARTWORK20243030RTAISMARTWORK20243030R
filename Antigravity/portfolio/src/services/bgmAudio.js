/**
 * Browser-safe Ambient Audio Controller
 * Respects browser autoplay policies: AudioContext starts ONLY on explicit user gesture.
 */
class AmbientAudioController {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.oscillators = [];
    this.isPlaying = false;
    this.volume = 0.25;
  }

  start() {
    if (this.isPlaying) return true;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    const master = this.ctx.createGain();
    master.gain.setValueAtTime(0.0001, this.ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(Math.max(0.01, this.volume * 0.14), this.ctx.currentTime + 1.2);
    master.connect(this.ctx.destination);
    this.masterGain = master;

    // Gentle major-9th ambient chord (C4, G4, D5) with soft lowpass filter
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(680, this.ctx.currentTime);
    filter.connect(master);

    const freqs = [261.63, 392.0, 587.33];
    this.oscillators = freqs.map((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const oscGain = this.ctx.createGain();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      oscGain.gain.setValueAtTime(idx === 0 ? 0.45 : 0.22, this.ctx.currentTime);
      osc.connect(oscGain);
      oscGain.connect(filter);
      osc.start();
      return osc;
    });

    this.isPlaying = true;
    return true;
  }

  stop() {
    if (!this.isPlaying) return;
    try {
      if (this.masterGain && this.ctx) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
        this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
      }
      const oldOscs = this.oscillators;
      setTimeout(() => {
        oldOscs.forEach((osc) => {
          try {
            osc.stop();
            osc.disconnect();
          } catch (_) {}
        });
      }, 380);
    } catch (_) {}
    this.oscillators = [];
    this.isPlaying = false;
  }

  setVolume(nextVol) {
    this.volume = Math.min(1, Math.max(0, nextVol));
    if (this.masterGain && this.ctx && this.isPlaying) {
      this.masterGain.gain.setTargetAtTime(Math.max(0.0001, this.volume * 0.14), this.ctx.currentTime, 0.1);
    }
  }
}

export const bgmController = new AmbientAudioController();
