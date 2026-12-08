---
description: "GraphWarning at save: hot loops, audio feedback with no delay, dead outputs, a tapout~ with no delay line, and names with nothing on the other end."
---

# The shape of the patch

These checks look at the whole patch, which no single cord can show, so they run at
`save()`, once every cord exists. Each problem is one `GraphWarning` at your `save()` line.

Objects whose insides maxpylang cannot see (subpatchers, abstractions, `js`, unknown
objects) never cause a report here: they might do anything. The roles these checks rely on,
such as which objects are outputs and which break a loop, are in
`maxpylang/data/graph_roles.json`.

(rule-hot-loop)=
## hot loop

`GraphWarning`, at `save()`.

**What it does.** Reports a message cycle in which every cord lands on a hot inlet and nothing in the cycle can stop or delay the message.

**Why is this bad?** A message into a hot inlet makes the object answer at once. Around a cycle of them, one message loops without end: Max's scheduler never gets control back and the patch locks up, or Max stops it with a stack overflow.

**Example**

```{literalinclude} ../../../examples/rules/hot_loop.py
:language: python
```

```{literalinclude} ../../../examples/rules/hot_loop.txt
:language: text
```

**Use instead**

Send one cord of the loop into a cold (right) inlet, or put `delay` or `deferlow` in the loop.

```{literalinclude} ../../../examples/rules/hot_loop_fixed.py
:language: python
```

**When it stays silent.** A cycle through anything that may stop it is not reported: a conditional object (`sel`, `gate`, `route`, `urn`...), a UI object, a `set` message, a Jitter object, or something clocked (`line`, `metro`...). `pak`, `bondo`, `buddy`, `timer`, `gate` and `switch` have every inlet hot, and are treated so.

**On Max's own patches.** None. Treating every leftmost inlet as hot and every message cycle as a loop flagged 213 cycles in Max's working patches; the narrowed rule flags none.

(rule-audio-feedback)=
## audio feedback

`GraphWarning`, at `save()`.

**What it does.** Reports a cycle of audio cords with no delay in it.

**Why is this bad?** Max computes audio a block at a time, each object after the ones that feed it. A cycle with no delay has no first object, so Max cannot order it, and the loop does not run as written.

**Example**

```{literalinclude} ../../../examples/rules/audio_feedback.py
:language: python
```

```{literalinclude} ../../../examples/rules/audio_feedback.txt
:language: text
```

**Use instead**

Put a delay in the loop: `tapin~` and `tapout~`, or `send~` and `receive~`.

```{literalinclude} ../../../examples/rules/audio_feedback_fixed.py
:language: python
```

**When it stays silent.** A cycle through a subpatcher, an abstraction or a script is not judged.

**On Max's own patches.** None.

(rule-dead-output)=
## dead output

`GraphWarning`, at `save()`.

**What it does.** Reports a group of objects whose output never reaches an output, a display or a side effect, and an object with no cords at all.

**Why is this bad?** It is the most common mistake in generated patches: 130 of the 491 problems recorded in MaxPy Studio's generations, usually a cord that was never made. The patch saves, opens and plays, and part of it is silent.

**Example**

```{literalinclude} ../../../examples/rules/dead_output.py
:language: python
```

```{literalinclude} ../../../examples/rules/dead_output.txt
:language: text
```

**Use instead**

```{literalinclude} ../../../examples/rules/dead_output_fixed.py
:language: python
```

**When it stays silent.** Ends include speakers and `plugout~`, MIDI outputs, displays and UI boxes, objects with a side effect (`send`, `print`, `coll`, `buffer~`, `live.object`...), `jit.gl` objects, a message box fed on its right inlet, and a message starting with `;`. A path into anything maxpylang cannot see inside counts as reaching an end.

**On Max's own patches.** 105 of 3,185 patchers, mostly boxes kept loose as notes; the test bounds it at 5%. Before the ends above were added, it was 1,002.

(rule-no-delay-line)=
## no delay line

`GraphWarning`, at `save()`.

**What it does.** Reports a `tapout~` that no `tapin~` is connected to.

**Why is this bad?** `tapout~` reads from the delay line of the `tapin~` connected to it. With none, it outputs silence.

**Example**

```{literalinclude} ../../../examples/rules/no_delay_line.py
:language: python
```

```{literalinclude} ../../../examples/rules/no_delay_line.txt
:language: text
```

**Use instead**

```{literalinclude} ../../../examples/rules/no_delay_line_fixed.py
:language: python
```

(rule-missing-name)=
## missing name

`GraphWarning`, at `save()`.

**What it does.** Reports a name with nothing on the other end: a `receive` or `receive~` that nothing sends to, or a `groove~`, `play~`, `index~`... whose `buffer~` is not in the patch.

**Why is this bad?** These are links no cord shows, so a typo in one is silent in Max: the object just outputs nothing. The warning suggests the closest name that is in the patch.

**Example**

```{literalinclude} ../../../examples/rules/missing_name.py
:language: python
```

```{literalinclude} ../../../examples/rules/missing_name.txt
:language: text
```

**Use instead**

```{literalinclude} ../../../examples/rules/missing_name_fixed.py
:language: python
```

**When it stays silent.** It is judged over the whole file, subpatchers included, and only when the file can be seen whole. Nothing is reported when the other end may be where maxpylang cannot look: in an abstraction, a `bpatcher` kept in another file, a `poly~`, a script, or the parent of a patch with inlets and outlets of its own. A name with `#` or `$` in it is filled in when the patch loads, so it is skipped.

**On Max's own patches.** 7 names in 5 of 3,122 files, such as a loose `r` kept as a note, or a name another file sends to.
