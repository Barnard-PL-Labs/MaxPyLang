---
description: "Bugs in maxpylang 0.2.0 that change what works: js boxes, frozen devices' files, comments and unknown objects."
---

# Known issues

These are bugs in maxpylang 0.2.0 that change what the rest of these pages can promise. Each
was checked by running the release from PyPI.

:::{note}
On 0.1.1, loading patches saved by Max, loading frozen devices and random placement also fail.
All three are fixed in 0.2.0: run `pip install --upgrade maxpylang`.
:::

## Some patches with a `js` box cannot be loaded

`mp.MaxPatch(load_file=...)` fails with `KeyError: 'saved_object_attributes'` when the patch has
a `js` box that Max saved without that field. Other patches saved by Max load: of 300 that ship
with Max 9, 296 do, and the other four fail for this reason.

## A frozen device loses its embedded files

When Max saves a device *frozen*, it puts the files the device uses (samples, scripts,
abstractions) inside the `.amxd`. maxpylang loads the patch from a frozen device but not those
files, so a copy you save does not contain them. Unfreeze the device in Max first if it
depends on any.

## Two unknown objects in one patch overwrite each other

Every unknown object shares one box record. Place two, and the saved file has two copies of the
last one, with the same id: `place("foo1")` then `place("foo2")` saves `foo2` twice, and loading
that file gives one object. Fix each `UnknownObjectWarning` before saving.

## Some stubs are unknown objects, silently

About 235 of the 1,165 stubs in `maxpylang.objects` have no object data behind them, such as
`array.*`, `string.*` and `v8`. Placed, each becomes an unknown object with no inlets, and
**no warning** is raised (`save()` counts it as a problem, and `patch.check()` names it),
while a type checker still sees inlets. If `len(obj.ins)` is 0, check `obj.notknown()`.

## `js` boxes are written with the counts before the file name

For `patch.place("js double.js")`, maxpylang writes the box as `js 1 1 double.js`: the inlet
and outlet counts, then the file name. Max's reference for `js` puts the file name first, and
every `js` box in Max's own patches starts with the file name (`js double.js`). Max may not
find the script in the box maxpylang writes. Check `js` boxes in Max after generating a patch.

## Comments start with the word "comment"

`patch.place("comment hello there")` writes the box text as `comment hello there`, so the
comment shows the word "comment" in Max. (Message boxes don't have this problem.)
