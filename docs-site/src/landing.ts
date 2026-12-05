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

export function mountLanding(stage: HTMLElement, cats: Category[], total: number, base: string, onPick: (category: string) => void, toDocs: () => void): void {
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
              <p class="w-text">MaxPyLang uses Python to generate and edit Max patches, so you can move freely between code and the patcher: place a hundred objects in a loop, wire them by rule, make random patches, or have a coding agent build one for you.</p>
              <p class="w-text">To get started:</p>
              <ol class="w-steps">
                <li>Scroll down to see every kind of Max object</li>
                <li>Click one and press ▶ to hear its example</li>
                <li>Change a number in the code and run it again</li>
              </ol>
              <p class="w-slash" aria-hidden="true">////////////////////////////////////////////////////////////////</p>
              <p class="w-links">
                <button class="w-go" type="button">Open the docs →</button>
                <a href="${base}guide/getting-started.html">Getting started</a>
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
  const tileEls = [...stage.querySelectorAll('.w-tile')] as HTMLElement[];
  const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

  // How much to scale the world so the box fills the screen, and how far each tile is from the
  // box (tiles nearer the box fill first).
  let start = 1;
  let delays: number[] = [];
  const measure = () => {
    world.style.transform = 'none';
    world.style.setProperty('--g', '1');
    const v = view.getBoundingClientRect(), b = box.getBoundingClientRect();
    start = Math.max(1, Math.min((v.width * 0.82) / b.width, (v.height * 0.84) / b.height));
    const cx = b.left + b.width / 2, cy = b.top + b.height / 2;
    const far = Math.hypot(v.width, v.height) / 2;
    delays = tileEls.map((t) => {
      const r = t.getBoundingClientRect();
      return 0.45 * clamp(Math.hypot(r.left + r.width / 2 - cx, r.top + r.height / 2 - cy) / far);
    });
    draw();
  };

  // p: 0 at the top of the page, 1 once the stage has scrolled through.
  const progress = () => {
    const span = stage.offsetHeight - window.innerHeight;
    return span > 0 ? clamp(-stage.getBoundingClientRect().top / span) : 1;
  };

  // The picture follows the scroll a little behind, easing toward it, so each notch of a mouse
  // wheel (which jumps the page) becomes a glide, in either direction.
  let raf = 0;
  let eased = still ? 1 : progress();
  const draw = () => {
    cancelAnimationFrame(raf); // one loop at a time, however draw was called
    raf = 0;
    const target = still ? 1 : progress();
    eased += (target - eased) * 0.14;
    if (Math.abs(target - eased) < 0.0004) eased = target;
    else raf = requestAnimationFrame(draw);
    const p = eased;
    const z = ease(clamp((p - 0.08) / 0.72)); // the zoom runs from 8% to 80% of the stage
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
  const ask = () => { if (!raf) raf = requestAnimationFrame(draw); };

  measure();
  window.addEventListener('scroll', ask, { passive: true });
  window.addEventListener('resize', measure);
  document.fonts?.ready.then(measure);

  stage.querySelector('.w-go')!.addEventListener('click', toDocs);
  // Once the window is a tile, the whole tile opens the docs.
  box.addEventListener('click', (e) => { if (stage.classList.contains('zoomed') && !(e.target as HTMLElement).closest('a')) toDocs(); });
  stage.addEventListener('click', (e) => {
    const t = (e.target as HTMLElement).closest('.w-tile') as HTMLElement | null;
    if (t?.dataset.cat && Number(t.style.getPropertyValue('--f')) > 0.5) onPick(t.dataset.cat);
  });
}
