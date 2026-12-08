// The MaxPyLang object reference: every Max object as a box you can open, with a
// maxpylang example you can play, edit and run in the browser.
//
// Route: #objects/<name>/<example>, e.g. #objects/cycle~/1.

import maxCheck from '../content/max_check.json';
import './style.css';
import { play, stop, playing, onChange, builtWidget, engineForTests, setVolume, getVolume, savedVolume } from './player';
import { categories, findEntry, sharedBoxes, silentReason, pyArg, type Entry, type Example } from './entries';
import { compile, lastLine, LoadError, onStatus, pythonLoaded } from './compiler';
import { takeWarnings, wrapForChecks } from './checks';
import { mountEditor } from './editor';
import { mountScope } from './scope';
import { mountLanding } from './landing';
import { PatchPane, layoutForReading } from './patchview';
import { buildPermalink } from '../../web/src/ui/permalink';
import notesFile from '../content/notes.json';

const notes = notesFile as { noExample: Record<string, string>; note: Record<string, string> };
import type { EditorView } from 'codemirror';

const BASE = import.meta.env.BASE_URL;
// MaxPyStudio is published next to this page, at /MaxPyLang/app/. In development, link to the live one.
const STUDIO = import.meta.env.DEV ? 'https://barnard-pl-labs.github.io/MaxPyLang/app/' : new URL(BASE + 'app/', location.href).href;

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const route = (name: string, i = 0) => `#objects/${encodeURIComponent(name)}/${i}`;

// ---------- page shell ----------

const app = document.getElementById('app')!;
app.innerHTML = `
  <section class="stage" aria-label="MaxPyLang"></section>
  <header class="top">
    <nav>
      <a href="${BASE}" class="home" title="Back to the top" aria-label="Home"><span aria-hidden="true"></span></a>
      <a href="${BASE}#objects" class="on objects">Objects</a>
      <a href="${BASE}guide/getting-started.html">Get started</a>
      <a href="${BASE}tutorial.html">Tutorial</a>
      <a href="${BASE}contents.html">Guide</a>
      <a href="${BASE}API/API.html">API</a>
      <a href="https://www.maxpystudio.com/">MaxPyStudio</a>
      <a href="https://github.com/Barnard-PL-Labs/MaxPyLang#readme" class="gh" title="MaxPyLang on GitHub" aria-label="GitHub"><span aria-hidden="true"></span></a>
      <a href="https://www.youtube.com/@FishPyler" class="gh yt" title="MaxPyLang on YouTube" aria-label="YouTube"><span aria-hidden="true"></span></a>
    </nav>
  </header>
  <main class="layout">
    <section class="list">
      <p class="intro">${totalObjects().toLocaleString('en-US')} Max objects, grouped by what they do, each checked to load in Max ${maxCheck.max}. ${totalObjects(true).toLocaleString('en-US')} of them also play here: click one, then press ▶ to hear it.</p>
      <input id="search" type="search" placeholder="Search objects (cycle~, filter, metro…)" autocomplete="off" />
      <div id="cats"></div>
    </section>
    <aside class="panel" id="panel" hidden></aside>
  </main>`;


/** Open a category in the list and bring it into view. */
function openCategory(name: string): void {
  search.value = '';
  renderList();
  const d = [...catsEl.querySelectorAll('details.cat')].find((x) => (x as HTMLElement).dataset.cat === name) as HTMLDetailsElement | undefined;
  if (d) { d.open = true; d.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
}

// The landing above the docs (landing.ts). A link straight to an object skips it.
const docsTop = app.querySelector('header.top') as HTMLElement;
const toDocs = (smooth = true) => window.scrollTo({ top: docsTop.offsetTop, behavior: smooth ? 'smooth' : 'auto' });
const zoomOut = mountLanding(app.querySelector('.stage') as HTMLElement, categories(), totalObjects(), (name) => openCategory(name), () => toDocs());

/** Objects, not names: two names for one object (+~ and plus~) share a box and count once.
 *  With playable, only those the browser plays. Every listed object loads in Max: the build
 *  leaves out what Max reported as "No such object" (content/max_check.json). */
function totalObjects(playable = false): number {
  const { merged } = sharedBoxes();
  return categories().reduce((n, c) => n + c.entries.filter((e) => !merged.has(e.name) && (!playable || e.playable)).length, 0);
}

const catsEl = document.getElementById('cats')!;
const panel = document.getElementById('panel')!;
const search = document.getElementById('search') as HTMLInputElement;

function renderList(filter = ''): void {
  const q = filter.trim().toLowerCase();
  catsEl.innerHTML = categories().map((c) => {
    // Names for one object (rminus~ and !-~, delay and del) share one box, wherever the
    // names are filed: the name whose examples they are comes first, the others follow in
    // grey (sharedBoxes in entries.ts). Each name keeps its own page.
    const { merged, also } = sharedBoxes();
    const groups = c.entries
      .filter((e) => !merged.has(e.name))
      .map((e) => ({ e, names: [e.name, ...(also.get(e.name) ?? [])] }));
    const shown = q
      ? groups.filter(({ e, names }) => names.some((n) => n.toLowerCase().includes(q)) || e.digest.toLowerCase().includes(q) || c.name.toLowerCase().includes(q))
      : groups;
    if (!shown.length) return '';
    const chips = shown.map(({ e, names }) => {
      const cls = e.playable ? 'chip' : 'chip max-only';
      const also = names.slice(1);
      const tip = esc(e.digest + (e.playable ? '' : ' (plays in Max, not here)') + (also.length ? ` Also called ${also.join(', ')}.` : ''));
      // At most two other names in the box (jit.op has about a hundred); the rest in the tooltip.
      const aka = also.slice(0, 2).map((n) => ` <span class="aka">${esc(n)}</span>`).join('')
        + (also.length > 2 ? ` <span class="aka">+${also.length - 2}</span>` : '');
      return `<a class="${cls}" style="--c:${e.color}" href="${route(e.name)}" title="${tip}" data-names="${esc(names.join(' '))}">${esc(e.name)}${aka}</a>`;
    }).join('');
    const open = !c.collapsed || q ? ' open' : '';
    return `<details class="cat" data-cat="${esc(c.name)}" style="--cat:${c.color}"${open}><summary><h2>${esc(c.name)}</h2></summary>
      <p class="blurb">${esc(c.blurb)}</p><div class="chips">${chips}</div></details>`;
  }).join('');
}
search.addEventListener('input', () => renderList(search.value));

// ---------- the panel ----------

let editor: EditorView | null = null;
let stopScope: (() => void) | null = null;
let pane: PatchPane | null = null;
let shown: { entry: Entry; example: Example | null; key: string; code: string; patch: unknown } | null = null;

// The reader's edits, per example, kept while they browse (and across a reload of this tab):
// the code, and the patch and warnings from the last time that code ran.
interface Edit { code: string; ran?: { code: string; patch: unknown; warnings: string[] } }
const EDITS_KEY = 'reference-edits';
const edits = new Map<string, Edit>();
try {
  for (const [k, v] of Object.entries(JSON.parse(sessionStorage.getItem(EDITS_KEY) ?? '{}') as Record<string, string>)) edits.set(k, { code: v });
} catch { /* storage blocked: edits last until the page closes */ }
function saveEdits(): void {
  try { sessionStorage.setItem(EDITS_KEY, JSON.stringify(Object.fromEntries([...edits].map(([k, e]) => [k, e.code])))); } catch { /* ignore */ }
}

// ---------- Max's reference pages, for what the other data leaves out ----------
// content/refdocs.json (scripts/build_refdocs.py): summary, description, inlets, outlets,
// arguments and messages for every object, from Max's *.maxref.xml. It is large, so it is
// its own file, fetched when the page is idle or the first panel opens.

type RefPort = { index: number; text: string; domain: string };
type RefDoc = {
  digest: string; description: string; inlets: RefPort[]; outlets: RefPort[];
  args: { name: string; type: string; optional: boolean; text: string }[];
  messages: { name: string; args: string[]; text: string }[];
};
type Full = Entry & { messages: RefDoc['messages'] };
let refdocs: Record<string, RefDoc> | null = null;
// For each object with no example, code that places it and its patch (src/generated/starters.json).
let starters: Record<string, { code: string; patch: unknown }> = {};
let refLoading: Promise<void> | null = null;
const loadRefdocs = () => (refLoading ??= Promise.all([
  import('../content/refdocs.json').then((m) => { refdocs = m.default as unknown as Record<string, RefDoc>; }),
  import('./generated/starters.json').then((m) => { starters = m.default as unknown as typeof starters; }),
]).then(() => undefined)
  .catch(() => { refdocs ??= {}; })); // offline: the panel still works with what it has
('requestIdleCallback' in window ? requestIdleCallback : setTimeout)(() => void loadRefdocs());

/** Placeholder port text ("in 1") says nothing a reader can use. */
const vague = (ps: { text: string }[]) => !ps.length || ps.every((p) => /^(in|out)(let)?\s*\d+$/i.test(p.text.trim()));

/** The entry with each gap filled from Max's reference page, if it has one. */
function withRef(found: Entry): Full {
  // No worked example: the starter takes its place, so the panel has the same tabs.
  // Filed under the object's own name, which may be another name in its box (mc.-~ is mc.minus~).
  const { merged, also } = sharedBoxes();
  const own = [found.name, merged.get(found.name) ?? '', ...(also.get(found.name) ?? [])].map((n) => starters[n]).find(Boolean);
  const e: Entry = found.examples.length || !own ? found : {
    ...found,
    examples: [{
      object: found.name, index: 0, starter: true, code: own.code, patch: own.patch, objects: [found.name],
      title: 'A starting point',
      note: `No worked example yet. This code places ${found.name} in a patch, ready to connect to other objects.`,
    }],
  };
  const r = refdocs?.[e.name];
  if (!r) return { ...e, messages: [] };
  const portsOf = (ours: Entry['inlets'], theirs: RefPort[]) => (vague(ours) && !vague(theirs) ? theirs : ours);
  return {
    ...e,
    digest: e.digest || r.digest,
    description: e.description || r.description,
    inlets: portsOf(e.inlets, r.inlets),
    outlets: portsOf(e.outlets, r.outlets),
    args: e.args.length ? e.args : r.args.map((a) => ({ name: a.name, type: a.type, optional: a.optional })),
    messages: r.messages,
  };
}

function messagesHtml(e: Full): string {
  if (!e.messages.length) return '';
  const rows = e.messages.map((m) =>
    `<tr><td>${esc(m.name)}${m.args.length ? ` <span class="opt">${esc(m.args.join(' '))}</span>` : ''}</td><td>${esc(m.text)}</td></tr>`).join('');
  return `<h3>Messages</h3><table class="ports messages">${rows}</table>`;
}

function usageHtml(e: Entry): string {
  // Max's data can list one argument twice, once per type it takes (overdrive~: int, float).
  const seen = new Map<string, Entry['args'][number]>();
  for (const a of e.args) {
    const had = seen.get(a.name);
    seen.set(a.name, had ? { name: a.name, type: [...new Set([...had.type.split('/'), ...a.type.split('/')])].join('/'), optional: had.optional && a.optional } : a);
  }
  const args = [...seen.values()].map((a) => {
    const n = esc(pyArg(a.name));
    return a.optional ? `<span class="opt" title="optional, ${esc(a.type)}">${n}</span>` : `<span title="${esc(a.type)}">${n}</span>`;
  }).join(', ');
  const call = e.stub ? `${esc(e.stub)}(${args ? ` ${args} ` : ''})` : `patch.place("${esc(e.name)}${e.args.length ? ' …' : ''}")`;
  const lines = [`<code class="usage">${call}</code>`];
  if (e.stub) lines.push(`<p class="hint">from <code>maxpylang.objects</code>; or as text: <code>patch.place("${esc(e.name)}${e.args.length ? ' …' : ''}")</code></p>`);
  if (!e.known) lines.push(`<p class="warn">maxpylang has no data for <code>${esc(e.name)}</code> yet: <code>place()</code> gives an unknown object with no inlets. See <a href="${BASE}guide/known-issues.html">known issues</a>.</p>`);
  else if (e.required.length) lines.push(`<p class="hint">${e.required.map((r) => `<code>${esc(pyArg(r))}</code>`).join(' and ')} ${e.required.length > 1 ? 'are' : 'is'} required: without it, maxpylang places an empty object with no inlets or outlets.</p>`);
  // An alias the browser player doesn't know by this name, of an object it does play (del, delay).
  const box = sharedBoxes().merged.get(e.name);
  const playsAs = !e.playable && box && findEntry(box)?.playable ? box : null;
  if (playsAs) lines.push(`<p class="hint">This browser player knows it as <code>${esc(playsAs)}</code>, so the example uses that name; in Max both work.</p>`);
  // An object Max no longer documents gets its own note (notes.json), not this one.
  else if (!e.playable && !(refdocs && Object.keys(refdocs).length && !refdocs[e.name])) lines.push(`<p class="warn">Plays in Max, but not in this browser player yet.</p>`);
  if (notes.note[e.name]) lines.push(`<p class="warn">${esc(notes.note[e.name])}</p>`);
  if (e.sameAs) lines.push(`<p class="hint"><code>${esc(e.name)}</code> and <code>${esc(e.sameAs)}</code> are two names for the same object, so they share examples.</p>`);
  return lines.join('');
}

function portsHtml(e: Entry): string {
  const row = (kind: string, ps: Entry['inlets']) => ps.map((p) =>
    `<tr><td>${kind} ${p.index}</td><td>${p.domain ? `<span class="rate ${p.domain}">${p.domain === 'signal' ? 'audio' : p.domain}</span>` : ''}</td><td>${esc(p.text)}</td></tr>`).join('');
  if (!e.inlets.length && !e.outlets.length) return '';
  return `<table class="ports">${row('in', e.inlets)}${row('out', e.outlets)}</table>`;
}

/** Which part of the example fills the panel's stage; kept as you move between objects. */
type Stage = 'patch' | 'code' | 'ref';
let stageView: Stage = 'ref';

let panelToken = 0;
function showPanel(name: string, index: number): void {
  const token = ++panelToken;
  if (!refdocs) { void loadRefdocs().then(() => { if (token === panelToken) showPanel(name, index); }); return; }
  const found = findEntry(name);
  if (!found) { panel.hidden = true; return; }
  const entry = withRef(found);
  const example = entry.examples[index] ?? entry.examples[0] ?? null;
  const key = example ? `${entry.name}/${example.index}` : entry.name;
  const kept = edits.get(key);
  const keptRun = kept?.ran && kept.ran.code === kept.code ? kept.ran : undefined;
  shown = { entry, example, key, code: kept?.code ?? example?.code ?? '', patch: keptRun?.patch ?? example?.patch ?? null };

  editor?.destroy(); editor = null;
  stopScope?.(); stopScope = null;
  pane?.destroy(); pane = null;
  document.querySelectorAll('.chip.active').forEach((c) => c.classList.remove('active'));
  // The box for this object, which may carry it as its second name (!-~ in rminus~'s box).
  document.querySelectorAll(`.chip[data-names~="${CSS.escape(entry.name)}"]`).forEach((c) => c.classList.add('active'));

  const tabs = entry.examples.map((x) => {
    const edited = edits.has(`${entry.name}/${x.index}`);
    return `<a class="tab${x === example ? ' on' : ''}${edited ? ' edited' : ''}" href="${route(entry.name, x.index)}" title="${esc(x.title)}${edited ? ' (edited)' : ''}">${x.index}</a>`;
  }).join('');

  panel.hidden = false;
  panel.style.setProperty('--c', entry.color);
  const reference = `<h3>Usage</h3>
    ${usageHtml(entry)}
    ${entry.description ? `<h3>About</h3><p class="desc">${esc(entry.description)}</p>` : ''}
    ${portsHtml(entry)}
    ${messagesHtml(entry)}`;
  const starter = !!example?.starter;
  const silent = example && !starter ? silentReason(entry.name, example.patch) : null;
  const viewTab = (v: Stage, label: string) =>
    `<button class="view-tab${v === stageView ? ' on' : ''}" role="tab" data-view="${v}" aria-selected="${v === stageView}">${label}</button>`;
  panel.innerHTML = `
    <a class="close" href="#" title="Close">✖</a>
    <h2 class="name">${esc(entry.name)}</h2>
    <p class="digest">${esc(entry.digest)}</p>
    ${example ? `
      <div class="views" role="tablist" aria-label="Show">${viewTab('ref', 'Reference')}${viewTab('code', 'Code')}${viewTab('patch', 'Patch')}</div>
      <div class="ex-stage">
        <div class="view" data-view="patch" role="tabpanel"><div class="patch-host" aria-label="The example's patch"></div></div>
        <div class="view" data-view="code" role="tabpanel"><div class="editor"></div></div>
        <div class="view ref" data-view="ref" role="tabpanel">${reference}</div>
      </div>
      <div class="bar">
        ${entry.examples.length > 1 ? `<div class="tabs" title="Examples">${tabs}</div>` : ''}
        ${starter ? '<span class="bar-gap"></span>' : `<canvas class="scope" aria-label="Live waveform and spectrum"></canvas>
        <label class="volume" title="Volume"><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M2 6h3l4-3v10l-4-3H2z" fill="currentColor"/><path d="M11 5.5a3.5 3.5 0 0 1 0 5M12.8 3.5a6 6 0 0 1 0 9" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg><input type="range" min="0" max="1" step="0.01" aria-label="Volume" /></label>`}
        <div class="buttons">
          ${starter ? '<button class="play run" title="Run the code and draw its patch (Ctrl+Enter or ⌘+Enter)">Run</button>'
            : '<button class="play" title="Play / stop (Ctrl+Enter or ⌘+Enter)">▶</button>'}
          <button class="reset" title="Undo your edits">↺</button>
          <button class="copy" title="Copy the code">⧉</button>
          <button class="studio" title="Open this patch in MaxPyStudio">↗</button>
        </div>
      </div>
      <p class="ex-title"><b>${esc(example.title)}</b> ${esc(example.note)}</p>
      ${silent ? `<p class="warn graph-only">${esc(silent)}</p>` : ''}
      <p class="status">${silent ? 'Press ▶ to build it and run maxpylang\'s checks.' : ''}</p>
      <ul class="warnings" hidden></ul>`
    : `<p class="none">${esc(notes.noExample[entry.name] ?? 'No example for this object yet.')}</p>${reference}`}`;
  panel.dataset.view = stageView;
  panel.querySelectorAll<HTMLButtonElement>('.view-tab').forEach((b) => b.addEventListener('click', () => {
    stageView = b.dataset.view as Stage;
    panel.dataset.view = stageView;
    panel.querySelectorAll('.view-tab').forEach((t) => { t.classList.toggle('on', t === b); t.setAttribute('aria-selected', String(t === b)); });
    if (stageView === 'code') editor?.requestMeasure();
  }));

  panel.querySelector('.close')!.addEventListener('click', (ev) => { ev.preventDefault(); closePanel(); });
  if (!example) return;

  const status = panel.querySelector('.status') as HTMLElement;
  const setStatus = (text: string, kind = '') => { status.textContent = text; status.className = 'status ' + kind; };
  const warnList = panel.querySelector('.warnings') as HTMLUListElement;
  const showWarnings = (found: string[]) => {
    warnList.hidden = found.length === 0;
    warnList.innerHTML = found.map((w) => {
      const [kind, ...rest] = w.split(': ');
      return `<li><b>${esc(kind)}</b> ${esc(rest.join(': '))}</li>`;
    }).join('');
  };
  const markTab = () => {
    const tab = panel.querySelector(`.tab[href="${CSS.escape(route(entry.name, example.index))}"]`);
    tab?.classList.toggle('edited', edits.has(key));
  };
  // Box ids (obj-1, obj-2…) repeat across patches, so mount the engine's live widgets
  // only while this example is the one playing.
  pane = new PatchPane(panel.querySelector('.patch-host') as HTMLElement, {
    widgetFor: (id) => (playing() === key ? builtWidget(id) : undefined),
    onExpand: () => openExpanded(entry, key, () => shown?.code ?? example.code, () => shown?.patch ?? example.patch),
  });
  const drawPatch = (p: unknown) => {
    pane?.show(p);
    if (expanded?.key === key) expanded.showPatch(p);
  };
  drawPatch(shown.patch);
  if (kept) {
    setStatus(keptRun ? 'Your edited code, as you left it. ↺ goes back to the original.'
      : 'Your edited code, as you left it (not run yet). ↺ goes back to the original.');
    showWarnings(keptRun?.warnings ?? []);
  }

  editor = mountEditor(panel.querySelector('.editor') as HTMLElement, shown.code, {
    onRun: () => void runOrStop(true),
    onChange: (text) => {
      if (!shown) return;
      shown.code = text;
      if (text === example.code) edits.delete(key);
      else edits.set(key, { ...edits.get(key), code: text });
      saveEdits();
      markTab();
      if (expanded?.key === key) expanded.showCode(text);
    },
  });
  const scope = panel.querySelector('.scope') as HTMLCanvasElement | null;
  if (scope) stopScope = mountScope(scope, () => entry.color, () => playing() === key);

  const vol = panel.querySelector('.volume input') as HTMLInputElement | null;
  if (vol) vol.value = String(getVolume());
  vol?.addEventListener('input', () => {
    setVolume(Number(vol!.value));
    try { localStorage.setItem('reference-volume', vol.value); } catch { /* private mode: just don't remember */ }
  });

  const playBtn = panel.querySelector('.play') as HTMLButtonElement;
  const syncButton = () => {
    if (!starter) playBtn.textContent = playing() === key ? '■' : '▶';
    // "Playing…" is wrong once it stops; the line stays (empty), so nothing moves.
    if (playing() !== key && status.textContent?.startsWith('Playing')) setStatus('');
    pane?.refreshWidgets();
  };
  syncButton();

  async function runOrStop(forceRun = false): Promise<void> {
    if (!shown) return;
    if (playing() === key && !forceRun) { await stop(); return; }
    const edited = shown.code !== example!.code;
    try {
      let patch = example!.patch;
      let found: string[] = [];
      if (edited) {
        const code = shown.code;
        const last = edits.get(key)?.ran;
        if (last && last.code === code) {
          ({ patch, warnings: found } = last); // ran this exact code before: no need to compile again
        } else {
          setStatus(pythonLoaded() ? 'Running your code…' : 'Loading Python in the browser (a few seconds, first time only)…');
          patch = await compile(wrapForChecks(code));
          found = takeWarnings(patch);
          const e = edits.get(key);
          if (e) e.ran = { code, patch, warnings: found };
        }
        drawPatch(patch);
      }
      showWarnings(found);
      shown.patch = patch;
      if (example!.starter) {
        // One object on its own makes no sound: running a starter only builds it.
        if (playing()) await stop();
        setStatus(`Built: the patch is under Patch.${found.length ? ` maxpylang's checks found ${found.length === 1 ? 'a problem' : `${found.length} problems`}:` : ''}`,
          found.length ? 'warn-status' : 'ok');
        return;
      }
      const silent = silentReason(entry!.name, patch);
      if (silent) {
        // Graph-only: the patch is real maxpylang output, but the browser can't run part of it.
        if (playing()) await stop();
        setStatus(`Built${edited ? ' your edited code' : ''}: the patch is under Patch. ${edited ? silent : 'It plays in Max, not here.'}`
          + (edited ? (found.length ? ` maxpylang's checks found ${found.length === 1 ? 'a problem' : `${found.length} problems`}:` : " maxpylang's checks found no problems.") : ''),
          found.length ? 'warn-status' : '');
        return;
      }
      await play(key, patch);
      // The ■ button and the moving wave already say it's playing; only edited code gets a word.
      setStatus(!edited ? ''
        : found.length ? `Playing your edited code. maxpylang's checks found ${found.length === 1 ? 'a problem' : `${found.length} problems`}:`
        : "Playing your edited code. maxpylang's checks found no problems.", found.length ? 'warn-status' : 'ok');
      if (getVolume() === 0 && !found.length) setStatus('Playing, but the volume is at 0: drag the slider up to hear it.', 'warn-status');
    } catch (err) {
      showWarnings([]);
      if (err instanceof LoadError) console.warn('Python failed to start:', err.detail);
      setStatus(err instanceof LoadError ? err.message : lastLine(String((err as Error).message ?? err)), 'error');
    }
  }

  playBtn.addEventListener('click', () => void runOrStop());
  panel.querySelector('.reset')!.addEventListener('click', () => {
    editor?.dispatch({ changes: { from: 0, to: editor.state.doc.length, insert: example.code } });
    edits.delete(key);
    saveEdits();
    markTab();
    if (shown) shown.patch = example.patch;
    drawPatch(example.patch);
    showWarnings([]);
    setStatus('Back to the original example.');
  });
  panel.querySelector('.copy')!.addEventListener('click', async () => {
    await navigator.clipboard.writeText(shown?.code ?? example.code);
    setStatus('Copied.');
  });
  panel.querySelector('.studio')!.addEventListener('click', async () => {
    const link = await buildPermalink(layoutForReading(shown?.patch ?? example.patch), STUDIO);
    window.open(link.url, '_blank', 'noopener');
  });
  unsubscribe?.();
  unsubscribe = onChange(syncButton);
}

let unsubscribe: (() => void) | null = null;

// ---------- expanded: the patch beside its code ----------

let expanded: {
  el: HTMLElement; pane: PatchPane; key: string; off: () => void;
  showPatch(p: unknown): void; showCode(text: string): void;
} | null = null;

function closeExpanded(): void {
  if (!expanded) return;
  expanded.off();
  expanded.pane.destroy();
  expanded.el.remove();
  expanded = null;
}

function openExpanded(entry: Entry, key: string, code: () => string, patch: () => unknown): void {
  closeExpanded();
  const el = document.createElement('div');
  el.className = 'expanded';
  el.style.setProperty('--c', entry.color);
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-label', `${entry.name}: patch and code`);
  el.innerHTML = `
    <header><h2>${esc(entry.name)}</h2>
      <button class="play" title="Play / stop">${playing() === key ? '■' : '▶'}</button>
      <button class="close" title="Close (Esc)">✖</button></header>
    <div class="cols"><div class="big-patch"></div><pre class="code-view"></pre></div>`;
  document.body.appendChild(el);
  (el.querySelector('.code-view') as HTMLElement).textContent = code();
  const bigPane = new PatchPane(el.querySelector('.big-patch') as HTMLElement, {
    widgetFor: (id) => (playing() === key ? builtWidget(id) : undefined),
  });
  bigPane.show(patch());
  const playBtn = el.querySelector('.play') as HTMLButtonElement;
  playBtn.addEventListener('click', () => (panel.querySelector('.play') as HTMLButtonElement | null)?.click());
  const offChange = onChange(() => { playBtn.textContent = playing() === key ? '■' : '▶'; bigPane.refreshWidgets(); });
  const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeExpanded(); };
  document.addEventListener('keydown', onKey);
  el.querySelector('.close')!.addEventListener('click', closeExpanded);
  const codeView = el.querySelector('.code-view') as HTMLElement;
  expanded = {
    el, pane: bigPane, key,
    off: () => { offChange(); document.removeEventListener('keydown', onKey); },
    // The panel calls these on every run and every edit, so this view always matches it.
    showPatch: (p) => bigPane.show(p),
    showCode: (text) => { codeView.textContent = text; },
  };
}

// For tests (as web/ exposes window.__patcher): set the editor's text without typing.
(window as unknown as { __reference: object }).__reference = {
  setCode(text: string) { editor?.dispatch({ changes: { from: 0, to: editor.state.doc.length, insert: text } }); },
  code: () => editor?.state.doc.toString() ?? null,
  playing,
  engine: engineForTests,
};
onStatus((message) => {
  const s = panel.querySelector('.status');
  if (s && !s.classList.contains('error')) s.textContent = message;
});

function onRoute(): void {
  const m = location.hash.match(/^#objects\/([^/]+)(?:\/(\d+))?/);
  if (!m) {
    void stop();
    editor?.destroy(); editor = null;
    stopScope?.(); stopScope = null;
    pane?.destroy(); pane = null;
    closeExpanded();
    panel.hidden = true;
    document.querySelectorAll('.chip.active').forEach((c) => c.classList.remove('active'));
    return;
  }
  const name = decodeURIComponent(m[1]);
  if (shown && playing() && !playing()!.startsWith(name + '/')) void stop();
  showPanel(name, Number(m[2] ?? 0));
}

// On a narrow screen the panel sits above the list (style.css), so opening one moves the page
// to it, and closing it goes back to the object you came from.
const stacked = window.matchMedia('(max-width: 900px)');

// Close without `location.hash = ''`, which scrolls the page to the top. Back still reopens it.
function closePanel(): void {
  const from = document.querySelector<HTMLElement>('.chip.active');
  history.pushState(history.state, '', location.pathname + location.search);
  onRoute();
  if (stacked.matches && from) from.scrollIntoView({ block: 'center' });
}

const saved = savedVolume();
if (saved !== null) setVolume(saved);

renderList();
window.addEventListener('hashchange', () => {
  if (location.hash === '#objects') { void zoomOut(true); toDocs(); }
  onRoute();
  if (stacked.matches && !panel.hidden) panel.scrollIntoView({ block: 'start' });
});

// Back (or a reload) returns to the view you left: as far down the page, with the same groups
// open. The browser's own restoring can't do it: it runs before the list is built, and a page
// left from an object (#objects/...) would otherwise open as a link to that object, at the top
// of the docs. So each history entry keeps its view, saved as you scroll and when you leave.
type View = { y: number; open: string[] };
history.scrollRestoration = 'manual';
const saveView = () => {
  const open = [...catsEl.querySelectorAll<HTMLDetailsElement>('details.cat')].filter((d) => d.open).map((d) => d.dataset.cat!);
  history.replaceState({ ...(history.state ?? {}), view: { y: Math.round(window.scrollY), open } satisfies View }, '');
};
let saveTimer = 0;
window.addEventListener('scroll', () => { clearTimeout(saveTimer); saveTimer = window.setTimeout(saveView, 150); }, { passive: true });
catsEl.addEventListener('toggle', saveView, true);
window.addEventListener('pagehide', saveView);

const nav = performance.getEntriesByType?.('navigation')[0] as PerformanceNavigationTiming | undefined;
const view: View | undefined = history.state?.view;
onRoute();
if (view && (nav?.type === 'back_forward' || nav?.type === 'reload')) {
  catsEl.querySelectorAll<HTMLDetailsElement>('details.cat').forEach((d) => { d.open = view.open.includes(d.dataset.cat!); });
  if (view.y > 0) void zoomOut(true);
  requestAnimationFrame(() => window.scrollTo(0, view.y));
} else if (/^#objects(\/|$)/.test(location.hash)) { void zoomOut(true); toDocs(false); }

// "Objects" goes to the list, below the landing, and stays there (scroll up for the intro).
// The home square reloads the page at its top, the landing.
app.querySelector('.top a.objects')!.addEventListener('click', (ev) => { ev.preventDefault(); void zoomOut(true); toDocs(); });
app.querySelector('.top a.home')!.addEventListener('click', (ev) => {
  ev.preventDefault();
  history.replaceState(null, '', BASE); // no saved view, so the reload starts at the top
  location.reload();
});
