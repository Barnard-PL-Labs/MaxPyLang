---
description: "How maxpylang's type system works: what it knows about each Max object, the four moments it checks a patch, the six warnings, and the rules reference."
---

# Type system and checks

Max accepts almost any patch. It draws a cord from an oscillator into a number box, saves a
loop that will lock it up, and opens a device whose output goes nowhere, and at most it
prints a line in its console. maxpylang checks a patch as you build it and when you save it,
and tells you when a cord, a message or the shape of the whole patch cannot work in Max.

```python
import maxpylang as mp

patch = mp.MaxPatch()
osc = patch.place("cycle~ 440")[0]
num = patch.place("flonum")[0]
patch.connect([osc.outs[0], num.ins[0]])
```

```text
ConnectionWarning: cycle~ (obj-1) outlet 0 sends audio, but flonum (obj-2) inlet 0 takes no
audio. Max keeps the cord and only prints a console warning. To use audio as numbers, go
through snapshot~.
```

## What the type system knows

Every check reads from what maxpylang knows about each object:

| It knows                              | For example                                           | Kept in |
|---------------------------------------|-------------------------------------------------------|---------|
| how many inlets and outlets a box has, from its name, arguments and attributes | `selector~ 3` has 4 inlets; `adc~ 1 3 4` has 3 outlets | the object database, `maxpylang/data/OBJ_INFO` |
| what each inlet and outlet carries: its **rate** | `cycle~`'s outlet sends audio; `flonum`'s inlet takes only messages | `maxpylang/data/xlet_types.json` |
| the names Max maps to other objects   | `s` is `send`, `t` is `trigger`, `del` is `delay`      | the object database |
| which messages each object understands | `mtof` takes numbers, and has no use for `reset`     | `maxpylang/data/messages.json` |
| the range of values an inlet takes    | `lores~`'s resonance takes 0 to 1                      | `maxpylang/data/value_ranges.json` |
| what role an object plays in a patch  | `ezdac~` is an output; `delay` breaks a loop           | `maxpylang/data/graph_roles.json` |

A rate is one of `Control` (messages: numbers, symbols, lists, bang), `Matrix` (a Jitter
matrix, a kind of `Control`), `Signal` (audio) and `MCSignal` (multichannel audio, a kind of
`Signal`). The same rates are written into the type stubs in `maxpylang.objects`, so a type
checker can use them too: see {doc}`checks/static`.

## When it checks

| Moment                       | Checks                                                     | You see |
|------------------------------|------------------------------------------------------------|---------|
| as you type (a type checker) | audio into an inlet that takes only messages; an inlet or outlet number past the object's count | an error in your editor, or from `pyright`, `mypy` or `ty` |
| when you place an object     | a name Max does not have; an attribute it does not have    | `UnknownObjectWarning`, `AttributeWarning` |
| when you connect             | audio into an inlet that takes only messages; a tap link into anything but a `tapout~` | `ConnectionWarning` |
| when you save                | the shape of the patch, the messages on its cords, what starts it, and what a Max for Live device must contain | `GraphWarning`, `MessageWarning`, `DeviceWarning` |

A check runs as soon as the information for it exists. A cord can be judged the moment it
is made. Whether an output reaches anything, or whether a loop can be stopped, can only be
judged once the patch is finished, because the next line of your script may add the cord
that fixes it. So those checks wait for `save()`.

## How the checks behave

**They warn; they do not stop your script.** Max keeps every one of these patches, so
maxpylang does too: the cord is made and the patch is saved, and the warning tells you
what will go wrong. Every warning is a Python warning, so you can turn any of them into an
error or silence it: see {doc}`checks/configuring`.

**No data, no report.** A check only speaks when it has data for both ends of what it
judges. A cord into an object maxpylang knows nothing about, a message with `$1` in it, or a
path through a subpatcher, an abstraction or a script is left alone, because it might be
fine. So a warning always rests on data, and a patch with no warnings is not proven correct.
`patch.check()` says how many cords went unchecked and which objects the checks could not see
into.

**Measured on Max's own patches.** Max ships with about 3,100 patches and 82 Max for Live
devices, and they work, so a check that flags one is usually wrong. Every check is run over
them in `tests/test_max_corpus.py`, which pins what each one reports there. Most report
nothing. The few reports that remain are either real mistakes in Max's own files (the cord
check finds 16 cords that send audio where none can go, in two Max for Live mapping patches,
and no false alarm), or a heuristic whose share the test bounds. Each rule's page gives its
figure.

## The warnings

Each check belongs to one warning class. `MessageWarning` and `DeviceWarning` are kinds of
`GraphWarning`, so a filter on `GraphWarning` catches all three.

```text
UserWarning
├── UnknownObjectWarning    a name Max does not have
├── AttributeWarning        an attribute the object does not have
├── ConnectionWarning       a cord that cannot carry what it is sent
└── GraphWarning            the shape of the patch, and what starts it
    ├── MessageWarning      the messages and numbers on a cord, and what is typed in a box
    └── DeviceWarning       a Max for Live device and its parameters
```

All six are importable from `maxpylang`, as `UnknownObjectWarning` is from
`maxpylang.exceptions`.

## Reference

Every check, what it catches and how to fix it, with an example of each that runs in CI:

```{toctree}
:maxdepth: 2

checks/rules
checks/objects-and-cords
checks/patch-shape
checks/starts
checks/messages
checks/values
checks/devices
checks/static
checks/configuring
```

What the type system cannot express yet, each gap pinned by a test, is in {doc}`type-system`.
