// The landing: one white box in the middle of the screen saying what MaxPyLang is, with the
// outlines of empty cells around it. Scrolling zooms out: the cells around the box fill with the
// categories' colours and drawings, until the box is one tile in a mosaic; then the page scrolls
// on into the docs. A click on the box goes straight to the docs, a click on a filled tile opens
// that category.
//
// The "world" is a grid the size of the screen with the box at its centre. It starts scaled up
// so the box fills the screen and scales down to 1 as you scroll; the scroll only sets a few CSS
// variables, so the browser does the drawing.

import type { Category } from './entries';
import { ICONS, MORE } from './mosaic';

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

// Where the 14 tiles sit around the box: grid-area on a 6 x 4 grid (wide screens) and on a
// 4 x 6 grid (phones). The box takes the middle 2 x 2 in both.
const WIDE = ['1/1/2/3', '1/3/2/4', '1/4/2/6', '1/6/3/7', '2/1/3/2', '2/2/4/3', '2/5/3/6', '3/1/4/2', '3/5/4/7', '4/1/5/3', '4/3/5/4', '4/4/5/5', '4/5/5/6', '4/6/5/7'];
const NARROW = ['1/1/2/3', '1/3/2/4', '1/4/2/5', '2/1/3/2', '2/2/3/4', '2/4/4/5', '3/1/5/2', '4/4/5/5', '5/1/6/2', '5/2/6/3', '5/3/6/5', '6/1/7/3', '6/3/7/4', '6/4/7/5'];
const BOX = { wide: '2/3/4/5', narrow: '3/2/5/4' };

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const ease = (x: number) => x * x * (3 - 2 * x);

export function mountLanding(stage: HTMLElement, cats: Category[], onPick: (category: string) => void, toDocs: () => void): void {
  const tiles = cats.filter((c) => !c.name.startsWith('More objects') && c.name !== 'Max only').slice(0, WIDE.length);
  stage.innerHTML = `
    <div class="stage-view">
      <div class="world" style="--box:${BOX.wide};--mbox:${BOX.narrow}">
        ${tiles.map((c, i) => `<button class="w-tile" tabindex="-1" style="--cat:${c.color};--a:${WIDE[i]};--ma:${NARROW[i]}" data-cat="${esc(c.name)}">
          <span class="tile-name">${esc(c.name)}</span>
          <svg class="tile-icon" viewBox="0 0 64 64" aria-hidden="true">${ICONS[c.name] ?? MORE}</svg>
        </button>`).join('')}
        <div class="w-box">
          <span class="w-label">MaxPyLang</span>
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
