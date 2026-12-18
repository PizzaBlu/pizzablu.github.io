---
layout: documentation
title: Autosync
hero-description: <code>PizzaBlu.Autosync.Path</code> <b>Reference</b>
---

## Inputs

| ID | DataType | InputControl | Default |
|---|---|---|---|
| `SyncSource` | `n/a` | `LabelControl` |  |
| `EasingSeperator` | `Number` | `SeparatorControl` | `0` |
| `EasingSource` | `Number` | `MultiButtonControl` | `0` |
| `ValueNest` | `Number` | `NestControl` | `1` |
| `Start` | `Point` | `OffsetControl` | `(0, 0)` |
| `Hold` | `Point` | `OffsetControl` | `(0, 0)` |
| `End` | `Point` | `OffsetControl` | `(0, 0)` |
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