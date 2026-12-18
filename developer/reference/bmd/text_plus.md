---
layout: documentation
title: Text+
hero-description: <code>TextPlus</code> <b>Reference</b>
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
| `Layout` | `Number` | `NestControl` | `1` |
| `LayoutType` | `Number` | `MultiButtonControl` | `0` |
| `Wrap` | `Number` | `CheckboxControl` | `1` |
| `Clip` | `Number` | `CheckboxControl` | `0` |
| `Center` | `Point` | `OffsetControl` | `(0, 0)` |
| `CenterZ` | `Number` | `SliderControl` | `0` |
| `Pivot` | `Point` | `OffsetControl` | `(0, 0)` |
| `PivotZ` | `Number` | `SliderControl` | `0` |
| `LayoutSize` | `Number` | `SliderControl` | `1` |
| `LayoutWidth` | `Number` | `SliderControl` | `0.5` |
| `LayoutHeight` | `Number` | `SliderControl` | `0.5` |
| `Perspective` | `Number` | `SliderControl` | `1` |
| `FitCharacters` | `Number` | `ComboControl` | `1` |
| `PositionOnPath` | `Number` | `ScrewControl` | `0.5` |
| `LayoutRotation` | `Number` | `NestControl` | `1` |
| `RotationOrder` | `Number` | `MultiButtonControl` | `0` |
| `AngleX` | `Number` | `ScrewControl` | `0` |
| `AngleY` | `Number` | `ScrewControl` | `0` |
| `AngleZ` | `Number` | `ScrewControl` | `0` |
| `Background` | `Number` | `NestControl` | `1` |
| `Red` | `Number` | `ColorControl` | `0` |
| `Green` | `Number` | `ColorControl` | `0` |
| `Blue` | `Number` | `ColorControl` | `0` |
| `Alpha` | `Number` | `ColorControl` | `0` |
| `TransformTransform` | `Number` | `NestControl` | `1` |
| `SelectTransform` | `Number` | `MultiButtonControl` | `0` |
| `LineSpacing` | `Number` | `SliderControl` | `1` |
| `LineOffset` | `Point` | `OffsetControl` | `(0, 0)` |
| `LineOffsetZ` | `Number` | `SliderControl` | `0` |
| `WordSpacing` | `Number` | `SliderControl` | `1` |
| `WordOffset` | `Point` | `OffsetControl` | `(0, 0)` |
| `WordOffsetZ` | `Number` | `SliderControl` | `0` |
| `CharacterSpacing` | `Number` | `SliderControl` | `1` |
| `CharacterOffset` | `Point` | `OffsetControl` | `(0, 0)` |
| `CharacterOffsetZ` | `Number` | `SliderControl` | `0` |
| `TransformRotation` | `Number` | `NestControl` | `1` |
| `LineRotationOrder` | `Number` | `MultiButtonControl` | `0` |
| `LineAngleX` | `Number` | `ScrewControl` | `0` |
| `LineAngleY` | `Number` | `ScrewControl` | `0` |
| `LineAngleZ` | `Number` | `ScrewControl` | `0` |
| `WordRotationOrder` | `Number` | `MultiButtonControl` | `0` |
| `WordAngleX` | `Number` | `ScrewControl` | `0` |
| `WordAngleY` | `Number` | `ScrewControl` | `0` |
| `WordAngleZ` | `Number` | `ScrewControl` | `0` |
| `AdaptWordWidthToAngle` | `Number` | `CheckboxControl` | `0` |
| `CharacterRotationOrder` | `Number` | `MultiButtonControl` | `0` |
| `CharacterAngleX` | `Number` | `ScrewControl` | `0` |
| `CharacterAngleY` | `Number` | `ScrewControl` | `0` |
| `CharacterAngleZ` | `Number` | `ScrewControl` | `0` |
| `AdaptCharacterWidthToAngle` | `Number` | `CheckboxControl` | `0` |
| `TransformPivot` | `Number` | `NestControl` | `0` |
| `LinePivot` | `Point` | `OffsetControl` | `(0, 0)` |
| `LinePivotZ` | `Number` | `SliderControl` | `0` |
| `WordPivot` | `Point` | `OffsetControl` | `(0, 0)` |
| `WordPivotZ` | `Number` | `SliderControl` | `0` |
| `CharacterPivot` | `Point` | `OffsetControl` | `(0, 0)` |
| `CharacterPivotZ` | `Number` | `SliderControl` | `0` |
| `TransformShear` | `Number` | `NestControl` | `0` |
| `LineShearX` | `Number` | `SliderControl` | `0` |
| `LineShearY` | `Number` | `SliderControl` | `0` |
| `WordShearX` | `Number` | `SliderControl` | `0` |
| `WordShearY` | `Number` | `SliderControl` | `0` |
| `CharacterShearX` | `Number` | `SliderControl` | `0` |
| `CharacterShearY` | `Number` | `SliderControl` | `0` |
| `TransformSize` | `Number` | `NestControl` | `0` |
| `LineSizeX` | `Number` | `SliderControl` | `1` |
| `LineSizeY` | `Number` | `SliderControl` | `1` |
| `WordSizeX` | `Number` | `SliderControl` | `1` |
| `WordSizeY` | `Number` | `SliderControl` | `1` |
| `CharacterSizeX` | `Number` | `SliderControl` | `1` |
| `CharacterSizeY` | `Number` | `SliderControl` | `1` |
| `ShadingElements` | `Number` | `NestControl` | `1` |
| `SelectElement` | `Number` | `MultiButtonControl` | `0` |
| `Select` | `Number` | `MultiButtonControl` | `0` |
| `Name1` | `Text` | `TextEditControl` |  |
| `Enabled1` | `Number` | `CheckboxControl` | `1` |
| `Name2` | `Text` | `TextEditControl` |  |
| `Enabled2` | `Number` | `CheckboxControl` | `0` |
| `Name3` | `Text` | `TextEditControl` |  |
| `Enabled3` | `Number` | `CheckboxControl` | `0` |
| `Name4` | `Text` | `TextEditControl` |  |
| `Enabled4` | `Number` | `CheckboxControl` | `0` |
| `Name5` | `Text` | `TextEditControl` |  |
| `Enabled5` | `Number` | `CheckboxControl` | `0` |
| `Name6` | `Text` | `TextEditControl` |  |
| `Enabled6` | `Number` | `CheckboxControl` | `0` |
| `Name7` | `Text` | `TextEditControl` |  |
| `Enabled7` | `Number` | `CheckboxControl` | `0` |
| `Name8` | `Text` | `TextEditControl` |  |
| `Enabled8` | `Number` | `CheckboxControl` | `0` |
| `SortShadingElements` | `Number` | `MultiButtonControl` | `0` |
| `Properties1` | `Number` | `NestControl` | `1` |
| `Opacity1` | `Number` | `SliderControl` | `1` |
| `Overlap1` | `Number` | `ComboControl` | `2` |
| `ElementShape1` | `Number` | `MultiButtonControl` | `0` |
| `Thickness1` | `Number` | `SliderControl` | `0.02` |
| `AdaptThicknessToPerspective1` | `Number` | `CheckboxControl` | `0` |
| `OutsideOnly1` | `Number` | `CheckboxControl` | `0` |
| `CleanIntersections1` | `Number` | `CheckboxControl` | `0` |
| `JoinStyle1` | `Number` | `MultiButtonControl` | `1` |
| `MiterLimit1` | `Number` | `SliderControl` | `10` |
| `LineStyle1` | `Number` | `ComboControl` | `0` |
| `Level1` | `Number` | `ComboControl` | `3` |
| `ExtendHorizontal1` | `Number` | `SliderControl` | `0` |
| `ExtendVertical1` | `Number` | `SliderControl` | `0` |
| `Round1` | `Number` | `SliderControl` | `0` |
| `ElementSeparator1` | `Number` | `SeparatorControl` | `0` |
| `Type1` | `Number` | `MultiButtonControl` | `0` |
| `OverrideColor1` | `Number` | `CheckboxControl` | `0` |
| `ElementSpacer1` | `Number` | `SpacerControl` | `0` |
| `Red1` | `Number` | `ColorControl` | `1` |
| `Green1` | `Number` | `ColorControl` | `1` |
| `Blue1` | `Number` | `ColorControl` | `1` |
| `Alpha1` | `Number` | `ColorControl` | `1` |
| `ImageSource1` | `Number` | `MultiButtonControl` | `0` |
| `ColorImage1` | `Image` | `ImageControl` |  |
| `ColorFile1` | `Text` | `FileControl` |  |
| `ColorBrush1` | `Number` | `ComboControl` | `0` |
| `ShadingGradient1` | `Gradient` | `GradientControl` |  |
| `ImageShadingSampling1` | `Number` | `MultiButtonControl` | `1` |
| `ImageShadingEdges1` | `Number` | `MultiButtonControl` | `1` |
| `ShadingMappingSpacer1` | `Number` | `SpacerControl` | `0` |
| `ShadingMapping1` | `Number` | `MultiButtonControl` | `1` |
| `ShadingMappingAngle1` | `Number` | `ScrewControl` | `0` |
| `ShadingMappingSize1` | `Number` | `SliderControl` | `1` |
| `ShadingMappingAspect1` | `Number` | `SliderControl` | `1` |
| `ShadingMappingLevel1` | `Number` | `ComboControl` | `4` |
| `Softness1` | `Number` | `NestControl` | `1` |
| `SoftnessX1` | `Number` | `SliderControl` | `0` |
| `SoftnessY1` | `Number` | `SliderControl` | `0` |
| `SoftnessOnFillColorToo1` | `Number` | `CheckboxControl` | `0` |
| `SoftnessGlow1` | `Number` | `SliderControl` | `0` |
| `SoftnessBlend1` | `Number` | `SliderControl` | `1` |
| `Position1` | `Number` | `NestControl` | `1` |
| `PriorityBack1` | `Number` | `SliderControl` | `8` |
| `Offset1` | `Point` | `OffsetControl` | `(0, 0)` |
| `OffsetZ1` | `Number` | `SliderControl` | `0` |
| `Rotation1` | `Number` | `NestControl` | `0` |
| `AngleX1` | `Number` | `ScrewControl` | `0` |
| `AngleY1` | `Number` | `ScrewControl` | `0` |
| `AngleZ1` | `Number` | `ScrewControl` | `0` |
| `PivotNest1` | `Number` | `NestControl` | `0` |
| `Pivot1` | `Point` | `OffsetControl` | `(0, 0)` |
| `PivotZ1` | `Number` | `SliderControl` | `0` |
| `Shear1` | `Number` | `NestControl` | `0` |
| `ShearX1` | `Number` | `SliderControl` | `0` |
| `ShearY1` | `Number` | `SliderControl` | `0` |
| `Size1` | `Number` | `NestControl` | `0` |
| `SizeX1` | `Number` | `SliderControl` | `1` |
| `SizeY1` | `Number` | `SliderControl` | `1` |
| `ClipCharactersBehindCamera` | `Number` |  | `1` |
| `AntiAliasing` | `Number` |  | `32` |
| `RenderPath` | `Number` | `ComboControl` | `1` |
| `TextText` | `Number` | `NestControl` | `1` |
| `StyledText` | `Text` | `TextEditControl` |  |
| `Font` | `Text` | `FontFileControl` |  |
| `Style` | `Text` | `FontFileControl` |  |
| `Red1Clone` | `Number` | `ColorControl` | `1` |
| `Green1Clone` | `Number` | `ColorControl` | `1` |
| `Blue1Clone` | `Number` | `ColorControl` | `1` |
| `Alpha1Clone` | `Number` | `ColorControl` | `1` |
| `Size` | `Number` | `SliderControl` | `0.08` |
| `CharacterSpacingClone` | `Number` | `SliderControl` | `1` |
| `LineSpacingClone` | `Number` | `SliderControl` | `1` |
| `VerticalJustificationTop` | `Number` | `MultiButtonControl` | `0` |
| `VerticalJustificationCenter` | `Number` | `MultiButtonControl` | `0` |
| `VerticalJustificationBottom` | `Number` | `MultiButtonControl` | `0` |
| `VerticalTopCenterBottom` | `Number` | `SliderControl` | `0` |
| `VerticalJustification` | `Number` |  | `3` |
| `VerticalJustificationNew` | `Number` |  | `-1` |
| `CenterOnBaseOfFirstLine` | `Number` | `CheckboxControl` | `0` |
| `VerticallyJustified` | `Number` | `SliderControl` | `0` |
| `HorizontalJustificationLeft` | `Number` | `MultiButtonControl` | `0` |
| `HorizontalJustificationCenter` | `Number` | `MultiButtonControl` | `0` |
| `HorizontalJustificationRight` | `Number` | `MultiButtonControl` | `0` |
| `HorizontalLeftCenterRight` | `Number` | `SliderControl` | `0` |
| `HorizontalJustificationNew` | `Number` |  | `-1` |
| `HorizontallyJustified` | `Number` | `SliderControl` | `0` |
| `Scroll` | `Number` | `MultiButtonControl` | `0` |
| `ScrollPosition` | `Number` | `ScrewControl` | `0.5` |
| `Direction` | `Number` | `ComboControl` | `0` |
| `LineDirection` | `Number` | `ComboControl` | `0` |
| `Strikeout` | `Number` | `MultiButtonControl` | `0` |
| `Underline` | `Number` | `MultiButtonControl` | `0` |
| `Start` | `Number` | `RangeControl` | `0` |
| `End` | `Number` | `RangeControl` | `1` |
| `TabSpacing` | `Number` | `NestControl` | `0` |
| `Tab` | `Number` | `MultiButtonControl` | `0` |
| `Tab1Position` | `Number` | `ScrewControl` | `0.125` |
| `Tab1Alignment` | `Number` | `SliderControl` | `0` |
| `Tab2Position` | `Number` | `ScrewControl` | `0.25` |
| `Tab2Alignment` | `Number` | `SliderControl` | `0` |
| `Tab3Position` | `Number` | `ScrewControl` | `0.375` |
| `Tab3Alignment` | `Number` | `SliderControl` | `0` |
| `Tab4Position` | `Number` | `ScrewControl` | `0.5` |
| `Tab4Alignment` | `Number` | `SliderControl` | `0` |
| `Tab5Position` | `Number` | `ScrewControl` | `0.625` |
| `Tab5Alignment` | `Number` | `SliderControl` | `0` |
| `Tab6Position` | `Number` | `ScrewControl` | `0.75` |
| `Tab6Alignment` | `Number` | `SliderControl` | `0` |
| `Tab7Position` | `Number` | `ScrewControl` | `0.875` |
| `Tab7Alignment` | `Number` | `SliderControl` | `0` |
| `Tab8Position` | `Number` | `ScrewControl` | `1` |
| `Tab8Alignment` | `Number` | `SliderControl` | `0` |
| `AdvancedFontControls` | `Number` | `NestControl` | `0` |
| `ReadingDirection` | `Number` | `ComboControl` | `0` |
| `Orientation` | `Number` | `ComboControl` | `0` |
| `UnderlinePosition` | `Number` | `ComboControl` | `0` |
| `ForceMonospaced` | `Number` | `SliderControl` | `0` |
| `UseFontKerning` | `Number` | `CheckboxControl` | `1` |
| `UseLigatures` | `Number` | `ComboControl` | `1` |
| `SplitLigatures` | `Number` | `CheckboxControl` | `0` |
| `FontFeatures` | `Text` | `TextEditControl` |  |
| `StylisticSet` | `Number` | `ComboControl` | `0` |
| `ColorPalette` | `Number` | `ComboControl` | `0` |
| `KerningSeparator` | `Number` | `SeparatorControl` | `0` |
| `ManualFontKerning` | `StyledText` | `LabelControl` |  |
| `ClearSelectedKerning` | `Number` | `ButtonControl` | `0` |
| `ClearAllKerning` | `Number` | `ButtonControl` | `0` |
| `ManualFontPlacement` | `StyledText` | `LabelControl` |  |
| `ClearSelectedPlacement` | `Number` | `ButtonControl` | `0` |
| `ClearAllPlacement` | `Number` | `ButtonControl` | `0` |
| `Internal` | `Number` | `NestControl` | `0` |
| `EffectMask` | `Mask` |  |  |

## Outputs

| ID | DataType |
|---|---|
| `Output` | `Image` |