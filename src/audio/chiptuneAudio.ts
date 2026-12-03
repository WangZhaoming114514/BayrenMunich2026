import {AudioMood} from '../types/chronicle';

// D Major frequencies (1 = D4)
const NOTE = {
  D3: 146.83,
  E3: 164.81,
  Fs3: 185.0,
  G3: 196.0,
  A3: 220.0,
  B3: 246.94,
  Cs4: 277.18,
  D4: 293.66,
  E4: 329.63,
  Fs4: 369.99,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  Cs5: 554.37,
  D5: 587.33,
  E5: 659.25,
  Fs5: 739.99,
  G5: 783.99,
  A5: 880.0,
  B5: 987.77,
} as const;

interface AnthemStep {
  melody: number | null;
  bass: number | null;
  harmony: number | null;
}

// Stern des Südens — 16-bar Chorus in D Major (4 beats per bar = 64 quarter-beat steps)
const STERN_DES_SUDENS_STEPS: AnthemStep[] = [
  // Bar 1 (D): FC Bay-ern (3 5 3 2)
  {melody: NOTE.Fs4, bass: NOTE.D3, harmony: NOTE.A3},
  {melody: NOTE.A4, bass: null, harmony: NOTE.D4},
  {melody: NOTE.Fs4, bass: NOTE.A3, harmony: NOTE.D4},
  {melody: NOTE.E4, bass: null, harmony: NOTE.A3},
  // Bar 2 (A): Stern des Sü-dens (1 2 3 -)
  {melody: NOTE.D4, bass: NOTE.A3, harmony: NOTE.E4},
  {melody: NOTE.E4, bass: null, harmony: NOTE.Cs4},
  {melody: NOTE.Fs4, bass: NOTE.E3, harmony: NOTE.Cs4},
  {melody: null, bass: null, harmony: null},
  // Bar 3 (Em): du wirst nie-mals (4 3 2 1)
  {melody: NOTE.G4, bass: NOTE.E3, harmony: NOTE.B3},
  {melody: NOTE.Fs4, bass: null, harmony: NOTE.E4},
  {melody: NOTE.E4, bass: NOTE.B3, harmony: NOTE.G4},
  {melody: NOTE.D4, bass: null, harmony: NOTE.B3},
  // Bar 4 (G): un-ter-geh'n (7̣ 1 - -)
  {melody: NOTE.Cs4, bass: NOTE.G3, harmony: NOTE.B3},
  {melody: NOTE.D4, bass: null, harmony: NOTE.G4},
  {melody: null, bass: NOTE.D3, harmony: NOTE.B3},
  {melody: null, bass: null, harmony: null},

  // Bar 5 (Bm): weil wir in gu-ten (3 6 5 4)
  {melody: NOTE.Fs4, bass: NOTE.B3, harmony: NOTE.D4},
  {melody: NOTE.B4, bass: null, harmony: NOTE.Fs4},
  {melody: NOTE.A4, bass: NOTE.Fs3, harmony: NOTE.D4},
  {melody: NOTE.G4, bass: null, harmony: NOTE.D4},
  // Bar 6 (F#m): wie in schlech-ten Zei-ten (3 2 1 7̣)
  {melody: NOTE.Fs4, bass: NOTE.Fs3, harmony: NOTE.Cs4},
  {melody: NOTE.E4, bass: null, harmony: NOTE.A3},
  {melody: NOTE.D4, bass: NOTE.Cs4, harmony: NOTE.A3},
  {melody: NOTE.Cs4, bass: null, harmony: NOTE.A3},
  // Bar 7 (G): zu-ein-an-der (1 2 3 -)
  {melody: NOTE.D4, bass: NOTE.G3, harmony: NOTE.B3},
  {melody: NOTE.E4, bass: null, harmony: NOTE.B3},
  {melody: NOTE.Fs4, bass: NOTE.D3, harmony: NOTE.D4},
  {melody: null, bass: null, harmony: null},
  // Bar 8 (A): steh'n! (5 - - -)
  {melody: NOTE.A4, bass: NOTE.A3, harmony: NOTE.E4},
  {melody: null, bass: null, harmony: NOTE.Cs4},
  {melody: null, bass: NOTE.E3, harmony: NOTE.A3},
  {melody: null, bass: null, harmony: null},

  // Bar 9 (D): FC Bay-ern (3 5 3 2)
  {melody: NOTE.Fs4, bass: NOTE.D3, harmony: NOTE.A3},
  {melody: NOTE.A4, bass: null, harmony: NOTE.D4},
  {melody: NOTE.Fs4, bass: NOTE.A3, harmony: NOTE.D4},
  {melody: NOTE.E4, bass: null, harmony: NOTE.A3},
  // Bar 10 (A): Deut-scher Meis-ter (1 2 3 -)
  {melody: NOTE.D4, bass: NOTE.A3, harmony: NOTE.E4},
  {melody: NOTE.E4, bass: null, harmony: NOTE.Cs4},
  {melody: NOTE.Fs4, bass: NOTE.E3, harmony: NOTE.Cs4},
  {melody: null, bass: null, harmony: null},
  // Bar 11 (Em): ja, so heißt er (4 3 2 1)
  {melody: NOTE.G4, bass: NOTE.E3, harmony: NOTE.B3},
  {melody: NOTE.Fs4, bass: null, harmony: NOTE.E4},
  {melody: NOTE.E4, bass: NOTE.B3, harmony: NOTE.G4},
  {melody: NOTE.D4, bass: null, harmony: NOTE.B3},
  // Bar 12 (G): mein Ver-ein (7̣ 1 - -)
  {melody: NOTE.Cs4, bass: NOTE.G3, harmony: NOTE.B3},
  {melody: NOTE.D4, bass: null, harmony: NOTE.G4},
  {melody: null, bass: NOTE.D3, harmony: NOTE.B3},
  {melody: null, bass: null, harmony: null},

  // Bar 13 (Bm): ja, so war es (3 6 5 4)
  {melody: NOTE.Fs4, bass: NOTE.B3, harmony: NOTE.D4},
  {melody: NOTE.B4, bass: null, harmony: NOTE.Fs4},
  {melody: NOTE.A4, bass: NOTE.Fs3, harmony: NOTE.D4},
  {melody: NOTE.G4, bass: null, harmony: NOTE.D4},
  // Bar 14 (Em): und so ist es (3 2 1 2)
  {melody: NOTE.Fs4, bass: NOTE.E3, harmony: NOTE.B3},
  {melody: NOTE.E4, bass: null, harmony: NOTE.G3},
  {melody: NOTE.D4, bass: NOTE.B3, harmony: NOTE.G3},
  {melody: NOTE.E4, bass: null, harmony: NOTE.B3},
  // Bar 15 (G -> A): und so wird es im-mer (3 4 5 2)
  {melody: NOTE.Fs4, bass: NOTE.G3, harmony: NOTE.B3},
  {melody: NOTE.G4, bass: null, harmony: NOTE.D4},
  {melody: NOTE.A4, bass: NOTE.A3, harmony: NOTE.E4},
  {melody: NOTE.E4, bass: null, harmony: NOTE.Cs4},
  // Bar 16 (D): sein! (1 - - -)
  {melody: NOTE.D4, bass: NOTE.D3, harmony: NOTE.Fs4},
  {melody: null, bass: null, harmony: NOTE.A3},
  {melody: null, bass: NOTE.D3, harmony: null},
  {melody: null, bass: null, harmony: null},
];

class ChiptuneCinemaAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private enabled = false;
  private currentMood: AudioMood = 'stadium_calm';
  private stepTimer: number | null = null;
  private stepIndex = 0;

  private ensureContext(): boolean {
    if (typeof window === 'undefined') return false;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as {webkitAudioContext: typeof AudioContext}).webkitAudioContext;
      if (!AudioCtx) return false;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.2;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return true;
  }

  public setEnabled(next: boolean): void {
    this.enabled = next;
    if (next) {
      if (this.ensureContext()) {
        this.startLoop();
      }
    } else {
      this.stopLoop();
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setMood(mood: AudioMood): void {
    const changed = this.currentMood !== mood;
    this.currentMood = mood;
    if (changed) {
      if (this.enabled) {
        this.startLoop();
      }
      if (this.enabled && mood === 'goal_fanfare') {
        this.playFanfareBurst();
      }
    }
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType,
    volume: number,
    delay = 0
  ): void {
    if (!this.ctx || !this.masterGain || !this.enabled) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  private playCrowdSwell(duration: number, volume: number): void {
    if (!this.ctx || !this.masterGain || !this.enabled) return;
    const sampleRate = this.ctx.sampleRate;
    const frameCount = Math.floor(sampleRate * duration);
    const buffer = this.ctx.createBuffer(1, frameCount, sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < frameCount; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.04 * white) / 1.04;
      lastOut = data[i];
      data[i] *= 2.6;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 580;
    filter.Q.value = 1.1;

    const gain = this.ctx.createGain();
    const now = this.ctx.currentTime;
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + duration * 0.35);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start(now);
    noise.stop(now + duration);
  }

  private playFanfareBurst(): void {
    // D Major Goal Fanfare opening (D - F# - A - D5)
    const notes = [NOTE.D4, NOTE.Fs4, NOTE.A4, NOTE.D5];
    notes.forEach((freq, idx) => {
      this.playTone(freq, 0.28, 'triangle', 0.22, idx * 0.08);
    });
    this.playCrowdSwell(1.6, 0.18);
  }

  private tick(): void {
    if (!this.enabled || !this.ctx) return;

    const step = STERN_DES_SUDENS_STEPS[this.stepIndex % STERN_DES_SUDENS_STEPS.length];

    if (this.currentMood === 'piano_farewell') {
      // Gentle nostalgic piano music-box arrangement of Stern des Südens (octave up, warm sustain)
      if (step.melody) {
        this.playTone(step.melody * 2, 0.85, 'sine', 0.19);
        this.playTone(step.melody, 0.75, 'triangle', 0.06);
      }
      if (step.bass) {
        this.playTone(step.bass, 1.1, 'triangle', 0.11);
      }
      if (step.harmony) {
        this.playTone(step.harmony, 0.7, 'sine', 0.07, 0.08);
      }
    } else if (this.currentMood === 'tension') {
      // Subtle low-register pulse beneath Stern des Südens motif
      if (step.bass) {
        this.playTone(step.bass, 0.42, 'triangle', 0.15);
      }
      if (step.melody && this.stepIndex % 2 === 0) {
        this.playTone(step.melody, 0.45, 'sine', 0.1);
      }
    } else if (this.currentMood === 'stadium_roar' || this.currentMood === 'goal_fanfare') {
      // Full rousing 8-bit/16-bit stadium anthem rendition of Stern des Südens
      if (step.melody) {
        this.playTone(step.melody, 0.44, 'triangle', 0.21);
        this.playTone(step.melody * 2, 0.35, 'sine', 0.08);
      }
      if (step.harmony) {
        this.playTone(step.harmony, 0.42, 'sine', 0.09);
      }
      if (step.bass) {
        this.playTone(step.bass, 0.48, 'triangle', 0.16);
      }
      if (this.stepIndex % 8 === 0) {
        this.playCrowdSwell(1.8, 0.12);
      }
    } else {
      // stadium_calm: warm nostalgic retro rendition of Stern des Südens
      if (step.melody) {
        this.playTone(step.melody, 0.52, 'triangle', 0.17);
      }
      if (step.harmony) {
        this.playTone(step.harmony, 0.5, 'sine', 0.08);
      }
      if (step.bass) {
        this.playTone(step.bass, 0.65, 'triangle', 0.12);
      }
      if (this.stepIndex % 16 === 0) {
        this.playCrowdSwell(2.0, 0.06);
      }
    }

    this.stepIndex += 1;
  }

  private getStepIntervalMs(): number {
    if (this.currentMood === 'piano_farewell') return 480;
    if (this.currentMood === 'stadium_roar' || this.currentMood === 'goal_fanfare') return 310;
    if (this.currentMood === 'tension') return 360;
    return 350;
  }

  private startLoop(): void {
    this.stopLoop();
    this.tick();
    this.stepTimer = window.setInterval(() => this.tick(), this.getStepIntervalMs());
  }

  private stopLoop(): void {
    if (this.stepTimer !== null) {
      window.clearInterval(this.stepTimer);
      this.stepTimer = null;
    }
  }

  public dispose(): void {
    this.stopLoop();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.masterGain = null;
    }
  }
}

export const chiptuneAudio = new ChiptuneCinemaAudio();
