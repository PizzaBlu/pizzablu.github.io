---
layout: documentation
title: Direction
hero-description: <code>PizzaBlu.Automate.VectorDerivative</code> <b>Reference</b>
---

> A descrite finite derivative of the XY position of a `Point` Input. Angle and Magnitude Outputs.

## Inputs

| ID | DataType | InputControl | Default |
|---|---|---|---|
| `Source` | `Point` | `OffsetControl` | `(0, 0)` |
| `Interval` | `Number` | `ScrewControl` | `-1` |
| `Normalize` | `Number` | `CheckboxControl` | `0` |
| `Scaling` | `Number` | `NestControl` | `1` |
| `Gain` | `Number` | `ScrewControl` | `1` |
| `Strength` | `Number` | `SliderControl` | `1` |
| `Aspect` | `Number` | `SliderControl` | `1` |
| `UseFrameFormatSettings` | `Number` | `CheckboxControl` | `1` |

## Outputs

| ID | DataType |
|---|---|
| `Value` | `Point` |
| `Angle` | `Number` |
| `Magnitude` | `Number` |