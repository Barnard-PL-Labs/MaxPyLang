---
description: "Turn maxpylang's warnings into errors, silence one kind, skip the checks at save, and read the PatchCheck report and its coverage lines."
---

# Controlling warnings and reports

## Make a warning an error

Every check reports through Python's `warnings` module, so the script carries on and the
patch is saved. To stop at the first problem instead, for example in a test or a script an
agent runs, make the warnings errors:

```python
import warnings
import maxpylang as mp
from maxpylang.exceptions import UnknownObjectWarning

for kind in (UnknownObjectWarning, mp.AttributeWarning, mp.ConnectionWarning, mp.GraphWarning):
    warnings.simplefilter("error", kind)
```

`MessageWarning` and `DeviceWarning` are kinds of `GraphWarning`, so the line above covers
them. From the command line, `python -W error::UserWarning script.py` does the same for every
warning, maxpylang's and others'.

## Silence one kind

Silence a whole class, or one message by its text:

```python
import warnings
import maxpylang as mp

# no Max for Live device checks
warnings.simplefilter("ignore", mp.DeviceWarning)

# no report for a receive kept for debugging, which nothing sends to yet
warnings.filterwarnings("ignore", message=r"r debug", category=mp.GraphWarning)
```

A filter set inside `with warnings.catch_warnings():` applies to that block only.

## Skip the checks at save

`patch.save(..., check=False)` saves without the checks that run at save: the shape of the
patch, its messages, what starts it, and the device checks. The checks at `place()` and
`connect()` still run.

## What save() prints

`save()` prints one line naming the file, how many objects and cords it has, and how many
problems the checks found. Each problem was reported as a warning just before it:

```text
saved clean.maxpat (2 objects, 2 cords, no problems found)
saved report.maxpat (4 objects, 2 cords, 3 problems, see warnings above)
```

`save(..., verbose=False)` prints nothing.

## The full report

`patch.check()` runs the checks and prints the full report, at any time:

```text
PatchCheck: unknown objects :
               obj-4 : my_effect [my_effect]
PatchCheck: unlinked js objects : no unlinked js objects
PatchCheck: linked js objects (files must be in same folder as patch file): no linked js objects
PatchCheck: linked abstractions (files must be in same folder as patch file): no linked abstractions
PatchCheck: cords : 2 cords, 1 sending audio into an inlet that takes none, 0 not checked (no type data)
PatchCheck: graph : 0 hot loops, 0 audio feedback loops with no delay, 1 part of the patch whose output reaches nothing
               not seen into: my_effect (obj-4)
```

| Line                  | Means                                                              | Do |
|-----------------------|--------------------------------------------------------------------|----|
| `unknown objects`     | objects maxpylang does not know, by id and text                    | fix the names |
| `unlinked js objects` | `js` boxes whose `.js` file was not found                          | put the file in the folder you run the script from, or `obj.link("file.js")` |
| `linked js objects`   | `js` files the patch uses                                          | copy them with the patch |
| `linked abstractions` | other `.maxpat` files the patch uses                               | copy them with the patch |
| `cords`               | cords checked, cords sending audio where it cannot go, and cords not checked for lack of type data | fix each `ConnectionWarning` |
| `graph`               | hot loops, audio feedback, and parts whose output reaches nothing  | fix each `GraphWarning` |
| `links`, `messages`, `starts`, `device` | the counts of the other {doc}`rules`, on lines that only appear when one is found | fix each warning |

Two lines say what the checks could not judge, so that a quiet report is not read as a
clean bill:

- **not checked**, under `cords`: the cords whose type maxpylang has no data for, and why;
- **not seen into**, under `graph`: the subpatchers, abstractions, scripts and unknown
  objects the checks cannot look inside.

`patch.check("cords", "graph")` runs only the named parts: `"unknown"`, `"js"`,
`"abstractions"`, `"cords"` and `"graph"`.
