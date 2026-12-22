---
layout: documentation
title: Autosync Path
hero-description: <code>PizzaBlu.Autosync.Path</code> <b>Reference</b>
description: Autosync Point Modifier - Reference Documentation
---

## Inputs

| ID | DataType | InputControl | Default | Options |
|---|---|---|---|---|
| `SyncSource` | `n/a` | `LabelControl` |  |  |
| `EasingSeperator` | `Number` | `SeparatorControl` |  |  |
| `EasingSource` | `Number` | `MultiButtonControl` | `0` | `Sync` (`0`), `Custom` (`1`) |
| `ValueNest` | `Number` | `NestControl` |  |  |
| `Start` | `Point` | `OffsetControl` | `(0, 0)` |  |
| `Hold` | `Point` | `OffsetControl` | `(0, 0)` |  |
| `End` | `Point` | `OffsetControl` | `(0, 0)` |  |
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
