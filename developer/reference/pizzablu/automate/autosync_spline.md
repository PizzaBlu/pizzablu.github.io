---
layout: documentation
title: Autosync Spline
hero-description: <code>PizzaBlu.Autosync.Spline</code> <b>Reference</b>
description: Autosync Number Modifier - Reference Documentation
---

## Inputs

| ID | DataType | InputControl | Default | Options |
|---|---|---|---|---|
| `SyncSource` | `n/a` | `LabelControl` |  |  |
| `EasingSeperator` | `Number` | `SeparatorControl` |  |  |
| `EasingSource` | `Number` | `MultiButtonControl` | `0` | `Sync` (`0`), `Custom` (`1`) |
| `ValueNest` | `Number` | `NestControl` |  |  |
| `Start` | `Number` | `SliderControl` | `0` |  |
| `Hold` | `Number` | `SliderControl` | `0` |  |
| `End` | `Number` | `SliderControl` | `0` |  |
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
| `Value` | `Number` |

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
