// Export (src/export): the .amxd the page writes, and what it says about a patch before
// writing a device or a plugin of it. The plugin's installer is tested in stamp.test.ts.

import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { amxdBytes, deviceNotes, guessDeviceType, objectNames } from '../src/export/amxd';
import { pluginShapeProblem } from '../src/export/plugin';

const fixture = (name: string): Buffer => readFileSync(path.join(__dirname, 'fixtures', 'amxd', name));
const patchOf = (...texts: string[]) => ({
  patcher: { boxes: texts.map((text, i) => ({ box: { id: `obj-${i + 1}`, maxclass: 'newobj', text } })), lines: [] },
});

describe('amxdBytes', () => {
  it('writes the same bytes as maxpylang.amxd.save_amxd', () => {
    // thru.amxd was written by maxpylang's save_amxd from thru.json.
    const patch = JSON.parse(fixture('thru.json').toString('utf8'));
    expect(Buffer.from(amxdBytes(patch, 'audio_effect'))).toEqual(fixture('thru.amxd'));
  });

  it('marks the device type in the ampf chunk', () => {
    const tag = (type: Parameters<typeof amxdBytes>[1]) => Buffer.from(amxdBytes(patchOf('plugout~'), type).subarray(8, 12)).toString('latin1');
    expect([tag('audio_effect'), tag('instrument'), tag('midi_effect')]).toEqual(['aaaa', 'iiii', 'mmmm']);
  });

  it('holds the patch as JSON, null-terminated, after a length that fits it', () => {
    const bytes = Buffer.from(amxdBytes(patchOf('notein', 'plugout~'), 'instrument'));
    expect(bytes.subarray(24, 28).toString('latin1')).toBe('ptch');
    const length = bytes.readUInt32LE(28);
    expect(bytes.length).toBe(32 + length);
    expect(bytes[bytes.length - 1]).toBe(0);
    expect(JSON.parse(bytes.subarray(32, bytes.length - 1).toString('utf8'))).toEqual(patchOf('notein', 'plugout~'));
  });
});

describe('what kind of device a patch is', () => {
  it('reads the names of objects, UI boxes and what is inside subpatchers', () => {
    const patch = { patcher: { boxes: [
      { box: { maxclass: 'newobj', text: 'cycle~ 440' } },
      { box: { maxclass: 'live.dial' } },
      { box: { maxclass: 'newobj', text: 'p voice', patcher: { boxes: [{ box: { maxclass: 'newobj', text: 'notein' } }] } } },
    ] } };
    expect([...objectNames(patch)].sort()).toEqual(['cycle~', 'live.dial', 'notein', 'p']);
  });

  it.each([
    [['plugin~', 'plugout~'], 'audio_effect'],
    [['notein', 'mtof', 'cycle~', 'plugout~'], 'instrument'],
    [['midiin', 'midiparse', 'midiformat', 'midiout'], 'midi_effect'],
    [['cycle~', 'ezdac~'], 'audio_effect'],
  ])('%j is guessed as %s', (names, type) => {
    expect(guessDeviceType(new Set(names))).toBe(type);
  });

  it('says ezdac~ makes no sound in Live, and is quiet about a device that is right', () => {
    expect(deviceNotes(new Set(['cycle~', 'ezdac~']), 'audio_effect').join(' ')).toMatch(/plugout~/);
    expect(deviceNotes(new Set(['plugin~', 'plugout~']), 'audio_effect')).toEqual([]);
    expect(deviceNotes(new Set(['midiin', 'midiout']), 'midi_effect')).toEqual([]);
  });

  it('asks for a way in and plugout~ before compiling a plugin', () => {
    expect(pluginShapeProblem(new Set(['plugin~', '*~', 'plugout~']))).toBeNull();
    expect(pluginShapeProblem(new Set(['notein', 'cycle~', 'plugout~']))).toBeNull();
    expect(pluginShapeProblem(new Set(['cycle~', 'ezdac~']))).toMatch(/plugout~/);
  });
});
