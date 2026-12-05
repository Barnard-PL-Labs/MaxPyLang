// The leveler: brings every example to about the same loudness, so a harsh square wave isn't
// many times louder than a soft filtered noise at the same volume setting.
//
// Measured raw (test/browser/loudness.test.ts), the examples span about 30 dB: from -44 LUFS
// (a quiet resonant filter) to -13 LUFS (square waves, overdrive). The leveler listens the way
// loudness meters do (ITU-R BS.1770: K-weighting, the mean square over a few hundred ms) and
// turns the sound toward TARGET: cutting as far as needed, quickly, and lifting quiet sounds
// by at most MAX_BOOST, slowly, so it never pumps up hiss or a fading tail.
//
// It hears the sound LOOKAHEAD ahead of letting it out, so a loud start is turned down before
// it reaches the ears. Only playback on this page is leveled: the patches, and how they sound
// in Max, are unchanged.
//
// A worklet runs in its own scope and can't import, so its code is a string (as in
// web/src/runtime/worklet.ts) loaded from a Blob URL.

export const LEVELER = 'docs-leveler';
/** Loudness everything is brought to, in LUFS, before the volume slider. */
export const TARGET = -20;
export const MAX_BOOST = 8; // dB
export const LOOKAHEAD = 0.04; // s
/** No sample goes out louder than this (dBFS): a click or a sudden burst is held under it. */
export const CEILING = -12;

const SOURCE = /* js */ `
const TARGET = ${TARGET}, MAX_BOOST = ${MAX_BOOST}, MAX_CUT = 40, LOOKAHEAD = ${LOOKAHEAD};
const CEIL = Math.pow(10, ${CEILING} / 20);
// Below this the sound is silence or a tail: hold the gain rather than chase it upward.
const FLOOR = -50;

// A biquad's coefficients (RBJ cookbook), normalised.
function shelf(sr, f0, db, q) {
  const A = Math.pow(10, db / 40), w = 2 * Math.PI * f0 / sr, c = Math.cos(w), al = Math.sin(w) / (2 * q), s = 2 * Math.sqrt(A) * al;
  const a0 = (A + 1) - (A - 1) * c + s;
  return [A * ((A + 1) + (A - 1) * c + s) / a0, -2 * A * ((A - 1) + (A + 1) * c) / a0, A * ((A + 1) + (A - 1) * c - s) / a0,
    2 * ((A - 1) - (A + 1) * c) / a0, ((A + 1) - (A - 1) * c - s) / a0];
}
function highpass(sr, f0, q) {
  const w = 2 * Math.PI * f0 / sr, c = Math.cos(w), al = Math.sin(w) / (2 * q), a0 = 1 + al;
  return [(1 + c) / 2 / a0, -(1 + c) / a0, (1 + c) / 2 / a0, -2 * c / a0, (1 - al) / a0];
}
const coef = (tau) => Math.exp(-1 / (tau * sampleRate));

class Leveler extends AudioWorkletProcessor {
  constructor() {
    super();
    this.k = [shelf(sampleRate, 1681.97, 4, 0.7072), highpass(sampleRate, 38.135, 0.5003)];
    this.kst = [0, 1].map(() => [[0, 0, 0, 0], [0, 0, 0, 0]]); // per side, per filter
    this.n = Math.round(LOOKAHEAD * sampleRate);
    this.buf = [new Float32Array(this.n), new Float32Array(this.n)];
    this.pos = 0;
    // The mean square rises quickly (a loud start is mostly caught within the lookahead) and
    // falls slowly (it holds the level of a sound between its notes).
    this.msUp = coef(0.03); this.msDown = coef(0.4);
    // The peak limiter: the loudest sample about to go out, held for the lookahead.
    this.pkDown = coef(0.1); this.limCut = coef(0.004); this.limLift = coef(0.08);
    // The gain: cuts in a few ms; lifts over seconds (faster just after a reset, so a quiet
    // example comes up to level soon after it starts).
    this.gCut = coef(0.008); this.gLift = coef(2.0); this.gLiftFast = coef(0.25);
    this.reset();
    this.port.onmessage = (e) => { if (e.data === 'reset') this.reset(); };
  }
  reset() {
    this.ms = 0;
    this.gainDb = -12; // start cautious; it lifts to level within a fraction of a second
    this.peak = 0; this.lim = 1;
    this.fast = Math.round(1.0 * sampleRate);
    for (const b of this.buf) b.fill(0);
    for (const side of this.kst) for (const s of side) s.fill(0);
  }
  kw(x, side) {
    for (let f = 0; f < 2; f++) {
      const c = this.k[f], s = this.kst[side][f];
      const y = c[0] * x + c[1] * s[0] + c[2] * s[1] - c[3] * s[2] - c[4] * s[3];
      s[1] = s[0]; s[0] = x; s[3] = s[2]; s[2] = y; x = y;
    }
    return x;
  }
  process(inputs, outputs) {
    const inp = inputs[0], out = outputs[0];
    const L = (inp && inp[0]) || null, R = (inp && (inp[1] || inp[0])) || null;
    const frames = out[0].length;
    for (let i = 0; i < frames; i++) {
      const l = L ? L[i] : 0, r = R ? R[i] : 0;
      // Loudness of the incoming sound: of its louder side (a sound in one ear only is not
      // half as loud).
      const kl = this.kw(l, 0), kr = this.kw(r, 1);
      const p = Math.max(kl * kl, kr * kr);
      const a = p > this.ms ? this.msUp : this.msDown;
      this.ms = a * this.ms + (1 - a) * p;
      const lufs = this.ms > 0 ? -0.691 + 10 * Math.log10(this.ms) : -200;
      if (lufs > FLOOR) {
        const want = Math.max(-MAX_CUT, Math.min(MAX_BOOST, TARGET - lufs));
        const g = want < this.gainDb ? this.gCut : (this.fast > 0 ? this.gLiftFast : this.gLift);
        this.gainDb = g * this.gainDb + (1 - g) * want;
      }
      if (this.fast > 0) this.fast--;
      const gain = Math.pow(10, this.gainDb / 20);
      // The limiter: if what is coming would go out above the ceiling, turn down before it does.
      const pk = Math.max(Math.abs(l), Math.abs(r)) * gain;
      this.peak = pk > this.peak ? pk : this.pkDown * this.peak + (1 - this.pkDown) * pk;
      const limWant = this.peak > CEIL ? CEIL / this.peak : 1;
      const lc = limWant < this.lim ? this.limCut : this.limLift;
      this.lim = lc * this.lim + (1 - lc) * limWant;
      const total = gain * this.lim;
      // Out goes the sound from LOOKAHEAD ago, at the gain chosen having heard what follows it.
      const bl = this.buf[0], br = this.buf[1], j = this.pos;
      const ol = bl[j], or = br[j];
      bl[j] = l; br[j] = r;
      this.pos = (j + 1) % this.n;
      // A last hard stop, for anything faster than the limiter.
      out[0][i] = Math.max(-CEIL, Math.min(CEIL, ol * total));
      if (out[1]) out[1][i] = Math.max(-CEIL, Math.min(CEIL, or * total));
    }
    return true;
  }
}
registerProcessor('${LEVELER}', Leveler);
`;

const loaded = new WeakMap<BaseAudioContext, Promise<void>>();

export function loadLeveler(ctx: BaseAudioContext): Promise<void> {
  let p = loaded.get(ctx);
  if (!p) {
    const url = URL.createObjectURL(new Blob([SOURCE], { type: 'text/javascript' }));
    p = ctx.audioWorklet.addModule(url).finally(() => URL.revokeObjectURL(url));
    loaded.set(ctx, p);
  }
  return p;
}

export async function createLeveler(ctx: BaseAudioContext): Promise<AudioWorkletNode> {
  await loadLeveler(ctx);
  return new AudioWorkletNode(ctx, LEVELER, { numberOfInputs: 1, numberOfOutputs: 1, outputChannelCount: [2] });
}
