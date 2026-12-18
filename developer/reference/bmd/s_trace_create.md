---
layout: documentation
title: sTrace Create
hero-description: <code>KD_ShapeTraceCreate</code> <b>Reference</b>
---

## Inputs

| ID | DataType | InputControl | Default |
|---|---|---|---|
| `SettingsNest` | `Number` | `NestControl` | `1` |
| `UseGPU` | `Number` | `MultiButtonControl` | `1` |
| `LayersNest` | `Number` | `NestControl` | `1` |
| `Image` | `Image` |  |  |
| `MapChannel` | `Number` | `MultiButtonControl` | `4` |
| `Threshold` | `Number` | `SliderControl` | `0.5` |
| `CurvePrecision` | `Number` | `SliderControl` | `8` |
| `ShapePositionX` | `Number` | `ScrewControl` | `0` |
| `ShapePositionY` | `Number` | `ScrewControl` | `0` |
| `ShapePositionZ` | `Number` | `ScrewControl` | `0` |
| `ShapeRotationOrder` | `FuID` | `MultiButtonIDControl` |  |
| `ShapeRotationX` | `Number` | `ScrewControl` | `0` |
| `ShapeRotationY` | `Number` | `ScrewControl` | `0` |
| `ShapeRotationZ` | `Number` | `ScrewControl` | `0` |
| `ShapeScaleLock` | `Number` | `CheckboxControl` | `1` |
| `ShapeScaleX` | `Number` | `SliderControl` | `1` |
| `ShapeScaleY` | `Number` | `SliderControl` | `1` |
| `ShapeScaleZ` | `Number` | `SliderControl` | `1` |
| `StyleFill` | `Number` | `NestControl` | `1` |
| `FillEnable` | `Number` | `CheckboxControl` | `1` |
| `FillPriority` | `Number` | `SliderControl` | `0` |
| `Red` | `Number` | `ColorControl` | `1` |
| `Green` | `Number` | `ColorControl` | `1` |
| `Blue` | `Number` | `ColorControl` | `1` |
| `Alpha` | `Number` | `ColorControl` | `1` |
| `Opacity` | `Number` | `SliderControl` | `1` |
| `StyleOutline` | `Number` | `NestControl` | `1` |
| `OutlineEnable` | `Number` | `CheckboxControl` | `1` |
| `OutlinePriority` | `Number` | `SliderControl` | `1` |
| `OutlineRed` | `Number` | `ColorControl` | `0.5` |
| `OutlineGreen` | `Number` | `ColorControl` | `1` |
| `OutlineBlue` | `Number` | `ColorControl` | `0` |
| `OutlineAlpha` | `Number` | `ColorControl` | `1` |
| `OutlineOpacity` | `Number` | `SliderControl` | `1` |
| `Thickness` | `Number` | `SliderControl` | `0.005` |
| `OutsideOnly` | `Number` | `CheckboxControl` | `0` |
| `JoinStyle` | `Number` | `MultiButtonControl` | `1` |
| `MiterLimit` | `Number` | `SliderControl` | `10` |
| `CapStyle` | `Number` | `MultiButtonControl` | `1` |
| `LineStyle` | `Number` | `MultiButtonControl` | `0` |
| `StyleOptions` | `Number` | `NestControl` | `1` |
| `AllowCombining` | `Number` | `CheckboxControl` | `1` |
| `BakeStyle` | `Number` | `CheckboxControl` | `0` |
| `LegacyStyle` | `Number` | `CheckboxControl` | `0` |

## Outputs

| ID | DataType |
|---|---|
| `Output` | `ShapeTree` |