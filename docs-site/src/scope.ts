// The live picture of the sound: its waveform, as a thin line around a faint centre line.

import { analyser } from './player';

const time = new Float32Array(2048);

export function mountScope(canvas: HTMLCanvasElement, _color: () => string, active: () => boolean): () => void {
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
    // A faint centre line, playing or not: the wave swings around it.
    const mid = Math.round(h / 2) + 0.5;
    g.strokeStyle = '#d8d4cb';
    g.lineWidth = 1;
    g.beginPath(); g.moveTo(0, mid); g.lineTo(w, mid); g.stroke();

    if (a && active()) {
      // waveform, started at an upward zero crossing so it stands still
      a.getFloatTimeDomainData(time);
      let start = 0;
      for (let i = 1; i < time.length / 2; i++) {
        if (time[i - 1] < 0 && time[i] >= 0) { start = i; break; }
      }
      const n = Math.min(1024, time.length - start);
      // Scale quiet sounds up so their shape is visible (the volume slider shows the level).
      let peak = 0;
      for (let i = 0; i < n; i++) peak = Math.max(peak, Math.abs(time[start + i]));
      // Room above and below, so a flattened wave (overdrive~, clip~) doesn't run along the edges.
      const gain = 0.7 / Math.max(peak, 0.05);
      // The selected object's box colour (style.css sets it as the canvas's `color`).
      g.strokeStyle = getComputedStyle(canvas).color;
      g.lineWidth = 2;
      g.lineJoin = 'round';
      g.beginPath();
      for (let i = 0; i < n; i++) {
        const x = (i / (n - 1)) * w;
        const y = h / 2 - time[start + i] * gain * (h / 2);
        i ? g.lineTo(x, y) : g.moveTo(x, y);
      }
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
