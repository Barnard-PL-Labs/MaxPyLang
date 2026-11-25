// A full-screen picture of the sound, behind the code on the getting-started page.
//
// Soft, muted pastel colour flowing across the whole screen: two slow waves that drift and fold
// into each other, and gentle rings from the centre. The sound shapes it:
//   - the waveform, read round the circle, ripples the rings;
//   - the spectrum sets how fine the rings are (more high energy, more rings);
//   - the loudness deepens the colour, so each note blooms across the screen.
// With nothing playing it keeps drifting slowly, paler.
// The field is computed at a quarter of the screen's resolution and scaled up smoothly.

const SCALE = 4; // screen pixels per field pixel

export function mountVisuals(canvas: HTMLCanvasElement, getAnalyser: () => AnalyserNode | null): () => void {
  const ctx = canvas.getContext('2d')!;
  const field = document.createElement('canvas');
  const fctx = field.getContext('2d')!;
  let img: ImageData;
  let radius = new Float32Array(0), angle = new Float32Array(0), ux = new Float32Array(0), vy = new Float32Array(0);
  let raf = 0;
  let wave = new Float32Array(1024);
  let spec = new Uint8Array(512);
  const ring = new Float32Array(64); // the waveform round the circle, smoothed
  let level = 0, lows = 0, highs = 0;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round((canvas.clientWidth || window.innerWidth) * dpr);
    canvas.height = Math.round((canvas.clientHeight || window.innerHeight) * dpr);
    field.width = Math.max(1, Math.round(canvas.width / dpr / SCALE));
    field.height = Math.max(1, Math.round(canvas.height / dpr / SCALE));
    img = fctx.createImageData(field.width, field.height);
    // Per-pixel geometry, so each frame only does the waves.
    const n = field.width * field.height;
    radius = new Float32Array(n); angle = new Float32Array(n); ux = new Float32Array(n); vy = new Float32Array(n);
    const half = field.height / 2;
    for (let y = 0; y < field.height; y++) {
      for (let x = 0; x < field.width; x++) {
        const i = y * field.width + x;
        const u = (x - field.width / 2) / half, v = (y - half) / half;
        ux[i] = u; vy[i] = v;
        radius[i] = Math.hypot(u, v);
        angle[i] = Math.atan2(v, u) + Math.PI; // 0..2π
      }
    }
  };
  resize();
  window.addEventListener('resize', resize);

  const frame = (now: number) => {
    const t = now / 1000;

    // Read the sound.
    const an = getAnalyser();
    let target = 0, lo = 0, hi = 0;
    if (an) {
      if (wave.length !== an.fftSize) wave = new Float32Array(an.fftSize);
      if (spec.length !== an.frequencyBinCount) spec = new Uint8Array(an.frequencyBinCount);
      an.getFloatTimeDomainData(wave);
      an.getByteFrequencyData(spec);
      let sum = 0;
      for (const v of wave) sum += v * v;
      const rms = Math.sqrt(sum / wave.length);
      target = Math.min(1, rms * 5);
      const third = Math.floor(spec.length / 3);
      for (let i = 0; i < third; i++) lo += spec[i];
      for (let i = third; i < spec.length; i++) hi += spec[i];
      lo /= third * 255; hi /= (spec.length - third) * 255;
      const gain = Math.min(6, 0.35 / Math.max(rms, 0.02));
      for (let k = 0; k < ring.length; k++) {
        const s = wave[Math.floor((k / ring.length) * Math.min(512, wave.length - 1))] * gain;
        ring[k] += (s - ring[k]) * 0.35;
      }
      // Soften it round the circle (wrapping), so neighbouring angles bend together.
      const m = ring.length;
      for (let pass = 0; pass < 2; pass++) for (let k = 0; k < m; k++) ring[k] = (ring[(k + m - 1) % m] + 2 * ring[k] + ring[(k + 1) % m]) / 4;
    } else {
      for (let k = 0; k < ring.length; k++) ring[k] *= 0.9;
    }
    level += (target - level) * (target > level ? 0.5 : 0.08);
    lows += (lo - lows) * 0.1;
    highs += (hi - highs) * 0.1;

    // The field.
    const d = img.data;
    const rings = 5 + highs * 18;
    const depth = 0.13 + 0.15 * level; // how far the colour swings from its soft middle
    const n = ring.length;
    for (let i = 0, p = 0; i < radius.length; i++, p += 4) {
      const r = radius[i], u = ux[i], v = vy[i];
      // The waveform round the circle, wrapping smoothly at the start.
      const k = (angle[i] / (2 * Math.PI)) * n, k0 = Math.floor(k) % n, k1 = (k0 + 1) % n;
      const bend = ring[k0] + (ring[k1] - ring[k0]) * (k - Math.floor(k));
      const f =
        Math.sin(u * 1.6 + t * 0.35 + Math.sin(v * 1.3 - t * 0.25) * 1.5) +
        Math.sin(v * 1.9 - t * 0.3 + Math.sin(u * 1.1 + t * 0.2) * 1.5) +
        (0.5 + level) * Math.sin(r * rings - t * 1.1 + bend * 1.2);
      // A muted pastel rainbow on a warm light grey, drifting round the wheel, with light
      // and shade following the waves.
      const s = f * 0.18 + t * 0.03;
      const shade = 0.72 + 0.025 * f;
      d[p] = 255 * (shade + depth * Math.cos(6.283 * s));
      d[p + 1] = 255 * (shade - 0.005 + depth * Math.cos(6.283 * (s + 0.33)));
      d[p + 2] = 255 * (shade - 0.01 + depth * Math.cos(6.283 * (s + 0.67)));
      d[p + 3] = 255;
    }
    fctx.putImageData(img, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(field, 0, 0, canvas.width, canvas.height);

    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('resize', resize);
  };
}
