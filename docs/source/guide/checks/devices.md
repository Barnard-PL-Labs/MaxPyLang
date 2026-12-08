---
description: "DeviceWarning at save: what each device type must contain, output that nothing limits, and Live parameters with a duplicate name, no cords, or a range that does not fit their inlet."
---

# Max for Live devices

A Max for Live device has a contract with Live, and its parameters are what Live
automates and maps. These checks run at `save()` and report as `DeviceWarning`. The device
contract, output level and idle parameter checks run for a device, saved with
`save(..., device_type=...)`. The parameter name and value range checks run for any patch
with `live.*` parameters. Give a parameter its name and range with `obj.parameter()`; see
{doc}`../max-for-live`.

(rule-device-contract)=
## device contract

`DeviceWarning`, at `save(..., device_type=...)`.

**What it does.** Reports a device that lacks what its type needs:

- an audio effect reads `plugin~` and writes `plugout~`;
- an instrument takes MIDI in and writes `plugout~`;
- a MIDI effect takes MIDI in and sends MIDI out.

**Why is this bad?** An audio effect with no `plugin~` ignores the audio on its track. Live loads the device and it does nothing it is placed for.

**Example**

```{literalinclude} ../../../examples/rules/device_contract.py
:language: python
```

```{literalinclude} ../../../examples/rules/device_contract.txt
:language: text
```

**Use instead**

```{literalinclude} ../../../examples/rules/device_contract_fixed.py
:language: python
```

**When it stays silent.** Only judged when the device can be seen whole, as for a {ref}`missing name <rule-missing-name>`.

**On Max's own patches.** None, over the 18 shipped devices that can be seen whole.

(rule-output-level)=
## output level

`DeviceWarning`, at `save(..., device_type=...)`.

**What it does.** Reports a `plugout~` whose audio can pass full scale with nothing limiting it.

**Why is this bad?** Above full scale, Live's track clips. The level is followed as a multiple of full scale: an oscillator or `plugin~` is 1, `*~ 0.5` halves it, two cords into one inlet add, and `clip~` and `tanh~` bring it back to 1.

**Example**

```{literalinclude} ../../../examples/rules/output_level.py
:language: python
```

```{literalinclude} ../../../examples/rules/output_level.txt
:language: text
```

**Use instead**

```{literalinclude} ../../../examples/rules/output_level_fixed.py
:language: python
```

**When it stays silent.** A filter, a feedback loop or an object with no rule here may raise the level, so it counts as unlimited. A path through a subpatcher or abstraction is not judged, since it may hold a limiter. A `live.gain~` passes its level on, as a Live track's fader does.

**On Max's own patches.** 6 of 82 devices, which end in a filter, a compressor or a `gain~` with no limiter after it. This one is advice; the test bounds it at 10%.

(rule-parameter-name)=
## parameter name

`DeviceWarning`, at `save()`.

**What it does.** Reports two Live parameters with one long name.

**Why is this bad?** Live finds a parameter by its name, so automation and MIDI mappings would land on the wrong one.

**Example**

```{literalinclude} ../../../examples/rules/parameter_name.py
:language: python
```

```{literalinclude} ../../../examples/rules/parameter_name.txt
:language: text
```

**Use instead**

```{literalinclude} ../../../examples/rules/parameter_name_fixed.py
:language: python
```

**On Max's own patches.** None.

(rule-idle-parameter)=
## idle parameter

`DeviceWarning`, at `save(..., device_type=...)`.

**What it does.** Reports a Live parameter with no cords.

**Why is this bad?** It shows up in Live, can be automated and mapped, and does nothing.

**Example**

```{literalinclude} ../../../examples/rules/idle_parameter.py
:language: python
```

```{literalinclude} ../../../examples/rules/idle_parameter.txt
:language: text
```

**Use instead**

```{literalinclude} ../../../examples/rules/idle_parameter_fixed.py
:language: python
```

**On Max's own patches.** None.

(rule-value-range)=
## value range

`DeviceWarning`, at `save()`.

**What it does.** Reports a parameter whose range does not fit the inlet it reaches.

**Why is this bad?** A dial running 40 to 18000 into `lores~`'s resonance, which takes 0 to 1, spends nearly all its travel past the end. Past that the control does nothing, or the object misbehaves.

**Example**

```{literalinclude} ../../../examples/rules/value_range.py
:language: python
```

```{literalinclude} ../../../examples/rules/value_range.txt
:language: text
```

**Use instead**

```{literalinclude} ../../../examples/rules/value_range_fixed.py
:language: python
```

**When it stays silent.** The range is followed through objects with a plain rule for it (`* / + - scale zmap clip mtof dbtoa`, number boxes, `trigger`) and compared with the inlet's documented range in `maxpylang/data/value_ranges.json`. Anything else on the way, or a cord into an operator's right inlet, and the range is not known.

**On Max's own patches.** None.
