import type { SettingsManager } from './SettingsManager';

/** Sound + vibration helpers gated by settings. */
export class Feedback {
  private audioCtx: AudioContext | null = null;

  constructor(private settings: SettingsManager) {}

  private ensureAudio(): AudioContext | null {
    if (!this.settings.sound) return null;
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return null;
    if (!this.audioCtx) this.audioCtx = new Ctx();
    if (this.audioCtx.state === 'suspended') {
      void this.audioCtx.resume();
    }
    return this.audioCtx;
  }

  private beep(freq: number, durationSec: number, gain = 0.04): void {
    const ctx = this.ensureAudio();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = 'square';
    osc.frequency.value = freq;
    amp.gain.value = gain;
    osc.connect(amp);
    amp.connect(ctx.destination);
    const now = ctx.currentTime;
    amp.gain.setValueAtTime(gain, now);
    amp.gain.exponentialRampToValueAtTime(0.001, now + durationSec);
    osc.start(now);
    osc.stop(now + durationSec);
  }

  vibrate(pattern: number | number[] = 12): void {
    if (!this.settings.vibration) return;
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(pattern);
    }
  }

  click(): void {
    this.vibrate(10);
    this.beep(520, 0.035, 0.03);
  }

  ability(): void {
    this.vibrate([18, 30, 18]);
    this.beep(280, 0.06, 0.05);
    this.beep(420, 0.05, 0.035);
  }

  uiToggle(): void {
    this.vibrate(8);
    this.beep(660, 0.03, 0.025);
  }

  danger(): void {
    this.vibrate([30, 40, 30]);
    this.beep(180, 0.12, 0.05);
  }
}
