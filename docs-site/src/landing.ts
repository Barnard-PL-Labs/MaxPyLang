// The front page: a light window in the middle of the screen saying what MaxPyLang is, over a
// soft field of the categories' colours. Scrolling zooms out: the field sharpens into one tile
// per category, with its drawing, until the window is one tile in the mosaic; then the page
// scrolls on into the docs. "Open the docs" goes straight there; a filled tile opens its category.
//
// The "world" is a grid the size of the screen with the window at its centre. It starts scaled
// up so the window fills most of the screen and scales down to 1 as you scroll. The window's
// own contents are scaled back by the same amount, so its text is always drawn at its real size
// and stays sharp; it shows the full introduction while big and, once small, a short one with
// the MaxPyLang fish and the lab's (Formal Methods & Reasoning Group) logo.

import type { Category } from './entries';
import { ICONS, MORE } from './icons';
import fish from './assets/fish.png';
import labLogo from './assets/lab-logo.png';

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

// The window sits in the middle 2 x 2 of a 6 x 6 grid (the middle 2 x 4 of a 4 x 8 grid on
// phones, so it is tall enough for its text); every category gets a tile around it, in order,
// and the biggest categories take two cells, so the tiles fill the grid exactly: 32 cells around
// the window on wide screens, 24 on phones.
const BOX = { wide: '3/3/5/5', narrow: '3/2/7/4' };
const CELLS = { wide: 32, narrow: 24 };

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const ease = (x: number) => x * x * (3 - 2 * x);

export function mountLanding(stage: HTMLElement, cats: Category[], total: number, base: string, onPick: (category: string) => void, toDocs: () => void): void {
  const bySize = cats.map((_, i) => i).sort((a, b) => cats[b].entries.length - cats[a].entries.length);
  // As many of the biggest categories take two cells side by side as there are cells to spare.
  const wides = Math.max(0, CELLS.wide - cats.length), narrows = Math.max(0, CELLS.narrow - cats.length);
  const spanOf = (i: number) => {
    const rank = bySize.indexOf(i);
    return [rank < wides ? 'w-wide' : '', rank < narrows ? 'm-wide' : ''].join(' ');
  };
  stage.innerHTML = `
    <div class="stage-view">
      <div class="world" style="--box:${BOX.wide};--mbox:${BOX.narrow}">
        ${cats.map((c, i) => `<button class="w-tile ${spanOf(i)}" tabindex="-1" style="--cat:${c.color}" data-cat="${esc(c.name)}">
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
              <img class="w-lab" src="${labLogo}" alt="" />
              <span class="w-open">Open the docs →</span>
              <img class="w-fish" src="${fish}" alt="" />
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

  let raf = 0;
  const draw = () => {
    raf = 0;
    const p = still ? 1 : progress();
    const z = ease(clamp((p - 0.08) / 0.72)); // the zoom runs from 8% to 80% of the stage
    const s = Math.pow(start, 1 - z); // even steps in zoom, as a camera pulls back
    world.style.transform = `scale(${s})`;
    world.style.setProperty('--s', String(s));
    world.style.setProperty('--g', String(z));
    // The full introduction while the window is big, the short one once it is a tile.
    world.style.setProperty('--full', String(clamp((0.8 - z) / 0.35)));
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
