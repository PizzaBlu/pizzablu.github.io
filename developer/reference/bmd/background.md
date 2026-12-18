---
layout: documentation
title: Background
hero-description: <code>Background</code> <b>Reference</b>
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
| `Type` | `FuID` | `MultiButtonIDControl` |  |
| `BackgroundNest` | `Number` | `NestControl` | `1` |
| `TopLeftRed` | `Number` | `ColorControl` | `0` |
| `TopLeftGreen` | `Number` | `ColorControl` | `0` |
| `TopLeftBlue` | `Number` | `ColorControl` | `0` |
| `TopLeftAlpha` | `Number` | `ColorControl` | `1` |
| `TopRightSep` | `Number` | `SeparatorControl` | `0` |
| `TopRightRed` | `Number` | `ColorControl` | `0` |
| `TopRightGreen` | `Number` | `ColorControl` | `0` |
| `TopRightBlue` | `Number` | `ColorControl` | `0` |
| `TopRightAlpha` | `Number` | `ColorControl` | `1` |
| `BottomLeftSep` | `Number` | `SeparatorControl` | `0` |
| `BottomLeftRed` | `Number` | `ColorControl` | `0` |
| `BottomLeftGreen` | `Number` | `ColorControl` | `0` |
| `BottomLeftBlue` | `Number` | `ColorControl` | `0` |
| `BottomLeftAlpha` | `Number` | `ColorControl` | `1` |
| `BottomRightSep` | `Number` | `SeparatorControl` | `0` |
| `BottomRightRed` | `Number` | `ColorControl` | `0` |
| `BottomRightGreen` | `Number` | `ColorControl` | `0` |
| `BottomRightBlue` | `Number` | `ColorControl` | `0` |
| `BottomRightAlpha` | `Number` | `ColorControl` | `1` |
| `GradientType` | `FuID` | `MultiButtonIDControl` |  |
| `Start` | `Point` | `OffsetControl` | `(0, 0.5)` |
| `End` | `Point` | `OffsetControl` | `(1, 0.5)` |
| `Gradient` | `Gradient` | `GradientControl` |  |
| `GradientInterpolationMethod` | `FuID` | `MultiButtonIDControl` |  |
| `Offset` | `Number` | `ScrewControl` | `0` |
| `Repeat` | `FuID` | `MultiButtonIDControl` |  |
| `SubPixel` | `FuID` | `MultiButtonIDControl` |  |
| `EffectMask` | `Mask` |  |  |

## Outputs

| ID | DataType |
|---|---|
| `Output` | `Image` |