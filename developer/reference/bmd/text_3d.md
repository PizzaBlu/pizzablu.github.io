---
layout: documentation
title: Text 3D
hero-description: <code>Text3D</code> <b>Reference</b>
---

## Inputs

| ID | DataType | InputControl | Default |
|---|---|---|---|
| `LayersNest` | `Number` | `NestControl` | `1` |
| `SceneInput` | `DataType3D` |  |  |
| `Transform3DOp.Nest` | `Number` |  | `1` |
| `Transform3DOp.Translation` | `Number` | `NestControl` | `1` |
| `Transform3DOp.Translate.X` | `Number` | `ScrewControl` | `0` |
| `Transform3DOp.Translate.Y` | `Number` | `ScrewControl` | `0` |
| `Transform3DOp.Translate.Z` | `Number` | `ScrewControl` | `0` |
| `Transform3DOp.Rotation` | `Number` | `NestControl` | `1` |
| `Transform3DOp.Rotate.RotOrder` | `FuID` | `MultiButtonIDControl` |  |
| `Transform3DOp.Rotate.X` | `Number` | `ScrewControl` | `0` |
| `Transform3DOp.Rotate.Y` | `Number` | `ScrewControl` | `0` |
| `Transform3DOp.Rotate.Z` | `Number` | `ScrewControl` | `0` |
| `Transform3DOp.PivotNest` | `Number` | `NestControl` | `0` |
| `Transform3DOp.Pivot.X` | `Number` | `ScrewControl` | `0` |
| `Transform3DOp.Pivot.Y` | `Number` | `ScrewControl` | `0` |
| `Transform3DOp.Pivot.Z` | `Number` | `ScrewControl` | `0` |
| `Transform3DOp.ScaleNest` | `Number` | `NestControl` | `1` |
| `Transform3DOp.ScaleLock` | `Number` | `CheckboxControl` | `1` |
| `Transform3DOp.Scale.X` | `Number` | `SliderControl` | `1` |
| `Transform3DOp.Scale.Y` | `Number` | `SliderControl` | `1` |
| `Transform3DOp.Scale.Z` | `Number` | `SliderControl` | `1` |
| `Transform3DOp.UseTarget` | `Number` | `CheckboxControl` | `0` |
| `Transform3DOp.TargetNest` | `Number` | `NestControl` | `1` |
| `Transform3DOp.Target.X` | `Number` | `ScrewControl` | `0` |
| `Transform3DOp.Target.Y` | `Number` | `ScrewControl` | `0` |
| `Transform3DOp.Target.Z` | `Number` | `ScrewControl` | `0` |
| `Transform3DOp.InvertTransform` | `Number` | `CheckboxControl` | `0` |
| `Transform3DOp.Import` | `Number` | `ButtonControl` | `0` |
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
| `UseOneMaterial` | `Number` | `CheckboxControl` | `1` |
| `Color1` | `Number` | `NestControl` | `1` |
| `Type1` | `Number` | `MultiButtonControl` | `0` |
| `ElementSpacer1` | `Number` | `SpacerControl` | `0` |
| `Red1` | `Number` | `ColorControl` | `1` |
| `Green1` | `Number` | `ColorControl` | `1` |
| `Blue1` | `Number` | `ColorControl` | `1` |
| `Alpha1` | `Number` | `ColorControl` | `1` |
| `SpecularSeparator` | `Number` | `SeparatorControl` | `0` |
| `SpecularRed` | `Number` | `ColorControl` | `1` |
| `SpecularGreen` | `Number` | `ColorControl` | `1` |
| `SpecularBlue` | `Number` | `ColorControl` | `1` |
| `SpecularIntensity` | `Number` | `SliderControl` | `1` |
| `SpecularExponent` | `Number` | `SliderControl` | `50` |
| `SpecularSeparator2` | `Number` | `SeparatorControl` | `0` |
| `ImageSource1` | `Number` | `MultiButtonControl` | `0` |
| `ColorImage1` | `Image` | `ImageControl` |  |
| `ColorFile1` | `Text` | `FileControl` |  |
| `ColorBrush1` | `Number` | `ComboControl` | `0` |
| `ShadingGradient1` | `Gradient` | `GradientControl` |  |
| `ShadingMappingSpacer1` | `Number` | `SpacerControl` | `0` |
| `ShadingMapping1` | `Number` | `MultiButtonControl` | `1` |
| `ShadingMappingAngle1` | `Number` | `ScrewControl` | `0` |
| `ShadingMappingSize1` | `Number` | `SliderControl` | `1` |
| `ShadingMappingAspect1` | `Number` | `SliderControl` | `1` |
| `ShadingMappingLevel1` | `Number` | `ComboControl` | `1` |
| `BevelMaterial` | `Number` | `NestControl` | `1` |
| `TypeBevel` | `Number` | `MultiButtonControl` | `0` |
| `BevelSpacer` | `Number` | `SpacerControl` | `0` |
| `RedBevel` | `Number` | `ColorControl` | `1` |
| `GreenBevel` | `Number` | `ColorControl` | `1` |
| `BlueBevel` | `Number` | `ColorControl` | `1` |
| `AlphaBevel` | `Number` | `ColorControl` | `1` |
| `SpecularBevelSeparator` | `Number` | `SeparatorControl` | `0` |
| `SpecularRedBevel` | `Number` | `ColorControl` | `1` |
| `SpecularGreenBevel` | `Number` | `ColorControl` | `1` |
| `SpecularBlueBevel` | `Number` | `ColorControl` | `1` |
| `SpecularIntensityBevel` | `Number` | `SliderControl` | `1` |
| `SpecularExponentBevel` | `Number` | `SliderControl` | `50` |
| `SpecularBevelSeparator2` | `Number` | `SeparatorControl` | `0` |
| `ImageSourceBevel` | `Number` | `MultiButtonControl` | `0` |
| `BevelTexture` | `Image` | `ImageControl` |  |
| `ColorFileBevel` | `Text` | `FileControl` |  |
| `ColorBrushBevel` | `Number` | `ComboControl` | `0` |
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
| `TextText` | `Number` | `NestControl` | `1` |
| `StyledText` | `Text` | `TextEditControl` |  |
| `Font` | `Text` | `FontFileControl` |  |
| `Style` | `Text` | `FontFileControl` |  |
| `Red1Clone` | `Number` | `ColorControl` | `1` |
| `Green1Clone` | `Number` | `ColorControl` | `1` |
| `Blue1Clone` | `Number` | `ColorControl` | `1` |
| `Alpha1Clone` | `Number` | `ColorControl` | `1` |
| `Size` | `Number` | `SliderControl` | `1` |
| `CharacterSpacingClone` | `Number` | `SliderControl` | `1` |
| `LineSpacingClone` | `Number` | `SliderControl` | `1` |
| `VerticalJustificationTop` | `Number` | `MultiButtonControl` | `0` |
| `VerticalJustificationCenter` | `Number` | `MultiButtonControl` | `0` |
| `VerticalJustificationBottom` | `Number` | `MultiButtonControl` | `0` |
| `VerticalTopCenterBottom` | `Number` | `SliderControl` | `1` |
| `VerticalJustification` | `Number` |  | `2` |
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
| `Strikeout` | `Number` |  | `0` |
| `Underline` | `Number` |  | `0` |
| `Start` | `Number` | `RangeControl` | `0` |
| `End` | `Number` | `RangeControl` | `1` |
| `Extrusion` | `Number` | `NestControl` | `0` |
| `ExtrusionStyle` | `Number` | `MultiButtonControl` | `0` |
| `ExtrusionProfile` | `LookUpTable` | `n/a` |  |
| `ExtrusionDepth` | `Number` | `SliderControl` | `0` |
| `ExtrusionSubdivisions` | `Number` | `SliderControl` | `0` |
| `CustomExtrusionSubdivisions` | `Number` | `SliderControl` | `40` |
| `BevelDepth` | `Number` | `SliderControl` | `0` |
| `BevelWidth` | `Number` | `SliderControl` | `0` |
| `SmoothingAngle` | `Number` | `SliderControl` | `10` |
| `FrontBevel` | `Number` | `CheckboxControl` | `1` |
| `BackBevel` | `Number` | `CheckboxControl` | `1` |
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
| `PerCharacterThreading` | `Number` | `CheckboxControl` | `0` |

## Outputs

| ID | DataType |
|---|---|
| `Output` | `DataType3D` |