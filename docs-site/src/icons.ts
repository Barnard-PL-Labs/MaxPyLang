// One line drawing per category of Max objects, for the landing's tiles (landing.ts): 64 x 64,
// stroked, our own drawings.

// Line drawings, 64 x 64, stroked. pathLength=1 lets CSS redraw any of them the same way.
const I = (d: string) => `<path d="${d}" pathLength="1"/>`;
export const ICONS: Record<string, string> = {
  // Two whole periods of a sine, ending on the line it started on.
  Oscillators: I('M2 32 C7 10 12 10 17 32 S27 54 32 32 S42 10 47 32 S57 54 62 32'),
  Noise: I('M2 34 L6 22 L9 40 L13 18 L16 44 L20 26 L23 38 L27 14 L30 46 L34 24 L37 36 L41 20 L44 42 L48 28 L51 34 L55 16 L58 40 L62 30'),
  Output: I('M8 24 H18 L32 12 V52 L18 40 H8 Z') + I('M42 22 Q50 32 42 42') + I('M48 14 Q62 32 48 50'),
  // A Live dial: an open arc with a gap at the bottom, and its pointer.
  'Max for Live': I('M16.4 49.6 A22 22 0 1 1 47.6 49.6') + I('M32 34 L44 20'),
  // +~ : arithmetic, on a signal (the tilde Max puts on every audio object's name).
  'Signal math': I('M2 32 H28 M15 19 V45') + I('M34 34 C38 16 44 16 48 32 S58 48 62 28'),
  Filters: I('M2 18 H30 C42 18 46 30 50 44 S56 58 62 60'),
  Envelopes: I('M2 58 L14 8 L26 26 H44 L60 58'),
  Delay: I('M4 52 V14') + I('M20 52 V24') + I('M36 52 V34') + I('M52 52 V42'),
  // A compressor's curve: output against input, rising one for one, then flatter past the knee.
  Dynamics: I('M4 4 V60 H60') + I('M4 60 L34 30 L60 20'),
  Samples: I('M4 32 V32 M10 26 V38 M16 14 V50 M22 22 V42 M28 8 V56 M34 18 V46 M40 26 V38 M46 12 V52 M52 24 V40 M58 30 V34'),
  Routing: I('M10 10 V24 C10 40 54 30 54 46 V54') + I('M54 10 V24 C54 40 10 30 10 46 V54'),
  Analysis: I('M6 58 V40 M18 58 V24 M30 58 V32 M42 58 V12 M54 58 V28'),
  Math: I('M14 6 V30 M2 18 H26') + I('M38 18 H62') + I('M2 46 H26 M2 54 H26') + I('M38 40 L62 60 M62 40 L38 60'),
  // An AND gate, with its two inputs and its output.
  Logic: I('M12 12 H30 A20 20 0 0 1 30 52 H12 Z') + I('M2 22 H12 M2 42 H12') + I('M50 32 H62'),
  Timing: I('M20 58 L32 6 L44 58 Z') + I('M32 44 L50 14'),
  'Control flow': I('M4 32 H24 L40 12 H60') + I('M24 32 L40 52 H60'),
  Lists: I('M6 10 H58 M6 24 H46 M6 38 H52 M6 52 H34'),
  Data: I('M4 6 H60 V58 H4 Z M4 22 H60 M4 40 H60 M24 6 V58'),
  Random: I('M8 8 H56 V56 H8 Z') + I('M20 20 h.1 M44 20 h.1 M32 32 h.1 M20 44 h.1 M44 44 h.1'),
  // Four white keys (D E F G) with their black keys, D# and F#; the white keys' edges run
  // down from under the black ones.
  MIDI: I('M4 8 H60 V56 H4 Z M17 34 V56 M30 8 V56 M43 34 V56') + I('M13 8 V34 H21 V8 M39 8 V34 H47 V8'),
  // A slider, and below it a toggle (Max draws an X when it's on) and a button.
  Interface: I('M6 18 H58') + I('M36 9 H44 V27 H36 Z') + I('M8 38 H28 V58 H8 Z M8 38 L28 58 M28 38 L8 58') + I('M38 48 A10 10 0 1 0 58 48 A10 10 0 1 0 38 48'),
  Video: I('M4 10 H60 V54 H4 Z') + I('M26 22 L42 32 L26 42 Z'),
  // Three channels of one sound.
  Multichannel: I('M2 16 C9 6 16 6 22 16 S35 26 42 16 S55 6 62 16') + I('M2 32 C9 22 16 22 22 32 S35 42 42 32 S55 22 62 32') + I('M2 48 C9 38 16 38 22 48 S35 58 42 48 S55 38 62 48'),
};
export const MORE = I('M12 32 h.1 M32 32 h.1 M52 32 h.1');
