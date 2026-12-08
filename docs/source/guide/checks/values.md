---
description: "MessageWarning at save for numbers whose meaning is wrong: a velocity as an envelope level, a divide that always gives 0, a scale told to expect the wrong range, swapped gate inlets, and a menu that counts from 0 into a selector that counts from 1."
---

# What the numbers mean

Some mistakes are about what a number means. These checks follow a range of values
along the control cords and compare it with what the receiving object does with it. They
run at `save()` and report as `MessageWarning`.

A range is known where it starts: MIDI fixes `notein`, `ctlin` and `bendin` at 0 to 127, a
comparison sends 0 or 1, and a Live parameter has the range `obj.parameter()` gave it. It is
followed through objects with a plain rule for it (`* / + - scale zmap clip mtof`, number
boxes, `trigger`). Every rule needs the range on every cord into the inlet. A subpatcher, an
abstraction, a message box, a `receive` or any other object on the way, and nothing is
reported.

(rule-envelope-level)=
## envelope level

`MessageWarning`, at `save()`.

**What it does.** Reports a MIDI velocity, 0 to 127, that triggers an `adsr~` with nothing scaling it after.

**Why is this bad?** `adsr~` takes the number as the envelope's amplitude: up to 127 times full scale.

**Example**

```{literalinclude} ../../../examples/rules/envelope_level.py
:language: python
```

```{literalinclude} ../../../examples/rules/envelope_level.txt
:language: text
```

**Use instead**

```{literalinclude} ../../../examples/rules/envelope_level_fixed.py
:language: python
```

**On Max's own patches.** None.

(rule-always-zero)=
## always zero

`MessageWarning`, at `save()`.

**What it does.** Reports a whole-number divide whose input never reaches its divisor.

**Why is this bad?** `/ 1000` works in whole numbers, so a controller's 0 to 127 divided by it gives 0 every time.

**Example**

```{literalinclude} ../../../examples/rules/always_zero.py
:language: python
```

```{literalinclude} ../../../examples/rules/always_zero.txt
:language: text
```

**Use instead**

```{literalinclude} ../../../examples/rules/always_zero_fixed.py
:language: python
```

**When it stays silent.** A velocity into `/ 127`, which gives 0 or 1, is not reported: that is a common way to tell a note-on from a note-off. The rule first read "never passes its divisor", and flagged one of Max's own patches doing just that.

**On Max's own patches.** None.

(rule-scale-input)=
## scale input

`MessageWarning`, at `save()`.

**What it does.** Reports a `scale` whose input range is far wider than what can arrive.

**Why is this bad?** `bendin` sends 0 to 127. `scale 0 16383 -2. 2.` expects 0 to 16383, so its output barely moves from -2.

**Example**

```{literalinclude} ../../../examples/rules/scale_input.py
:language: python
```

```{literalinclude} ../../../examples/rules/scale_input.txt
:language: text
```

**Use instead**

```{literalinclude} ../../../examples/rules/scale_input_fixed.py
:language: python
```

**On Max's own patches.** None.

(rule-swapped-inlets)=
## swapped inlets

`MessageWarning`, at `save()`.

**What it does.** Reports a `gate` whose control inlet gets a wide range of numbers while its data inlet gets only the numbers that pick an outlet.

**Why is this bad?** A `gate`'s left inlet picks the outlet and its right inlet takes what passes through, the opposite of most objects. With the cords swapped, the pitches open and close it.

**Example**

```{literalinclude} ../../../examples/rules/swapped_inlets.py
:language: python
```

```{literalinclude} ../../../examples/rules/swapped_inlets.txt
:language: text
```

**Use instead**

```{literalinclude} ../../../examples/rules/swapped_inlets_fixed.py
:language: python
```

**On Max's own patches.** None.

(rule-off-by-one)=
## off by one

`MessageWarning`, at `save()`.

**What it does.** Reports a `live.tab` or `live.menu` straight into a `selector~`, `gate` or `switch`.

**Why is this bad?** The menu counts its items from 0. The selector counts from 1 and takes 0 as off, so the first item gives silence and the last is never chosen.

**Example**

```{literalinclude} ../../../examples/rules/off_by_one.py
:language: python
```

```{literalinclude} ../../../examples/rules/off_by_one.txt
:language: text
```

**Use instead**

```{literalinclude} ../../../examples/rules/off_by_one_fixed.py
:language: python
```

**On Max's own patches.** None.
