// "We Wish You a Merry Christmas and a Happy New Year" in C Major (3/4 time)
// [frequencyHz, durationSeconds]
const MELODY: Array<[number, number]> = [
  // "We wish you a Mer-ry Christ-mas,"
  [392.0, 0.38], // We (G4)
  [523.25, 0.38], // wish (C5)
  [523.25, 0.2], // you (C5)
  [587.33, 0.2], // a (D5)
  [523.25, 0.2], // Mer- (C5)
  [493.88, 0.2], // ry (B4)
  [440.0, 0.38], // Christ- (A4)
  [440.0, 0.38], // mas, (A4)

  // "We wish you a Mer-ry Christ-mas,"
  [440.0, 0.38], // We (A4)
  [587.33, 0.38], // wish (D5)
  [587.33, 0.2], // you (D5)
  [659.25, 0.2], // a (E5)
  [587.33, 0.2], // Mer- (D5)
  [523.25, 0.2], // ry (C5)
  [493.88, 0.38], // Christ- (B4)
  [392.0, 0.38], // mas, (G4)

  // "We wish you a Mer-ry Christ-mas,"
  [392.0, 0.38], // We (G4)
  [659.25, 0.38], // wish (E5)
  [659.25, 0.2], // you (E5)
  [698.46, 0.2], // a (F5)
  [659.25, 0.2], // Mer- (E5)
  [587.33, 0.2], // ry (D5)
  [523.25, 0.38], // Christ- (C5)
  [440.0, 0.38], // mas, (A4)

  // "and a Hap-py New Year!"
  [392.0, 0.2], // and (G4)
  [392.0, 0.2], // a (G4)
  [440.0, 0.38], // Hap- (A4)
  [587.33, 0.38], // py (D5)
  [493.88, 0.38], // New (B4)
  [523.25, 0.78], // Year! (C5)

  // "Good ti-dings we bring, to you and your kin;"
  [392.0, 0.38], // Good (G4)
  [523.25, 0.38], // ti- (C5)
  [523.25, 0.38], // dings (C5)
  [523.25, 0.38], // we (C5)
  [493.88, 0.76], // bring, (B4)
  [493.88, 0.38], // to (B4)
  [523.25, 0.38], // you (C5)
  [493.88, 0.38], // and (B4)
  [440.0, 0.38], // your (A4)
  [392.0, 0.76], // kin; (G4)

  // "Good ti-dings for Christ-mas and a Hap-py New Year!"
  [587.33, 0.38], // Good (D5)
  [659.25, 0.38], // ti- (E5)
  [587.33, 0.38], // dings (D5)
  [523.25, 0.38], // for (C5)
  [783.99, 0.38], // Christ- (G5)
  [392.0, 0.38], // mas (G4)
  [392.0, 0.2], // and (G4)
  [392.0, 0.2], // a (G4)
  [440.0, 0.38], // Hap- (A4)
  [587.33, 0.38], // py (D5)
  [493.88, 0.38], // New (B4)
  [523.25, 0.9], // Year! (C5)
];

export class HolidayMusicBox {
  private audioCtx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timer: number | null = null;
  private noteIdx = 0;
  private playing = false;

  async start() {
    if (this.playing) return;
    this.playing = true;

    const AudioContextCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;

    if (!AudioContextCtor) return;

    if (!this.audioCtx) {
      this.audioCtx = new AudioContextCtor();
      const compressor = this.audioCtx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-18, this.audioCtx.currentTime);
      compressor.ratio.setValueAtTime(4, this.audioCtx.currentTime);

      const master = this.audioCtx.createGain();
      master.gain.setValueAtTime(0.45, this.audioCtx.currentTime);
      master.connect(compressor);
      compressor.connect(this.audioCtx.destination);
      this.masterGain = master;
    }

    if (this.audioCtx.state === 'suspended') {
      try {
        await this.audioCtx.resume();
      } catch {
        // Ignore resume rejection if not triggered by user gesture
      }
    }

    if (!this.playing) return;

    if (this.timer !== null) {
      window.clearTimeout(this.timer);
    }
    this.noteIdx = 0;
    this.playNextNote();
  }

  stop() {
    this.playing = false;
    if (this.timer !== null) {
      window.clearTimeout(this.timer);
      this.timer = null;
    }
  }

  dispose() {
    this.stop();
    if (this.audioCtx) {
      void this.audioCtx.close().catch(() => {});
      this.audioCtx = null;
      this.masterGain = null;
    }
  }

  private playNextNote() {
    if (!this.playing || !this.audioCtx || !this.masterGain) return;
    const [freq, dur] = MELODY[this.noteIdx % MELODY.length];
    this.noteIdx += 1;

    const now = this.audioCtx.currentTime;

    // Warm celesta / music box fundamental (triangle) + sparkling octave chime (sine)
    const osc1 = this.audioCtx.createOscillator();
    const osc2 = this.audioCtx.createOscillator();
    const noteGain = this.audioCtx.createGain();

    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, now);

    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, now);

    const osc2Gain = this.audioCtx.createGain();
    osc2Gain.gain.setValueAtTime(0.22, now);

    noteGain.gain.setValueAtTime(0.001, now);
    noteGain.gain.linearRampToValueAtTime(0.32, now + 0.022);
    noteGain.gain.exponentialRampToValueAtTime(0.08, now + dur * 0.45);
    noteGain.gain.exponentialRampToValueAtTime(0.0008, now + dur * 1.15);

    osc1.connect(noteGain);
    osc2.connect(osc2Gain);
    osc2Gain.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + dur * 1.2);
    osc2.stop(now + dur * 1.2);

    this.timer = window.setTimeout(() => this.playNextNote(), dur * 1000);
  }
}
