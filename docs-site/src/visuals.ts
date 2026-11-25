// A full-screen picture of the sound, behind the code on the getting-started page.
//
// Soft, muted pastel colour flowing across the whole screen: two slow waves that drift and
// fold into each other, and rings from the centre. The sound drives it note by note:
//   - each note sends a bloom of deeper colour out from the centre across the screen,
//     and turns the colours a little round the wheel (further for higher notes);
//   - loudness, measured against the loudest moment lately (so quiet sketches react as
//     much as loud ones), strengthens the rings and the colour;
//   - the waveform, read round the circle, ripples the rings; their spacing follows pitch.
// With nothing playing it keeps drifting slowly.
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
  let level = 0;      // loudness, relative to the loudest moment lately (0..1)
  let loudest = 0.02;  // that loudest moment (rms), decaying slowly
  let slow = 0;        // a slow average of the rms, to hear each note start
  let bloom = 0;       // 1 just after a note starts, fading to 0
  let hueShift = 0, hueTarget = 0; // each note turns the colours a little round the wheel
  let pitchy = 0.3;    // where the sound sits in the spectrum, 0..1 (smoothed)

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
    if (an) {
      if (wave.length !== an.fftSize) wave = new Float32Array(an.fftSize);
      if (spec.length !== an.frequencyBinCount) spec = new Uint8Array(an.frequencyBinCount);
      an.getFloatTimeDomainData(wave);
      an.getByteFrequencyData(spec);
      let sum = 0;
      for (const v of wave) sum += v * v;
      const rms = Math.sqrt(sum / wave.length);
      loudest = Math.max(rms, loudest * 0.998, 0.02);
      const target = Math.min(1, rms / loudest);
      level += (target - level) * (target > level ? 0.6 : 0.25);
      // A note starts when the sound jumps above its recent average.
      if (rms > 0.01 && rms > slow * 1.35 && bloom < 0.6) {
        bloom = 1;
        // Where the energy sits in the spectrum: its centroid, as a fraction of the lower bins.
        let num = 0, den = 0;
        for (let b = 0; b < spec.length / 4; b++) { num += b * spec[b]; den += spec[b]; }
        const centroid = den > 0 ? num / den / (spec.length / 4) : 0.3;
        pitchy += (Math.min(1, centroid * 3) - pitchy) * 0.5;
        hueTarget += 0.06 + pitchy * 0.12;
      }
      slow += (rms - slow) * 0.08;
      const gain = Math.min(8, 0.5 / Math.max(rms, 0.01));
      for (let k = 0; k < ring.length; k++) {
        const s = wave[Math.floor((k / ring.length) * Math.min(512, wave.length - 1))] * gain;
        ring[k] += (s - ring[k]) * 0.35;
      }
      // Soften it round the circle (wrapping), so neighbouring angles bend together.
      const m = ring.length;
      for (let pass = 0; pass < 2; pass++) for (let k = 0; k < m; k++) ring[k] = (ring[(k + m - 1) % m] + 2 * ring[k] + ring[(k + 1) % m]) / 4;
    } else {
      level *= 0.9;
      for (let k = 0; k < ring.length; k++) ring[k] *= 0.9;
    }
    bloom *= 0.94;
    hueShift += (hueTarget - hueShift) * 0.08;

    // The field.
    const d = img.data;
    const rings = 4 + pitchy * 10;
    const depth = 0.11 + 0.07 * level; // how far the colour swings from its soft middle
    const front = (1 - bloom) * 2.2;   // the bloom's edge, moving out from the centre
    const n = ring.length;
    for (let i = 0, p = 0; i < radius.length; i++, p += 4) {
      const r = radius[i], u = ux[i], v = vy[i];
      // The waveform round the circle, wrapping smoothly at the start.
      const k = (angle[i] / (2 * Math.PI)) * n, k0 = Math.floor(k) % n, k1 = (k0 + 1) % n;
      const bend = ring[k0] + (ring[k1] - ring[k0]) * (k - Math.floor(k));
      const f =
        Math.sin(u * 1.6 + t * 0.35 + Math.sin(v * 1.3 - t * 0.25) * 1.5) +
        Math.sin(v * 1.9 - t * 0.3 + Math.sin(u * 1.1 + t * 0.2) * 1.5) +
        (0.35 + 0.6 * level) * Math.sin(r * rings - t * 1.1 + bend * 2 * level);
      // The bloom: deeper colour on a band moving outward, and inside it.
      const edge = Math.max(0, 1 - Math.abs(r - front) * 2.5);
      const glow = bloom * (0.5 * edge + 0.25 * (r < front ? 1 : 0));
      const amt = depth + glow * 0.16;
      // A muted pastel rainbow on a warm light grey, turning a little with each note.
      const s = f * 0.18 + t * 0.02 + hueShift;
      const shade = 0.72 + 0.025 * f;
      d[p] = 255 * (shade + amt * Math.cos(6.283 * s));
      d[p + 1] = 255 * (shade - 0.005 + amt * Math.cos(6.283 * (s + 0.33)));
      d[p + 2] = 255 * (shade - 0.01 + amt * Math.cos(6.283 * (s + 0.67)));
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
