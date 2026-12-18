---
layout: documentation
title: sOutline
hero-description: <code>sOutline</code> <b>Reference</b>
---

## Inputs

| ID | DataType | InputControl | Default |
|---|---|---|---|
| `LayersNest` | `Number` | `NestControl` | `1` |
| `ProcessLayers` | `FuID` | `ComboIDControl` |  |
| `ProcessLayersCustom` | `ScriptVal` | `LayerListControl` |  |
| `Thickness` | `Number` | `SliderControl` | `0.01` |
| `JoinStyle` | `Number` | `MultiButtonControl` | `1` |
| `MiterLimit` | `Number` | `SliderControl` | `10` |
| `CapStyle` | `Number` | `MultiButtonControl` | `1` |
| `WritePosition` | `Number` | `SliderControl` | `0` |
| `WriteLength` | `Number` | `SliderControl` | `1` |
| `Tessellation` | `Number` | `SliderControl` | `2` |
| `Input` | `ShapeTree` |  |  |

## Outputs

| ID | DataType |
|---|---|
| `Output` | `ShapeTree` |