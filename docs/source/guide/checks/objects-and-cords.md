---
description: "UnknownObjectWarning, AttributeWarning and ConnectionWarning: the checks that run as you place objects and connect cords."
---

# Objects and cords

These checks need one object or one cord, so they run the moment it exists: when you
place an object, or connect two. The warning points at that line of your script.

(rule-unknown-object)=
## unknown object

`UnknownObjectWarning`, when the object is made.

**What it does.** Reports an object name that neither Max nor maxpylang's object database has. It is most often a typo.

**Why is this bad?** The object is still placed, but with **no inlets or outlets**, so every later `connect()` to it fails with an `IndexError`, far from the line with the typo. In Max the box opens as a dashed box that does nothing.

**Example**

```{literalinclude} ../../../examples/rules/unknown_object.py
:language: python
```

```{literalinclude} ../../../examples/rules/unknown_object.txt
:language: text
```

**Use instead**

```{literalinclude} ../../../examples/rules/unknown_object_fixed.py
:language: python
```

**When it stays silent.** Names Max maps to another object are known, 149 in all, such as `s`, `r`, `t`, `p` and `del`. Abstractions are known when their `.maxpat` file is in the folder you run the script from, or when you declare them with `MaxObject(name, abstraction=True, inlets=..., outlets=...)`. `obj.notknown()` is `True` for an unknown object, and `save()` lists them; see also {doc}`../../topics/unknown_objs`.

**On Max's own patches.** The test bounds the share of shipped boxes holding an object maxpylang does not know at 4%.

(rule-attribute)=
## attribute

`AttributeWarning`, when the object is made, or edited.

**What it does.** Reports an attribute the object does not have, or a value of the wrong type or with too few items.

**Why is this bad?** A misspelled attribute does not set what you meant: `@intervall 250` leaves the metro's interval at its default.

**Example**

```{literalinclude} ../../../examples/rules/attribute.py
:language: python
```

```{literalinclude} ../../../examples/rules/attribute.txt
:language: text
```

**Use instead**

```{literalinclude} ../../../examples/rules/attribute_fixed.py
:language: python
```

**When it stays silent.** What happens to the attribute depends on how you gave it. In the box text (`"metro 500 @intervall 250"`) or a stub call (`metro(500, intervall=250)`), it is kept as written, in case maxpylang's data is out of date. Given to `obj.edit(intervall=250)`, it is left out. `@name` with no value is always left out.

(rule-audio-into-messages)=
## audio into messages

`ConnectionWarning`, at `connect()`, when a patch loads, and in `replace()`.

**What it does.** Reports a cord from an outlet that sends audio into an inlet that takes only messages.

**Why is this bad?** An audio outlet sends a stream of samples, thousands a second. An inlet that takes messages (a number box, `metro`, `+`, `jit.graph`) cannot read it. Max still makes the cord and prints one warning in its console, so the patch loads and that part of it does nothing.

**Example**

```{literalinclude} ../../../examples/rules/audio_into_messages.py
:language: python
```

```{literalinclude} ../../../examples/rules/audio_into_messages.txt
:language: text
```

**Use instead**

To read audio as numbers, go through `snapshot~`. For Jitter, `jit.catch~` turns audio into a matrix.

```{literalinclude} ../../../examples/rules/audio_into_messages_fixed.py
:language: python
```

**When it stays silent.** Messages into an audio inlet are always fine: most audio inlets also take numbers. A cord is only judged when both ends have type data; `patch.check()` counts the ones that are not. The same rule runs in your editor before the script does: see {doc}`static`.

**On Max's own patches.** No false alarms over the cords in Max's shipped patches. The 16 cords it flags there are real mistakes, in two Max for Live mapping patches.

(rule-tap-link)=
## tap link

`ConnectionWarning`, at `connect()`.

**What it does.** Reports a cord from `tapin~`'s outlet into anything but a `tapout~`.

**Why is this bad?** `tapin~`'s outlet does not send audio. It sends a link to its delay line, which only a `tapout~` can read. Anywhere else it carries nothing.

**Example**

```{literalinclude} ../../../examples/rules/tap_link.py
:language: python
```

```{literalinclude} ../../../examples/rules/tap_link.txt
:language: text
```

**Use instead**

```{literalinclude} ../../../examples/rules/tap_link_fixed.py
:language: python
```
