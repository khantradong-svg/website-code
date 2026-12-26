// Lightweight 8-bit Web Audio synthesizer for Mario sound effects
class RetroAudio {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  playTone(freqStart, freqEnd, duration, type = "square", volume = 0.12, delay = 0) {
    if (this.muted) return;
    this.ensureContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);
    }

    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + duration);
  }

  jump(isBig = false) {
    this.playTone(isBig ? 220 : 300, isBig ? 480 : 620, 0.16, "square", 0.11);
  }

  coin() {
    this.playTone(987.77, 987.77, 0.07, "square", 0.11, 0);
    this.playTone(1318.51, 1318.51, 0.22, "square", 0.11, 0.07);
  }

  stomp() {
    this.playTone(260, 110, 0.12, "triangle", 0.18);
  }

  bump() {
    this.playTone(150, 90, 0.09, "triangle", 0.16);
  }

  brickBreak() {
    this.playTone(190, 65, 0.14, "sawtooth", 0.14);
    this.playTone(140, 50, 0.12, "square", 0.1, 0.04);
  }

  powerUpAppear() {
    const notes = [330, 392, 494, 587, 659];
    notes.forEach((n, i) => this.playTone(n, n, 0.055, "square", 0.09, i * 0.05));
  }

  powerUp() {
    const notes = [392, 523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => this.playTone(n, n, 0.08, "square", 0.1, i * 0.06));
  }

  hurt() {
    this.playTone(320, 120, 0.24, "sawtooth", 0.15);
  }

  die() {
    const notes = [493.88, 466.16, 440, 392, 349.23, 293.66];
    notes.forEach((n, i) => this.playTone(n, n, 0.11, "square", 0.12, i * 0.1));
  }

  flagpole() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    notes.forEach((n, i) => this.playTone(n, n, 0.13, "square", 0.11, i * 0.11));
  }

  gameOver() {
    const notes = [392, 369.99, 349.23, 329.63, 261.63];
    notes.forEach((n, i) => this.playTone(n, n, 0.2, "triangle", 0.14, i * 0.18));
  }
}

window.retroAudio = new RetroAudio();
