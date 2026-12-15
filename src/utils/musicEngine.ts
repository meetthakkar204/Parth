/**
 * Gentle Web Audio API ambient Indian classical soundscape (Raag Bhupali pentatonic chimes + soft tanpura drone).
 * Only starts when explicitly triggered by a user click (never autoplays).
 */
class WeddingMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneOscs: OscillatorNode[] = [];
  private noteTimer: number | null = null;
  private playing = false;

  // Raag Bhupali (Sa, Re, Ga, Pa, Dha, Sa') in C#4 base (~277.18 Hz)
  private readonly scaleHz = [277.18, 311.13, 349.23, 415.30, 466.16, 554.37, 622.25, 698.46];
  private readonly melodyPattern = [0, 2, 3, 4, 5, 4, 3, 2, 1, 2, 3, 0, 4, 5, 6, 5, 3, 2, 1, 0];
  private step = 0;

  public start(): boolean {
    if (this.playing) return true;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return false;

      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      this.masterGain.gain.exponentialRampToValueAtTime(0.14, this.ctx.currentTime + 1.8);
      this.masterGain.connect(this.ctx.destination);

      // Soft warm drone (Sa & Pa)
      const droneFreqs = [138.59, 207.65];
      this.droneOscs = droneFreqs.map((freq, idx) => {
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();
        const filter = this.ctx!.createBiquadFilter();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, this.ctx!.currentTime);
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(420, this.ctx!.currentTime);

        gain.gain.setValueAtTime(idx === 0 ? 0.16 : 0.09, this.ctx!.currentTime);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain!);
        osc.start();
        return osc;
      });

      this.playing = true;
      this.scheduleNextNote();
      return true;
    } catch {
      this.playing = false;
      return false;
    }
  }

  private scheduleNextNote() {
    if (!this.playing || !this.ctx || !this.masterGain) return;

    const noteIdx = this.melodyPattern[this.step % this.melodyPattern.length];
    this.step += 1;
    const freq = this.scaleHz[noteIdx];

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = 'sine';
    harmonic.frequency.setValueAtTime(freq * 2, now);

    const harmonicGain = this.ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.06, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(0.22, now + 0.06);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);

    osc.connect(noteGain);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 2.5);
    harmonic.stop(now + 2.5);

    const delayMs = this.step % 4 === 0 ? 1550 : 1050;
    this.noteTimer = window.setTimeout(() => this.scheduleNextNote(), delayMs);
  }

  public stop() {
    this.playing = false;
    if (this.noteTimer !== null) {
      clearTimeout(this.noteTimer);
      this.noteTimer = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      try {
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.001), now);
        this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      } catch {
        // ignore audio context ramp errors
      }
    }
    const oscsToStop = this.droneOscs;
    this.droneOscs = [];
    window.setTimeout(() => {
      oscsToStop.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // ignore
        }
      });
    }, 500);
  }

  public isPlaying() {
    return this.playing;
  }
}

export const weddingMusic = new WeddingMusicEngine();
