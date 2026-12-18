---
layout: documentation
title: FastNoise
hero-description: <code>FastNoise</code> <b>Reference</b>
---

## Inputs

| ID | DataType | InputControl | Default |
|---|---|---|---|
| `SettingsNest` | `Number` | `NestControl` | `1` |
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
| `Blank6` | `Number` | `SeparatorControl` | `0` |
| `UseGPU` | `Number` | `MultiButtonControl` | `1` |
| `LayersNest` | `Number` | `NestControl` | `1` |
| `BaseLayerName` | `FuID` | `TextEditControl` |  |
| `LayerSpacer` | `Number` | `SpacerControl` | `0` |
| `NoiseBrightnessMap_LayerSelect` | `FuID` | `LayerControl` |  |
| `NoiseDetailMap_LayerSelect` | `FuID` | `LayerControl` |  |
| `EffectMask_LayerSelect` | `FuID` | `LayerControl` |  |
| `GlobalIn` | `Number` | `RangeControl` | `0` |
| `GlobalOut` | `Number` | `RangeControl` | `1000` |
| `ProcessMode` | `FuID` | `ComboIDControl` |  |
| `ImageNest` | `Number` | `NestControl` | `1` |
| `Width` | `Number` | `SliderControl` | `1920` |
| `Height` | `Number` | `SliderControl` | `1080` |
| `PixelAspect` | `Point` | `OffsetControl` | `(1, 1)` |
| `UseFrameFormatSettings` | `Number` | `CheckboxControl` | `0` |
| `Depth` | `Number` | `MultiButtonControl` | `0` |
| `Gamut.ColorSpaceNest` | `Number` | `NestControl` | `0` |
| `Gamut.ColorType` | `FuID` | `MultiButtonIDControl` |  |
| `Gamut.TempColorSpace` | `FuID` | `ColorGamutControl` |  |
| `Gamut.ColorSpace` | `FuID` | `ComboIDControl` |  |
| `Gamut.CustomRed` | `Point` | `OffsetControl` | `(0.64, 0.33)` |
| `Gamut.CustomGreen` | `Point` | `OffsetControl` | `(0.3, 0.6)` |
| `Gamut.CustomBlue` | `Point` | `OffsetControl` | `(0.15, 0.06)` |
| `Gamut.CustomWhite` | `Point` | `OffsetControl` | `(0.312713, 0.329016)` |
| `Gamut.GammaSpaceNest` | `Number` | `NestControl` | `0` |
| `Gamut.GammaType` | `FuID` | `MultiButtonIDControl` |  |
| `Gamut.TempGammaSpace` | `FuID` | `GammaControl` |  |
| `Gamut.GammaSpace` | `FuID` | `ComboIDControl` |  |
| `Gamut.CustomGamma` | `Number` | `SliderControl` | `2.4` |
| `Gamut.CustomLimit` | `Number` | `SliderControl` | `0.0031308` |
| `Gamut.CustomSlope` | `Number` | `SliderControl` | `12.92` |
| `Gamut.TempLogType` | `FuID` | `LogControl` |  |
| `Gamut.LogType` | `FuID` | `ComboIDControl` |  |
| `Gamut.LockRGB` | `Number` | `CheckboxControl` | `1` |
| `Gamut.RedBlackLevel` | `Number` | `RangeControl` | `95` |
| `Gamut.RedWhiteLevel` | `Number` | `RangeControl` | `685` |
| `Gamut.RedSoftClipKnee` | `Number` | `SliderControl` | `0` |
| `Gamut.RedLAD` | `Number` | `SliderControl` | `445` |
| `Gamut.RedMidValue` | `Number` | `SliderControl` | `0.18` |
| `Gamut.RedFilmStockGamma` | `Number` | `SliderControl` | `0.6` |
| `Gamut.RedConversionGamma` | `Number` | `SliderControl` | `1` |
| `Gamut.GreenBlackLevel` | `Number` | `RangeControl` | `95` |
| `Gamut.GreenWhiteLevel` | `Number` | `RangeControl` | `685` |
| `Gamut.GreenSoftClipKnee` | `Number` | `SliderControl` | `0` |
| `Gamut.GreenLAD` | `Number` | `SliderControl` | `445` |
| `Gamut.GreenMidValue` | `Number` | `SliderControl` | `0.18` |
| `Gamut.GreenFilmStockGamma` | `Number` | `SliderControl` | `0.6` |
| `Gamut.GreenConversionGamma` | `Number` | `SliderControl` | `1` |
| `Gamut.BlueBlackLevel` | `Number` | `RangeControl` | `95` |
| `Gamut.BlueWhiteLevel` | `Number` | `RangeControl` | `685` |
| `Gamut.BlueSoftClipKnee` | `Number` | `SliderControl` | `0` |
| `Gamut.BlueLAD` | `Number` | `SliderControl` | `445` |
| `Gamut.BlueMidValue` | `Number` | `SliderControl` | `0.18` |
| `Gamut.BlueFilmStockGamma` | `Number` | `SliderControl` | `0.6` |
| `Gamut.BlueConversionGamma` | `Number` | `SliderControl` | `1` |
| `Gamut.ConversionTable` | `Text` | `FileControl` |  |
| `Gamut.ARRIVersion` | `FuID` | `MultiButtonIDControl` |  |
| `Gamut.ISO` | `Number` | `SliderControl` | `800` |
| `Gamut.BMDFilm` | `FuID` | `MultiButtonIDControl` |  |
| `Gamut.BMDISO` | `FuID` | `MultiButtonIDControl` |  |
| `Gamut.SLogVersion` | `FuID` | `MultiButtonIDControl` |  |
| `Gamut.GammaAction` | `Number` | `CheckboxControl` | `0` |
| `Gamut.PreDividePostMultiply` | `Number` | `CheckboxControl` | `0` |
| `NoiseNest` | `Number` | `NestControl` | `1` |
| `Center` | `Point` | `OffsetControl` | `(0, 0)` |
| `Detail` | `Number` | `SliderControl` | `2` |
| `Contrast` | `Number` | `SliderControl` | `1` |
| `Brightness` | `Number` | `SliderControl` | `0` |
| `LockXY` | `Number` | `CheckboxControl` | `1` |
| `XScale` | `Number` | `SliderControl` | `2` |
| `YScale` | `Number` | `SliderControl` | `2` |
| `Angle` | `Number` | `ScrewControl` | `0` |
| `Seethe` | `Number` | `ScrewControl` | `0` |
| `SeetheRate` | `Number` | `SliderControl` | `0` |
| `Discontinuous` | `Number` | `CheckboxControl` | `0` |
| `Inverted` | `Number` | `CheckboxControl` | `0` |
| `Type` | `Number` | `MultiButtonControl` | `0` |
| `Color1Nest` | `Number` | `NestControl` | `1` |
| `Color1Red` | `Number` | `ColorControl` | `0` |
| `Color1Green` | `Number` | `ColorControl` | `0` |
| `Color1Blue` | `Number` | `ColorControl` | `0` |
| `Color1Alpha` | `Number` | `ColorControl` | `0` |
| `Color2Nest` | `Number` | `NestControl` | `1` |
| `Color2Red` | `Number` | `ColorControl` | `1` |
| `Color2Green` | `Number` | `ColorControl` | `1` |
| `Color2Blue` | `Number` | `ColorControl` | `1` |
| `Color2Alpha` | `Number` | `ColorControl` | `1` |
| `GradientNest` | `Number` | `NestControl` | `1` |
| `GradientType` | `Number` | `MultiButtonControl` | `0` |
| `Start` | `Point` | `OffsetControl` | `(0, 0.5)` |
| `End` | `Point` | `OffsetControl` | `(1, 0.5)` |
| `Gradient` | `Gradient` | `GradientControl` |  |
| `GradientInterpolationMethod` | `Number` | `MultiButtonControl` | `0` |
| `Offset` | `Number` | `ScrewControl` | `0` |
| `Repeat` | `Number` | `MultiButtonControl` | `0` |
| `SubPixel` | `Number` | `MultiButtonControl` | `0` |
| `EffectMask` | `Mask` |  |  |
| `NoiseBrightnessMap` | `Mask` |  |  |
| `NoiseDetailMap` | `Mask` |  |  |

## Outputs

| ID | DataType |
|---|---|
| `Output` | `Image` |