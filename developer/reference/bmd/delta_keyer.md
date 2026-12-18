---
layout: documentation
title: Delta Keyer
hero-description: <code>DeltaKeyer</code> <b>Reference</b>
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
| `Clean_LayerSelect` | `FuID` | `LayerControl` |  |
| `Solid.Matte_LayerSelect` | `FuID` | `LayerControl` |  |
| `Garbage.Matte_LayerSelect` | `FuID` | `LayerControl` |  |
| `EffectMask_LayerSelect` | `FuID` | `LayerControl` |  |
| `ViewMode` | `FuID` | `ComboIDControl` |  |
| `BackgroundRed` | `Number` | `ColorControl` | `0.5` |
| `BackgroundGreen` | `Number` | `ColorControl` | `0.5` |
| `BackgroundBlue` | `Number` | `ColorControl` | `0.5` |
| `PreBlur` | `Number` | `SliderControl` | `0` |
| `Gain` | `Number` | `SliderControl` | `1` |
| `Balance` | `Number` | `SliderControl` | `0.5` |
| `LockAlphaSpillReference` | `Number` | `CheckboxControl` | `1` |
| `AlphaReferenceRed` | `Number` | `ColorControl` | `0.5` |
| `AlphaReferenceGreen` | `Number` | `ColorControl` | `0.5` |
| `AlphaReferenceBlue` | `Number` | `ColorControl` | `0.5` |
| `SpillReferenceRed` | `Number` | `ColorControl` | `0.5` |
| `SpillReferenceGreen` | `Number` | `ColorControl` | `0.5` |
| `SpillReferenceBlue` | `Number` | `ColorControl` | `0.5` |
| `PreMatteSoftRange` | `Number` | `SliderControl` | `0` |
| `PreMatteErode` | `Number` | `SliderControl` | `0` |
| `PreMatteBlur` | `Number` | `SliderControl` | `0` |
| `PreMatteLockPicking` | `Number` | `CheckboxControl` | `0` |
| `PreMatteLowRed` | `Number` | `RangeControl` | `0` |
| `PreMatteHighRed` | `Number` | `RangeControl` | `1` |
| `PreMatteLowGreen` | `Number` | `RangeControl` | `0` |
| `PreMatteHighGreen` | `Number` | `RangeControl` | `1` |
| `PreMatteLowBlue` | `Number` | `RangeControl` | `0` |
| `PreMatteHighBlue` | `Number` | `RangeControl` | `1` |
| `PreMatteLowLuminance` | `Number` | `RangeControl` | `0` |
| `PreMatteHighLuminance` | `Number` | `RangeControl` | `1` |
| `ResetPreMatteRanges` | `Number` | `ButtonControl` | `0` |
| `LowThreshold` | `Number` | `RangeControl` | `0` |
| `HighThreshold` | `Number` | `RangeControl` | `1` |
| `RestoreFringe` | `Number` | `SliderControl` | `0` |
| `ErodeDilate` | `Number` | `SliderControl` | `0` |
| `Blur` | `Number` | `SliderControl` | `0` |
| `CleanForeground` | `Number` | `SliderControl` | `0` |
| `CleanBackground` | `Number` | `SliderControl` | `0` |
| `ReplaceMode` | `FuID` | `MultiButtonIDControl` |  |
| `ReplaceRed` | `Number` | `ColorControl` | `0.5` |
| `ReplaceGreen` | `Number` | `ColorControl` | `0.5` |
| `ReplaceBlue` | `Number` | `ColorControl` | `0.5` |
| `SpillMethod` | `FuID` | `MultiButtonIDControl` |  |
| `SpillSuppression` | `Number` | `SliderControl` | `1` |
| `FringeGamma` | `Number` | `SliderControl` | `1` |
| `FringeSize` | `Number` | `SliderControl` | `0` |
| `FringeShape` | `Number` | `SliderControl` | `1` |
| `FringeRedCyan` | `Number` | `SliderControl` | `0` |
| `FringeGreenMagenta` | `Number` | `SliderControl` | `0` |
| `FringeBlueYellow` | `Number` | `SliderControl` | `0` |
| `TuningRanges` | `ColorCurves` | `ColorRangesControl` |  |
| `PresetSimpleRanges` | `Number` | `ButtonControl` | `0` |
| `PresetSmoothRanges` | `Number` | `ButtonControl` | `0` |
| `LockAlphaSpillTuning` | `Number` | `CheckboxControl` | `1` |
| `AlphaShadowsGain` | `Number` | `SliderControl` | `1` |
| `AlphaMidtonesGain` | `Number` | `SliderControl` | `1` |
| `AlphaHighlightsGain` | `Number` | `SliderControl` | `1` |
| `SpillShadowsGain` | `Number` | `SliderControl` | `1` |
| `SpillMidtonesGain` | `Number` | `SliderControl` | `1` |
| `SpillHighlightsGain` | `Number` | `SliderControl` | `1` |
| `EffectMask` | `Mask` |  |  |
| `Solid.Matte` | `Mask` |  |  |
| `Solid.MaskNest` | `Number` | `NestControl` | `1` |
| `SolidSourceAlpha` | `FuID` | `MultiButtonIDControl` |  |
| `SolidReplaceMode` | `FuID` | `MultiButtonIDControl` |  |
| `SolidReplaceRed` | `Number` | `ColorControl` | `0.5` |
| `SolidReplaceGreen` | `Number` | `ColorControl` | `0.5` |
| `SolidReplaceBlue` | `Number` | `ColorControl` | `0.5` |
| `Solid.MaskInverted` | `Number` | `CheckboxControl` | `0` |
| `Solid.MaskFit` | `FuID` | `MultiButtonIDControl` |  |
| `Solid.MaskBlank` | `Number` | `SpacerControl` | `0` |
| `Solid.MaskChannel` | `Number` | `ComboControl` | `3` |
| `Solid.MaskLow` | `Number` | `RangeControl` | `0` |
| `Solid.MaskHigh` | `Number` | `RangeControl` | `1` |
| `Solid.MaskClipBlack` | `Number` | `CheckboxControl` | `1` |
| `Solid.MaskClipWhite` | `Number` | `CheckboxControl` | `1` |
| `Garbage.Matte` | `Mask` |  |  |
| `Garbage.MaskNest` | `Number` | `NestControl` | `1` |
| `Garbage.MaskInverted` | `Number` | `CheckboxControl` | `0` |
| `Garbage.MaskFit` | `FuID` | `MultiButtonIDControl` |  |
| `Garbage.MaskBlank` | `Number` | `SpacerControl` | `0` |
| `Garbage.MaskChannel` | `Number` | `ComboControl` | `3` |
| `Garbage.MaskLow` | `Number` | `RangeControl` | `0` |
| `Garbage.MaskHigh` | `Number` | `RangeControl` | `1` |
| `Garbage.MaskClipBlack` | `Number` | `CheckboxControl` | `1` |
| `Garbage.MaskClipWhite` | `Number` | `CheckboxControl` | `1` |
| `Clean` | `Image` |  |  |
| `Input` | `Image` |  |  |

## Outputs

| ID | DataType |
|---|---|
| `Output` | `Image` |