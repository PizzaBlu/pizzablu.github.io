---
layout: documentation
title: Merge
hero-description: <code>Merge</code> <b>Reference</b>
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
| `Background_LayerSelect` | `FuID` | `LayerControl` |  |
| `Foreground_LayerSelect` | `FuID` | `LayerControl` |  |
| `EffectMask_LayerSelect` | `FuID` | `LayerControl` |  |
| `Background` | `Image` |  |  |
| `Foreground` | `Image` |  |  |
| `Merge` | `Number` | `NestControl` | `1` |
| `Center` | `Point` | `OffsetControl` | `(0, 0)` |
| `Size` | `Number` | `SliderControl` | `1` |
| `Angle` | `Number` | `ScrewControl` | `0` |
| `FlipHoriz` | `Number` | `MultiButtonControl` | `0` |
| `FlipVert` | `Number` | `MultiButtonControl` | `0` |
| `ApplyBlank1` | `Number` | `SpacerControl` | `0` |
| `ApplyMode` | `FuID` | `ComboIDControl` |  |
| `Operator` | `FuID` | `ComboIDControl` |  |
| `SubtractiveAdditive` | `Number` | `SliderControl` | `1` |
| `Gain` | `Number` | `SliderControl` | `1` |
| `BurnIn` | `Number` | `SliderControl` | `0` |
| `BlendClone` | `Number` | `SliderControl` | `1` |
| `ClampCoverage` | `Number` | `CheckboxControl` | `1` |
| `ApplyBlank2` | `Number` | `SpacerControl` | `0` |
| `Edges` | `Number` | `MultiButtonControl` | `0` |
| `FilterMethod` | `Number` | `ComboControl` | `2` |
| `WindowMethod` | `Number` | `ComboControl` | `0` |
| `InvertTransform` | `Number` | `CheckboxControl` | `0` |
| `FlattenTransform` | `Number` | `CheckboxControl` | `0` |
| `Channels` | `Number` | `NestControl` | `1` |
| `PerformDepthMerge` | `Number` | `CheckboxControl` | `1` |
| `ForegroundZOffset` | `Number` | `ColorControl` | `0` |
| `BackgroundSubtractiveAdditive` | `Number` | `SliderControl` | `1` |
| `ReferenceSize` | `Number` | `NestControl` | `0` |
| `Width` | `Number` | `SliderControl` | `1` |
| `Height` | `Number` | `SliderControl` | `1` |
| `UseFrameFormatSettings` | `Number` | `CheckboxControl` | `0` |
| `EffectMask` | `Mask` |  |  |

## Outputs

| ID | DataType |
|---|---|
| `Output` | `Image` |