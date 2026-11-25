// The getting-started page's sketches (content/sketches/*.py) play as their comments say.
import { describe, expect, it } from 'vitest';
import sketches from '../../src/generated/sketches.json';
import { firsts, peak, pitch, rms, runPatch } from './helpers/measure';

describe('getting-started sketches', () => {
  it('start: "A note every 180 ms, picked at random from a stack of fourths", plucked, filtered, echoed', async () => {
    const start = (sketches as unknown as { name: string; patch: never }[]).find((s) => s.name === 'start')!;
    const r = await runPatch(start, { seconds: 2.5, listen: [{ box: 'metro' }, { box: '+' }] }, 'start');
    // A beat every 180 ms.
    const beats = r.heard.metro.map((h) => h.t);
    expect(beats.length).toBeGreaterThanOrEqual(13);
    beats.slice(1).forEach((t, i) => expect(t - beats[i]).toBeCloseTo(0.18, 2));
    // Notes 45 + 5k, k = 0..5: a stack of fourths from A2.
    const notes = firsts(r.heard['+']) as number[];
    expect(notes.every((n) => [45, 50, 55, 60, 65, 70].includes(n))).toBe(true);
    expect(new Set(notes).size).toBeGreaterThan(2);
    // It sounds, never clips, and the plucks make the level rise and fall.
    expect(rms(r.left, 0.2, 2.4)).toBeGreaterThan(0.005);
    expect(peak(r.left)).toBeLessThanOrEqual(1);
    const levels = Array.from({ length: 20 }, (_, i) => rms(r.left, 0.3 + i * 0.1, 0.35 + i * 0.1));
    expect(Math.max(...levels) / Math.max(Math.min(...levels), 1e-4)).toBeGreaterThan(1.5);
    expect(pitch(r.left, 0.2, 0.3)).toBeGreaterThan(0);
  });
});
