/**
 * Background wedding music player using HTML5 Audio.
 * Plays `/music/wedding-bg.mp3` in a loop with smooth fade-in and fade-out.
 * Only starts when explicitly triggered by a user click (never autoplays).
 */
class WeddingMusicEngine {
  private audio: HTMLAudioElement | null = null;
  private fadeTimer: number | null = null;
  private playing = false;
  private readonly targetVolume = 0.45;

  private getAudio(): HTMLAudioElement {
    if (!this.audio) {
      const el = new Audio('/music/wedding-bg.mp3');
      el.loop = true;
      el.preload = 'auto';
      el.volume = 0;
      this.audio = el;
    }
    return this.audio;
  }

  private clearFade() {
    if (this.fadeTimer !== null) {
      window.clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
  }

  private fadeVolume(to: number, durationMs: number, onComplete?: () => void) {
    this.clearFade();
    const audio = this.audio;
    if (!audio) {
      onComplete?.();
      return;
    }

    const from = audio.volume;
    const steps = 20;
    const stepMs = Math.max(15, Math.floor(durationMs / steps));
    let currentStep = 0;

    this.fadeTimer = window.setInterval(() => {
      currentStep += 1;
      const progress = Math.min(1, currentStep / steps);
      audio.volume = Math.max(0, Math.min(1, from + (to - from) * progress));

      if (progress >= 1) {
        this.clearFade();
        onComplete?.();
      }
    }, stepMs);
  }

  public start(): boolean {
    if (this.playing) return true;
    try {
      const audio = this.getAudio();
      this.clearFade();
      audio.volume = 0;

      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          this.playing = false;
        });
      }

      this.playing = true;
      this.fadeVolume(this.targetVolume, 1200);
      return true;
    } catch {
      this.playing = false;
      return false;
    }
  }

  public stop() {
    this.playing = false;
    const audio = this.audio;
    if (!audio) return;

    this.fadeVolume(0, 450, () => {
      if (!this.playing) {
        audio.pause();
      }
    });
  }

  public isPlaying() {
    return this.playing;
  }
}

export const weddingMusic = new WeddingMusicEngine();
