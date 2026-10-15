// Comprehensive Crossword & Gameshow Audio Utility with Web Audio API synthesis + MP3 fallback

class CrosswordSoundPlayer {
  private audioCtx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private drumrollSource: { stop: () => void } | null = null;
  private applauseSource: { stop: () => void } | null = null;
  public enabled: boolean = true;

  private getAudioContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.audioCtx) {
      const AudioCtxClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtxClass) {
        this.audioCtx = new AudioCtxClass();
      }
    }
    if (this.audioCtx && this.audioCtx.state === "suspended") {
      this.audioCtx.resume().catch(() => {});
    }
    return this.audioCtx;
  }

  private getNoiseBuffer(): AudioBuffer | null {
    const ctx = this.getAudioContext();
    if (!ctx) return null;
    if (!this.noiseBuffer) {
      const bufferSize = ctx.sampleRate * 2;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      this.noiseBuffer = buffer;
    }
    return this.noiseBuffer;
  }

  // 1. Click / Select row sound
  public playClick() {
    if (!this.enabled) return;
    try {
      const audio = new Audio("/audio/button-click.mp3");
      audio.volume = 0.4;
      audio.play().catch(() => this.synthClick());
    } catch {
      this.synthClick();
    }
  }

  private synthClick() {
    const ctx = this.getAudioContext();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.06);
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.06);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.06);
    } catch {}
  }

  // 2. Whoosh / Modal Open Swoosh
  public playWhoosh() {
    if (!this.enabled) return;
    const ctx = this.getAudioContext();
    const noise = this.getNoiseBuffer();
    if (!ctx || !noise) return;
    try {
      const source = ctx.createBufferSource();
      source.buffer = noise;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.Q.setValueAtTime(3, ctx.currentTime);
      filter.frequency.setValueAtTime(250, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(1400, ctx.currentTime + 0.15);
      filter.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.35);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.01, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.25, ctx.currentTime + 0.15);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);

      source.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      source.start();
      source.stop(ctx.currentTime + 0.35);
    } catch {}
  }

  // 3. Crisp Letter Flip Sound (sequential pitch rise)
  public playFlip(index: number = 0) {
    if (!this.enabled) return;
    const ctx = this.getAudioContext();
    if (!ctx) return;
    try {
      const baseFreq = 520 + Math.min(index * 35, 450);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(baseFreq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.5, ctx.currentTime + 0.04);

      gain.gain.setValueAtTime(0.18, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.07);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.07);
    } catch {}
  }

  // 4. Row Correct / Success sound (Ting-ting celebration)
  public playCorrect() {
    if (!this.enabled) return;
    try {
      const audio = new Audio("/audio/sucsess.mp3");
      audio.volume = 0.6;
      audio.play().catch(() => this.synthCorrectChord());
      this.synthCorrectChord();
    } catch {
      this.synthCorrectChord();
    }
  }

  private synthCorrectChord() {
    const ctx = this.getAudioContext();
    if (!ctx) return;
    try {
      const notes = [392, 523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        const startTime = ctx.currentTime + idx * 0.06;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, startTime);

        gain.gain.setValueAtTime(0.01, startTime);
        gain.gain.linearRampToValueAtTime(0.22, startTime + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.45);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(startTime);
        osc.stop(startTime + 0.45);
      });
    } catch {}
  }

  // 5. Wrong answer buzzer
  public playWrong() {
    if (!this.enabled) return;
    const ctx = this.getAudioContext();
    if (!ctx) return;
    try {
      [140, 115].forEach((freq) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(freq * 0.85, ctx.currentTime + 0.28);

        gain.gain.setValueAtTime(0.18, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.28);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.28);
      });
    } catch {}
  }

  // 6. Hint / Key Letter Sparkle Chime
  public playHint() {
    if (!this.enabled) return;
    const ctx = this.getAudioContext();
    if (!ctx) return;
    try {
      const freqs = [1046.5, 1318.5, 1567.98, 2093.0, 2637.0];
      freqs.forEach((freq, idx) => {
        const startTime = ctx.currentTime + idx * 0.05;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, startTime);

        gain.gain.setValueAtTime(0.18, startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.38);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(startTime);
        osc.stop(startTime + 0.38);
      });
    } catch {}
  }

  // 7. Confetti Cannon Pop sound (Boom + festive crackle)
  public playCannonPop() {
    if (!this.enabled) return;
    const ctx = this.getAudioContext();
    const noise = this.getNoiseBuffer();
    if (!ctx) return;
    try {
      // Low punchy boom
      const boom = ctx.createOscillator();
      const boomGain = ctx.createGain();
      boom.type = "sine";
      boom.frequency.setValueAtTime(160, ctx.currentTime);
      boom.frequency.exponentialRampToValueAtTime(35, ctx.currentTime + 0.35);

      boomGain.gain.setValueAtTime(0.4, ctx.currentTime);
      boomGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);

      boom.connect(boomGain);
      boomGain.connect(ctx.destination);
      boom.start();
      boom.stop(ctx.currentTime + 0.35);

      // Noise pop
      if (noise) {
        const noiseSource = ctx.createBufferSource();
        noiseSource.buffer = noise;
        const noiseFilter = ctx.createBiquadFilter();
        noiseFilter.type = "bandpass";
        noiseFilter.frequency.setValueAtTime(800, ctx.currentTime);
        noiseFilter.Q.setValueAtTime(1.5, ctx.currentTime);

        const noiseGain = ctx.createGain();
        noiseGain.gain.setValueAtTime(0.35, ctx.currentTime);
        noiseGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);

        noiseSource.connect(noiseFilter);
        noiseFilter.connect(noiseGain);
        noiseGain.connect(ctx.destination);
        noiseSource.start();
        noiseSource.stop(ctx.currentTime + 0.22);
      }
    } catch {}
  }

  // 8. Dramatic Snare Drumroll (Hồi hộp)
  public playDrumroll(durationSeconds: number = 3.5) {
    if (!this.enabled) return;
    this.stopDrumroll();
    const ctx = this.getAudioContext();
    const noise = this.getNoiseBuffer();
    if (!ctx || !noise) return;

    try {
      // Noise snare loop
      const source = ctx.createBufferSource();
      source.buffer = noise;
      source.loop = true;

      // Bandpass around snare frequencies
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1100, ctx.currentTime);
      filter.Q.setValueAtTime(2.5, ctx.currentTime);

      // Fast amplitude tremolo for drum roll flutter
      const tremolo = ctx.createOscillator();
      tremolo.frequency.setValueAtTime(24, ctx.currentTime); // 24 hits/sec

      const tremoloGain = ctx.createGain();
      tremoloGain.gain.setValueAtTime(0.4, ctx.currentTime);
      tremolo.connect(tremoloGain.gain);

      // Main crescendo volume envelope
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.05, ctx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(0.35, ctx.currentTime + durationSeconds);

      // Low rumble body
      const rumble = ctx.createOscillator();
      rumble.type = "triangle";
      rumble.frequency.setValueAtTime(75, ctx.currentTime);
      const rumbleGain = ctx.createGain();
      rumbleGain.gain.setValueAtTime(0.08, ctx.currentTime);
      rumbleGain.gain.linearRampToValueAtTime(0.2, ctx.currentTime + durationSeconds);
      rumble.connect(rumbleGain);
      rumbleGain.connect(ctx.destination);

      source.connect(filter);
      filter.connect(tremoloGain);
      tremoloGain.connect(masterGain);
      masterGain.connect(ctx.destination);

      source.start();
      tremolo.start();
      rumble.start();

      const stopTime = ctx.currentTime + durationSeconds;
      source.stop(stopTime);
      tremolo.stop(stopTime);
      rumble.stop(stopTime);

      this.drumrollSource = {
        stop: () => {
          try {
            source.stop();
            tremolo.stop();
            rumble.stop();
          } catch {}
        },
      };

      // Auto play cymbal crash at end
      setTimeout(() => {
        this.playCymbalCrash();
      }, durationSeconds * 1000);
    } catch {}
  }

  public stopDrumroll() {
    if (this.drumrollSource) {
      this.drumrollSource.stop();
      this.drumrollSource = null;
    }
  }

  // Crash cymbal resolution
  private playCymbalCrash() {
    if (!this.enabled) return;
    const ctx = this.getAudioContext();
    const noise = this.getNoiseBuffer();
    if (!ctx || !noise) return;
    try {
      const source = ctx.createBufferSource();
      source.buffer = noise;

      const highpass = ctx.createBiquadFilter();
      highpass.type = "highpass";
      highpass.frequency.setValueAtTime(3500, ctx.currentTime);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.35, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);

      source.connect(highpass);
      highpass.connect(gain);
      gain.connect(ctx.destination);

      source.start();
      source.stop(ctx.currentTime + 1.2);
    } catch {}
  }

  // 9. Crowd Applause / Cheering (Vỗ tay rộn rã)
  public playApplause(durationSeconds: number = 3.5) {
    if (!this.enabled) return;
    const ctx = this.getAudioContext();
    const noise = this.getNoiseBuffer();
    if (!ctx || !noise) return;

    try {
      const source = ctx.createBufferSource();
      source.buffer = noise;
      source.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1400, ctx.currentTime);
      filter.Q.setValueAtTime(1.2, ctx.currentTime);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.01, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.28, ctx.currentTime + 0.3);
      gain.gain.setValueAtTime(0.28, ctx.currentTime + durationSeconds - 0.8);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationSeconds);

      source.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      source.start();
      source.stop(ctx.currentTime + durationSeconds);
    } catch {}
  }

  // 10. Countdown Clock Tick (Tích tắc đồng hồ)
  public playTick(isUrgent: boolean = false) {
    if (!this.enabled) return;
    const ctx = this.getAudioContext();
    if (!ctx) return;
    try {
      const freq = isUrgent ? 1800 : 1200;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.04);

      gain.gain.setValueAtTime(isUrgent ? 0.3 : 0.18, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.04);
    } catch {}
  }

  // 11. Time's Up Buzzer / Alarm
  public playTimeUp() {
    if (!this.enabled) return;
    const ctx = this.getAudioContext();
    if (!ctx) return;
    try {
      [0, 0.15, 0.3].forEach((delay) => {
        const startTime = ctx.currentTime + delay;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "square";
        osc.frequency.setValueAtTime(440, startTime);
        osc.frequency.setValueAtTime(370, startTime + 0.06);

        gain.gain.setValueAtTime(0.2, startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.12);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(startTime);
        osc.stop(startTime + 0.12);
      });
    } catch {}
  }

  // 12. Grand Victory Fanfare
  public playVictory() {
    if (!this.enabled) return;
    this.playCannonPop();
    setTimeout(() => this.playApplause(5), 600);

    try {
      const audio = new Audio("/audio/confetti.mp3");
      audio.volume = 0.75;
      audio.play().catch(() => {});
    } catch {}

    const ctx = this.getAudioContext();
    if (!ctx) return;
    try {
      const chords = [
        { time: 0.0, freqs: [261.63, 329.63, 392.0] },
        { time: 0.22, freqs: [329.63, 392.0, 523.25] },
        { time: 0.44, freqs: [392.0, 523.25, 659.25] },
        { time: 0.72, freqs: [523.25, 659.25, 783.99, 1046.5] },
      ];

      chords.forEach(({ time, freqs }) => {
        const chordTime = ctx.currentTime + time;
        const duration = time >= 0.7 ? 1.6 : 0.2;

        freqs.forEach((freq) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(freq, chordTime);

          gain.gain.setValueAtTime(0.01, chordTime);
          gain.gain.linearRampToValueAtTime(0.2, chordTime + 0.03);
          gain.gain.exponentialRampToValueAtTime(0.001, chordTime + duration);

          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(chordTime);
          osc.stop(chordTime + duration);
        });
      });
    } catch {}
  }
}

export const soundManager = new CrosswordSoundPlayer();
