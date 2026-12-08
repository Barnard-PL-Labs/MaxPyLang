---
description: "What maxpylang's type system can't yet express or check about Max for Live devices: the known gaps, each pinned by a test."
---

# Type system: Max for Live gaps

maxpylang's type system checks a patch as you type, as you build it and when you save it
(see {doc}`checks` and the {doc}`checks/rules`). For Max for Live devices it still has gaps. Each gap is pinned by a
test, so the log below always matches the code. It is kept in `docs/type-system/m4l-gaps.md`, shown here as
it is.

```{include} ../../type-system/m4l-gaps.md
:start-line: 2
```
