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
      g.fillStyle = '#141414';
      g.beginPath();
      g.roundRect(0, 0, w, h, 3);
      g.fill();
      // spectrum: low frequencies on the left, on a log-ish scale
      a.getByteFrequencyData(freq);
      const shift = (performance.now() / 1000 * 30) % 360;
      const bars = 96;
      for (let i = 0; i < bars; i++) {
        const bin = Math.floor(Math.pow(i / bars, 2) * (freq.length - 1));
        const v = freq[bin] / 255;
        const x = (i / bars) * w;
        g.fillStyle = `hsla(${(shift + (i / bars) * 360) % 360}, 95%, 58%, ${0.25 + 0.45 * v})`;
        g.fillRect(x, h - v * h, w / bars - 1, v * h);
      }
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
      const gain = 0.9 / Math.max(peak, 0.05);
      // The wave in a rainbow that drifts with time, glowing.
      const grad = g.createLinearGradient(0, 0, w, 0);
      for (let i = 0; i <= 6; i++) grad.addColorStop(i / 6, `hsl(${(shift + i * 60) % 360}, 95%, 62%)`);
      g.strokeStyle = grad;
      g.shadowColor = color();
      g.shadowBlur = 8;
      g.lineWidth = 2.5;
      g.beginPath();
      for (let i = 0; i < n; i++) {
        const x = (i / (n - 1)) * w;
        const y = h / 2 - time[start + i] * gain * (h / 2);
        i ? g.lineTo(x, y) : g.moveTo(x, y);
      }
      g.stroke();
      g.shadowBlur = 0;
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
