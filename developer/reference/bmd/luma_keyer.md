---
layout: documentation
title: Luma Keyer
hero-description: <code>LumaKeyer</code> <b>Reference</b>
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
| `Blank6` | `Number` | `SeparatorControl` | `0` |
| `UseGPU` | `Number` | `MultiButtonControl` | `1` |
| `LayersNest` | `Number` | `NestControl` | `1` |
| `ProcessLayers` | `FuID` | `ComboIDControl` |  |
| `ProcessLayersCustom` | `ScriptVal` | `LayerListControl` |  |
| `LayerSpacer` | `Number` | `SpacerControl` | `0` |
| `Input_LayerSelect` | `FuID` | `LayerControl` |  |
| `Solid.Matte_LayerSelect` | `FuID` | `LayerControl` |  |
| `Garbage.Matte_LayerSelect` | `FuID` | `LayerControl` |  |
| `EffectMask_LayerSelect` | `FuID` | `LayerControl` |  |
| `Channel` | `Number` | `ComboControl` | `4` |
| `High` | `Number` | `RangeControl` | `1` |
| `Low` | `Number` | `RangeControl` | `0` |
| `Filter` | `FuID` | `MultiButtonIDControl` |  |
| `MatteBlur` | `Number` | `SliderControl` | `0` |
| `Passes` | `Number` | `SliderControl` | `4` |
| `ClippingMode` | `FuID` | `MultiButtonIDControl` |  |
| `MatteContrast` | `Number` | `SliderControl` | `0` |
| `MatteGamma` | `Number` | `SliderControl` | `1` |
| `Invert` | `Number` | `CheckboxControl` | `0` |
| `EffectMask` | `Mask` |  |  |
| `Solid.Matte` | `Mask` |  |  |
| `Solid.MaskNest` | `Number` | `NestControl` | `0` |
| `Solid.MaskInverted` | `Number` | `CheckboxControl` | `0` |
| `Solid.MaskFit` | `FuID` | `MultiButtonIDControl` |  |
| `Solid.MaskBlank` | `Number` | `SpacerControl` | `0` |
| `Solid.MaskChannel` | `Number` | `ComboControl` | `3` |
| `Solid.MaskLow` | `Number` | `RangeControl` | `0` |
| `Solid.MaskHigh` | `Number` | `RangeControl` | `1` |
| `Solid.MaskClipBlack` | `Number` | `CheckboxControl` | `1` |
| `Solid.MaskClipWhite` | `Number` | `CheckboxControl` | `1` |
| `Garbage.Matte` | `Mask` |  |  |
| `Garbage.MaskNest` | `Number` | `NestControl` | `0` |
| `Garbage.MaskInverted` | `Number` | `CheckboxControl` | `0` |
| `Garbage.MaskFit` | `FuID` | `MultiButtonIDControl` |  |
| `Garbage.MaskBlank` | `Number` | `SpacerControl` | `0` |
| `Garbage.MaskChannel` | `Number` | `ComboControl` | `3` |
| `Garbage.MaskLow` | `Number` | `RangeControl` | `0` |
| `Garbage.MaskHigh` | `Number` | `RangeControl` | `1` |
| `Garbage.MaskClipBlack` | `Number` | `CheckboxControl` | `1` |
| `Garbage.MaskClipWhite` | `Number` | `CheckboxControl` | `1` |
| `PostMultiplyImage` | `Number` | `CheckboxControl` | `1` |
| `Input` | `Image` |  |  |

## Outputs

| ID | DataType |
|---|---|
| `Output` | `Image` |