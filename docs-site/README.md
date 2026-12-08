# Object reference

The front page of the MaxPyLang docs: Max objects grouped by category, each with a maxpylang
example you can play, edit and run in the browser.

The page has two parts, and shows the categories once as tiles and once as the list:

1. **The landing** (`src/landing.ts`): a light window, nearly the screen's width, introducing
   MaxPyLang in a sentence beside three steps to try it (install, run a seven-line script, open
   the patch; one column on narrow screens),
   over a soft patchwork of the categories' colours. It is sized to fit the window; on a very
   short screen a scroll moves the text first, and a new scroll at its end zooms out. It has two states and nothing in
   between: one scroll, swipe or key press at the top plays the whole zoom out, and the
   patchwork sharpens into a mosaic of the 14 main categories (big and small tiles laid out by
   hand, drawings in `src/icons.ts`; the rest are in the list below), with the window as one
   tile showing the MaxPyLang fish standing in a little water (`src/assets/`). The zoom takes
   about 0.6 s, and the scroll that started it stops there (a trackpad's momentum included), so
   the whole mosaic stays on screen; the next swipe (even while the first is still coasting) goes on into the docs, and
   scrolling back up past the top zooms in again. A scroll the other way counts as new straight
   away, so you can zoom in and out again without waiting, even mid-zoom. The window's
   text is scaled back by the zoom, so it is always drawn at its real size and stays sharp. A
   tile turns to its colour at full strength and redraws its drawing on hover, and opens its
   category in the list on click. "Open the docs" zooms out and goes to the docs, and a link to
   an object (`#objects/...`) starts there. With "reduce motion" the switch is instant.
2. **The docs**: the header, then the list of objects by category beside the object's panel.
   Back (or a reload) returns to the view you left: each history entry keeps how far down the
   page you were and which groups were open. In the bar of links, "Objects" goes to the list (scroll
   up for the landing) and the house on its left reloads the page at its top.

The page lists exactly the objects maxpylang can place by name (`src/generated/known.json`):
22 hand-made categories, then every other `mc.*` object under Multichannel and the rest under
Other objects. Objects maxpylang has no data for yet (`array.*`, `string.*` and a few more) are
left out until it does.

Display type is Archivo, set wide; the layout idea of a mosaic of section tiles comes from
brand-guideline sites, the drawings and colours are our own.

Both pages share one look, quiet and typographic: IBM Plex Sans and Mono, black on
off-white with hairline rules. Colour comes from the sound (`src/visuals.ts`, a
calm full-screen field of soft, deep colour on the getting-started page, which breathes with
the sound; and each example's scope on the reference) and from the object boxes, each filled with a muted tint
of its category's colour (`content/categories.json`).

The Sphinx guides (`../docs/source`) are set to match: Sphinx's plain theme with
`_templates/layout.html` (the same bar of links) and `_static/site.css` (the same paper and type).

It reuses the audio engine, the Python compiler and the patch canvas from [`../web`](../web)
(MaxPyStudio), and installs no packages of its own: everything resolves from
`../web/node_modules`. Its own code changes nothing in `web/`; where the engine behaved
differently from Max, the fixes are proposed to the engine's owner as their own PR.

## Listening comfort

Both pages play through the same output chain (`outputChain` in `src/player.ts`), after the
analyser and before the volume:

- an ear guard: a high shelf (-6 dB above 1.5 kHz) and a low-pass at 5 kHz, which soften hiss
  and piercing tones on headphones;
- a leveler (`src/leveler.ts`, an AudioWorklet) that brings every example to about the same
  loudness, -20 LUFS as it measures it (ITU-R BS.1770). Raw, the examples span about 30 dB,
  from -44 to -13 LUFS; a square wave was many times louder than a filtered noise at the same
  volume. It cuts within milliseconds, lifts quiet sounds by at most 8 dB and slowly, and
  hears 40 ms ahead, so a loud start is turned down before it is heard. No sample leaves it
  above -12 dBFS.

The volume slider (starting at 70%) is squared, as most volume controls are: a quarter of the
way up is -24 dB. `test/browser/loudness.test.ts` renders every example through the chain and
fails if one is louder than -17 LUFS or peaks above -12 dBFS (run it with
`VITE_LOUDNESS_REPORT=1` to print each one's level). The patches themselves, and how they sound
in Max, are unchanged.

## The getting-started page

Not published: the site's getting-started page is the Sphinx guide's. The live-coding page below
is kept in the repo but no longer built.

`guide/getting-started.html` is a second page of this app, for live coding. A picture of the
sound fills the screen (`src/visuals.ts`): broad, soft shapes in three deep colours over
near-black, drifting into each other. The colours come from the patch playing (`src/palette.ts`:
its objects' category colours, weighted by count and deepened), and drift over when another
patch runs, with no fine pattern and no flashing. The
sound makes it breathe over about a second: loudness (relative to the sketch's loudest moment)
deepens the colour and stirs the shapes, and each note slowly shifts the colours. With
"reduce motion" set, it barely moves. A short sketch sits in a small
window whose title bar runs it, loads a random example, nudges its numbers, shows its patch
or copies a link with the code (`src/start.ts`). A centred paper sheet opens first with the
getting-started guide.

The code it opens with is a sketch, `content/sketches/start.py`, compiled by
`build_examples.py` like the examples (into `src/generated/sketches.json`) so it plays at once;
edited code is compiled in the browser.

## The visual patch

An object's panel fits on one screen: tabs above its example switch the space between the usage,
description and inlets (**Reference**, shown first), the editable code (**Code**) and the patch (**Patch**),
with ▶ and the example's numbered tabs always below. Each example shows the patch its code makes, as in
[maxpy-studio](https://github.com/Barnard-PL-Labs/maxpy-studio), drawn by MaxPyStudio's own
canvas (`web/src/ui/patcher.ts`, used read-only), so it looks the way it will after
↗ "open in MaxPyStudio". Drag to pan or move boxes, ⌘/Ctrl + scroll to zoom, and ⤢ to open the
patch large beside its code. While an example plays, its UI objects are the engine's live
widgets.

The examples don't call `set_position()`, so maxpylang saves each patch as one long row.
`layoutForReading()` (`src/patchview.ts`) arranges a copy top to bottom by signal flow for the
view and for the MaxPyStudio link; the code itself is unchanged.

## Run it

```bash
npm ci --prefix ../web                  # once
ln -s ../web/node_modules node_modules  # once
python scripts/build_examples.py        # after changing an example or maxpylang
npm run dev                             # http://localhost:5173
```

`build_examples.py` needs a Python with this repo's `maxpylang` installed
(`pip install -e ..`).

**Checked in Max.** `python scripts/check_in_max.py` (macOS, Max running) opens every example,
starter and sketch in Max, one at a time, and reads Max's log for errors. It writes
`content/max_check.json`: the Max version and every name Max answered with "No such object".
`build_examples.py` leaves those objects out, so the page lists, and counts, only objects that
load in Max. Last run: Max 9.2.1, 1,082 patches, no errors in any example. Run it again after
adding examples or updating Max, then `build_examples.py`.

An object with no example yet gets a starter in its place (`src/generated/starters.json`, also
built by `build_examples.py`): a few lines of maxpylang that place it, with any arguments it
requires, and the patch they make. Its panel has the same Reference / Code / Patch tabs, and **Run**
in place of ▶, since one object on its own makes no sound.

Every object's panel also shows Max's own reference (summary, description, inlets, outlets,
arguments and the messages it accepts) from `content/refdocs.json`, so objects with no
example still have their basic documentation. That file is built from Max's reference pages,
which aren't in this repo, so it is committed; rebuild it after a Max update with
`python scripts/build_refdocs.py [/Applications/Max.app]`.

## Add an example

1. Write `content/examples/<stub>/<n>.py`, where `<stub>` is the object's Python name in
   `maxpylang.objects` (`cycle_tilde` for `cycle~`, `times_tilde` for `*~`) and `<n>` is 0, 1, 2…
2. The docstring's first line is the title, and the rest is a sentence shown under it. Copy an
   existing example for the shape: stubs and tuple `connect()`, `*~ 0.2` before `ezdac~`, and
   `patch.save()`.
3. If the object isn't listed yet, add it to its category in `content/categories.json`.
4. Run `python scripts/build_examples.py`, `npm test` and `npm run test:browser`.

Rules the build and tests check:

- **Use `ezdac~`, never `dac~`**: `dac~` makes no sound in the browser player.
- **Only objects that play in the browser** (tier B in `../web/src/engine/catalog.ts`).
- **A signal into an inlet that also has an argument: make the argument 0**, for example
  `cycle_tilde(0)` driven by a signal, or `"*~ 0."` times an envelope. Max ignores the argument
  once a signal is connected; the browser player adds the two, so `cycle~` (440 Hz by default)
  driven by 330 Hz would play 770 Hz. `test/browser/examples.test.ts` checks the pitch of the
  steady tones for this reason.
- **Envelopes for `line~` / `curve~` are one list** (`"1 10 0 400"`): `line~` runs every
  target-time pair in a message in turn, as in Max. (A comma in a message box sends separate
  messages, as in Max; for an envelope that would restart it at each part.)
- **The text must say what the example really does, in Max.** Check pitches, timing and
  outlets against Max's reference page (`/Applications/Max.app/.../*.maxref.xml`), not only
  against the browser.

## Tests

- `npm test` (Node): every listed object and every object an example uses plays in the browser,
  and each example's patch lays out top to bottom with no overlapping boxes.
- `npm run test:browser` (Chromium): each example is rendered offline, with the engine's clock
  stepped every 10 ms of audio. It must make sound, not clip, change over time if a `metro`,
  `delay` or `pipe` drives it, and play the expected pitch for the steady tones. (Offline,
  because a headless browser's real-time audio clock stalls.)
- `test/browser/claims-*.test.ts` (Chromium): what each example's text says it does, as
  checks: pitches, levels, timing, the values each box sends, outlet order, pixels for video.
  They use `test/browser/helpers/measure.ts`. A test marked `it.fails('BUG: …')` records a
  known mismatch with Max; when the bug is fixed it starts failing: turn it into `it`.

## Checking the examples in real Max

```bash
python scripts/export_for_max.py        # writes max-check/: every example as a .maxpat
```

`max-check/` then holds one `.maxpat` per example to open in Max, and `checklist.csv`: one
row per example with its claim, the known mismatches from the claim tests, and columns to
fill in after trying it in Max.

## Build

`npm run build` writes `../docs/index.html` and `../docs/reference-assets/`. The CI workflow
(`.github/workflows/docs.yml`) builds the Sphinx guides first and this last.
