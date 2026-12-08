// Loudness as ears hear it: ITU-R BS.1770 (the measure behind LUFS, used by streaming services
// to level tracks). The signal is K-weighted (a high-pass at 38 Hz, and a +4 dB shelf above
// 1.7 kHz, where ears are most sensitive), then its mean square is taken over 400 ms windows.

function biquad(x: Float32Array, b0: number, b1: number, b2: number, a1: number, a2: number): Float32Array {
  const y = new Float32Array(x.length);
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  for (let i = 0; i < x.length; i++) {
    const v = b0 * x[i] + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
    x2 = x1; x1 = x[i]; y2 = y1; y1 = v; y[i] = v;
  }
  return y;
}

/** RBJ cookbook coefficients, normalised by a0. */
function shelf(sr: number, f0: number, gainDb: number, q: number) {
  const A = 10 ** (gainDb / 40), w = 2 * Math.PI * f0 / sr, c = Math.cos(w), al = Math.sin(w) / (2 * q), s = 2 * Math.sqrt(A) * al;
  const a0 = (A + 1) - (A - 1) * c + s;
  return [A * ((A + 1) + (A - 1) * c + s) / a0, -2 * A * ((A - 1) + (A + 1) * c) / a0, A * ((A + 1) + (A - 1) * c - s) / a0,
    2 * ((A - 1) - (A + 1) * c) / a0, ((A + 1) - (A - 1) * c - s) / a0] as const;
}
function highpass(sr: number, f0: number, q: number) {
  const w = 2 * Math.PI * f0 / sr, c = Math.cos(w), al = Math.sin(w) / (2 * q), a0 = 1 + al;
  return [(1 + c) / 2 / a0, -(1 + c) / a0, (1 + c) / 2 / a0, -2 * c / a0, (1 - al) / a0] as const;
}

export function kWeight(x: Float32Array, sr: number): Float32Array {
  return biquad(biquad(x, ...shelf(sr, 1681.97, 4, 0.7072)), ...highpass(sr, 38.135, 0.5003));
}

/** The loudest 400 ms (momentary loudness, LUFS) after `skip` seconds, and the peak (dBFS). */
export function loudness(x: Float32Array, sr: number, skip = 0.1) {
  const k = kWeight(x, sr);
  const win = Math.round(0.4 * sr), hop = Math.round(0.1 * sr);
  let maxMs = 0, peak = 0;
  for (let i = Math.round(skip * sr); i < x.length; i++) peak = Math.max(peak, Math.abs(x[i]));
  for (let s = Math.round(skip * sr); s + win <= k.length; s += hop) {
    let sum = 0;
    for (let i = s; i < s + win; i++) sum += k[i] * k[i];
    maxMs = Math.max(maxMs, sum / win);
  }
  const db = (v: number) => (v > 0 ? 10 * Math.log10(v) : -Infinity);
  return { momentary: -0.691 + db(maxMs), peak: 20 * Math.log10(Math.max(peak, 1e-9)) };
}
