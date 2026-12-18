---
layout: documentation
title: Playhead
hero-description: <code>PizzaBlu.Automate.Time</code> <b>Reference</b>
---

## Inputs

| ID | DataType | InputControl | Default |
|---|---|---|---|
| `Source` | `FuID` | `ComboIDControl` |  |
| `CustomFrames` | `Number` | `ScrewControl` | `0` |
| `CustomSeconds` | `Number` | `ScrewControl` | `0` |
| `Start` | `FuID` | `MultiButtonIDControl` |  |
| `Unit` | `FuID` | `MultiButtonIDControl` |  |
| `DomainNest` | `Number` | `NestControl` | `0` |
| `DomainLow` | `Number` | `ScrewControl` | `0` |
| `DomainHigh` | `Number` | `ScrewControl` | `1` |
| `Clamp` | `Number` | `CheckboxControl` | `0` |
| `RangeNest` | `Number` | `NestControl` | `0` |
| `RangeLow` | `Number` | `ScrewControl` | `0` |
| `RangeHigh` | `Number` | `ScrewControl` | `1` |
| `PlaybackNest` | `Number` | `NestControl` | `1` |
| `Offset` | `Number` | `ScrewControl` | `0` |
| `Speed` | `Number` | `ScrewControl` | `1` |
| `LoopNest` | `Number` | `NestControl` | `1` |
| `Every` | `Number` | `ScrewControl` | `60` |
| `Loop` | `Number` | `CheckboxControl` | `0` |

## Outputs

| ID | DataType |
|---|---|
| `Time` | `Number` |