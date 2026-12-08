---
description: "MessageWarning at save: a message the object does not understand, messages that arrive in the wrong order, an object that never fires, dropped fractions, and text in a box that does something else than it reads."
---

# Messages on a cord

The cord check judges a cord by its rate: audio or not. These checks look at the
message itself and at when it arrives. They run at `save()` and report as `MessageWarning`.

What a cord carries is known when it leaves a message box, whose text is the message; an
outlet Max saves a type for (bang, int, float); a UI box; or an object whose output follows
from its own text, such as `prepend open`, `loadmess 1` or `pack 0 0`. What an object
understands is in `maxpylang/data/messages.json`, built from Max's reference pages. A message
with `$1` in it, a message box another object can change, an object that takes `anything`,
a subpatcher, an abstraction or a script is left alone.

(rule-message)=
## message

`MessageWarning`, at `save()`.

**What it does.** Reports a message sent to an object that has no method for it.

**Why is this bad?** Max prints "doesn't understand" in its console and the object does nothing. A common case is `set 0` sent to a `groove~` or `play~`: there `set` takes the name of a buffer, so it asks for a buffer called 0 and the sound is lost. The second example shows it.

**Example**

```{literalinclude} ../../../examples/rules/message.py
:language: python
```

```{literalinclude} ../../../examples/rules/message.txt
:language: text
```

```{literalinclude} ../../../examples/rules/set_zero.py
:language: python
```

```{literalinclude} ../../../examples/rules/set_zero.txt
:language: text
```

**Use instead**

```{literalinclude} ../../../examples/rules/message_fixed.py
:language: python
```

```{literalinclude} ../../../examples/rules/set_zero_fixed.py
:language: python
```

**When it stays silent.** Only the left inlet is judged: a `gate`, `switch` or router passes anything at its other inlets. An attribute's name is understood as a message, since that is how attributes are set.

**On Max's own patches.** 1 file, `error.maxhelp`.

(rule-message-order)=
## message order

`MessageWarning`, at `save()`.

**What it does.** Reports an object that answers before its right inlet has the new value: one outlet has a cord to the object's left inlet and a cord to a chain that ends at its right inlet, and the left inlet is reached first.

**Why is this bad?** Max sends one outlet's cords right to left, by where the receiving boxes sit. So the object computes with the old right-hand value, and in a generated patch the layout decides the arithmetic.

**Example**

```{literalinclude} ../../../examples/rules/message_order.py
:language: python
```

```{literalinclude} ../../../examples/rules/message_order.txt
:language: text
```

**Use instead**

Use a `trigger`, which fires right to left in a fixed order whatever the layout.

```{literalinclude} ../../../examples/rules/message_order_fixed.py
:language: python
```

**When it stays silent.** Only reported when both paths are plain arithmetic that answers at once, and the boxes do not overlap side to side. A `trigger` wired so the left inlet goes first is not reported: the order was written out, as a patch does to take the difference from the last value.

**On Max's own patches.** 1 file, `pend.spread.maxpat`.

(rule-never-fires)=
## never fires

`MessageWarning`, at `save()`.

**What it does.** Reports an object with cords into its right inlets and none into its left.

**Why is this bad?** A right inlet only stores a value. Only the left inlet makes the object answer, so it never sends anything.

**Example**

```{literalinclude} ../../../examples/rules/never_fires.py
:language: python
```

```{literalinclude} ../../../examples/rules/never_fires.txt
:language: text
```

**Use instead**

```{literalinclude} ../../../examples/rules/never_fires_fixed.py
:language: python
```

**On Max's own patches.** 5 files, among them `bp.Pan.maxhelp`.

(rule-whole-numbers)=
## whole numbers

`MessageWarning`, at `save()`.

**What it does.** Reports a float sent into an operator that works in whole numbers, when the values are known to span 2 or less, and a `scale` whose four arguments are all whole numbers.

**Why is this bad?** An operator is whole or float by its argument: `* 100` works in whole numbers and `* 100.` in floats, whatever arrives. So 0.25 into `* 100` gives 0, and `scale 0 127 0 1` sends only 0 or 1.

**Example**

```{literalinclude} ../../../examples/rules/whole_numbers.py
:language: python
```

```{literalinclude} ../../../examples/rules/whole_numbers.txt
:language: text
```

**Use instead**

```{literalinclude} ../../../examples/rules/whole_numbers_fixed.py
:language: python
```

**When it stays silent.** Dropping the fraction is often meant (a pixel, a MIDI note), so it is only reported for values known to span 2 or less: a number in a message box, or a Live parameter's range followed through arithmetic.

**On Max's own patches.** None. Reporting every float into a whole-number operator gave 333.

(rule-envelope-message)=
## envelope message

`MessageWarning`, at `save()`.

**What it does.** Reports a message box that sends an envelope to `line~` or `curve~` as several messages, such as `1 40, 0 160`.

**Why is this bad?** A comma ends a message. The ramp to 1 is sent, and the ramp to 0 replaces it at once, so the envelope never rises.

**Example**

```{literalinclude} ../../../examples/rules/envelope_message.py
:language: python
```

```{literalinclude} ../../../examples/rules/envelope_message.txt
:language: text
```

**Use instead**

Put the whole envelope in one message: `0, 1 40 0 160` jumps to 0, then ramps to 1 in 40 ms and back to 0 in 160 ms.

```{literalinclude} ../../../examples/rules/envelope_message_fixed.py
:language: python
```

**On Max's own patches.** None.

(rule-expression)=
## expression

`MessageWarning`, at `save()`.

**What it does.** Reports a `jit.expr` whose expression it cannot read: typed as plain arguments, or written with `in1` and `out1`.

**Why is this bad?** `jit.expr` takes plain arguments as plane count, type and size, not as an expression, and `in1` and `out1` are `jit.gen`'s names. `jit.expr` reads `@expr` and calls its inputs `in[0]`, `in[1]`.

**Example**

```{literalinclude} ../../../examples/rules/expression.py
:language: python
```

```{literalinclude} ../../../examples/rules/expression.txt
:language: text
```

**Use instead**

```{literalinclude} ../../../examples/rules/expression_fixed.py
:language: python
```

**On Max's own patches.** None.
