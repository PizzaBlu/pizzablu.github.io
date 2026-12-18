---
layout: documentation
title: Automate
hero-description: <code>PizzaBlu.Automate.Path</code> <b>Reference</b>
---

## Inputs

| ID | DataType | InputControl | Default |
|---|---|---|---|
| `Direction` | `FuID` | `MultiButtonIDControl` |  |
| `ValueNest` | `Number` | `NestControl` | `1` |
| `Start` | `Point` | `OffsetControl` | `(0, 0)` |
| `Hold` | `Point` | `OffsetControl` | `(0, 0)` |
| `End` | `Point` | `OffsetControl` | `(0, 0)` |
| `Time` | `Number` | `NestControl` | `1` |
| `SyncSource` | `n/a` | `LabelControl` |  |
| `Units` | `FuID` | `MultiButtonIDControl` |  |
| `DurationFramesIn` | `Number` | `SliderControl` | `60` |
| `DurationFramesOut` | `Number` | `SliderControl` | `60` |
| `DurationSecondsIn` | `Number` | `SliderControl` | `1` |
| `DurationSecondsOut` | `Number` | `SliderControl` | `1` |
| `DelayFramesIn` | `Number` | `SliderControl` | `0` |
| `DelayFramesOut` | `Number` | `SliderControl` | `0` |
| `DelaySecondsIn` | `Number` | `SliderControl` | `0` |
| `DelaySecondsOut` | `Number` | `SliderControl` | `0` |
| `AutomationIn.Nest` | `Number` | `NestControl` | `1` |
| `AutomationIn.Type` | `FuID` | `ComboIDControl` |  |
| `AutomationIn.EaseIn` | `FuID` | `ComboIDControl` |  |
| `AutomationIn.EaseOut` | `FuID` | `ComboIDControl` |  |
| `AutomationIn.CustomIn` | `LookUpTable` | `n/a` |  |
| `AutomationOut.Nest` | `Number` | `NestControl` | `1` |
| `AutomationOut.Type` | `FuID` | `ComboIDControl` |  |
| `AutomationOut.EaseIn` | `FuID` | `ComboIDControl` |  |
| `AutomationOut.EaseOut` | `FuID` | `ComboIDControl` |  |
| `AutomationOut.CustomOut` | `LookUpTable` | `n/a` |  |

## Outputs

| ID | DataType |
|---|---|
| `Value` | `Point` |
| `Sync` | `n/a` |