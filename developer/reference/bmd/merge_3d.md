---
layout: documentation
title: Merge 3D
hero-description: <code>Merge3D</code> <b>Reference</b>
---

## Inputs

| ID | DataType | InputControl | Default |
|---|---|---|---|
| `LayersNest` | `Number` | `NestControl` | `1` |
| `ProcessLayers` | `FuID` | `ComboIDControl` |  |
| `ProcessLayersCustom` | `ScriptVal` | `LayerListControl` |  |
| `Transform3DOp.Nest` | `Number` |  | `1` |
| `Transform3DOp.Translation` | `Number` | `NestControl` | `1` |
| `Transform3DOp.Translate.X` | `Number` | `ScrewControl` | `0` |
| `Transform3DOp.Translate.Y` | `Number` | `ScrewControl` | `0` |
| `Transform3DOp.Translate.Z` | `Number` | `ScrewControl` | `0` |
| `Transform3DOp.Rotation` | `Number` | `NestControl` | `1` |
| `Transform3DOp.Rotate.RotOrder` | `FuID` | `MultiButtonIDControl` |  |
| `Transform3DOp.Rotate.X` | `Number` | `ScrewControl` | `0` |
| `Transform3DOp.Rotate.Y` | `Number` | `ScrewControl` | `0` |
| `Transform3DOp.Rotate.Z` | `Number` | `ScrewControl` | `0` |
| `Transform3DOp.PivotNest` | `Number` | `NestControl` | `0` |
| `Transform3DOp.Pivot.X` | `Number` | `ScrewControl` | `0` |
| `Transform3DOp.Pivot.Y` | `Number` | `ScrewControl` | `0` |
| `Transform3DOp.Pivot.Z` | `Number` | `ScrewControl` | `0` |
| `Transform3DOp.ScaleNest` | `Number` | `NestControl` | `1` |
| `Transform3DOp.ScaleLock` | `Number` | `CheckboxControl` | `1` |
| `Transform3DOp.Scale.X` | `Number` | `SliderControl` | `1` |
| `Transform3DOp.Scale.Y` | `Number` | `SliderControl` | `1` |
| `Transform3DOp.Scale.Z` | `Number` | `SliderControl` | `1` |
| `Transform3DOp.UseTarget` | `Number` | `CheckboxControl` | `0` |
| `Transform3DOp.TargetNest` | `Number` | `NestControl` | `1` |
| `Transform3DOp.Target.X` | `Number` | `ScrewControl` | `0` |
| `Transform3DOp.Target.Y` | `Number` | `ScrewControl` | `0` |
| `Transform3DOp.Target.Z` | `Number` | `ScrewControl` | `0` |
| `Transform3DOp.InvertTransform` | `Number` | `CheckboxControl` | `0` |
| `Transform3DOp.Import` | `Number` | `ButtonControl` | `0` |
| `PassThroughLights` | `Number` | `CheckboxControl` | `0` |
| `SceneInput1` | `DataType3D` |  |  |
| `SceneInput2` | `DataType3D` |  |  |

## Outputs

| ID | DataType |
|---|---|
| `Output` | `DataType3D` |