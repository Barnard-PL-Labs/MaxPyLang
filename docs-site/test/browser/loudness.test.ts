// No example may blast. Each is rendered through the page's own output chain (ear guard,
// leveler, limiter; volume at full) and its loudness measured the way loudness meters do
// (helpers/loudness.ts). Raw, the examples span about 30 dB; leveled, they must sit in a
// narrow band under a ceiling, from the first moment as well as once settled.

import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import examples from '../../src/generated/examples.json';
import { outputChain } from '../../src/player';
import { TARGET } from '../../src/leveler';
import { render, seeded, SR } from './helpers/render';
import { loudness } from './helpers/loudness';

beforeEach(() => { vi.spyOn(Math, 'random').mockImplementation(seeded(1)); });
afterEach(() => { vi.useRealTimers(); vi.restoreAllMocks(); });

// What a listener may hear at most, with the volume all the way up.
const CEILING = TARGET + 3; // LUFS, loudest 400 ms
const ONSET_PEAK = -12; // dBFS, in the first 100 ms (before the leveler has settled)

const rows: [string, number, number, number][] = [];
describe('every example plays at a safe, even loudness', () => {
  for (const ex of examples as { object: string; index: number; objects: string[]; patch: unknown }[]) {
    if (ex.objects.includes('jit.grab')) continue; // needs a camera
    it(`${ex.object}/${ex.index}`, async () => {
      vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval', 'setTimeout', 'clearTimeout', 'Date'] });
      const x = await render(ex.patch, ex.objects.includes('playlist~') || ex.objects.includes('buffer~'),
        async (ctx) => (await outputChain(ctx, ctx.destination)).input);
      const settled = loudness(x, SR, 0.1);
      let onset = 0;
      for (let i = 0; i < Math.round(0.1 * SR); i++) onset = Math.max(onset, Math.abs(x[i]));
      const onsetDb = 20 * Math.log10(Math.max(onset, 1e-9));
      rows.push([`${ex.object}/${ex.index}`, settled.momentary, settled.peak, onsetDb]);
      expect(settled.momentary, `loudest 400 ms, LUFS`).toBeLessThanOrEqual(CEILING);
      expect(onsetDb, 'peak in the first 100 ms, dBFS').toBeLessThanOrEqual(ONSET_PEAK);
      expect(settled.peak, 'peak, dBFS').toBeLessThanOrEqual(-6);
    });
  }
  afterAll(() => {
    if (!import.meta.env.VITE_LOUDNESS_REPORT) return;
    console.log(rows.map((r) => `LOUD ${r[0]} ${r.slice(1).map((v) => (v as number).toFixed(1)).join(' ')}`).join('\n'));
  });
});
