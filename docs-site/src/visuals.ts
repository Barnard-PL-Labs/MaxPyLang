// A picture of the sound: full screen behind the code on the getting-started page, and as a
// band behind the reference's header:
//   1. the patcher's dot grid, in a rainbow from left to right. Columns light up from the
//      bottom with the spectrum (low notes in the middle, high at the edges), like a meter
//      built out of the grid;
//   2. the waveform, once across the screen: a thick glowing line whose colour runs
//      through the rainbow and drifts with time, over a soft fill of the same colours.
// Each frame keeps a faint trace of the last, so movement leaves a short trail.

export function mountVisuals(canvas: HTMLCanvasElement, getAnalyser: () => AnalyserNode | null): () => void {
  const ctx = canvas.getContext('2d')!;
  let raf = 0;
  let dpr = 1;
  let wave = new Float32Array(1024);
  let spec = new Uint8Array(512);
  const lit: number[] = []; // smoothed height of each grid column, 0..1

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    // The canvas's own size (a full-screen background, or a band in the reference's header).
    canvas.width = Math.round((canvas.clientWidth || window.innerWidth) * dpr);
    canvas.height = Math.round((canvas.clientHeight || window.innerHeight) * dpr);
    ctx.fillStyle = '#151412';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };
  resize();
  window.addEventListener('resize', resize);

  /** A left-to-right rainbow, shifted by `shift` degrees. */
  const rainbow = (w: number, shift: number, light: number, alpha: number) => {
    const g = ctx.createLinearGradient(0, 0, w, 0);
    for (let i = 0; i <= 6; i++) g.addColorStop(i / 6, `hsla(${(shift + i * 60) % 360}, 95%, ${light}%, ${alpha})`);
    return g;
  };

  const frame = (now: number) => {
    const t = now / 1000;
    const w = canvas.width, h = canvas.height;
    const shift = (t * 30) % 360;

    // A short trail: cover the last frame with the background, most of the way.
    ctx.globalCompositeOperation = 'source-over';
    ctx.shadowBlur = 0;
    ctx.fillStyle = 'rgba(21, 20, 18, 0.45)';
    ctx.fillRect(0, 0, w, h);

    // Read the sound.
    const an = getAnalyser();
    let level = 0;
    if (an) {
      if (wave.length !== an.fftSize) wave = new Float32Array(an.fftSize);
      if (spec.length !== an.frequencyBinCount) spec = new Uint8Array(an.frequencyBinCount);
      an.getFloatTimeDomainData(wave);
      an.getByteFrequencyData(spec);
      let sum = 0;
      for (const v of wave) sum += v * v;
      level = Math.sqrt(sum / wave.length);
    }
    const live = level > 0.002;
    let top = 90; // the loudest band this frame (byte scale), at least 90 so near-silence stays dark
    if (live) for (const v of spec) if (v > top) top = v;

    // 1. The grid, a rainbow lit by the spectrum.
    const step = 24 * dpr;
    const cols = Math.ceil(w / step), rows = Math.ceil(h / step);
    for (let c = 0; c < cols; c++) {
      let target = 0;
      if (live) {
        // Mirrored from the centre: low notes in the middle, high ones at both edges, so
        // the half beside the code window shows the whole spectrum.
        const d = Math.abs((c + 0.5) / cols - 0.5) * 2;
        const bin = Math.floor(Math.pow(d, 2) * spec.length * 0.6);
        target = Math.pow(spec[bin] / top, 1.5); // relative to the loudest band, so quiet sketches fill the grid too
      }
      lit[c] = Math.max(target, (lit[c] ?? 0) * 0.93);
      const high = Math.round(Math.min(1, lit[c]) * rows * 0.8);
      const hue = (shift + (c / cols) * 360) % 360;
      const x = (c + 0.5) * step;
      for (let r = 0; r < rows; r++) {
        const y = h - (r + 0.5) * step;
        if (r < high) {
          const k = r / Math.max(1, high); // 0 at the bottom, 1 at the top of the column
          ctx.fillStyle = `hsla(${(hue + k * 40) % 360}, 100%, ${55 + k * 15}%, ${0.95 - 0.55 * k})`;
          const s = (3.2 - k * 1.2) * dpr;
          ctx.fillRect(x - s, y - s, 2 * s, 2 * s);
        } else {
          ctx.fillStyle = `hsla(${hue}, 80%, 65%, 0.13)`;
          ctx.fillRect(x - 0.9 * dpr, y - 0.9 * dpr, 1.8 * dpr, 1.8 * dpr);
        }
      }
    }

    // 2. The waveform, once across the screen.
    const gain = live ? Math.min(5, 0.32 / Math.max(level, 0.02)) : 0;
    let start = 0; // an upward zero crossing, so the wave stands still rather than jitters
    if (live) for (let i = 1; i < wave.length / 2; i++) if (wave[i - 1] < 0 && wave[i] >= 0) { start = i; break; }
    const span = Math.min(1024, wave.length - start - 1);
    const y0 = h * 0.5, amp = h * 0.28;
    const n = 300;
    const ys: number[] = [];
    for (let i = 0; i <= n; i++) {
      const f = i / n;
      const s = live
        ? wave[start + Math.floor(f * span)] * gain
        : 0.12 * Math.sin(f * Math.PI * 4 + t * 1.5) * Math.sin(t * 0.7); // breathing while silent
      ys.push(y0 - s * amp * Math.sin(Math.PI * f)); // tapered at the edges
    }
    const path = () => {
      ctx.beginPath();
      for (let i = 0; i <= n; i++) {
        const x = (i / n) * w;
        if (i === 0) ctx.moveTo(x, ys[i]); else ctx.lineTo(x, ys[i]);
      }
    };
    // Soft fill between the wave and its centre line.
    path();
    ctx.lineTo(w, y0);
    ctx.lineTo(0, y0);
    ctx.closePath();
    ctx.fillStyle = rainbow(w, shift, 55, live ? 0.22 : 0.08);
    ctx.fill();
    // The line itself, glowing.
    path();
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.strokeStyle = rainbow(w, shift, 62, 1);
    ctx.shadowColor = `hsla(${(shift + 180) % 360}, 100%, 60%, ${live ? 0.9 : 0.4})`;
    ctx.shadowBlur = (live ? 24 : 10) * dpr;
    ctx.lineWidth = (live ? 5 : 3) * dpr;
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.lineWidth = 1.2 * dpr;
    ctx.stroke();

    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('resize', resize);
  };
}
