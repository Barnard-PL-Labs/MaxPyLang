---
description: "Type checks in your editor: the rates in maxpylang's stubs, what pyright, mypy and ty flag before a script runs, and what they cannot see."
---

# In your editor

The stubs in `maxpylang.objects` record, for each object, how many inlets and outlets it has
and the rate of each one. A type checker (pyright, mypy, ty, or VS Code with type checking
on) reads them and flags cords that cannot work while you type, before anything runs.

```{literalinclude} ../../../examples/bad_connections.py
:language: python
```

It catches two mistakes:

- **audio into an inlet that takes only messages**: the same rule as {ref}`audio into
  messages <rule-audio-into-messages>`, which also runs when the script does;
- **an inlet or outlet number past the object's count**, such as `osc.outs[3]` when
  `cycle~` has one outlet.

## Reading the errors

Each inlet and outlet is typed by its rate:

| Rate       | Carries                                  |
|------------|------------------------------------------|
| `Control`  | messages: numbers, symbols, lists, bang  |
| `Matrix`   | a Jitter matrix (a kind of `Control`)    |
| `Signal`   | MSP audio                                |
| `MCSignal` | multichannel audio (a kind of `Signal`)  |

An outlet's type says what it sends and an inlet's what it takes, so `Outlet[Signal]` is an
audio outlet and `Inlet[Control]` an inlet that takes only messages. `connect()` needs the
two ends of each pair to agree on one rate. When they cannot, pyright says:

```text
error: Argument of type "tuple[Outlet[Signal], Inlet[Control]]" cannot be assigned to
parameter "c0" of type "_Conn[_R0@connect]" in function "connect"
```

mypy's message for the same mistake does not name the rates:

```text
error: Cannot infer value of type parameter "_R0" of "connect" of "MaxPatch"  [misc]
```

An inlet or outlet number past the count is a tuple index out of range, in both.

## What it does not see

The type checker reads your code, never runs it, so it only sees what the code's types say.
Running the script still checks all of these:

- objects placed by string, `patch.place("cycle~ 440")`: the checker only knows they are a
  `MaxObject`;
- cords written as lists, `[outlet, inlet]`, and calls with more than eight cords: the rate
  check is skipped, though inlet numbers are still checked;
- inlets or outlets whose count depends on the object's arguments, such as `vst~`'s outlets:
  any number passes.

Everything else in the {doc}`rules` needs values or the whole patch, which a type checker
cannot see, so it runs when the script does.

Set up your editor as in {doc}`../editor-setup` to see these errors as you type.
