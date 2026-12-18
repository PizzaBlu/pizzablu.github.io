---
layout: documentation
title: Outline
hero-description: <code>PizzaBlu.Automate.Outline</code> <b>Reference</b>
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
| `Blank5` | `Number` | `SeparatorControl` | `0` |
| `MotionBlur` | `Number` | `CheckboxControl` | `0` |
| `Quality` | `Number` | `SliderControl` | `2` |
| `ShutterAngle` | `Number` | `SliderControl` | `180` |
| `CenterBias` | `Number` | `SliderControl` | `0` |
| `SampleSpread` | `Number` | `SliderControl` | `1` |
| `Blank3` | `Number` | `SeparatorControl` | `0` |
| `ClippingMode` | `FuID` | `MultiButtonIDControl` |  |
| `LayersNest` | `Number` | `NestControl` | `1` |
| `ProcessLayers` | `FuID` | `ComboIDControl` |  |
| `ProcessLayersCustom` | `ScriptVal` | `LayerListControl` |  |
| `LayerSpacer` | `Number` | `SpacerControl` | `0` |
| `Input_LayerSelect` | `FuID` | `LayerControl` |  |
| `EffectMask_LayerSelect` | `FuID` | `LayerControl` |  |
| `Style` | `FuID` | `ComboIDControl` |  |
| `Units` | `FuID` | `MultiButtonIDControl` |  |
| `AmountDecimal` | `Number` | `SliderControl` | `0.02` |
| `AmountPixels` | `Number` | `SliderControl` | `4` |
| `ColorNest` | `Number` | `NestControl` | `1` |
| `Red` | `Number` | `ColorControl` | `0` |
| `Green` | `Number` | `ColorControl` | `0` |
| `Blue` | `Number` | `ColorControl` | `0` |
| `Alpha` | `Number` | `ColorControl` | `1` |
| `Opacity` | `Number` | `SliderControl` | `1` |
| `Advanced` | `Number` | `NestControl` | `1` |
| `Outline` | `FuID` | `ComboIDControl` |  |
| `ClipppingModeClone` | `FuID` | `MultiButtonIDControl` |  |
| `Input` | `Image` |  |  |
| `EffectMask` | `Mask` |  |  |

## Outputs

| ID | DataType |
|---|---|
| `Output` | `Image` |