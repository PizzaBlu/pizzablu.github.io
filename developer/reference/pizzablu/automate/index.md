---
layout: documentation
title: Automate Reference
hero-description: Reference Documentation for Automate
description: Reference Documentation for Automate | DaVinci Resolve Fusion
---

## Index

Specifications for specific tools: 

#### Automate

{% include subdir-index.html %}

#### Developer Tools

{% include subdir-index.html path="developer/reference/pizzablu/automate_addons/index.html" %}

## Registry IDs

| RegID                      | DataType | Tool Type | Sync     |
|----------------------------|----------|-----------|----------|
| `PizzaBlu.Automate.Source` |          | Node      | Source   |
| `PizzaBlu.Automate.Spline` | `Number` | Modifier  | Source   |
| `PizzaBlu.Automate.Path`   | `Point`  | Modifier  | Source   |
| `PizzaBlu.Autosync.Spline` | `Number` | Modifier  | Listener |
| `PizzaBlu.Autosync.Path`   | `Point`  | Modifier  | Listener |

## Inputs

### Start/Hold/End

Only available on Automate/Autosync Modifiers.

 - `Start`: Starting value for transition in.
 - `Hold`: Ending value for transition in. Starting value for transition out.
 - `End`: Ending value for transition out.

> The DataType of these inputs depends on the variant of the modifier they are on. Point variants will have Point inputs, Number varaints will have number inputs. The user control type (InputControl) selected for the ui depends on the tool the modifier is connected to.

## Input Options

### Direction

| Value  | Enables | Description |
|--------|---------|-------------|
| `In`   | `DurationFramesIn`, `DelayFramesIn`, `DurationSecondsIn`, `DelaySecondsIn`, `AutomationIn.EaseIn`, `AutomationIn.EaseOut`, `AutomationIn.CustomIn` | Animates from `Start` to `Hold` after `comp.RenderStart` |
| `Out`  | `DurationFramesOut`, `DelayFramesOut`, `DurationSecondsOut`, `DelaySecondsOut`, `AutomationOut.EaseIn`, `AutomationOut.EaseOut`, `AutomationOut.CustomOut` | Animates from `Hold` to `End` before `comp.RenderEnd` |
| `Both` | * | Animates from `Start` to `Hold` and from `Hold` to `End` |

### Units

| Value        | Enables | Description |
|--------------|---------|-------------|
| `Frames`     | `DurationFramesIn`, `DurationFramesOut`, `DelayFramesIn`, `DelayFramesOut` | Enables the `Frames` variant of the `Duration` and `Delay` sliders |
| `Seconds`    | `DurationSecondsIn`, `DurationSecondsOut`, `DelaySecondsIn`, `DelaySecondsOut` | Enables the `Seconds` variant of the `Duration` and `Delay` sliders |

### Easing Type

| Value    | Enables | Description |
|----------|---------|-------------|
| `Linear` | None | Hide all settings for this group and use no easing curve |
| `Easing` | `AutomationIn.EaseIn`, `AutomationIn.EaseOut`, `AutomationOut.EaseIn`, `AutomationOut.EaseOut` | Show `EaseIn` and `EaseOut` settings |
| `Custom` | `AutomationIn.CustomIn`, `AutomationOut.CustomOut` | Show `CustomIn` and `CustomOut` settings |

### Easing Curves

Selects the easing style to be used for the first (in) or second (out) half of the easing curve.
Use `None` to bypass one side of the curve.

 - `None`: Used when creating an in or out curve instead of an in-out curve.
 - `Linear`
 - `Sine`
 - `Quad`
 - `Cubic`
 - `Quart`
 - `Quint`
 - `Expo`
 - `Circ`
 - `Back`
 - `Elastic`
 - `Bounce`

## Custom Splines

Custom splines must be connected to a `LUTBezier` modifier. The naming convention is `<ToolName>Custom[In|Out]`.

```lua
Automate1CustomOut = LUTBezier {
	KeyColorSplines = {
		[0] = {
			[0] = { 0, RH = { 0.333333333333333, 0.333333333333333 }, Flags = { Linear = true } },
			[1] = { 1, LH = { 0.666666666666667, 0.666666666666667 }, Flags = { Linear = true } }
		}
	},
	CtrlWZoom = false,
	NameSet = true,
}
```

## Sync

Some Automate/Autosync tools have a `SyncSource` Input and `Sync` Output used to communicate timing and easing data between tools.

### Autosync

| Input | Enables | Required | Description |
|-------|----------|-------------|
| `SyncSource` |  | Yes | Connect to the `Sync` Output of an Automate tool to match timing & easing with it |
| `EasingSource` | `AutomationIn.Type`, `AutomationOut.Type`, `AutomationIn.EaseIn`, `AutomationIn.EaseOut`, `AutomationOut.EaseIn`, `AutomationOut.EaseOut`, `AutomationIn.CustomIn`, `AutomationOut.CustomOut`|  | Set to `1` to override the easing settings from `SyncSource` |

### Automate

| Input | Enables | Required | Description |
|-------|----------|-------------|
| `SyncSource` |  | No | Connect to the `Sync` Output of an Automate tool to play this animation after the end of the animation connected to `SyncSource` |

## Outputs
 - `Value`: The `Number` or `Point` animation value
 - `Sync`: Connection used to drive Autosync and chained sequences

## Macros

### Input Grouping

Some Inputs must be grouped in the correct order with other inputs to ensure the inspector layout is correct.

| Nest | Inputs |
|------|--------|
| `Time` | `SyncSource`, `DurationFramesIn`, `DelayFramesIn`, `DurationSecondsIn`, `DelaySecondsIn`, `DurationFramesOut`, `DelayFramesOut`, `DurationSecondsOut`, `DelaySecondsOut` |
| `AutomationIn.Nest` | `AutomationIn.EaseIn`, `AutomationIn.EaseOut`, `AutomationIn.CustomIn` |
| `AutomationOut.Nest` | `AutomationOut.EaseIn`, `AutomationOut.EaseOut`, `AutomationOut.CustomOut` |
|  | `BrandIcon`, `BrandLink` |


### Input Instancing

Macro Inputs snip for Automate

```lua
Automate1_Direction = InstanceInput { SourceOp = "Automate1", Source = "Direction" },

Automate1_Time = InstanceInput { SourceOp = "Automate1", Source = "Time" },
Automate1_SyncSource = InstanceInput { SourceOp = "Automate1", Source = "SyncSource" },
Automate1_Units = InstanceInput { SourceOp = "Automate1", Source = "Units" },
Automate1_DurationFramesIn = InstanceInput { SourceOp = "Automate1", Source = "DurationFramesIn", Default = 60 },
Automate1_DurationFramesOut = InstanceInput { SourceOp = "Automate1", Source = "DurationFramesOut", Default = 60 },
Automate1_DurationSecondsIn = InstanceInput { SourceOp = "Automate1", Source = "DurationSecondsIn", Default = 1 },
Automate1_DurationSecondsOut = InstanceInput { SourceOp = "Automate1", Source = "DurationSecondsOut", Default = 1 },
Automate1_DelayFramesIn = InstanceInput { SourceOp = "Automate1", Source = "DelayFramesIn", Default = 0 },
Automate1_DelayFramesOut = InstanceInput { SourceOp = "Automate1", Source = "DelayFramesOut", Default = 0 },
Automate1_DelaySecondsIn = InstanceInput { SourceOp = "Automate1", Source = "DelaySecondsIn", Default = 0 },
Automate1_DelaySecondsOut = InstanceInput { SourceOp = "Automate1", Source = "DelaySecondsOut", Default = 0 },

["Automate1_AutomationIn.Nest"] = InstanceInput { SourceOp = "Automate1", Source = "AutomationIn.Nest" },
["Automate1_AutomationIn.Type"] = InstanceInput { SourceOp = "Automate1", Source = "AutomationIn.Type" },
["Automate1_AutomationIn.EaseIn"] = InstanceInput { SourceOp = "Automate1", Source = "AutomationIn.EaseIn", Width = 0.5 },
["Automate1_AutomationIn.EaseOut"] = InstanceInput { SourceOp = "Automate1", Source = "AutomationIn.EaseOut", Width = 0.5 },
["Automate1_AutomationIn.CustomIn"] = InstanceInput { SourceOp = "Automate1", Source = "AutomationIn.CustomIn" },

["Automate1_AutomationOut.Nest"] = InstanceInput { SourceOp = "Automate1", Source = "AutomationOut.Nest" },
["Automate1_AutomationOut.Type"] = InstanceInput { SourceOp = "Automate1", Source = "AutomationOut.Type" },
["Automate1_AutomationOut.EaseIn"] = InstanceInput { SourceOp = "Automate1", Source = "AutomationOut.EaseIn", Width = 0.5 },
["Automate1_AutomationOut.EaseOut"] = InstanceInput { SourceOp = "Automate1", Source = "AutomationOut.EaseOut", Width = 0.5 },
["Automate1_AutomationOut.CustomOut"] = InstanceInput { SourceOp = "Automate1", Source = "AutomationOut.CustomOut" },

Automate1_BrandIcon = InstanceInput { SourceOp = "Automate1", Source = "BrandIcon" },
Automate1_BrandLink = InstanceInput { SourceOp = "Automate1", Source = "BrandLink" },
```

## Examples

{% include subdir-index.html path="developer/examples/index.html" descriptions=true %}