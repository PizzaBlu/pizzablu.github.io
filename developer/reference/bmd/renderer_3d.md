---
layout: documentation
title: Renderer 3D
hero-description: <code>Renderer3D</code> <b>Reference</b>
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
| `LayersNest` | `Number` | `NestControl` | `1` |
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
| `AutoCropDataWindow` | `Number` | `CheckboxControl` | `0` |
| `DomainOverscan` | `Number` | `SliderControl` | `1` |
| `LockOverscanXY` | `Number` | `CheckboxControl` | `1` |
| `Overscan` | `Number` | `SliderControl` | `1` |
| `OverscanX` | `Number` | `SliderControl` | `1` |
| `OverscanY` | `Number` | `SliderControl` | `1` |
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
| `SceneInput` | `DataType3D` |  |  |
| `CameraSelector` | `FuID` | `ComboIDControl` |  |
| `FitScene` | `Number` | `CheckboxControl` | `0` |
| `FallbackForMissingMaterials` | `Number` | `CheckboxControl` | `0` |
| `Eye` | `Number` | `MultiButtonControl` | `0` |
| `StackVertical` | `Number` | `CheckboxControl` | `0` |
| `Swap` | `Number` | `CheckboxControl` | `0` |
| `LayerName` | `FuID` | `TextEditControl` |  |
| `LayerNameLeft` | `FuID` | `TextEditControl` |  |
| `LayerNameRight` | `FuID` | `TextEditControl` |  |
| `StereoSeparator` | `Number` | `SpacerControl` | `0` |
| `OutputType` | `FuID` | `MultiButtonIDControl` |  |
| `RendererType` | `FuID` | `ComboIDControl` |  |
| `RendererSoftware.Nest` | `Number` |  | `1` |
| `RendererSoftware.Channels.Nest` | `Number` | `NestControl` | `0` |
| `RendererSoftware.Channels.RGBA` | `Number` | `CheckboxControl` | `1` |
| `RendererSoftware.Channels.Z` | `Number` | `CheckboxControl` | `0` |
| `RendererSoftware.Channels.Coverage` | `Number` | `CheckboxControl` | `0` |
| `RendererSoftware.Channels.BgColor` | `Number` | `CheckboxControl` | `0` |
| `RendererSoftware.Channels.Normal` | `Number` | `CheckboxControl` | `0` |
| `RendererSoftware.Channels.TexCoord0` | `Number` | `CheckboxControl` | `0` |
| `RendererSoftware.Channels.ObjectID` | `Number` | `CheckboxControl` | `0` |
| `RendererSoftware.Channels.MaterialID` | `Number` | `CheckboxControl` | `0` |
| `RendererSoftware.Channels.WorldCoord` | `Number` | `CheckboxControl` | `0` |
| `RendererSoftware.Channels.Vector` | `Number` | `CheckboxControl` | `0` |
| `RendererSoftware.Channels.BackVector` | `Number` | `CheckboxControl` | `0` |
| `RendererSoftware.Lighting` | `Number` | `NestControl` | `1` |
| `RendererSoftware.LightingEnabled` | `Number` | `CheckboxControl` | `0` |
| `RendererSoftware.ShadowsEnabled` | `Number` | `CheckboxControl` | `0` |
| `RendererSoftware.Cryptomatte` | `Number` | `NestControl` | `1` |
| `RendererSoftware.EnableCryptomatte` | `Number` | `CheckboxControl` | `0` |
| `EffectMask` | `Mask` |  |  |

## Outputs

| ID | DataType |
|---|---|
| `Output` | `Image` |