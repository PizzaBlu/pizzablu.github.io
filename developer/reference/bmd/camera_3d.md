---
layout: documentation
title: Camera 3D
hero-description: <code>Camera3D</code> <b>Reference</b>
---

## Inputs

| ID | DataType | InputControl | Default |
|---|---|---|---|
| `LayersNest` | `Number` | `NestControl` | `1` |
| `SceneInput` | `DataType3D` |  |  |
| `ImageInput_LayerSelect` | `FuID` | `LayerControl` |  |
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
| `ProjectionType` | `FuID` | `MultiButtonIDControl` |  |
| `PerspNearClip` | `Number` | `RangeControl` | `0.1` |
| `PerspFarClip` | `Number` | `RangeControl` | `1000` |
| `PerspAdaptiveClip` | `Number` | `CheckboxControl` | `1` |
| `OrthoNearClip` | `Number` | `RangeControl` | `0` |
| `OrthoFarClip` | `Number` | `RangeControl` | `1000` |
| `AovType` | `Number` | `MultiButtonControl` | `0` |
| `AoV` | `Number` | `SliderControl` | `45` |
| `FLength` | `Number` | `SliderControl` | `35` |
| `PlaneOfFocus` | `Number` | `SliderControl` | `4` |
| `Stereo.Nest` | `Number` | `NestControl` | `0` |
| `Stereo.RightCamera` | `DataType3D` |  |  |
| `Stereo.Method` | `FuID` | `MultiButtonIDControl` |  |
| `Stereo.Mode` | `FuID` | `MultiButtonIDControl` |  |
| `Stereo.StereoRigEye` | `FuID` | `MultiButtonIDControl` |  |
| `Stereo.EyeSeparation` | `Number` | `SliderControl` | `0` |
| `Stereo.ConvergenceDistance` | `Number` | `SliderControl` | `1.5` |
| `FilmBack` | `Number` | `NestControl` | `0` |
| `FilmGate` | `FuID` | `ComboIDControl` |  |
| `ApertureW` | `Number` | `SliderControl` | `0.83149606299213` |
| `ApertureH` | `Number` | `SliderControl` | `0.46771653543307` |
| `LensShiftX` | `Number` | `SliderControl` | `0` |
| `LensShiftY` | `Number` | `SliderControl` | `0` |
| `ResolutionGateFit` | `FuID` | `MultiButtonIDControl` |  |
| `ViewingVolumeSize` | `Number` | `SliderControl` | `1` |
| `ControlVis` | `Number` | `NestControl` | `0` |
| `ShowViewControls` | `Number` | `CheckboxControl` | `1` |
| `FrustumVis` | `Number` | `CheckboxControl` | `1` |
| `ViewVectorVis` | `Number` | `CheckboxControl` | `1` |
| `PerspNearClipVis` | `Number` | `CheckboxControl` | `0` |
| `PerspNearClipSub` | `Number` | `SliderControl` | `1` |
| `PerspFarClipVis` | `Number` | `CheckboxControl` | `1` |
| `PerspFarClipSub` | `Number` | `SliderControl` | `1` |
| `PlaneOfFocusVis` | `Number` | `CheckboxControl` | `0` |
| `PlaneOfFocusSub` | `Number` | `SliderControl` | `1` |
| `ConvergenceDistanceVis` | `Number` | `CheckboxControl` | `1` |
| `ConvergenceDistanceSub` | `Number` | `SliderControl` | `1` |
| `Import` | `Number` | `ButtonControl` | `0` |
| `ImagePlaneEnabled` | `Number` | `CheckboxControl` | `1` |
| `Fit` | `FuID` | `MultiButtonIDControl` |  |
| `IDepth` | `Number` | `SliderControl` | `100` |
| `SurfacePlaneInputs.Nest` | `Number` |  | `1` |
| `SurfacePlaneInputs.SizeLock` | `Number` | `CheckboxControl` | `1` |
| `SurfacePlaneInputs.SubdivisionWidth` | `Number` | `SliderControl` | `10` |
| `SurfacePlaneInputs.SubdivisionHeight` | `Number` | `SliderControl` | `10` |
| `SurfacePlaneInputs.Wireframe` | `Number` | `CheckboxControl` | `0` |
| `SurfacePlaneInputs.IsWireframeAntialiased` | `Number` | `CheckboxControl` | `1` |
| `SurfacePlaneInputs.Visibility.Nest` | `Number` | `NestControl` | `0` |
| `SurfacePlaneInputs.Visibility.IsVisible` | `Number` | `CheckboxControl` | `1` |
| `SurfacePlaneInputs.Visibility.IsUnseenByCameras` | `Number` | `CheckboxControl` | `0` |
| `SurfacePlaneInputs.Visibility.CullFrontFace` | `Number` | `CheckboxControl` | `0` |
| `SurfacePlaneInputs.Visibility.CullBackFace` | `Number` | `CheckboxControl` | `0` |
| `SurfacePlaneInputs.Visibility.DiscardTransparentPixels` | `Number` | `CheckboxControl` | `1` |
| `SurfacePlaneInputs.Lighting.Nest` | `Number` | `NestControl` | `0` |
| `SurfacePlaneInputs.Lighting.IsAffectedByLights` | `Number` | `CheckboxControl` | `1` |
| `SurfacePlaneInputs.Lighting.IsShadowCaster` | `Number` | `CheckboxControl` | `1` |
| `SurfacePlaneInputs.Lighting.IsShadowReceiver` | `Number` | `CheckboxControl` | `1` |
| `SurfacePlaneInputs.Matte.Nest` | `Number` | `NestControl` | `0` |
| `SurfacePlaneInputs.Matte.IsMatte` | `Number` | `CheckboxControl` | `0` |
| `SurfacePlaneInputs.Matte.OpaqueAlpha` | `Number` | `CheckboxControl` | `0` |
| `SurfacePlaneInputs.Matte.InfiniteZ` | `Number` | `CheckboxControl` | `1` |
| `SurfacePlaneInputs.BlendMode.Nest` | `Number` | `NestControl` | `0` |
| `SurfacePlaneInputs.BlendMode.GL.Nest` | `Number` |  | `1` |
| `SurfacePlaneInputs.BlendMode.GL.BlendMode` | `FuID` | `ComboIDControl` |  |
| `SurfacePlaneInputs.BlendMode.SW.Nest` | `Number` |  | `1` |
| `SurfacePlaneInputs.BlendMode.SW.BlendMode` | `FuID` | `ComboIDControl` |  |
| `SurfacePlaneInputs.BlendMode.SW.Operator` | `FuID` | `ComboIDControl` |  |
| `SurfacePlaneInputs.BlendMode.SW.SubtractiveAdditive` | `Number` | `SliderControl` | `1` |
| `SurfacePlaneInputs.BlendMode.SW.Gain` | `Number` | `SliderControl` | `1` |
| `SurfacePlaneInputs.BlendMode.SW.BurnIn` | `Number` | `SliderControl` | `0` |
| `SurfacePlaneInputs.BlendMode.SW.ClampCoverage` | `Number` | `CheckboxControl` | `1` |
| `SurfacePlaneInputs.Controls.Nest` | `Number` | `NestControl` | `0` |
| `SurfacePlaneInputs.Controls.Normals.Scale` | `Number` | `SliderControl` | `1` |
| `SurfacePlaneInputs.Controls.Normals.Show` | `Number` | `CheckboxControl` | `0` |
| `SurfacePlaneInputs.Controls.Tangents.Show` | `Number` | `CheckboxControl` | `0` |
| `SurfacePlaneInputs.ObjectID.Nest` | `Number` | `NestControl` | `0` |
| `SurfacePlaneInputs.ObjectID.ObjectID` | `Number` | `SliderControl` | `65535` |
| `ImageInput` | `Image` |  |  |
| `MtlStdInputs.Nest` | `Number` |  | `1` |
| `MtlStdInputs.UsingExternalMaterialLabel` | `Number` | `LabelControl` | `0` |
| `MtlStdInputs.Diffuse.Nest` | `Number` | `NestControl` | `1` |
| `MtlStdInputs.Diffuse.Color.Nest` | `Number` |  | `1` |
| `MtlStdInputs.Diffuse.Color.Red` | `Number` | `ColorControl` | `1` |
| `MtlStdInputs.Diffuse.Color.Green` | `Number` | `ColorControl` | `1` |
| `MtlStdInputs.Diffuse.Color.Blue` | `Number` | `ColorControl` | `1` |
| `MtlStdInputs.Diffuse.Color.Alpha` | `Number` | `SliderControl` | `1` |
| `MtlStdInputs.Diffuse.Opacity` | `Number` | `SliderControl` | `1` |
| `MtlStdInputs.Specular.Nest` | `Number` | `NestControl` | `0` |
| `MtlStdInputs.Specular.Color.Nest` | `Number` |  | `1` |
| `MtlStdInputs.Specular.Color.Red` | `Number` | `ColorControl` | `1` |
| `MtlStdInputs.Specular.Color.Green` | `Number` | `ColorControl` | `1` |
| `MtlStdInputs.Specular.Color.Blue` | `Number` | `ColorControl` | `1` |
| `MtlStdInputs.Specular.Intensity` | `Number` | `SliderControl` | `1` |
| `MtlStdInputs.Specular.Exponent` | `Number` | `SliderControl` | `50` |
| `MtlStdInputs.Transmittance.Nest` | `Number` | `NestControl` | `0` |
| `MtlStdInputs.Transmittance.Color.Nest` | `Number` |  | `1` |
| `MtlStdInputs.Transmittance.Color.Red` | `Number` | `ColorControl` | `0` |
| `MtlStdInputs.Transmittance.Color.Green` | `Number` | `ColorControl` | `0` |
| `MtlStdInputs.Transmittance.Color.Blue` | `Number` | `ColorControl` | `0` |
| `MtlStdInputs.Transmittance.AlphaDetail` | `Number` | `SliderControl` | `1` |
| `MtlStdInputs.Transmittance.ColorDetail` | `Number` | `SliderControl` | `0` |
| `MtlStdInputs.Transmittance.Saturation` | `Number` | `SliderControl` | `1` |
| `MtlStdInputs.ReceivesLighting` | `Number` | `CheckboxControl` | `1` |
| `MtlStdInputs.ReceivesShadows` | `Number` | `CheckboxControl` | `1` |
| `MtlStdInputs.UseTwoSidedLighting` | `Number` | `CheckboxControl` | `0` |
| `MtlStdInputs.PBRMaterial` | `Number` | `NestControl` | `1` |
| `MtlStdInputs.EnablePBRMaterial` | `Number` | `CheckboxControl` | `0` |
| `MtlStdInputs.MaterialIDNest` | `Number` | `NestControl` | `0` |
| `MtlStdInputs.MaterialID` | `Number` | `SliderControl` | `65535` |
| `ProjectionEnabled` | `Number` | `CheckboxControl` | `0` |
| `ProjectionFitMethod` | `FuID` | `MultiButtonIDControl` |  |
| `ProjectionMode` | `Number` | `MultiButtonControl` | `1` |
| `ProjectorID` | `Number` | `SliderControl` | `1` |
| `ProjectorPriority` | `Number` | `SliderControl` | `0` |
| `ProjectOnBackFaces` | `Number` | `CheckboxControl` | `1` |

## Outputs

| ID | DataType |
|---|---|
| `Output` | `DataType3D` |