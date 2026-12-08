---
description: "Every check maxpylang runs, in one table: the rule, its warning, when it runs and what it catches."
---

# Rules

Every check maxpylang runs on a patch. A rule's name is the kind of problem it reports, as
the `PatchCheck` report counts them. Each links to its entry, which shows the mistake, the
exact warning, and a fixed version. Every example there runs in CI, so the warnings shown
are the ones you get.

## Objects and cords

Run when you place an object or connect a cord. See {doc}`objects-and-cords`.

| Rule | Warning | Catches |
|------|---------|---------|
| {ref}`unknown object <rule-unknown-object>` | `UnknownObjectWarning` | a name Max does not have, often a typo |
| {ref}`attribute <rule-attribute>` | `AttributeWarning` | an attribute the object does not have, or a value of the wrong type |
| {ref}`audio into messages <rule-audio-into-messages>` | `ConnectionWarning` | audio into an inlet that takes only messages |
| {ref}`tap link <rule-tap-link>` | `ConnectionWarning` | a `tapin~`'s outlet into anything but a `tapout~` |

## The shape of the patch

Run at `save()`. See {doc}`patch-shape`.

| Rule | Warning | Catches |
|------|---------|---------|
| {ref}`hot loop <rule-hot-loop>` | `GraphWarning` | a message cycle nothing can stop, which locks Max up |
| {ref}`audio feedback <rule-audio-feedback>` | `GraphWarning` | an audio cycle with no delay, which Max cannot compute |
| {ref}`dead output <rule-dead-output>` | `GraphWarning` | a part of the patch whose output reaches nothing |
| {ref}`no delay line <rule-no-delay-line>` | `GraphWarning` | a `tapout~` with no `tapin~` to read from |
| {ref}`missing name <rule-missing-name>` | `GraphWarning` | a `receive` nothing sends to, or a buffer that is not in the patch |

## What starts the patch

Run at `save()`. See {doc}`starts`.

| Rule | Warning | Catches |
|------|---------|---------|
| {ref}`never starts <rule-never-starts>` | `GraphWarning` | a `metro`, `jit.grab`, `jit.world`, `groove~`... that nothing switches on |
| {ref}`voice patch <rule-voice-patch>` | `GraphWarning` | a `poly~` or `pfft~` that does not fit the file it loads |

## Messages on a cord

Run at `save()`. See {doc}`messages`.

| Rule | Warning | Catches |
|------|---------|---------|
| {ref}`message <rule-message>` | `MessageWarning` | a message the receiving object has no method for |
| {ref}`message order <rule-message-order>` | `MessageWarning` | an object that answers before its right inlet has the new value |
| {ref}`never fires <rule-never-fires>` | `MessageWarning` | an object fed only on its right inlets, so it never answers |
| {ref}`whole numbers <rule-whole-numbers>` | `MessageWarning` | a fraction dropped by an operator that works in whole numbers |
| {ref}`envelope message <rule-envelope-message>` | `MessageWarning` | an envelope for `line~` split into messages that replace each other |
| {ref}`expression <rule-expression>` | `MessageWarning` | a `jit.expr` expression it cannot read |

## What the numbers mean

Run at `save()`. See {doc}`values`.

| Rule | Warning | Catches |
|------|---------|---------|
| {ref}`envelope level <rule-envelope-level>` | `MessageWarning` | a MIDI velocity, 0 to 127, as an envelope's level |
| {ref}`always zero <rule-always-zero>` | `MessageWarning` | a whole-number divide whose input never reaches its divisor |
| {ref}`scale input <rule-scale-input>` | `MessageWarning` | a `scale` told to expect far more than can arrive |
| {ref}`swapped inlets <rule-swapped-inlets>` | `MessageWarning` | a `gate`'s control and data cords the wrong way round |
| {ref}`off by one <rule-off-by-one>` | `MessageWarning` | a menu counting from 0 into a `selector~` counting from 1 |

## Max for Live devices

Run at `save()`. See {doc}`devices`.

| Rule | Warning | Catches |
|------|---------|---------|
| {ref}`device contract <rule-device-contract>` | `DeviceWarning` | a device missing what its type needs, such as an audio effect with no `plugin~` |
| {ref}`output level <rule-output-level>` | `DeviceWarning` | audio into `plugout~` that can pass full scale |
| {ref}`parameter name <rule-parameter-name>` | `DeviceWarning` | two Live parameters with one name |
| {ref}`idle parameter <rule-idle-parameter>` | `DeviceWarning` | a Live parameter with no cords |
| {ref}`value range <rule-value-range>` | `DeviceWarning` | a parameter's range that does not fit the inlet it feeds |

## In your editor

Before the script runs, a type checker catches {ref}`audio into messages
<rule-audio-into-messages>`, and an inlet or outlet number past the object's count. See
{doc}`static`.
