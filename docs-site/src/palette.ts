// A background palette for a patch, from what it is made of: the colours of its objects'
// categories (content/categories.json), weighted by how many objects each has, deepened
// into dusk tones so the page stays dark and calm. Used by the getting-started page.

import categoriesFile from '../content/categories.json';

type RGB = [number, number, number];
const cats = (categoriesFile as { categories: { name: string; color: string; objects: string[] }[] }).categories;
const colourOf = new Map<string, string>();
for (const c of cats) for (const o of c.objects) if (!colourOf.has(o)) colourOf.set(o, c.color);
// Where sound leaves the patch says nothing about its character.
const IGNORE = new Set(['ezdac~', 'dac~', 'comment', 'message']);

/** Three deep colours for the patch (RGB, 0..1); the default dusk when nothing is known. */
export function paletteFor(patch: unknown): RGB[] {
  const boxes = (patch as { patcher?: { boxes?: { box: { text?: string; maxclass: string } }[] } }).patcher?.boxes ?? [];
  const counts = new Map<string, number>();
  for (const { box } of boxes) {
    const name = (box.text ?? box.maxclass).split(' ')[0];
    const colour = IGNORE.has(name) ? undefined : colourOf.get(name);
    if (colour) counts.set(colour, (counts.get(colour) ?? 0) + 1);
  }
  const hues = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([hex]) => hueOf(hex));
  if (!hues.length) hues.push(250); // indigo
  // Fewer than three categories: fill in with neighbours of the main hue.
  while (hues.length < 3) hues.push((hues[0] + (hues.length === 1 ? 35 : -35) + 360) % 360);
  return hues.map((h, i) => hsl(h, 0.38, [0.3, 0.26, 0.24][i]));
}

function hueOf(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  if (d === 0) return 0;
  const h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return (h * 60 + 360) % 360;
}

function hsl(h: number, s: number, l: number): RGB {
  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1));
  return [f(0), f(8), f(4)];
}
