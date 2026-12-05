// The live picture of the sound: waveform (oscilloscope) over a faint spectrum.

import { analyser } from './player';

const time = new Float32Array(2048);
const freq = new Uint8Array(1024);

export function mountScope(canvas: HTMLCanvasElement, color: () => string, active: () => boolean): () => void {
  const g = canvas.getContext('2d')!;
  let frame = 0;
  let stopped = false;

  const draw = () => {
    if (stopped) return;
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, w, h);

    const a = analyser();
    if (a && active()) {
      // In the page's own look: no backdrop; a faint spectrum in the category's colour, and
      // the wave as a thin ink line over it.
      a.getByteFrequencyData(freq);
      const bars = 64;
      g.fillStyle = color();
      g.globalAlpha = 0.28;
      for (let i = 0; i < bars; i++) {
        const bin = Math.floor(Math.pow(i / bars, 2) * (freq.length - 1));
        const v = freq[bin] / 255;
        g.fillRect((i / bars) * w, h - v * h, w / bars - 1, v * h);
      }
      g.globalAlpha = 1;
      // waveform, started at an upward zero crossing so it stands still
      a.getFloatTimeDomainData(time);
      let start = 0;
      for (let i = 1; i < time.length / 2; i++) {
        if (time[i - 1] < 0 && time[i] >= 0) { start = i; break; }
      }
      const n = Math.min(1024, time.length - start);
      // Scale quiet sounds up so their shape is visible; the spectrum shows true level.
      let peak = 0;
      for (let i = 0; i < n; i++) peak = Math.max(peak, Math.abs(time[start + i]));
      const gain = 0.85 / Math.max(peak, 0.05);
      g.strokeStyle = '#141414';
      g.lineWidth = 1.5;
      g.lineJoin = 'round';
      g.beginPath();
      for (let i = 0; i < n; i++) {
        const x = (i / (n - 1)) * w;
        const y = h / 2 - time[start + i] * gain * (h / 2);
        i ? g.lineTo(x, y) : g.moveTo(x, y);
      }
      g.stroke();
    } else {
      // Silent: a flat line, the wave at rest.
      g.strokeStyle = '#cfcbc2';
      g.lineWidth = 1;
      g.beginPath();
      g.moveTo(0, Math.round(h / 2) + 0.5);
      g.lineTo(w, Math.round(h / 2) + 0.5);
      g.stroke();
    }
    frame = requestAnimationFrame(draw);
  };
  frame = requestAnimationFrame(draw);
  return () => {
    stopped = true;
    cancelAnimationFrame(frame);
  };
}
