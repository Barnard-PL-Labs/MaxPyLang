---
description: "The warnings maxpylang gives as you place, connect and save, the full report from patch.check(), and type checks in your editor."
---

# Checks and warnings

maxpylang checks a patch at four moments. Each catches different mistakes.

| When                        | What is caught                                      | How you see it |
|-----------------------------|-----------------------------------------------------|----------------|
| As you type (type checker)  | audio into an inlet that takes none; an inlet or outlet number past the object's count | an error in your editor or from `mypy`/`pyright`/`ty` |
| When you place an object    | a name Max does not have                            | `UnknownObjectWarning` |
| When you connect            | a cord that sends audio into an inlet that takes none | `ConnectionWarning` |
| When you save               | the whole patch: something that never starts, messages an object doesn't understand, feedback, missing names, device problems | `GraphWarning`, `MessageWarning` or `DeviceWarning`, and a count in the line `save()` prints |

The warnings come from Python's `warnings` module, so they print where your script ran and
the script carries on. To stop at the first one instead, make them errors:

```python
import warnings
from maxpylang import ConnectionWarning, GraphWarning
from maxpylang.exceptions import UnknownObjectWarning

for kind in (UnknownObjectWarning, ConnectionWarning, GraphWarning):
    warnings.simplefilter("error", kind)
```

`MessageWarning` and `DeviceWarning` are kinds of `GraphWarning`, so this covers them too.

## Unknown objects

A name maxpylang does not know, often a typo, gives a warning:

```text
UnknownObjectWarning: Unknown Max object: 'cycel~'
```

The object is still placed, with **no inlets or outlets**, so every later `connect()` to it
fails. Fix the name rather than carrying on. `obj.notknown()` returns `True` for such an
object. See also {doc}`../topics/unknown_objs`.

## Audio into an inlet that takes none

`connect()` checks each cord as you make it, whichever way you write it (strings or stubs,
tuples or lists). A cord from an audio outlet into an inlet that only takes messages gives:

```text
ConnectionWarning: cycle~ (obj-1) outlet 0 sends audio, but flonum (obj-2) inlet 0 takes no
audio. Max keeps the cord and only prints a console warning. To use audio as numbers, go
through snapshot~.
```

The cord is still made, as Max would make it. Messages into an audio inlet are always fine,
because most audio inlets also take numbers. To read an audio value as a number, put
`snapshot~` in between.

## The whole patch, at `save()`

Some mistakes only show once every cord is in place. `save()` looks for them, warns about each
one, and prints one line:

```text
GraphWarning: metro (obj-1) is never switched on: nothing is connected to its left inlet, so it
never ticks. Connect a toggle or `loadmess 1` to its left inlet, or add `@active 1` to the box.
saved ticks.maxpat (3 objects, 2 cords, 1 problem, see warning above)
```

The file is saved either way. Each warning says what is wrong and how to fix it.

**`GraphWarning`: the shape of the patch**

- **Never starts:** a `metro` nobody switches on, a `groove~` with no speed signal, a `jit.world`
  that is not enabled.
- **Reaches nothing:** an object whose output gets to no speaker, display or other effect,
  usually because of a missing cord.
- **A missing name:** a `receive` that nothing sends to, or a `groove~` whose `buffer~` is not in
  the patch.
- **Audio feedback with no delay,** which Max can't compute. Put `tapin~` and `tapout~`, or
  `send~` and `receive~`, in the loop.
- **A hot loop:** a message that goes round without end and locks Max up.
- **A `poly~` or `pfft~` file** that doesn't fit the box that loads it.

**`MessageWarning`: what the cords carry**

- **A message the object has no method for,** such as `wobble` into `cycle~`.
- **Only the right inlet is connected,** so the object never answers.
- **The wrong order:** an object answers before its right inlet has the new value.
- **Numbers that don't fit:** a 0 to 1 dial into `* 100`, which drops the fraction (use `* 100.`),
  or a 0 to 127 velocity straight into `adsr~`.
- **An envelope split by a comma:** `1 40, 0 160` into `line~` is two messages, so it never
  rises. Write `0, 1 40 0 160`.
- **A `jit.expr`** whose expression it can't read.

**`DeviceWarning`: Max for Live devices and `live.*` controls**

- **A device without what its type needs,** such as an instrument with no MIDI input.
- **Audio that can pass full scale** at `plugout~` with nothing to limit it.
- **Two parameters with one name,** a parameter connected to nothing, or one whose range doesn't
  fit the inlet it feeds.

"No problems found" means none of these. It can't promise that the patch sounds right, and
anything maxpylang can't judge gets no warning. If the line ends with, say, `1 object not
checked`, maxpylang can't see inside that object, such as a `js` script.

`patch.save(..., check=False)` skips the checks.

## The full report: `patch.check()`

`patch.check()` runs the same checks at any time and prints a line for each kind (blank lines
left out):

```text
PatchCheck: unknown objects : no unknown objects
PatchCheck: unlinked js objects : no unlinked js objects
PatchCheck: linked js objects (files must be in same folder as patch file): no linked js objects
PatchCheck: linked abstractions (files must be in same folder as patch file): no linked abstractions
PatchCheck: cords : 2 cords, 0 sending audio into an inlet that takes none, 0 not checked (no type data)
PatchCheck: graph : 0 hot loops, 0 audio feedback loops with no delay, 0 parts of the patch whose output reaches nothing
```

| Line                     | Means                                                           | Do |
|--------------------------|-----------------------------------------------------------------|----|
| `unknown objects`        | objects maxpylang does not know; listed by id and text          | fix the names |
| `unlinked js objects`    | `js` boxes whose `.js` file was not found                       | put the file in the folder you run the script from, or `obj.link("file.js")` |
| `linked js objects`      | `js` files the patch uses                                       | copy them with the patch |
| `linked abstractions`    | other `.maxpat` files the patch uses                            | copy them with the patch |
| `cords`                  | how many cords send audio where it can't go, and how many could not be judged | fix each `ConnectionWarning`; "not checked" means maxpylang has no type data for that object |
| `graph`                  | what `save()` found in the whole patch                          | fix each warning |

`patch.get_coverage()` returns what the checks could and couldn't judge, as a dict.

## Example

```{literalinclude} ../../examples/checks.py
:language: python
```

## Type checks as you type

The stubs in `maxpylang.objects` record, for each object, how many inlets and outlets it has
and whether each one carries audio or messages. A type checker reads that and flags cords
that cannot work, before you run anything:

```{literalinclude} ../../examples/bad_connections.py
:language: python
```

What each rate means:

| Rate       | Carries                                  |
|------------|------------------------------------------|
| `Control`  | messages: numbers, symbols, lists, bang  |
| `Matrix`   | a Jitter matrix (a kind of `Control`)    |
| `Signal`   | MSP audio                                |
| `MCSignal` | multichannel audio (a kind of `Signal`)  |

An error naming `Outlet[Signal]` and `Inlet[Control]` means audio is going into an inlet that
takes only messages: the same mistake `ConnectionWarning` reports when the script runs.

**What the type checker does not check** (running the script still does):

- objects placed by string, `patch.place("cycle~ 440")`;
- cords written as lists, `[outlet, inlet]`, and calls with more than eight cords: the audio
  check is skipped, but inlet numbers are still checked;
- inlets or outlets whose count depends on the object's arguments, such as `vst~`'s outlets:
  any number passes.

Set up your editor as in {doc}`editor-setup` to see these errors as you type.
