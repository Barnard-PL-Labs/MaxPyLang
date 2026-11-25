// A full-screen picture of the sound, behind the code on the getting-started page.
//
// Every pixel is coloured from a field of interfering waves, mirrored into four quadrants
// round the centre. The sound shapes it:
//   - the waveform, read round the circle, bends the rings outward and in;
//   - the spectrum sets how fine the rings are (more high energy, more rings) and how far
//     the cross-waves wander;
//   - the loudness sets the brightness, so each note flashes through the whole screen.
// With nothing playing it keeps drifting slowly, dimmer.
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
    // Per-pixel geometry, mirrored into the first quadrant, so each frame only does the waves.
    const n = field.width * field.height;
    radius = new Float32Array(n); angle = new Float32Array(n); ux = new Float32Array(n); vy = new Float32Array(n);
    const half = field.height / 2;
    for (let y = 0; y < field.height; y++) {
      for (let x = 0; x < field.width; x++) {
        const i = y * field.width + x;
        const u = Math.abs((x - field.width / 2) / half), v = Math.abs((y - half) / half);
        ux[i] = u; vy[i] = v;
        radius[i] = Math.hypot(u, v);
        angle[i] = Math.atan2(v, u); // 0..π/2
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
      // Soften it round the circle, so neighbouring angles bend together.
      for (let pass = 0; pass < 2; pass++) for (let k = 1; k < ring.length - 1; k++) ring[k] = (ring[k - 1] + 2 * ring[k] + ring[k + 1]) / 4;
    } else {
      for (let k = 0; k < ring.length; k++) ring[k] *= 0.9;
    }
    level += (target - level) * (target > level ? 0.5 : 0.08);
    lows += (lo - lows) * 0.1;
    highs += (hi - highs) * 0.1;

    // The field.
    const d = img.data;
    const rings = 9 + highs * 40;
    const wander = 3 + lows * 8;
    const bright = 0.32 + 0.68 * level;
    const spin = t * 0.15;
    for (let i = 0, p = 0; i < radius.length; i++, p += 4) {
      const r = radius[i], a = angle[i], u = ux[i], v = vy[i];
      const k = (a / (Math.PI / 2)) * (ring.length - 1), k0 = Math.floor(k), k1 = Math.min(ring.length - 1, k0 + 1);
      const bend = ring[k0] + (ring[k1] - ring[k0]) * (k - k0); // smooth between the samples
      const f =
        Math.sin(r * rings - t * 1.3 + bend * 2.5) +
        Math.sin(u * wander + Math.sin(v * 3 + t * 0.6) * 2) +
        Math.sin(a * 8 + r * 3 - spin);
      // A cosine palette, banded, drifting round the wheel over time.
      const s = f * 0.55 + t * 0.04 + r * 0.25;
      const fade = bright * (1 - Math.min(0.55, r * 0.18)); // a little darker toward the corners
      d[p] = 255 * fade * (0.5 + 0.5 * Math.cos(6.283 * s));
      d[p + 1] = 255 * fade * (0.5 + 0.5 * Math.cos(6.283 * (s + 0.12)));
      d[p + 2] = 255 * fade * (0.5 + 0.5 * Math.cos(6.283 * (s + 0.28)));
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
