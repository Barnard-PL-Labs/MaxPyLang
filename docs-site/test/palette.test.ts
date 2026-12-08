// The getting-started background takes its colours from the patch playing (src/palette.ts).
import { describe, expect, it } from 'vitest';
import { paletteFor } from '../src/palette';

const patchOf = (...texts: string[]) => ({ patcher: { boxes: texts.map((text, i) => ({ box: { id: `obj-${i}`, maxclass: 'newobj', text } })) } });

describe('paletteFor', () => {
  it('gives three dark colours', () => {
    for (const c of paletteFor(patchOf('cycle~ 440', 'lores~ 800 0.5', 'ezdac~'))) {
      expect(c).toHaveLength(3);
      expect(Math.max(...c)).toBeLessThan(0.5); // dusk, so the white sheet stands out
    }
  });
  it('differs between patches made of different things', () => {
    const tones = paletteFor(patchOf('cycle~ 440', 'saw~ 220', 'rect~ 110', 'ezdac~'));
    const timing = paletteFor(patchOf('metro 250', 'counter 8', 'select 0', 'random 6', '+ 45'));
    expect(tones[0]).not.toEqual(timing[0]);
  });
  it('ignores where the sound leaves, and falls back to indigo for unknown objects', () => {
    expect(paletteFor(patchOf('ezdac~'))).toEqual(paletteFor(patchOf('not-an-object')));
    expect(paletteFor({})).toHaveLength(3);
  });
});
