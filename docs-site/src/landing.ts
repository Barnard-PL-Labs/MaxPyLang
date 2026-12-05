// The front page: a light window in the middle of the screen saying what MaxPyLang is, over a
// soft field of the categories' colours. Scrolling zooms out: the field sharpens into one tile
// per main category, with its drawing, until the window is one tile in the mosaic; then the page
// scrolls on into the docs. "Open the docs" goes straight there; a filled tile opens its category.
//
// The "world" is a grid the size of the screen with the window at its centre. It starts scaled
// up so the window fills most of the screen and scales down to 1 as you scroll. The window's
// own contents are scaled back by the same amount, so its text is always drawn at its real size
// and stays sharp; it shows the full introduction while big and, once small, a short one with
// the MaxPyLang fish.

import type { Category } from './entries';
import { ICONS, MORE } from './icons';
import fish from './assets/fish.png';

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

// Only the main categories get a tile, in a hand-made layout of big and small tiles around the
// window; the rest are in the list below. Each tile's place is a grid-area (row/col/row/col) on a
// 6 x 4 grid on wide screens, with the window in the middle 2 x 2, and on a 4 x 8 grid on phones,
// with the window in the middle 2 x 4 so it is tall enough for its text.
const TILES: [name: string, wide: string, narrow: string][] = [
  ['Oscillators', '1/1/2/3', '1/1/2/3'],
  ['Noise', '1/3/2/4', '1/3/2/4'],
  ['Output', '1/4/2/6', '1/4/3/5'],
  ['Max for Live', '1/6/3/7', '2/1/3/2'],
  ['Signal math', '2/1/3/2', '2/2/3/4'],
  ['Filters', '2/2/4/3', '3/1/5/2'],
  ['Envelopes', '2/5/3/6', '3/4/5/5'],
  ['Delay', '3/1/4/2', '5/1/7/2'],
  ['Dynamics', '3/5/4/7', '5/4/7/5'],
  ['Samples', '4/1/5/3', '7/1/8/3'],
  ['Routing', '4/3/5/4', '7/3/8/4'],
  ['Analysis', '4/4/5/5', '7/4/9/5'],
  ['Math', '4/5/5/6', '8/1/9/2'],
  ['Logic', '4/6/5/7', '8/2/9/4'],
];
const BOX = { wide: '2/3/4/5', narrow: '3/2/7/4' };

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const ease = (x: number) => x * x * (3 - 2 * x);

export function mountLanding(stage: HTMLElement, cats: Category[], total: number, onPick: (category: string) => void, toDocs: () => void): (instant?: boolean) => Promise<void> {
  const byName = new Map(cats.map((c) => [c.name, c]));
  const shown = TILES.flatMap(([name, wide, narrow]) => {
    const c = byName.get(name);
    return c ? [{ c, wide, narrow }] : [];
  });
  stage.innerHTML = `
    <div class="stage-view">
      <div class="world" style="--box:${BOX.wide};--mbox:${BOX.narrow}">
        ${shown.map(({ c, wide, narrow }) => `<button class="w-tile" tabindex="-1" style="--cat:${c.color};--a:${wide};--ma:${narrow}" data-cat="${esc(c.name)}">
          <span class="tile-name">${esc(c.name)}</span>
          <span class="tile-count">${c.entries.length}</span>
          <svg class="tile-icon" viewBox="0 0 64 64" aria-hidden="true">${ICONS[c.name] ?? MORE}</svg>
        </button>`).join('')}
        <div class="w-box">
          <div class="w-inner">
            <div class="w-full">
              <h1 class="w-title">maxpylang</h1>
              <p class="w-kicker">Max patches, written in Python</p>
              <p class="w-slash" aria-hidden="true">////////////////////////////////////////////////////////////////</p>
              <p class="w-text">MaxPyLang writes Max patches from Python. A script places objects and connects them, and saves a <code>.maxpat</code> that opens in Max like any patch you made by hand, or a device for Ableton Live. It is free and open source, for beginners and experts alike.</p>
              <p class="w-text">To get started:</p>
              <ol class="w-steps">
                <li>Install it: <code>pip install maxpylang</code></li>
                <li>Save this as <code>hello.py</code> and run <code>python hello.py</code>:
<pre class="w-code"><span class="k">import</span> maxpylang <span class="k">as</span> mp
<span class="k">from</span> maxpylang.objects <span class="k">import</span> cycle_tilde, ezdac_tilde

patch = mp.MaxPatch()
osc = patch.place(cycle_tilde(<span class="n">440</span>))[<span class="n">0</span>]
dac = patch.place(ezdac_tilde)[<span class="n">0</span>]
patch.connect((osc.outs[<span class="n">0</span>], dac.ins[<span class="n">0</span>]))
patch.save(<span class="s">"hello"</span>)</pre></li>
                <li>Open <code>hello.maxpat</code> in Max and click the speaker to hear 440 Hz</li>
              </ol>
              <p class="w-slash" aria-hidden="true">////////////////////////////////////////////////////////////////</p>
              <p class="w-text">Every Max object is a Python name with its inlets and outlets (<code>cycle~</code> is <code>cycle_tilde</code>), so your editor completes them and flags a wrong cord as you type. MaxPyLang can be used:</p>
              <ul class="w-uses">
                <li>to place and wire hundreds of objects in a loop</li>
                <li>to make random patches, or patches built by a rule</li>
                <li>to build Max for Live devices for Ableton Live</li>
                <li>to open a patch it saved and keep editing it in code</li>
                <li>with a coding agent (Claude Code, Cursor, Codex), which reads <a href="llms-full.txt">these docs as one file</a></li>
              </ul>
              <p class="w-text">Below are all ${total.toLocaleString('en')} objects it can place: click one and press ▶ to hear an example, then change the code and run it again.</p>
              <p class="w-text w-more">More in the <a href="guide/getting-started.html">guide</a>, the <a href="tutorial.html">tutorial</a> and the <a href="API/API.html">API reference</a>. Made by the Barnard Programming Languages Lab; on <a href="https://pypi.org/project/maxpylang/">PyPI</a> and <a href="https://github.com/Barnard-PL-Labs/MaxPyLang">GitHub</a>.</p>
              <p class="w-slash" aria-hidden="true">////////////////////////////////////////////////////////////////</p>
              <p class="w-links">
                <button class="w-go" type="button">Open the docs →</button>
                <a href="https://github.com/Barnard-PL-Labs/MaxPyLang">GitHub</a>
              </p>
            </div>
            <div class="w-compact" aria-hidden="true">
              <span class="w-title">maxpylang</span>
              <span class="w-kicker">${total.toLocaleString('en')} Max objects</span>
              <span class="w-open">Open the docs →</span>
              <img class="w-fish" src="${fish}" alt="" />
              <span class="w-water"></span>
            </div>
          </div>
        </div>
      </div>
    </div>`;

  const view = stage.querySelector('.stage-view') as HTMLElement;
  const world = stage.querySelector('.world') as HTMLElement;
  const box = stage.querySelector('.w-box') as HTMLElement;
  const full = stage.querySelector('.w-full') as HTMLElement;
  const tileEls = [...stage.querySelectorAll('.w-tile')] as HTMLElement[];
  const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

  // How much to scale the world so the window fills the screen, how much wider than its tile
  // the window starts (so the opening view uses the screen's width), and how far each tile is
  // from the window (tiles nearer it fill first).
  let start = 1;
  let delays: number[] = [];
  const measure = () => {
    world.style.transform = 'none';
    world.style.setProperty('--g', '1');
    const v = view.getBoundingClientRect(), b = box.getBoundingClientRect();
    start = Math.max(1, Math.min((v.width * 0.9) / b.width, (v.height * 0.86) / b.height));
    world.style.setProperty('--bleed', `${Math.max(0, ((v.width * 0.9) / start - b.width) / 2)}px`);
    const cx = b.left + b.width / 2, cy = b.top + b.height / 2;
    const far = Math.hypot(v.width, v.height) / 2;
    delays = tileEls.map((t) => {
      const r = t.getBoundingClientRect();
      return 0.45 * clamp(Math.hypot(r.left + r.width / 2 - cx, r.top + r.height / 2 - cy) / far);
    });
    draw();
  };

  // Two states, as on a brand site: zoomed in on the window (0) or zoomed out to the mosaic (1),
  // and never in between. A scroll, swipe or key at the top of the page plays the whole move
  // from one to the other; only once zoomed out does the page scroll on into the docs.
  let z = 0, state = 0, animating = false;
  // The gesture that started a zoom (a trackpad's momentum goes on long after the zoom ends)
  // never carries on into scrolling the page: a new scroll has to start after a pause.
  // A scroll the other way is a new gesture at once (so you can zoom straight back). One the same
  // way is new after a pause, or, once the zoom is over, when it speeds up again: a swipe has
  // done speeding up by then and only coasts, slowing down, so a jump in speed is a new swipe.
  let gestureSpent = false, lastWheel = 0, gestureDir = 0, slowest = Infinity, touchSpent = false;
  const draw = () => {
    const s = Math.pow(start, 1 - z); // even steps in zoom, as a camera pulls back
    world.style.transform = `scale(${s})`;
    world.style.setProperty('--s', String(s));
    world.style.setProperty('--g', String(z));
    // The full introduction while the window is big, the short one once it is a tile: one fades
    // out completely before the other fades in, so they never show on top of each other.
    world.style.setProperty('--full', String(clamp((0.5 - z) / 0.25)));
    world.style.setProperty('--compact', String(clamp((z - 0.6) / 0.25)));
    tileEls.forEach((t, i) => {
      const f = ease(clamp((z - delays[i]) / 0.45));
      t.style.setProperty('--f', f.toFixed(3));
      t.tabIndex = f > 0.9 ? 0 : -1;
    });
    stage.classList.toggle('zoomed', z > 0.95);
  };

  const inOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  let run = 0;
  const go = (to: 0 | 1): Promise<void> => new Promise((done) => {
    const me = ++run;
    state = to;
    gestureSpent = true; touchSpent = true; gestureDir = to === 1 ? 1 : -1;
    if (still) { z = to; draw(); done(); return; }
    animating = true;
    const from = z, t0 = performance.now(), ms = 620 * Math.abs(to - from) + 1;
    const step = (now: number) => {
      if (me !== run) { done(); return; } // a newer zoom took over
      const k = clamp((now - t0) / ms);
      z = from + (to - from) * inOut(k);
      draw();
      if (k < 1) requestAnimationFrame(step);
      else { animating = false; slowest = Infinity; done(); }
    };
    requestAnimationFrame(step);
  });

  const atTop = () => window.scrollY <= 1;
  // The opening window's text is longer than the window: a scroll over it moves the text, and
  // only a new scroll once it is at its end zooms out (the one that reached the end stops there).
  let textAt = -Infinity;
  const scrollsText = (dy: number, now: number) => {
    const room = dy > 0 ? full.scrollHeight - full.clientHeight - full.scrollTop : full.scrollTop;
    if (room > 1) { full.scrollTop += dy; textAt = now; return true; }
    if (now - textAt < 160) { textAt = now; return true; }
    return false;
  };
  let pull = 0, pullAt = 0, topSince = atTop() ? 0 : Infinity;
  window.addEventListener('wheel', (e) => {
    const now = performance.now(), quiet = now - lastWheel, dir = Math.sign(e.deltaY);
    const abs = Math.abs(e.deltaY);
    if (!animating) slowest = Math.min(slowest, abs);
    const fresh = quiet > 160 || (dir !== 0 && dir !== gestureDir) || (!animating && abs > 6 && abs > slowest * 2.5 + 4);
    lastWheel = now;
    if (gestureSpent && fresh) gestureSpent = false;
    // Turning round mid-zoom plays it back the other way from where it is.
    if (animating && !gestureSpent && atTop() && dir === -gestureDir) { e.preventDefault(); void go(state === 1 ? 0 : 1); return; }
    if (animating || gestureSpent) { if (atTop()) e.preventDefault(); return; }
    if (!atTop()) return;
    if (state === 0 && scrollsText(e.deltaY, now)) { e.preventDefault(); return; } // the window's text scrolls first
    if (state === 0) {
      e.preventDefault();
      if (e.deltaY > 2) void go(1);
    } else if (e.deltaY < 0 && performance.now() - topSince > 400) {
      // Back up past the top: zoom in again, after a deliberate pull (not a fling's leftovers).
      if (performance.now() - pullAt > 250) pull = 0;
      pull += e.deltaY; pullAt = performance.now();
      if (pull < -15) { e.preventDefault(); pull = 0; void go(0); }
    }
  }, { passive: false });

  let touchY = 0;
  window.addEventListener('touchstart', (e) => { touchY = e.touches[0].clientY; touchSpent = false; }, { passive: true });
  window.addEventListener('touchmove', (e) => {
    if (!atTop()) return;
    const dy = touchY - e.touches[0].clientY; // > 0: swiping up, to go down the page
    if (animating || touchSpent) { e.preventDefault(); return; }
    if (state === 0 && (e.target as HTMLElement).closest?.('.w-full') && (dy > 0 ? full.scrollHeight - full.clientHeight - full.scrollTop : full.scrollTop) > 1) return;
    if (state === 0 && dy > 0) { e.preventDefault(); if (dy > 30) void go(1); }
    else if (state === 1 && dy < -40) { e.preventDefault(); void go(0); }
  }, { passive: false });

  window.addEventListener('keydown', (e) => {
    if (!atTop() || animating || (e.target as HTMLElement).closest?.('input, textarea, .cm-editor')) return;
    const down = ['ArrowDown', 'PageDown', ' ', 'End'].includes(e.key);
    const up = ['ArrowUp', 'PageUp', 'Home'].includes(e.key);
    if (state === 0 && down) { e.preventDefault(); void go(1); }
    else if (state === 1 && up) { e.preventDefault(); void go(0); }
  });

  window.addEventListener('scroll', () => {
    if (atTop()) { if (topSince === Infinity) topSince = performance.now(); }
    else {
      topSince = Infinity;
      // Got below the landing some other way (the scroll bar, a link): be zoomed out there.
      if (state === 0 && !animating) { state = 1; z = 1; draw(); }
    }
  }, { passive: true });

  if (!atTop()) { state = 1; z = 1; }
  measure();
  window.addEventListener('resize', measure);
  document.fonts?.ready.then(measure);

  // "Open the docs" plays the zoom out first, then scrolls down to the docs.
  stage.querySelector('.w-go')!.addEventListener('click', () => { void go(1).then(toDocs); });
  // Once the window is a tile, the whole tile opens the docs.
  box.addEventListener('click', (e) => { if (stage.classList.contains('zoomed') && !(e.target as HTMLElement).closest('a')) toDocs(); });
  stage.addEventListener('click', (e) => {
    const t = (e.target as HTMLElement).closest('.w-tile') as HTMLElement | null;
    if (t?.dataset.cat && Number(t.style.getPropertyValue('--f')) > 0.5) onPick(t.dataset.cat);
  });

  /** Zoom out (playing the move unless told not to). */
  return (instant = false) => {
    if (state === 1 && z === 1) return Promise.resolve();
    if (instant) { state = 1; z = 1; draw(); return Promise.resolve(); }
    return go(1);
  };
}
