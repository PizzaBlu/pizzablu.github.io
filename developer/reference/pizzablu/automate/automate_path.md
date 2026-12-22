---
layout: documentation
title: Automate Path
hero-description: <code>PizzaBlu.Automate.Path</code> <b>Reference</b>
description: Automate Point Modifier - Reference Documentation
---

## Inputs

| ID | DataType | InputControl | Default | Options |
|---|---|---|---|---|
| `Direction` | `FuID` | `MultiButtonIDControl` |  | `In`, `Out`, `Both` |
| `ValueNest` | `Number` | `NestControl` |  |  |
| `Start` | `Point` | `OffsetControl` | `(0, 0)` |  |
| `Hold` | `Point` | `OffsetControl` | `(0, 0)` |  |
| `End` | `Point` | `OffsetControl` | `(0, 0)` |  |
| `Time` | `Number` | `NestControl` |  |  |
| `SyncSource` | `n/a` | `LabelControl` |  |  |
| `Units` | `FuID` | `MultiButtonIDControl` |  | `Frames`, `Seconds` |
| `DurationFramesIn` | `Number` | `SliderControl` | `60` |  |
| `DurationFramesOut` | `Number` | `SliderControl` | `60` |  |
| `DurationSecondsIn` | `Number` | `SliderControl` | `1` |  |
| `DurationSecondsOut` | `Number` | `SliderControl` | `1` |  |
| `DelayFramesIn` | `Number` | `SliderControl` | `0` |  |
| `DelayFramesOut` | `Number` | `SliderControl` | `0` |  |
| `DelaySecondsIn` | `Number` | `SliderControl` | `0` |  |
| `DelaySecondsOut` | `Number` | `SliderControl` | `0` |  |
| `AutomationIn.Nest` | `Number` | `NestControl` |  |  |
| `AutomationIn.Type` | `FuID` | `ComboIDControl` |  | `Linear`, `Easing`, `Custom` |
| `AutomationIn.EaseIn` | `FuID` | `ComboIDControl` |  | [Easing Options](./automate.html#easing-curves) |
| `AutomationIn.EaseOut` | `FuID` | `ComboIDControl` |  | [Easing Options](./automate.html#easing-curves) |
| `AutomationIn.CustomIn` | `LookUpTable` | `n/a` |  |  |
| `AutomationOut.Nest` | `Number` | `NestControl` |  |  |
| `AutomationOut.Type` | `FuID` | `ComboIDControl` |  | `Linear`, `Easing`, `Custom` |
| `AutomationOut.EaseIn` | `FuID` | `ComboIDControl` |  | [Easing Options](./automate.html#easing-curves) |
| `AutomationOut.EaseOut` | `FuID` | `ComboIDControl` |  | [Easing Options](./automate.html#easing-curves) |
| `AutomationOut.CustomOut` | `LookUpTable` | `n/a` |  |  |

## Outputs

| ID | DataType |
|---|---|
| `Value` | `Point` |
| `Sync` | `n/a` |

## Easing Curves
- `None`
- `Linear`
- `Sine`
- `Quad`
- `Cubic`
- `Quart`
- `Quint`
- `Expo`
- `Circ`
- `Back`
- `Elastic`
- `Bounce`
