---
layout: documentation
title: Polygon
hero-description: <code>PolylineMask</code> <b>Reference</b>
---

## Inputs

| ID | DataType | InputControl | Default |
|---|---|---|---|
| `SettingsNest` | `Number` | `NestControl` | `1` |
| `MotionBlur` | `Number` | `CheckboxControl` | `0` |
| `Quality` | `Number` | `SliderControl` | `2` |
| `ShutterAngle` | `Number` | `SliderControl` | `180` |
| `CenterBias` | `Number` | `SliderControl` | `0` |
| `SampleSpread` | `Number` | `SliderControl` | `1` |
| `Blank6` | `Number` | `SeparatorControl` | `0` |
| `UseGPU` | `Number` | `MultiButtonControl` | `1` |
| `LayersNest` | `Number` | `NestControl` | `1` |
| `ProcessLayers` | `FuID` | `ComboIDControl` |  |
| `ProcessLayersCustom` | `ScriptVal` | `LayerListControl` |  |
| `LayerSpacer` | `Number` | `SpacerControl` | `0` |
| `EffectMask_LayerSelect` | `FuID` | `LayerControl` |  |
| `ShowViewControls` | `Number` | `CheckboxControl` | `1` |
| `Level` | `Number` | `SliderControl` | `1` |
| `Filter` | `FuID` | `MultiButtonIDControl` |  |
| `SoftEdge` | `Number` | `SliderControl` | `0` |
| `Passes` | `Number` | `SliderControl` | `4` |
| `BorderWidth` | `Number` | `SliderControl` | `0` |
| `PaintMode` | `FuID` | `ComboIDControl` |  |
| `Invert` | `Number` | `CheckboxControl` | `0` |
| `Solid` | `Number` | `CheckboxControl` | `1` |
| `JoinStyle` | `Number` | `MultiButtonControl` | `1` |
| `MiterLimit` | `Number` | `SliderControl` | `10` |
| `CapStyle` | `Number` | `MultiButtonControl` | `1` |
| `WritePosition` | `Number` | `SliderControl` | `0` |
| `WriteLength` | `Number` | `SliderControl` | `1` |
| `MaskSeparator` | `Number` | `SeparatorControl` | `0` |
| `OutputSize` | `FuID` | `MultiButtonIDControl` |  |
| `ProcessMode` | `FuID` | `ComboIDControl` |  |
| `MaskWidth` | `Number` | `SliderControl` | `1920` |
| `MaskHeight` | `Number` | `SliderControl` | `1080` |
| `PixelAspect` | `Point` | `OffsetControl` | `(1, 1)` |
| `UseFrameFormatSettings` | `Number` | `CheckboxControl` | `0` |
| `Depth` | `Number` | `MultiButtonControl` | `0` |
| `ClippingMode` | `FuID` | `MultiButtonIDControl` |  |
| `Center` | `Point` | `OffsetControl` | `(0, 0)` |
| `Size` | `Number` | `SliderControl` | `1` |
| `XRotation` | `Number` | `ScrewControl` | `0` |
| `YRotation` | `Number` | `ScrewControl` | `0` |
| `ZRotation` | `Number` | `ScrewControl` | `0` |
| `FillMethod` | `Number` | `ComboControl` | `0` |
| `Polyline` | `Polyline` | `LabelControl` |  |
| `Polyline2` | `Polyline` |  |  |
| `ShapeRasterizer.Nest` | `Number` |  | `0` |
| `ShapeRasterizer.CodePath` | `Number` | `ComboControl` | `0` |
| `ShapeRasterizer.NumProfilingRuns` | `Number` | `SliderControl` | `1` |
| `ShapeRasterizer.LogTimings` | `Number` | `CheckboxControl` | `0` |
| `ShapeRasterizer.ReuseBuffers` | `Number` | `CheckboxControl` | `0` |
| `ShapeRasterizer.Supersampling` | `Number` | `SliderControl` | `32` |
| `ShapeRasterizer.ReloadKernelsFromDisk` | `Number` | `ButtonControl` | `0` |
| `EffectMask` | `Mask` |  |  |

## Outputs

| ID | DataType |
|---|---|
| `Mask` | `Mask` |