// A Max for Live device (.amxd) from the patch on the canvas.
//
// An .amxd is the same JSON as a .maxpat inside a small binary wrapper of three chunks,
// as maxpylang/amxd.py writes it:
//
//   ampf  4 bytes: the device type (aaaa an audio effect, iiii an instrument, mmmm a MIDI effect)
//   meta  4 null bytes
//   ptch  the patcher JSON, then one null byte
//
// Each chunk is its tag, its length as a little-endian 32-bit number, then its bytes.

export type DeviceType = 'audio_effect' | 'instrument' | 'midi_effect';

export const DEVICE_TYPES: { id: DeviceType; label: string }[] = [
  { id: 'audio_effect', label: 'Audio effect' },
  { id: 'instrument', label: 'Instrument' },
  { id: 'midi_effect', label: 'MIDI effect' },
];

const CODES: Record<DeviceType, string> = { audio_effect: 'aaaa', instrument: 'iiii', midi_effect: 'mmmm' };

const ascii = (text: string): Uint8Array => Uint8Array.from(text, (c) => c.charCodeAt(0));

function chunk(tag: string, body: Uint8Array): Uint8Array {
  const out = new Uint8Array(8 + body.length);
  out.set(ascii(tag), 0);
  new DataView(out.buffer).setUint32(4, body.length, true);
  out.set(body, 8);
  return out;
}

/** The bytes of an .amxd holding `patch` (a whole .maxpat object, `{patcher: …}`). */
export function amxdBytes(patch: unknown, type: DeviceType): Uint8Array {
  const json = new TextEncoder().encode(JSON.stringify(patch, null, 2));
  const ptch = new Uint8Array(json.length + 1); // null-terminated, as Live writes it
  ptch.set(json);
  const parts = [chunk('ampf', ascii(CODES[type])), chunk('meta', new Uint8Array(4)), chunk('ptch', ptch)];
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of parts) {
    out.set(p, at);
    at += p.length;
  }
  return out;
}

/** The object names in a patch, top level and inside subpatchers. */
export function objectNames(patch: unknown): Set<string> {
  const names = new Set<string>();
  const walk = (patcher: { boxes?: { box?: Record<string, unknown> }[] } | undefined): void => {
    for (const entry of patcher?.boxes ?? []) {
      const box = entry.box ?? {};
      const cls = String(box.maxclass ?? '');
      const word = cls === 'newobj' ? String(box.text ?? '').trim().split(/\s+/)[0] : cls;
      if (word) names.add(word);
      walk(box.patcher as typeof patcher);
    }
  };
  walk((patch as { patcher?: Parameters<typeof walk>[0] })?.patcher);
  return names;
}

const has = (names: Set<string>, ...any: string[]): boolean => any.some((n) => names.has(n));

/** What kind of device the patch looks like: where its audio and MIDI come from and go. */
export function guessDeviceType(names: Set<string>): DeviceType {
  if (has(names, 'plugin~')) return 'audio_effect';
  const midiIn = has(names, 'notein', 'midiin', 'ctlin', 'bendin', 'pgmin', 'polyin');
  if (midiIn && !has(names, 'plugout~') && has(names, 'midiout', 'noteout', 'ctlout', 'midiformat')) return 'midi_effect';
  if (midiIn) return 'instrument';
  return 'audio_effect';
}

/** What will not work inside Live, said before the file is made. Empty when nothing stands out. */
export function deviceNotes(names: Set<string>, type: DeviceType): string[] {
  const notes: string[] = [];
  if (type !== 'midi_effect' && has(names, 'ezdac~', 'dac~') && !names.has('plugout~')) {
    notes.push('ezdac~ and dac~ make no sound inside Live. Send the audio to plugout~ instead.');
  } else if (type !== 'midi_effect' && !names.has('plugout~')) {
    notes.push('Nothing goes to plugout~, so the device will be silent in Live.');
  }
  if (type === 'audio_effect' && has(names, 'adc~', 'ezadc~') && !names.has('plugin~')) {
    notes.push('In Live the track’s audio comes from plugin~, not adc~ or ezadc~.');
  }
  return notes;
}
