---
layout: documentation
title: Time Speed
hero-description: <code>TimeSpeed</code> <b>Reference</b>
---

## Inputs

| ID | DataType | InputControl | Default |
|---|---|---|---|
| `SettingsNest` | `Number` | `NestControl` | `1` |
| `UseObject` | `Number` | `CheckboxControl` | `0` |
| `UseMaterial` | `Number` | `CheckboxControl` | `0` |
| `CorrectEdges` | `Number` | `CheckboxControl` | `0` |
| `ObjectID` | `Number` | `ColorControl` | `0` |
| `MaterialID` | `Number` | `ColorControl` | `0` |
| `Blank6` | `Number` | `SeparatorControl` | `0` |
| `UseGPU` | `Number` | `MultiButtonControl` | `1` |
| `LayersNest` | `Number` | `NestControl` | `1` |
| `ProcessLayers` | `FuID` | `ComboIDControl` |  |
| `ProcessLayersCustom` | `ScriptVal` | `LayerListControl` |  |
| `LayerSpacer` | `Number` | `SpacerControl` | `0` |
| `Speed` | `Number` | `ScrewControl` | `1` |
| `Input_LayerSelect` | `FuID` | `LayerControl` |  |
| `Delay` | `Number` | `ScrewControl` | `0` |
| `InterpolateBetweenFrames` | `Number` | `MultiButtonControl` | `1` |
| `SampleSpread` | `Number` | `SliderControl` | `0` |
| `FreezeFrame` | `Number` | `ButtonControl` | `0` |
| `Input` | `Image` |  |  |
| `UseVectorLayers` | `Number` | `CheckboxControl` | `0` |
| `SrcFwdLayer` | `FuID` | `LayerControl` |  |
| `SrcRevLayer` | `FuID` | `LayerControl` |  |
| `DepthOrdering` | `FuID` | `ComboIDControl` |  |
| `ClampEdges` | `Number` | `CheckboxControl` | `0` |
| `ClampSoftness` | `Number` | `SliderControl` | `0.01` |
| `EnableWarp.Nest` | `Number` | `NestControl` | `1` |
| `EnableWarp.PrevForward` | `Number` | `CheckboxControl` | `1` |
| `EnableWarp.NextForward` | `Number` | `CheckboxControl` | `1` |
| `EnableWarp.PrevBackward` | `Number` | `CheckboxControl` | `0` |
| `EnableWarp.NextBackward` | `Number` | `CheckboxControl` | `0` |

## Outputs

| ID | DataType |
|---|---|
| `Output` | `Image` |