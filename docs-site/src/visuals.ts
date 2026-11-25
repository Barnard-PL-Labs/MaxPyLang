// A full-screen picture of the sound, behind the code on the getting-started page, drawn
// from the parts of a Max patch:
//   1. the patcher's dot grid. Columns of dots light up from the bottom with the spectrum
//      (low notes on the left), like a meter built out of the grid;
//   2. patch cords strung across the screen. They hang slack when it is quiet, and carry
//      the waveform when there is sound: amber like Max's signal cords, one of them striped.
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
    canvas.width = Math.round(window.innerWidth * dpr);
    canvas.height = Math.round(window.innerHeight * dpr);
    ctx.fillStyle = '#151412';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };
  resize();
  window.addEventListener('resize', resize);

  const CORDS = [
    { y: 0.38, hue: 40, offset: 0, striped: false, width: 3 },
    { y: 0.56, hue: 32, offset: 256, striped: true, width: 4 },
    { y: 0.72, hue: 215, offset: 512, striped: false, width: 2 },
  ];

  const frame = (now: number) => {
    const t = now / 1000;
    const w = canvas.width, h = canvas.height;

    // A short trail: cover the last frame with the background, most of the way.
    ctx.globalCompositeOperation = 'source-over';
    ctx.shadowBlur = 0;
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(21, 20, 18, 0.55)';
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

    // 1. The grid, lit by the spectrum.
    const step = 24 * dpr;
    const cols = Math.ceil(w / step), rows = Math.ceil(h / step);
    for (let c = 0; c < cols; c++) {
      let target = 0;
      if (live) {
        const bin = Math.floor(Math.pow(c / cols, 2.2) * spec.length * 0.7);
        target = spec[bin] / 255;
      }
      lit[c] = Math.max(target, (lit[c] ?? 0) * 0.92);
      const high = Math.round(lit[c] * rows * 0.7);
      const x = (c + 0.5) * step;
      for (let r = 0; r < rows; r++) {
        const y = h - (r + 0.5) * step;
        const on = r < high;
        if (on) {
          const k = r / Math.max(1, high);
          ctx.fillStyle = `hsla(${215 + k * 50}, 80%, ${55 + k * 15}%, ${0.35 + 0.5 * (1 - k)})`;
          ctx.fillRect(x - 2 * dpr, y - 2 * dpr, 4 * dpr, 4 * dpr);
        } else {
          ctx.fillStyle = 'rgba(220, 214, 200, 0.10)';
          ctx.fillRect(x - 0.75 * dpr, y - 0.75 * dpr, 1.5 * dpr, 1.5 * dpr);
        }
      }
    }

    // 2. The cords.
    const gain = live ? Math.min(5, 0.3 / Math.max(level, 0.02)) : 0;
    // Start the waveform at an upward zero crossing, so it stands still rather than jitters.
    let start = 0;
    if (live) for (let i = 1; i < wave.length / 2; i++) if (wave[i - 1] < 0 && wave[i] >= 0) { start = i; break; }
    const n = 220;
    for (const cord of CORDS) {
      const y0 = h * cord.y;
      const sag = h * (live ? 0.03 : 0.06) * (1 + 0.15 * Math.sin(t * 0.6 + cord.y * 9));
      ctx.beginPath();
      for (let i = 0; i <= n; i++) {
        const f = i / n;
        const x = -20 * dpr + f * (w + 40 * dpr);
        const hang = Math.sin(Math.PI * f) * sag;
        const s = live ? wave[Math.min(wave.length - 1, start + cord.offset + Math.floor(f * Math.min(768, wave.length - cord.offset - start - 1)))] * gain : 0;
        const y = y0 + hang + s * h * 0.12 * Math.sin(Math.PI * f);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      const light = live ? 60 : 42;
      ctx.lineWidth = cord.width * dpr;
      ctx.lineCap = 'round';
      ctx.shadowColor = `hsla(${cord.hue}, 95%, 55%, ${live ? 0.8 : 0.3})`;
      ctx.shadowBlur = (live ? 18 : 6) * dpr;
      ctx.strokeStyle = `hsl(${cord.hue}, 90%, ${light}%)`;
      ctx.setLineDash([]);
      ctx.stroke();
      if (cord.striped) {
        // Max draws signal cords striped: dark dashes over the colour.
        ctx.shadowBlur = 0;
        ctx.strokeStyle = 'rgba(21, 20, 18, 0.85)';
        ctx.lineWidth = cord.width * dpr * 0.5;
        ctx.setLineDash([6 * dpr, 6 * dpr]);
        ctx.lineDashOffset = -t * 30 * dpr;
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }
    ctx.shadowBlur = 0;
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('resize', resize);
  };
}
