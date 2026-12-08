// Render an example offline, with the engine's clock driven in step with the audio (see
// examples.test.ts for why). Shared by the example and loudness tests.

import { vi } from 'vitest';
import '../../../../web/src/objects';
import { Engine } from '../../../../web/src/engine/engine';
import { parseMaxPat } from '../../../../web/src/parser/maxpat';
import { preloadWorklets } from '../../../../web/src/runtime/worklet';
import { loadClip, playTrack } from '../../../src/player';

// The real timer, kept before vi.useFakeTimers replaces it: playlist~ fetches and decodes
// its samples asynchronously, in real time, which an offline render would race past.
const realSetTimeout = globalThis.setTimeout.bind(globalThis);
const SAMPLE_WAIT_MS = 1500;

export const SR = 44100;
export const SECONDS = 2.5;
const STEP = 0.01; // seconds of audio per clock step

/** The left channel of `seconds` of the patch. `out`, if given, is put between the engine and
 *  the speakers (as the page's output chain is), and the render is what comes out of it. */
export async function render(patch: unknown, waitForSamples = false,
  out?: (ctx: OfflineAudioContext) => Promise<AudioNode>, seconds = SECONDS): Promise<Float32Array> {
  const ctx = new OfflineAudioContext(2, Math.round(SR * seconds), SR);
  if (out) {
    const input = await out(ctx);
    Object.defineProperty(ctx, 'destination', { get: () => input });
  }
  const engine = new Engine(ctx);
  await preloadWorklets(ctx);
  engine.build(parseMaxPat(patch));
  // An audio effect (plugin~) hears a clip played into it, as on the page.
  const boxes = (patch as { patcher: { boxes: { box: { text?: string } }[] } }).patcher.boxes;
  if (boxes.some(({ box }) => (box.text ?? '').split(' ')[0] === 'plugin~')) playTrack(ctx, await loadClip(ctx));
  await engine.start(); // arms the scheduler: timed objects fire on the (fake) clock
  for (let t = STEP; t < seconds; t += STEP) {
    const at = Math.round(t * SR / 128) * 128 / SR; // suspend on a render-quantum boundary
    const first = t === STEP;
    ctx.suspend(at).then(async () => {
      // Before the first beat, give sample files real time to arrive and decode.
      if (first && waitForSamples) await new Promise((r) => realSetTimeout(r, SAMPLE_WAIT_MS));
      vi.advanceTimersByTime(STEP * 1000);
      void ctx.resume();
    });
  }
  try {
    const buffer = await ctx.startRendering();
    return buffer.getChannelData(0).slice();
  } finally {
    await engine.stop();
    engine.clear();
  }
}

// Random examples (random, drunk, urn, decide…) draw from Math.random. A fixed sequence
// makes every run render the same patch the same way, so a test can't pass or fail by luck.
export function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
