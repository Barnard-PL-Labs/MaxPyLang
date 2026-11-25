// A full-screen picture of the sound, behind the code on the getting-started page (in the
// spirit of Hydra, where the code's output fills the screen).
//
// Each frame:
//   1. video feedback: the last frame is drawn again, slightly zoomed and turned, and a
//      little darker, so everything leaves trails;
//   2. the waveform, bent into a ring and mirrored round the centre like a kaleidoscope,
//      in colours that drift with time and with the pitch of the sound;
//   3. the spectrum as rays from the centre, longer where there is more energy.
// With nothing playing (no analyser, or silence), a slow ring keeps the screen alive.

export function mountVisuals(canvas: HTMLCanvasElement, getAnalyser: () => AnalyserNode | null): () => void {
  const ctx = canvas.getContext('2d')!;
  const back = document.createElement('canvas'); // the previous frame, for feedback
  const bctx = back.getContext('2d')!;
  let raf = 0;
  let wave = new Float32Array(1024);
  let spec = new Uint8Array(512);

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = back.width = Math.round(window.innerWidth * dpr);
    canvas.height = back.height = Math.round(window.innerHeight * dpr);
  };
  resize();
  window.addEventListener('resize', resize);

  const frame = (now: number) => {
    const t = now / 1000;
    const w = canvas.width, h = canvas.height, cx = w / 2, cy = h / 2;
    const r0 = Math.min(w, h) * 0.22;

    // 1. Feedback: last frame, zoomed 2%, turned a little, faded.
    bctx.globalCompositeOperation = 'copy';
    bctx.drawImage(canvas, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.fillRect(0, 0, w, h);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(0.006);
    ctx.scale(1.012, 1.012);
    ctx.globalAlpha = 0.82;
    ctx.drawImage(back, -cx, -cy);
    ctx.restore();

    // Read the sound.
    const an = getAnalyser();
    let level = 0;
    let bright = 0; // where the energy sits in the spectrum, 0..1
    if (an) {
      if (wave.length !== an.fftSize) wave = new Float32Array(an.fftSize);
      if (spec.length !== an.frequencyBinCount) spec = new Uint8Array(an.frequencyBinCount);
      an.getFloatTimeDomainData(wave);
      an.getByteFrequencyData(spec);
      let sum = 0;
      for (const v of wave) sum += v * v;
      level = Math.sqrt(sum / wave.length);
      let num = 0, den = 0;
      for (let i = 0; i < spec.length; i++) { num += i * spec[i]; den += spec[i]; }
      bright = den > 0 ? num / den / spec.length : 0;
    }
    const live = level > 0.002;
    const gain = live ? Math.min(6, 0.35 / Math.max(level, 0.02)) : 0;
    const hue = (t * 25 + bright * 600) % 360;

    ctx.globalCompositeOperation = 'lighter';
    ctx.lineJoin = 'round';

    // 2. The waveform as a ring, mirrored eight ways.
    const arms = 8;
    for (let k = 0; k < arms; k++) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate((k * Math.PI * 2) / arms + t * 0.05);
      if (k % 2) ctx.scale(1, -1);
      ctx.beginPath();
      const n = 160;
      for (let i = 0; i <= n; i++) {
        const a = (i / n) * (Math.PI / arms) * 2;
        const s = live ? wave[Math.floor((i / n) * (wave.length - 1))] * gain : Math.sin(a * 6 + t) * 0.15;
        const r = r0 * (1 + s * 0.9);
        const x = Math.cos(a) * r, y = Math.sin(a) * r;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `hsla(${(hue + k * 12) % 360}, 100%, ${live ? 55 : 45}%, ${live ? 0.55 : 0.35})`;
      ctx.lineWidth = Math.max(1.5, w / 700);
      ctx.stroke();
      ctx.restore();
    }

    // 3. The spectrum as rays from the centre (not added: added light saturates to white).
    ctx.globalCompositeOperation = 'source-over';
    if (live) {
      const rays = 96;
      for (let i = 0; i < rays; i++) {
        const bin = Math.floor(Math.pow(i / rays, 2) * spec.length * 0.5);
        const e = spec[bin] / 255;
        if (e < 0.05) continue;
        const a = (i / rays) * Math.PI * 2 - t * 0.1;
        const len = r0 * 0.4 + e * Math.min(w, h) * 0.45;
        ctx.strokeStyle = `hsla(${(hue + 180 + i * 2) % 360}, 100%, 50%, ${e * 0.35})`;
        ctx.lineWidth = Math.max(1, w / 900);
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * r0 * 0.3, cy + Math.sin(a) * r0 * 0.3);
        ctx.lineTo(cx + Math.cos(a) * len, cy + Math.sin(a) * len);
        ctx.stroke();
      }
    }
    ctx.globalCompositeOperation = 'source-over';
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('resize', resize);
  };
}
