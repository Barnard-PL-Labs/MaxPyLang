// The front page: one white box in the middle of the screen saying what MaxPyLang is, with the
// outlines of empty cells around it. Scrolling zooms out: the cells around the box fill with the
// categories' colours and drawings, until the box is one tile in a mosaic; then the page scrolls
// on into the docs. A click on the box goes straight to the docs, a click on a filled tile opens
// that category.
//
// The "world" is a grid the size of the screen with the box at its centre. It starts scaled up
// so the box fills the screen and scales down to 1 as you scroll; the scroll only sets a few CSS
// variables, so the browser does the drawing.

import type { Category } from './entries';
import { ICONS, MORE } from './icons';

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

// The box sits in the middle 2 x 2 of a 6 x 6 grid (4 x 8 on phones); every category gets a
// tile around it, in order, and the biggest categories take two cells, so the tiles fill the grid
// exactly: 32 cells around the box on wide screens, 28 on phones.
const BOX = { wide: '3/3/5/5', narrow: '4/2/6/4' };
const CELLS = { wide: 32, narrow: 28 };

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const ease = (x: number) => x * x * (3 - 2 * x);

export function mountLanding(stage: HTMLElement, cats: Category[], total: number, onPick: (category: string) => void, toDocs: () => void): void {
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
          <span class="w-label">MaxPyLang <span class="w-count">· ${total.toLocaleString('en')} Max objects</span></span>
          <p class="w-line">Write and edit Max patches in Python.</p>
          <p class="w-sub">Move freely between code and the patcher: place a hundred objects in a loop, wire them by rule, or have a coding agent build the patch for you.</p>
          <div class="w-foot">
            <button class="w-go" type="button">Open the docs <span aria-hidden="true">→</span></button>
            <span class="w-hint" aria-hidden="true">or scroll to zoom out ↓</span>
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
    start = Math.max(1, Math.min((v.width * 0.94) / b.width, (v.height * 0.9) / b.height));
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
    world.style.setProperty('--hint', String(clamp(1 - p * 8)));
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

  stage.querySelector('.w-go')!.addEventListener('click', (e) => { e.stopPropagation(); toDocs(); });
  box.addEventListener('click', toDocs);
  stage.addEventListener('click', (e) => {
    const t = (e.target as HTMLElement).closest('.w-tile') as HTMLElement | null;
    if (t?.dataset.cat && Number(t.style.getPropertyValue('--f')) > 0.5) onPick(t.dataset.cat);
  });
}
