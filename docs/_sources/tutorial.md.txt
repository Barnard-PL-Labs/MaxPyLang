---
description: "Three short scripts: a chord made in a loop, a random patch, and editing a saved patch."
---

# Tutorial

Three short scripts, each a step past {doc}`guide/getting-started`. Run each one with
`python <file>.py`; it writes a `.maxpat` you open in Max. All three are in
[`docs/examples/`](https://github.com/Barnard-PL-Labs/MaxPyLang/tree/main/docs/examples) and are
run and type-checked with the docs.

## A chord, made in a loop

Code is quickest where a patch repeats itself. This places one `cycle~` per note of a chord,
mixes them in a `*~` and sends the mix to both speakers:

```{literalinclude} ../examples/tutorial_chord.py
:language: python
```

Things to notice:

- `place()` always returns a list, so `[0]` takes the one object it placed.
- `set_position(x, y)` before each `place()` lays the patch out top to bottom, so it reads well
  in Max. Without it, objects go on a grid in the order you place them.
- Several signal cords into one inlet add up, as in Max. That is why the mix is scaled by
  `0.2` before `ezdac~`.
- Change `frequencies` and run it again: four notes or forty, the script is the same length.

## A random patch

Python's `random` makes a different patch every run. Here a `metro` drives five `random`
objects, each with its own range, and each shows its numbers in a number box:

```{literalinclude} ../examples/tutorial_random.py
:language: python
```

`random.seed(7)` makes the same patch every time; take it out to get a new one. The object is
given as a string here, `"random 1000"`, the text you would type in the box: strings work for
any object, while the stubs from `maxpylang.objects` (`metro(500, active=1)`, `number`) also let your
editor check the cords as you type (see {doc}`guide/editor-setup`).

## Editing a saved patch

`MaxPatch(load_file=...)` opens a patch to change it. This saves a patch, loads it back, finds
its `metro` by name and adds a `print` that logs each tick in the Max console:

```{literalinclude} ../examples/tutorial_edit.py
:language: python
```

`patch.objs` holds every object, by id. Loading works for patches written by maxpylang; until
pull request #20 is released it fails on most patches saved by Max itself (see
{doc}`guide/known-issues`).

## Next

- {doc}`guide/connecting`: inlets and outlets, stubs, and wiring many objects at once
- {doc}`guide/max-for-live`: save the same patch as an Ableton Live device
- {doc}`guide/checks`: what maxpylang checks when you save
- {doc}`API/API`: every class and method
- The [object reference](https://barnard-pl-labs.github.io/MaxPyLang/): every object, with an example you can play in the browser
