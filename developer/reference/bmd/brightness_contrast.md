---
layout: documentation
title: Brightness / Contrast
hero-description: <code>BrightnessContrast</code> <b>Reference</b>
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
| `Blank3` | `Number` | `SeparatorControl` | `0` |
| `ClippingMode` | `FuID` | `MultiButtonIDControl` |  |
| `UseGPU` | `Number` | `MultiButtonControl` | `1` |
| `LayersNest` | `Number` | `NestControl` | `1` |
| `ProcessLayers` | `FuID` | `ComboIDControl` |  |
| `ProcessLayersCustom` | `ScriptVal` | `LayerListControl` |  |
| `LayerSpacer` | `Number` | `SpacerControl` | `0` |
| `Input_LayerSelect` | `FuID` | `LayerControl` |  |
| `EffectMask_LayerSelect` | `FuID` | `LayerControl` |  |
| `Red` | `Number` | `MultiButtonControl` | `1` |
| `Green` | `Number` | `MultiButtonControl` | `1` |
| `Blue` | `Number` | `MultiButtonControl` | `1` |
| `Alpha` | `Number` | `MultiButtonControl` | `0` |
| `Gain` | `Number` | `SliderControl` | `1` |
| `Lift` | `Number` | `SliderControl` | `0` |
| `Gamma` | `Number` | `SliderControl` | `1` |
| `Contrast` | `Number` | `SliderControl` | `0` |
| `Brightness` | `Number` | `SliderControl` | `0` |
| `Saturation` | `Number` | `SliderControl` | `1` |
| `Low` | `Number` | `RangeControl` | `0` |
| `High` | `Number` | `RangeControl` | `1` |
| `Direction` | `Number` | `MultiButtonControl` | `0` |
| `ClipBlack` | `Number` | `CheckboxControl` | `0` |
| `ClipWhite` | `Number` | `CheckboxControl` | `0` |
| `PreDividePostMultiply` | `Number` | `CheckboxControl` | `0` |
| `Input` | `Image` |  |  |
| `EffectMask` | `Mask` |  |  |

## Outputs

| ID | DataType |
|---|---|
| `Output` | `Image` |