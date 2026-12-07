// The reference's content agrees with the engine: every listed object really plays in
// the browser, and every example only uses objects that do.
import { describe, expect, it } from 'vitest';
import '../../web/src/objects';
import { isSupported } from '../../web/src/engine/registry';
import categoryFile from '../content/categories.json';
import examples from '../src/generated/examples.json';
import starters from '../src/generated/starters.json';
import aliasFile from '../../maxpylang/data/OBJ_INFO/obj_aliases.json';
import maxCheck from '../content/max_check.json';
import { categories, findEntry, notInBrowser } from '../src/entries';


const listed = categoryFile.categories.flatMap((c) => c.objects);

describe('categories', () => {
  it('lists each object once', () => {
    const dupes = listed.filter((n, i) => listed.indexOf(n) !== i);
    expect(dupes).toEqual([]);
  });

  it.each(listed)('%s plays in the browser engine', (name) => {
    expect(isSupported(name), `${name} has no implementation in the browser engine`).toBe(true);
  });
});

describe('examples', () => {
  // Every example runs in the browser engine (web/), as it does in MaxPyStudio: an object the
  // engine doesn't implement is only a stub there, which opens but does nothing.
  it.each(examples.map((e) => [`${e.object}/${e.index}`, e] as const))('%s uses only objects the browser runs', (_, ex) => {
    expect(notInBrowser(ex.patch)).toEqual([]);
  });

  it('every example belongs to an object with a page', () => {
    const orphans = examples.map((e) => e.object).filter((o) => !findEntry(o));
    expect(orphans).toEqual([]);
  });
});

// maxpylang calls - "minus", *~ "times~", mc./~ "mc.div~" (its reference-page names). Max 9
// opens the control ones as "No such object" (and dsp_delay); the audio ones load but are the
// same objects as *~ and the rest. The page uses the symbols only. Names Max 9.2.1 itself
// reported missing (scripts/check_in_max.py) are in content/max_check.json.
const notInMax = new Set([
  ...Object.entries(aliasFile as Record<string, string>)
    .filter(([alias]) => /^(mc\.)?[^\w.]+~?$/.test(alias))
    .map(([, name]) => name),
  'dsp_delay',
  ...maxCheck.no_such_object,
]);
type Patch = { patcher: { boxes: { box: { text?: string } }[] } };
const boxNames = (p: Patch) => p.patcher.boxes.map((b) => (b.box.text ?? '').split(' ')[0]);

describe('names Max loads', () => {
  it('no example or starter places a name Max does not know', () => {
    const bad = [
      ...examples.flatMap((e) => boxNames(e.patch as Patch).filter((n) => notInMax.has(n)).map((n) => `${e.file}: ${n}`)),
      ...Object.entries(starters as Record<string, { patch: Patch }>)
        .flatMap(([k, s]) => boxNames(s.patch).filter((n) => notInMax.has(n)).map((n) => `starter ${k}: ${n}`)),
    ];
    expect(bad).toEqual([]);
  });

  it('the page lists none of them', () => {
    const shown = categories().flatMap((c) => c.entries.map((e) => e.name));
    expect(shown.filter((n) => notInMax.has(n))).toEqual([]);
  });
});

describe('entries', () => {
  it('every listed entry has a description from Max', () => {
    const missing = categories().flatMap((c) => c.entries).filter((e) => listed.includes(e.name) && !e.digest).map((e) => e.name);
    expect(missing).toEqual([]);
  });
});

describe('coverage', () => {
  it('every listed object has an example, or a reason it has none', async () => {
    const notes = (await import('../content/notes.json')).default as { noExample: Record<string, string> };
    const gaps = categories().flatMap((c) => c.entries)
      .filter((e) => listed.includes(e.name) && e.examples.length === 0 && !notes.noExample[e.name])
      .map((e) => e.name);
    expect(gaps).toEqual([]);
  });
});

describe('completeness', () => {
  it('every object maxpylang can place has a page, and nothing else does', async () => {
    const known = (await import('../src/generated/known.json')).default as Record<string, unknown>;
    const onPage = new Set(categories().flatMap((c) => c.entries.map((e) => e.name)));
    expect(Object.keys(known).filter((n) => !onPage.has(n))).toEqual([]);
    expect([...onPage].filter((n) => !(n in known))).toEqual([]);
  });

  it('no object is listed twice', () => {
    const names = categories().flatMap((c) => c.entries.map((e) => e.name));
    expect(names.filter((n, i) => names.indexOf(n) !== i)).toEqual([]);
  });
});
