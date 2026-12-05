// A full-screen picture of the sound, behind the code on the getting-started page.
//
// A calm field of broad, soft shapes in three deep colours over near-black, drifting slowly
// into each other. The colours come from the patch playing (palette.ts: its objects'
// categories, deepened), and drift over when another patch runs. Dark, so the white intro sheet
// and the code stand out; easy on the eyes: no fine repeating pattern, no full rainbow, no
// flashing. The sound makes it
// breathe rather than flash:
//   - loudness, measured against the loudest moment lately (so quiet sketches move it too)
//     and smoothed over about a second, deepens the colour and stirs the shapes;
//   - each note adds a little to a slow swell, and turns the colours a little round the
//     narrow range, so a melody slowly shifts the whole picture.
// With "reduce motion" set in the system, it moves very slowly and ignores the sound.
// The field is computed at a fraction of the screen's resolution and scaled up smoothly.

const SCALE = 6; // screen pixels per field pixel

type RGB = [number, number, number];
// The three colours the field moves between, and where they are heading: setPalette()
// changes the target, and each frame moves a little toward it, so a new patch's colours
// drift in over a few seconds.
const palette: RGB[] = [[0.25, 0.23, 0.42], [0.4, 0.23, 0.34], [0.15, 0.32, 0.36]];
let wanted: RGB[] = palette.map((c) => [...c] as RGB);

/** Ask the background to drift toward these three colours (RGB, 0..1). */
export function setPalette(colours: RGB[]): void {
  wanted = colours.slice(0, 3).map((c) => [...c] as RGB);
}

export function mountVisuals(canvas: HTMLCanvasElement, getAnalyser: () => AnalyserNode | null): () => void {
  const ctx = canvas.getContext('2d')!;
  const field = document.createElement('canvas');
  const fctx = field.getContext('2d')!;
  let img: ImageData;
  let ux = new Float32Array(0), vy = new Float32Array(0);
  let raf = 0;
  let wave = new Float32Array(1024);
  const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

  let level = 0;      // loudness, relative to the loudest moment lately, smoothed (0..1)
  let loudest = 0.02; // that loudest moment (rms), decaying slowly
  let recent = 0;     // a short average of the rms, to hear each note start
  let swell = 0;      // grows a little with each note, fades over a few seconds
  let tint = 0, tintTarget = 0; // where in the range the colours sit

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round((canvas.clientWidth || window.innerWidth) * dpr);
    canvas.height = Math.round((canvas.clientHeight || window.innerHeight) * dpr);
    field.width = Math.max(1, Math.round(canvas.width / dpr / SCALE));
    field.height = Math.max(1, Math.round(canvas.height / dpr / SCALE));
    img = fctx.createImageData(field.width, field.height);
    const n = field.width * field.height;
    ux = new Float32Array(n); vy = new Float32Array(n);
    const half = field.height / 2;
    for (let y = 0; y < field.height; y++) {
      for (let x = 0; x < field.width; x++) {
        const i = y * field.width + x;
        ux[i] = (x - field.width / 2) / half;
        vy[i] = (y - half) / half;
      }
    }
  };
  resize();
  window.addEventListener('resize', resize);

  // The near-black the colours fade toward (RGB, 0..1).
  const PAPER = [0.09, 0.09, 0.12];

  const frame = (now: number) => {
    const t = (now / 1000) * (still ? 0.25 : 1);

    // Read the sound.
    const an = still ? null : getAnalyser();
    let target = 0;
    if (an) {
      if (wave.length !== an.fftSize) wave = new Float32Array(an.fftSize);
      an.getFloatTimeDomainData(wave);
      let sum = 0;
      for (const v of wave) sum += v * v;
      const rms = Math.sqrt(sum / wave.length);
      loudest = Math.max(rms, loudest * 0.999, 0.02);
      target = Math.min(1, rms / loudest);
      if (rms > 0.01 && rms > recent * 1.35) {
        swell = Math.min(1, swell + 0.15);
        tintTarget += 0.04;
      }
      recent += (rms - recent) * 0.08;
    }
    level += (target - level) * 0.04; // about a second to follow: a breath, not a flash
    swell *= 0.993;
    tint += (tintTarget - tint) * 0.01;

    for (let c = 0; c < 3; c++) for (let ch = 0; ch < 3; ch++) palette[c][ch] += (wanted[c][ch] - palette[c][ch]) * 0.015;
    const [C0, C1, C2] = palette;

    // The field: two slow waves folding into each other, stirred a little by the sound.
    const d = img.data;
    const stir = 0.6 + 0.8 * level;
    const strength = Math.min(1, 0.55 + 0.35 * level + 0.25 * swell); // from near-black toward the colours
    for (let i = 0, p = 0; i < ux.length; i++, p += 4) {
      const u = ux[i], v = vy[i];
      const a = Math.sin(u * 1.1 + t * 0.12 + Math.sin(v * 0.9 - t * 0.09) * stir);
      const b = Math.sin(v * 1.3 - t * 0.1 + Math.sin(u * 0.7 + t * 0.07) * stir);
      // Position in the palette: a smooth cycle through its three colours.
      const s = ((((a + b) * 0.25 + tint) % 1) + 1) % 1;
      const seg = s * 3, k = Math.floor(seg), f = seg - k;
      const c0 = k === 0 ? C0 : k === 1 ? C1 : C2;
      const c1 = k === 0 ? C1 : k === 1 ? C2 : C0;
      const e = f * f * (3 - 2 * f); // eased, so the colours blend without edges
      for (let ch = 0; ch < 3; ch++) {
        const col = c0[ch] + (c1[ch] - c0[ch]) * e;
        d[p + ch] = 255 * (PAPER[ch] + (col - PAPER[ch]) * strength);
      }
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
