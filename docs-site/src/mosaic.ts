// The front page's mosaic: one coloured tile per category of Max objects, sized by how many
// objects it holds, its name top-left and a line drawing of what it does bottom-right. On
// hover a tile goes dark and its drawing redraws itself; a click opens that category in the
// list below. (The layout idea, a mosaic of section tiles over a blueprint grid, comes from
// brand-guideline sites; the drawings and colours are our own.)

import type { Category } from './entries';

// Line drawings, 64 x 64, stroked. pathLength=1 lets CSS redraw any of them the same way.
const I = (d: string) => `<path d="${d}" pathLength="1"/>`;
const ICONS: Record<string, string> = {
  Oscillators: I('M2 32 C8 8 14 8 20 32 S32 56 38 32 50 8 56 32 62 44 62 44'),
  Noise: I('M2 34 L6 22 L9 40 L13 18 L16 44 L20 26 L23 38 L27 14 L30 46 L34 24 L37 36 L41 20 L44 42 L48 28 L51 34 L55 16 L58 40 L62 30'),
  Output: I('M8 24 H18 L32 12 V52 L18 40 H8 Z') + I('M42 22 Q50 32 42 42') + I('M48 14 Q62 32 48 50'),
  'Max for Live': I('M32 10 A22 22 0 1 1 31.9 10') + I('M32 32 L46 18'),
  'Signal math': I('M10 10 L28 28 M28 10 L10 28') + I('M46 8 V30 M35 19 H57') + I('M10 46 H28 M10 54 H28') + I('M38 50 H56'),
  Filters: I('M2 18 H30 C42 18 46 30 50 44 S56 58 62 60'),
  Envelopes: I('M2 58 L14 8 L26 26 H44 L60 58'),
  Delay: I('M4 52 V14') + I('M20 52 V24') + I('M36 52 V34') + I('M52 52 V42'),
  Dynamics: I('M4 60 L34 30 L60 20') + I('M4 60 L60 4'),
  Samples: I('M4 32 V32 M10 26 V38 M16 14 V50 M22 22 V42 M28 8 V56 M34 18 V46 M40 26 V38 M46 12 V52 M52 24 V40 M58 30 V34'),
  Routing: I('M10 10 V24 C10 40 54 30 54 46 V54') + I('M54 10 V24 C54 40 10 30 10 46 V54'),
  Analysis: I('M6 58 V40 M18 58 V24 M30 58 V32 M42 58 V12 M54 58 V28'),
  Math: I('M14 6 V30 M2 18 H26') + I('M38 18 H62') + I('M2 46 H26 M2 54 H26') + I('M38 40 L62 60 M62 40 L38 60'),
  Logic: I('M6 12 H28 A20 20 0 0 1 28 52 H6 Z') + I('M48 32 H62'),
  Timing: I('M20 58 L32 6 L44 58 Z') + I('M32 44 L50 14'),
  'Control flow': I('M4 32 H24 L40 12 H60') + I('M24 32 L40 52 H60'),
  Lists: I('M6 10 H58 M6 24 H46 M6 38 H52 M6 52 H34'),
  Data: I('M4 6 H60 V58 H4 Z M4 22 H60 M4 40 H60 M24 6 V58'),
  Random: I('M8 8 H56 V56 H8 Z') + I('M20 20 h.1 M44 20 h.1 M32 32 h.1 M20 44 h.1 M44 44 h.1'),
  MIDI: I('M4 8 H60 V56 H4 Z M17 8 V56 M30 8 V56 M43 8 V56') + I('M13 8 V34 H21 V8 M39 8 V34 H47 V8'),
  Interface: I('M6 32 H58') + I('M38 22 H46 V42 H38 Z') + I('M6 52 H58 M6 12 H30'),
  Video: I('M4 10 H60 V54 H4 Z') + I('M26 22 L42 32 L26 42 Z'),
  Multichannel: I('M2 18 C10 6 18 6 26 18 S42 30 50 18 62 6 62 6') + I('M2 34 C10 22 18 22 26 34 S42 46 50 34 62 22 62 22') + I('M2 50 C10 38 18 38 26 50 S42 62 50 50 62 38 62 38'),
};
const MORE = I('M12 32 h.1 M32 32 h.1 M52 32 h.1');

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

/** Tile sizes by how many objects a category holds: a few big tiles, some tall, some wide. */
function span(n: number): string {
  if (n >= 25) return 'big';
  if (n >= 14) return 'tall';
  if (n >= 8) return 'wide';
  return '';
}

export function renderMosaic(host: HTMLElement, cats: Category[], onPick: (category: string) => void): void {
  host.innerHTML = cats.map((c) => {
    const n = c.entries.length;
    const more = c.name.startsWith('More objects');
    return `<button class="tile ${more ? 'more' : span(n)}" style="--cat:${c.color}" data-cat="${esc(c.name)}">
      <span class="tile-name">${esc(c.name)}</span>
      <span class="tile-count">${n}</span>
      <svg class="tile-icon" viewBox="0 0 64 64" aria-hidden="true">${ICONS[c.name] ?? MORE}</svg>
    </button>`;
  }).join('');
  host.addEventListener('click', (e) => {
    const tile = (e.target as HTMLElement).closest('.tile') as HTMLElement | null;
    if (tile?.dataset.cat) onPick(tile.dataset.cat);
  });
}
