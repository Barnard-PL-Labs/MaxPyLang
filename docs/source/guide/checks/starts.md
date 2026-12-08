---
description: "GraphWarning at save for a patch that is wired correctly and still does nothing: an object nothing starts, and a poly~ or pfft~ that does not fit its file."
---

# What starts the patch

A patch can pass every cord check and still do nothing, because nothing sets it going.
These checks run at `save()` and report as `GraphWarning`. They come from a benchmark of
agents writing patches with maxpylang, where "nothing starts it" was the most common reason a
patch scored badly, and `groove~` and `poly~` patches scored lowest.

(rule-never-starts)=
## never starts

`GraphWarning`, at `save()`.

**What it does.** Reports an object that only works once something reaches its left inlet, with nothing to start it:

- `metro`, `qmetro`, `tempo` and `clocker` that nothing switches on (`@active 1` or `@autostart 1` in the box counts as on);
- `jit.grab`, `jit.movie`, `jit.catch~`, `jit.noise` and `transport` that nothing bangs;
- a `jit.grab` never sent `open` or a nonzero number, so it digitizes nothing;
- a `jit.world` never enabled (`@enable 1`, or a toggle into its left inlet);
- a `jit.matrix` that loads a file with `importmovie` or `read` and is never banged;
- a `groove~` with no audio signal for its speed;
- a `waveform~` never sent `set` with its buffer's name.

**Why is this bad?** Every cord is legal, so no other check finds it, and the patch saves and opens. Then nothing happens.

**Example**

```{literalinclude} ../../../examples/rules/never_starts.py
:language: python
```

```{literalinclude} ../../../examples/rules/never_starts.txt
:language: text
```

**Use instead**

```{literalinclude} ../../../examples/rules/never_starts_fixed.py
:language: python
```

**When it stays silent.** An object with any cord into its left inlet is taken to be started, except `groove~`, where every cord must be known to carry messages and not audio. An object nothing reads from is left to {ref}`dead output <rule-dead-output>`.

**On Max's own patches.** 1 file, `movie.maxhelp`.

(rule-voice-patch)=
## voice patch

`GraphWarning`, at `save()`.

**What it does.** Reports a `poly~` or `pfft~` that does not fit the patch file it loads, when that file is in the folder the patch is saved to:

- the file uses `inlet` and `outlet` objects and no `in` or `out`, which inside a `poly~` or `pfft~` make no inlets or outlets;
- a `poly~` with several voices gets its notes as a plain list and never as `note`, `midinote` or after `target`, so every voice plays every note;
- a list goes to the first inlet while the file reads `in 2` and nothing feeds the second inlet: a list is not split across the inlets.

**Why is this bad?** The `poly~` loads, its voices run, and the result is silence, or one sound played by every voice at once.

**Example**

```{literalinclude} ../../../examples/rules/voice_patch.py
:language: python
```

```{literalinclude} ../../../examples/rules/voice_patch.txt
:language: text
```

**Use instead**

maxpylang does not read a `poly~`'s inlets and outlets from its file yet, so the examples declare them with `MaxObject(..., abstraction=True, inlets=..., outlets=...)`.

```{literalinclude} ../../../examples/rules/voice_patch_fixed.py
:language: python
```

**When it stays silent.** A list not made from notes is left alone: a list to every voice is also how a shared setting is sent.

**On Max's own patches.** None.
