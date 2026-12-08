// The getting-started page: a live-coding sketch. A picture of the sound fills the screen
// (patch cords that move with the waveform, and the patcher's dot grid lit by the spectrum);
// the code sits in a floating window with its controls; a paper sheet opens first with what
// MaxPyLang is, how to start, and the written guide.
//
// Running: code that is unchanged from a sketch or a reference example plays its patch
// compiled at build time (instant, no Python). Edited code is compiled in the browser by
// web's Python worker, with maxpylang's checks (checks.ts), then played.

import './start.css';
import { EditorView, basicSetup } from 'codemirror';
import { keymap } from '@codemirror/view';
import { Prec } from '@codemirror/state';
import { indentWithTab } from '@codemirror/commands';
import { python } from '@codemirror/lang-python';
import { syntaxHighlighting } from '@codemirror/language';
import { oneDarkHighlightStyle } from '@codemirror/theme-one-dark';
import { maxpyComplete } from '../../web/src/compiler/completions';
import { analyser, audioRunning, builtWidget, getVolume, onChange, play, playing, savedVolume, setVolume, stop } from './player';
import { compile, LoadError, lastLine, pythonLoaded } from './compiler';
import { takeWarnings, wrapForChecks } from './checks';
import { PatchPane } from './patchview';
import { mountVisuals, setPalette } from './visuals';
import { paletteFor } from './palette';
import sketchesFile from './generated/sketches.json';
import examplesFile from './generated/examples.json';

type Built = { code: string; patch: unknown };
const sketches = sketchesFile as unknown as { name: string; code: string; patch: unknown }[];
const examples = examplesFile as unknown as { object: string; index: number; title: string; note: string; code: string; patch: unknown }[];

const BASE = import.meta.env.BASE_URL;
const KEY = 'start';

// ── Icons (24px, stroke = currentColor) ─────────────────────────────────────
const svg = (body: string) => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
const ICON = {
  run: svg('<path d="M7 5l12 7-12 7z" fill="currentColor"/>'),
  stop: svg('<rect x="6" y="6" width="12" height="12" rx="1" fill="currentColor"/>'),
  shuffle: svg('<path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>'),
  dice: svg('<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="1.2" fill="currentColor"/><circle cx="16" cy="16" r="1.2" fill="currentColor"/><circle cx="16" cy="8" r="1.2" fill="currentColor"/><circle cx="8" cy="16" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>'),
  patch: svg('<rect x="3" y="3" width="7" height="5" rx="1"/><rect x="14" y="16" width="7" height="5" rx="1"/><path d="M6.5 8v4.5h11V16"/>'),
  share: svg('<path d="M12 15V3M7 8l5-5 5 5M5 14v6h14v-6"/>'),
  help: svg('<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 2.5-3 4.5"/><circle cx="12" cy="17.5" r="0.6" fill="currentColor"/>'),
  close: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
  speaker: svg('<path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 9a4 4 0 0 1 0 6"/>'),
};

// ── Page ────────────────────────────────────────────────────────────────────
const root = document.getElementById('start')!;
root.innerHTML = `
  <canvas class="visuals" aria-hidden="true"></canvas>
  <section class="window" aria-label="Code">
    <header class="titlebar">
      <span class="title">sketch.py</span>
      <nav class="tools" aria-label="Controls">
        <button class="run" data-act="run" title="Run (Ctrl+Enter, ⌘+Enter on a Mac)">${ICON.run}<span>Run</span><kbd>${isMac() ? '⌘' : 'Ctrl'}↵</kbd></button>
        <button data-act="stop" title="Stop" aria-label="Stop">${ICON.stop}</button>
        <span class="sep" aria-hidden="true"></span>
        <button data-act="shuffle" title="A random example from the reference" aria-label="Random example">${ICON.shuffle}</button>
        <button data-act="dice" title="Random changes to the numbers" aria-label="Random changes">${ICON.dice}</button>
        <button data-act="patch" title="Show the patch this code makes" aria-label="Show the patch">${ICON.patch}</button>
        <button data-act="share" title="Copy a link with this code" aria-label="Share">${ICON.share}</button>
        <label class="vol" title="Volume">${ICON.speaker}<input type="range" min="0" max="1" step="0.01" aria-label="Volume" /></label>
        <button data-act="help" title="About and the guide" aria-label="Help">${ICON.help}</button>
      </nav>
    </header>
    <main class="code"></main>
    <footer class="foot">
      <div class="caption" hidden></div>
      <div class="status" role="status"></div>
    </footer>
  </section>
  <section class="patch-float" hidden aria-label="The patch">
    <header><span>The patch this code makes</span><button data-act="patch" aria-label="Close the patch">${ICON.close}</button></header>
    <div class="patch-host"></div>
  </section>
  <section class="intro" aria-label="Getting started">
    <div class="intro-bar"><button data-act="close-intro" title="Close" aria-label="Close">${ICON.close}</button></div>
    <div class="intro-body">${introHtml()}</div>
  </section>`;

const $ = <T extends HTMLElement>(sel: string) => root.querySelector(sel) as T;
const statusEl = $('.status');
const captionEl = $('.caption');
const intro = $('.intro');
const patchFloat = $('.patch-float');

mountVisuals($('canvas.visuals') as unknown as HTMLCanvasElement, analyser);

// ── State ───────────────────────────────────────────────────────────────────
// Code with a patch already built for it (a sketch, a reference example), and the last
// edited code that was compiled, so an unchanged run doesn't compile again.
const built = new Map<string, unknown>();
for (const s of sketches) built.set(s.code.trim(), s.patch);
let current: Built | null = null;

const fromLink = readShared();
const first = sketches[0];
const editor = mountCode($('.code'), fromLink ?? first.code);
setPalette(paletteFor(built.get((fromLink ?? first.code).trim()) ?? first.patch));

function setStatus(text: string, kind: '' | 'ok' | 'warn' | 'error' = ''): void {
  statusEl.textContent = text;
  statusEl.className = `status ${kind}`;
}

function setCaption(html: string | null): void {
  captionEl.hidden = !html;
  captionEl.innerHTML = html ?? '';
}

// ── Running ─────────────────────────────────────────────────────────────────
async function run(): Promise<void> {
  const code = editor.state.doc.toString();
  try {
    let patch = built.get(code.trim());
    let warnings: string[] = [];
    if (!patch) {
      setStatus(pythonLoaded() ? 'Running your code…' : 'Loading Python in the browser (a few seconds, first time only)…');
      patch = await compile(wrapForChecks(code));
      warnings = takeWarnings(patch);
      built.set(code.trim(), patch);
    }
    current = { code, patch };
    await play(KEY, patch);
    setPalette(paletteFor(patch));
    showPatch();
    if (getVolume() === 0) setStatus('Playing, but the volume is at 0: drag the slider up to hear it.', 'warn');
    else if (!audioRunning()) setStatus('The browser is holding the sound back: press Run (or Ctrl+Enter) to start it.', 'warn');
    else if (warnings.length) setStatus(`Playing. maxpylang's checks: ${warnings.join(' · ')}`, 'warn');
    else setStatus('Playing. Change a number and press Ctrl+Enter again.', 'ok');
  } catch (err) {
    if (err instanceof LoadError) console.warn('Python failed to start:', err.detail);
    setStatus(err instanceof LoadError ? err.message : lastLine(String((err as Error).message ?? err)), 'error');
  }
}

async function halt(): Promise<void> {
  await stop();
  setStatus('Stopped. Ctrl+Enter plays again.');
}

// ── Random example, random changes, share ───────────────────────────────────
function randomExample(): void {
  const ex = examples[Math.floor(Math.random() * examples.length)];
  const code = ex.code.trimStart();
  built.set(code.trim(), ex.patch);
  setCode(code);
  setCaption(`<b>${esc(ex.object)}</b>: ${esc(ex.title)} · <a href="${BASE}#objects/${encodeURIComponent(ex.object)}/${ex.index}">on its reference page</a>`);
  void run();
}

/**
 * Nudge the numbers in place() calls by up to half either way, keeping whole numbers
 * whole. Indexes like outs[0] and the [0] after place() are left alone.
 */
function randomChanges(): void {
  const lines = editor.state.doc.toString().split('\n').map((line) => {
    if (!line.includes('place(')) return line;
    const at = line.indexOf('place(');
    const head = line.slice(0, at), tail = line.slice(at);
    return head + tail.replace(/(?<![\w[.])(\d+\.\d+|\d+\.|\d+)(?![\w\]])/g, (m) => {
      const v = Number(m);
      if (!Number.isFinite(v) || v === 0) return m;
      const f = 0.5 + Math.random();
      if (/^\d+$/.test(m)) return String(Math.max(1, Math.round(v * f)));
      const decimals = (m.split('.')[1] ?? '').length || 2;
      return (v * f).toFixed(Math.max(2, decimals));
    });
  });
  setCode(lines.join('\n'));
  setCaption(null);
  void run();
}

async function share(): Promise<void> {
  const url = `${location.origin}${location.pathname}#code=${toBase64Url(editor.state.doc.toString())}`;
  history.replaceState(null, '', url);
  try {
    await navigator.clipboard.writeText(url);
    setStatus('Link copied: it opens this page with your code.', 'ok');
  } catch {
    setStatus('The address bar now holds a link to this code: copy it from there.', 'ok');
  }
}

function readShared(): string | null {
  const m = /#code=([\w-]+)/.exec(location.hash);
  if (!m) return null;
  try { return fromBase64Url(m[1]); } catch { return null; }
}

// Function declarations, not consts: readShared() runs while the page is set up, above.
function toBase64Url(s: string): string {
  return btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function fromBase64Url(s: string): string {
  return new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0)));
}

// ── The patch, on demand ────────────────────────────────────────────────────
let pane: PatchPane | null = null;
function showPatch(): void {
  if (patchFloat.hidden || !current) return;
  if (!pane) pane = new PatchPane($('.patch-host'), { widgetFor: (id) => (playing() === KEY ? builtWidget(id) : undefined) });
  pane.show(current.patch);
}
onChange(() => pane?.refreshWidgets());

function togglePatch(): void {
  patchFloat.hidden = !patchFloat.hidden;
  if (!patchFloat.hidden) {
    if (!current) {
      const code = editor.state.doc.toString();
      const patch = built.get(code.trim());
      if (patch) current = { code, patch };
    }
    if (current) showPatch();
    else setStatus('Run the code first (Ctrl+Enter) to see its patch.');
  }
}

// ── The intro panel ─────────────────────────────────────────────────────────
function closeIntro(byKey = false): void {
  intro.classList.add('closing');
  setTimeout(() => { intro.hidden = true; intro.classList.remove('closing'); }, 250);
  editor.focus();
  // A click lets audio start, so play the sketch straight away. Escape doesn't count as a
  // gesture in browsers, so after it, ask for Run instead of playing into silence.
  if (playing()) return;
  if (byKey) setStatus('Press Run or Ctrl+Enter to hear the sketch.');
  else void run();
}
function openIntro(): void {
  intro.hidden = false;
  intro.querySelector('.intro-body')!.scrollTop = 0;
}

// ── Wiring ──────────────────────────────────────────────────────────────────
root.addEventListener('click', (e) => {
  const act = (e.target as HTMLElement).closest('[data-act]')?.getAttribute('data-act');
  if (act === 'run') void run();
  else if (act === 'stop') void halt();
  else if (act === 'shuffle') randomExample();
  else if (act === 'dice') randomChanges();
  else if (act === 'patch') togglePatch();
  else if (act === 'share') void share();
  else if (act === 'help') openIntro();
  else if (act === 'close-intro') closeIntro();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !intro.hidden) closeIntro(true);
});

const vol = root.querySelector('.vol input') as HTMLInputElement;
const saved = savedVolume();
if (saved !== null) setVolume(saved);
vol.value = String(getVolume());
vol.addEventListener('input', () => {
  setVolume(Number(vol.value));
  try { localStorage.setItem('reference-volume', vol.value); } catch { /* storage blocked */ }
});

if (fromLink) setStatus('Code from a shared link. Close this window and press Ctrl+Enter to hear it.');

// ── Editor ──────────────────────────────────────────────────────────────────
function mountCode(host: HTMLElement, doc: string): EditorView {
  const lang = python();
  return new EditorView({
    doc,
    parent: host,
    extensions: [
      basicSetup,
      lang,
      lang.language.data.of({ autocomplete: maxpyComplete }),
      syntaxHighlighting(oneDarkHighlightStyle),
      // Ctrl+Enter, Cmd+Enter and Ctrl+Shift+Enter all run the code.
      Prec.highest(keymap.of([
        { key: 'Mod-Enter', preventDefault: true, run: () => { void run(); return true; } },
        { key: 'Ctrl-Enter', preventDefault: true, run: () => { void run(); return true; } },
        { key: 'Ctrl-Shift-Enter', preventDefault: true, run: () => { void run(); return true; } },
        { key: 'Mod-Shift-Enter', preventDefault: true, run: () => { void run(); return true; } },
      ])),
      keymap.of([indentWithTab]),
      EditorView.lineWrapping,
    ],
  });
}

function setCode(code: string): void {
  editor.dispatch({ changes: { from: 0, to: editor.state.doc.length, insert: code } });
}

function isMac(): boolean {
  return /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
}

function esc(s: string): string {
  return s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
}

// The guide (formerly docs/source/guide/getting-started.md), shown in the intro panel.
function introHtml(): string {
  const g = (page: string) => `${BASE}guide/${page}.html`;
  return `
    <h1>MaxPyLang</h1>
    <p class="lede">Write Max patches in Python, and hear them as you write.</p>
    <p>MaxPyLang places objects, connects them and saves a <code>.maxpat</code> file that opens in
    Max like any patch you made by hand. On this page it runs in your browser: the code in the
    window is a patch, and you can play it.</p>
    <ol class="steps">
      <li><b>Close this sheet.</b> The sketch starts playing.</li>
      <li><b>Change a number</b> in the code: a tempo, a pitch, a filter.</li>
      <li><b>Press <kbd>Ctrl</kbd> + <kbd>Enter</kbd></b> (<kbd>⌘</kbd> + <kbd>Enter</kbd> on a Mac) to hear it.</li>
    </ol>
    <p><button class="go" data-act="close-intro">${ICON.run} Start playing</button></p>
    <h2>The code window</h2>
    <ul class="icons">
      <li>${ICON.run} run the code (<kbd>Ctrl</kbd> + <kbd>Enter</kbd>)</li>
      <li>${ICON.stop} stop</li>
      <li>${ICON.shuffle} a random example from the <a href="${BASE}">Max objects</a> page</li>
      <li>${ICON.dice} random changes to the numbers</li>
      <li>${ICON.patch} the patch your code makes</li>
      <li>${ICON.share} copy a link that opens this page with your code</li>
      <li>${ICON.help} this sheet</li>
    </ul>

    <h2>Install it on your computer</h2>
    <pre><code>python3 -m venv .venv
source .venv/bin/activate      # Windows: .venv\\Scripts\\activate
pip install maxpylang</code></pre>
    <p>You need Python 3.9 or newer. You only need Max to open the result. See
    <a href="${BASE}install.html">Install</a> for installing from source.</p>

    <h2>Your first patch</h2>
    <pre><code>import maxpylang as mp
from maxpylang.objects import cycle_tilde, ezdac_tilde

patch = mp.MaxPatch()

patch.set_position(30, 30)
osc = patch.place(cycle_tilde(440))[0]  # place() returns a list; [0] is the object

patch.set_position(30, 90)
dac = patch.place(ezdac_tilde)[0]

# One cord per (outlet, inlet) pair: the oscillator into both speakers.
patch.connect((osc.outs[0], dac.ins[0]), (osc.outs[0], dac.ins[1]))

patch.save("hello_world")  # adds .maxpat</code></pre>
    <p>Save it as <code>getting_started.py</code> and run <code>python getting_started.py</code>.
    It writes <code>hello_world.maxpat</code>. Open that in Max, turn on audio with the speaker
    (<code>ezdac~</code>), and you hear a 440 Hz sine.</p>
    <p>maxpylang logs as it works. Each part can be turned off:</p>
    <table>
      <tr><th>Output</th><th>Turn it off with</th></tr>
      <tr><td><code>Patcher: new patch created ...</code></td><td><code>mp.MaxPatch(verbose=False)</code></td></tr>
      <tr><td><code>Patcher: connected: ( ... )</code></td><td><code>patch.connect(..., verbose=False)</code></td></tr>
      <tr><td>the <code>PatchCheck</code> report (see <a href="${g('checks')}">Checks</a>)</td><td><code>patch.save(..., check=False)</code></td></tr>
      <tr><td><code>maxpatch saved to ...</code></td><td><code>patch.save(..., verbose=False)</code></td></tr>
    </table>

    <h2>The four ideas</h2>
    <p><b>A patch.</b> <code>mp.MaxPatch()</code> is an empty patch.
    <code>mp.MaxPatch(load_file="x.maxpat")</code> loads an existing one; it also reads Max for
    Live <code>.amxd</code> files. Until pull request #20 is released, loading fails on most
    patches saved by Max itself; patches written by maxpylang load fine. See
    <a href="${g('known-issues')}">Known issues</a>.</p>
    <p><b>Placing.</b> <code>patch.place(...)</code> adds objects and <b>always returns a list</b>,
    even for one object, so take <code>[0]</code>. You can describe an object two ways:</p>
    <ul>
      <li>a stub from <code>maxpylang.objects</code>: <code>cycle_tilde(440)</code>. Your editor
      autocompletes it and a type checker can check its cords (see
      <a href="${g('editor-setup')}">Editor setup</a>);</li>
      <li>a string with the text you would type in the box: <code>"cycle~ 440"</code>. Works for
      anything, checked only for a known name.</li>
    </ul>
    <p><b>Connecting.</b> <code>patch.connect((outlet, inlet), ...)</code> draws cords.
    <code>obj.outs[0]</code> is the leftmost outlet and <code>obj.ins[0]</code> the leftmost inlet.
    See <a href="${g('connecting')}">Connecting</a>.</p>
    <p><b>Saving.</b> <code>patch.save("name")</code> writes <code>name.maxpat</code>. With
    <code>device_type=</code> it writes a Max for Live device instead; see
    <a href="${g('max-for-live')}">Max for Live</a>.</p>

    <h2>Laying out a patch</h2>
    <p>Without positions, objects are placed on a grid in the order you place them. For a patch
    people will read, call <code>patch.set_position(x, y)</code> before each <code>place()</code>.
    Coordinates are in pixels from the top left, and <code>y</code> grows downward, so signal
    flows top to bottom.</p>
    <p><code>set_position()</code> moves a cursor, and <code>place()</code> puts the object one grid
    step (80 px) to the right of it: after <code>set_position(30, 30)</code>, the object lands at
    (110, 30). A <code>y</code> of 0 is moved down to 80. Only the spacing between objects matters
    for reading a patch, so this offset is usually harmless. Good spacing:</p>
    <ul>
      <li>about 60 px between objects in a chain,</li>
      <li>parallel chains side by side at the same <code>y</code>,</li>
      <li>a <code>comment</code> just above an object to label it.</li>
    </ul>

    <h2>Next</h2>
    <ul>
      <li><a href="${BASE}">Max objects</a>: every Max object, with an example to play</li>
      <li><a href="${g('connecting')}">Connecting</a>: inlets, outlets, stubs and many objects at once</li>
      <li><a href="${g('max-for-live')}">Max for Live</a>: devices for Ableton Live</li>
      <li><a href="${g('checks')}">Checks and warnings</a>: what maxpylang checks, and when</li>
      <li><a href="${g('editor-setup')}">Editor setup</a>: see wrong cords as you type</li>
      <li><a href="${BASE}contents.html">All guides</a></li>
    </ul>`;
}
