---
layout: documentation
title: DVE
hero-description: <code>DVE</code> <b>Reference</b>
---

## Inputs

| ID | DataType | InputControl | Default |
|---|---|---|---|
| `SettingsNest` | `Number` | `NestControl` | `1` |
| `Blend` | `Number` | `SliderControl` | `1` |
| `ProcessWhenBlendIs00` | `Number` | `CheckboxControl` | `0` |
| `ProcessRed` | `Number` | `MultiButtonControl` | `1` |
| `ProcessGreen` | `Number` | `MultiButtonControl` | `1` |
| `ProcessBlue` | `Number` | `MultiButtonControl` | `1` |
| `ProcessAlpha` | `Number` | `MultiButtonControl` | `1` |
| `Blank1` | `Number` | `SeparatorControl` | `0` |
| `ApplyMaskInverted` | `Number` | `CheckboxControl` | `0` |
| `MultiplyByMask` | `Number` | `CheckboxControl` | `0` |
| `FitMask` | `FuID` | `MultiButtonIDControl` |  |
| `Blank2` | `Number` | `SeparatorControl` | `0` |
| `MaskChannel` | `Number` | `ComboControl` | `3` |
| `MaskLow` | `Number` | `RangeControl` | `0` |
| `MaskHigh` | `Number` | `RangeControl` | `1` |
| `MaskClipBlack` | `Number` | `CheckboxControl` | `1` |
| `MaskClipWhite` | `Number` | `CheckboxControl` | `1` |
| `Blank4` | `Number` | `SeparatorControl` | `0` |
| `UseObject` | `Number` | `CheckboxControl` | `0` |
| `UseMaterial` | `Number` | `CheckboxControl` | `0` |
| `CorrectEdges` | `Number` | `CheckboxControl` | `0` |
| `ObjectID` | `Number` | `ColorControl` | `0` |
| `MaterialID` | `Number` | `ColorControl` | `0` |
| `Blank5` | `Number` | `SeparatorControl` | `0` |
| `MotionBlur` | `Number` | `CheckboxControl` | `0` |
| `Quality` | `Number` | `SliderControl` | `2` |
| `ShutterAngle` | `Number` | `SliderControl` | `180` |
| `CenterBias` | `Number` | `SliderControl` | `0` |
| `SampleSpread` | `Number` | `SliderControl` | `1` |
| `Blank6` | `Number` | `SeparatorControl` | `0` |
| `UseGPU` | `Number` | `MultiButtonControl` | `1` |
| `LayersNest` | `Number` | `NestControl` | `1` |
| `ProcessLayers` | `FuID` | `ComboIDControl` |  |
| `ProcessLayersCustom` | `ScriptVal` | `LayerListControl` |  |
| `LayerSpacer` | `Number` | `SpacerControl` | `0` |
| `Input_LayerSelect` | `FuID` | `LayerControl` |  |
| `DVEMask_LayerSelect` | `FuID` | `LayerControl` |  |
| `EffectMask_LayerSelect` | `FuID` | `LayerControl` |  |
| `Center` | `Point` | `OffsetControl` | `(0, 0)` |
| `ZMove` | `Number` | `SliderControl` | `1` |
| `Pivot` | `Point` | `OffsetControl` | `(0, 0)` |
| `ZPivot` | `Number` | `SliderControl` | `0` |
| `Rotation` | `Number` | `NestControl` | `1` |
| `RotationOrder` | `Number` | `MultiButtonControl` | `5` |
| `XRotation` | `Number` | `ScrewControl` | `0` |
| `YRotation` | `Number` | `ScrewControl` | `0` |
| `ZRotation` | `Number` | `ScrewControl` | `0` |
| `Shear` | `Number` | `NestControl` | `1` |
| `XShear` | `Number` | `SliderControl` | `0` |
| `YShear` | `Number` | `SliderControl` | `0` |
| `Perspective` | `Number` | `SliderControl` | `1` |
| `BlackBackground` | `Number` | `CheckboxControl` | `0` |
| `FillBlack` | `Number` | `CheckboxControl` | `0` |
| `AlphaMode` | `Number` | `MultiButtonControl` | `2` |
| `Input` | `Image` |  |  |
| `EffectMask` | `Mask` |  |  |
| `DVEMask` | `Mask` |  |  |

## Outputs

| ID | DataType |
|---|---|
| `Output` | `Image` |