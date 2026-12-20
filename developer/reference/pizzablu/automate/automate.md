---
layout: documentation
title: Automate
hero-description: Reference Documentation
---

## Index

Input / Output reference for specific tools: 

{% include subdir-index.html %}

## Start/Hold/End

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
