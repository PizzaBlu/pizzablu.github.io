# Automate for Robots
 - Automate is a DaVinci Resolve plugin for creating in/out animations tied to a Fusion compositions RenderStart/RenderEnd timing.
 - Automate is available as a Fusion Modifier for Number and Point inputs or a Fusion Node (with no values of its own).

### Plugin Info
 - Automate is a native DaVinci Resolve Plugin.
 - Users must have the binary plugin installed on their instance of DaVinci Resolve to use it.
 - The Automate binary is not to be redistributed, users must purchase a license from the offical store (https://pizzablufx.com/products/automate) and purchase a license.
 - Please see the manual or product page for system requirements.

## When to use Automate
 - Automate should be used whenever a property needs to be animated or transitioned in/out at the start/end of a composition.
 - Automate performs faster than expressions, the keyframe stretcher, and other similar tools and so it should generally be used over these methods when available. It also provides a better, more customizable user experience.
 - Automate also provides other tools that can be used to improve performance and add customization options.

## When to use Autosync
 - Autosync is a Modifier with its own Value settings, but without its own timing/easing settings.
 - Autosync is connected to an Automate Node or Modifier to borrow the timing/easing information from.

## Automate Node vs Modifier
 - The only difference between the Automate Modifier and Node is that the Node lacks it's own set of Number/Point inputs and outputs.
 - The Automate node only has timing/easing controls. It's purpose is to seperate timing/easing from the actual values of the animation.
 - It also moves important controls out of the modifier section of the inspector directly into the node tree so they can be located more easily, especially when they are not intuitively tied to any specific existing node.
 - Always use the Automate Node when mutliple proprties can share a single set of timing/easing controls.
 - Always use the Automate Node when the timing/easing controls are at the forefront of the user customization.
 - Use the Automate Modifier when a single property must be animated but is not very important and will not need to be edited frequently.
 - Only the Automate tool is available as a Node, Autosync must be a Modifier.
 - Only Node type tools have the "ViewInfo" section; Modifiers do not have this field.

## Frames vs Seconds
 - Duration & Delay settings can be set in either Seconds or Frames.
 - Seconds are often preffered for macros because they will work on any timeline framerate.
 - Some users prefer working in frames.
 - When generating Automate tools, be sure to correctly convert and assign both the seconds and frames version of each setting.

## Chained Sequences
 - Automate can play multiple In/Out animation stages in order.
 - When chained:
    - The start of in animations are relative to the end of the connected in animation
    - Out end of out animations are relative to the start of the connected out animation
 - Automate Nodes visually display this as the nodes being connected in the order they play using Fusion pipes: [Automate1]-->[Automate2]-->[Automate3]
 - Automate Modifiers and Nodes display this with a "Playing After..." message in the timing section of the ui.

## Specification
The following specifies the Fusion .setting specification for creating new Automate tools.

### Timing/Easing User Inputs
- MultiButtons DataType=`FuIDParam`
    - `Direction`
        - Type: `FuIDParam`
        - Options:
            - `In`: Animates from `Start` to `Hold` after `RenderStart`
            - `Out` Animates from `Hold` to `End` before `RenderEnd`
            - `Both`: Animates from `Start` to `Hold` to `End`

    - `Units`
        - Type: `FuIDParam`
        - Usage: Selects which units are in use for Duration & Delay
        - Options:
            - `Frames`
            - `Seconds`

- Dropdowns DataType=`FuIDParam`
    - `AutomationIn.Type`, `AutomationOut.Type`
        - Usage: Selects which easing settings are in use for the In animation.
        - Options:
            - `Linear`: Hide all settings
            - `Easing`: Show `EaseIn` and `EaseOut` settings
            - `Custom`: Show `CustomIn` and `CustomOut` settings

    - `AutomationIn.EaseIn`, `AutomationIn.EaseOut`, `AutomationOut.EaseIn`, `AutomationOut.EaseOut`
        - Usage: Selects the type of easing to applied to either the first or second half of the easing curve.
		- Optional: Only set when in use.
        - Options:
            - `None`: Ignores this half. Example: In: `None`, Out: `Cubic` applies a standard `cubic-out` curve.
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

- Sliders DataType=`Number`
    - `DurationFramesIn`, `DurationFramesOut`
        - Usage: Selects the duration of the In or Out transition in frames
    - `DurationSecondsIn`, `DurationSecondsOut`
        - Usage: Selects the duration of the In or Out transition in seconds
    - `DelayFramesIn`, `DelayFramesOut`
        - Usage: Selects the delay of the In and Out transitions in frames. A positive `DelayFramesOut` of 5 frames indicates the transition should end 5 frames before RenderEnd.
    - `DelaySecondsIn`, `DelaySecondsOut`
        - Usage: Selects the delay of the In and Out transitions in seconds. A positive `DelaySecondsOut` of 1 second indicates the transition should end 1 second before RenderEnd.

 - Splines DataType=`Special`
    - `AutomationIn.CustomIn`, `AutomationIn.CustomOut`
    - `AutomationOut.CustomIn`, `AutomationOut.CustomOut`
    - These should be connected to the `Value` Output of a `LUTBezier` Modifier containing the spline data.
	- REQUIRED: If these Inputs are not connected to a `LUTBezier` the render will fail.

### Value User Inputs (only present on Automate/Autosync Modifiers)
> The DataType of these inputs depends on the variant of the modifier they are on. Point variants will have Point inputs, Number varaints will have number inputs. The User Control type (InputControl) selected for the ui depends on the tool the modifier is connected to.
 - `Start`: Starting value for transition in.
 - `Hold`: Ending value for transition in. Starting value for transition out.
 - `End`: Ending value for transition out.

### Autosync Timing Inputs
 - `SyncSource` DataType=`Special`:
	- REQUIRED: If Autosync is not connected to an Automate Node or Modifier the render will fail.
    - Usage: Connect to the `Sync` Output of an Automate Modifier or Node
 - `EasingSource` DataType=`Number`:
	- Optional: Defaults to 0
    - Options:
        - `0`: Use the easing controls from the connected Automate
        - `1`: Enable this nodes own set of easing related controls: `AutomationIn.Type`, `AutomationOut.Type`, `AutomationIn.EaseIn`, `AutomationIn.EaseOut`, `AutomationOut.EaseIn`, `AutomationOut.EaseOut`, `AutomationIn.CustomIn`, `AutomationIn.CustomOut`

### Automate Timing Inputs:
 - `SyncSource` DataType=`Special`:
	- Optional: Only connect if usin g chained sequences.
    - Usage: Connect to the `Sync` Output of an Automate Modifier or Node to create a chained sequence.

### Automate Outputs
 - `Value`: The `Number` or `Point` animation value
 - `Sync`: The `Special` connection used to drive Autosync and chained sequences.

### Registry IDs
 - `PizzaBlu.Automate.Source`: Automate Node (no DataType)
 - `PizzaBlu.Automate.Spline`: Automate Number Modifier
 - `PizzaBlu.Automate.Path`: Automate Point Modifier
 - `PizzaBlu.Autosync.Spline`: Autosync Number Modifier
 - `PizzaBlu.Autosync.Path`: Autosync Point Modifier

## Sample Settings

### Basic Text+
> In this example, the Text+ font size is Automated in using the Cubic easing preset over half a second.
```lua (.setting)
{
	Tools = ordered() {
		Text1 = TextPlus {
			CtrlWZoom = false,
			Inputs = {
				StyledText = Input { Value = "Hello World", },
				Size = Input {
					SourceOp = "Automate1",
					Source = "Value",
				},
			},
			ViewInfo = OperatorInfo { Pos = { 385, 49.5 } },
			Version = 1
		},
		Automate1 = PizzaBlu.Automate.Spline {
			SmartCache = true,
			PluginInfo = {
				Version = "0.55.0",
				Release = 15,
				API = 1
			},
			CtrlWZoom = false,
			Inputs = {
				Start = Input { Value = 0, },
				Hold = Input { Value = 0.08, },
				End = Input { Value = 0, },
				Units = Input { Value = FuID { "Seconds" }, },
				DurationFramesIn = Input { Value = 30, },
				DurationFramesOut = Input { Value = 60, },
				DurationSecondsIn = Input { Value = 0.5, },
				DurationSecondsOut = Input { Value = 1, },
				DelayFramesIn = Input { Value = 0, },
				DelayFramesOut = Input { Value = 0, },
				DelaySecondsIn = Input { Value = 0, },
				DelaySecondsOut = Input { Value = 0, },
				["AutomationIn.Type"] = Input { Value = FuID { "Easing" }, },
				["AutomationIn.EaseIn"] = Input { Value = FuID { "None" }, },
				["AutomationIn.EaseOut"] = Input { Value = FuID { "Cubic" }, },
				["AutomationIn.CustomIn"] = Input {
					SourceOp = "Automate1LookupIn",
					Source = "Value",
				},
				["AutomationOut.Nest"] = Input { Value = 0, },
				["AutomationOut.Type"] = Input { Value = FuID { "Easing" }, },
				["AutomationOut.EaseIn"] = Input { Value = FuID { "Cubic" }, },
				["AutomationOut.EaseOut"] = Input { Value = FuID { "None" }, },
				["AutomationOut.CustomOut"] = Input {
					SourceOp = "Automate1LookupOut",
					Source = "Value",
				}
			},
		},
		Automate1LookupIn = LUTBezier {
			KeyColorSplines = {
				[0] = {
					[0] = { 0, RH = { 0.333333333333333, 0.333333333333333 }, Flags = { Linear = true } },
					[1] = { 1, LH = { 0.666666666666667, 0.666666666666667 }, Flags = { Linear = true } }
				}
			},
			SplineColor = { Red = 0, Green = 0, Blue = 0 },
			CtrlWZoom = false,
			NameSet = true,
		},
		Automate1LookupOut = LUTBezier {
			KeyColorSplines = {
				[0] = {
					[0] = { 0, RH = { 0.333333333333333, 0.333333333333333 }, Flags = { Linear = true } },
					[1] = { 1, LH = { 0.666666666666667, 0.666666666666667 }, Flags = { Linear = true } }
				}
			},
			SplineColor = { Red = 0, Green = 0, Blue = 0 },
			CtrlWZoom = false,
			NameSet = true,
		}
	},
	ActiveTool = "Text1"
}
```

### Automate Node + Autosync Modifiers
> In this sample an EllipseMask is animated in using Automate + Autosync.
> The Automate Node provides easy access to the timing/easing of the controls.
> The Autosync modifiers connect the level and center properties of the EllipseMask to the animation.
```lua (.setting)
{
	Tools = ordered() {
		Ellipse1 = EllipseMask {
			Inputs = {
				Level = Input {
					SourceOp = "Autosync1",
					Source = "Value",
				},
				Filter = Input { Value = FuID { "Fast Gaussian" }, },
				MaskWidth = Input { Value = 1920, },
				MaskHeight = Input { Value = 1080, },
				PixelAspect = Input { Value = { 1, 1 }, },
				ClippingMode = Input { Value = FuID { "None" }, },
				Center = Input {
					SourceOp = "Autosync2",
					Source = "Value",
				},
				Width = Input { Value = 0.1, },
				Height = Input { Value = 0.1, }
			},
			ViewInfo = OperatorInfo { Pos = { 110, 49.5 } },
		},
		Autosync1 = PizzaBlu.Autosync.Spline {
			SmartCache = true,
			PluginInfo = {
				Version = "0.55.0",
				Release = 15,
				API = 1
			},
			Inputs = {
				SyncSource = Input {
					SourceOp = "Drop_In_Animation",
					Source = "Sync",
				},
				Start = Input { Value = 0, },
				Hold = Input { Value = 1, },
				End = Input { Value = 0, },
				["AutomationIn.Nest"] = Input { Value = 0, },
				["AutomationIn.Type"] = Input { Value = FuID { "Easing" }, },
				["AutomationIn.EaseIn"] = Input { Value = FuID { "None" }, },
				["AutomationIn.EaseOut"] = Input { Value = FuID { "Cubic" }, },
				["AutomationIn.CustomIn"] = Input {
					SourceOp = "Autosync1LookupIn",
					Source = "Value",
				},
				["AutomationOut.Nest"] = Input { Value = 0, },
				["AutomationOut.Type"] = Input { Value = FuID { "Easing" }, },
				["AutomationOut.EaseIn"] = Input { Value = FuID { "Cubic" }, },
				["AutomationOut.EaseOut"] = Input { Value = FuID { "None" }, },
				["AutomationOut.CustomOut"] = Input {
					SourceOp = "Autosync1LookupOut",
					Source = "Value",
				}
			},
		},
		Autosync1LookupIn = LUTBezier {
			KeyColorSplines = {
				[0] = {
					[0] = { 0, RH = { 0.333333333333333, 0.333333333333333 }, Flags = { Linear = true } },
					[1] = { 1, LH = { 0.666666666666667, 0.666666666666667 }, Flags = { Linear = true } }
				}
			},
			SplineColor = { Red = 0, Green = 0, Blue = 0 },
			NameSet = true,
		},
		Autosync1LookupOut = LUTBezier {
			KeyColorSplines = {
				[0] = {
					[0] = { 0, RH = { 0.333333333333333, 0.333333333333333 }, Flags = { Linear = true } },
					[1] = { 1, LH = { 0.666666666666667, 0.666666666666667 }, Flags = { Linear = true } }
				}
			},
			SplineColor = { Red = 0, Green = 0, Blue = 0 },
			NameSet = true,
		},
		Autosync2 = PizzaBlu.Autosync.Path {
			SmartCache = true,
			PluginInfo = {
				Version = "0.55.0",
				Release = 15,
				API = 1
			},
			CtrlWZoom = false,
			Inputs = {
				SyncSource = Input {
					SourceOp = "Drop_In_Animation",
					Source = "Sync",
				},
				Start = Input { Value = { 0.5, 0.856643356643357 }, },
				Hold = Input { Value = { 0.5, 0.5 }, },
				End = Input { Value = { 0.5, 0.5 }, },
				["AutomationIn.Nest"] = Input { Value = 0, },
				["AutomationIn.Type"] = Input { Value = FuID { "Easing" }, },
				["AutomationIn.EaseIn"] = Input { Value = FuID { "None" }, },
				["AutomationIn.EaseOut"] = Input { Value = FuID { "Cubic" }, },
				["AutomationIn.CustomIn"] = Input {
					SourceOp = "Autosync2LookupIn1",
					Source = "Value",
				},
				["AutomationOut.Nest"] = Input { Value = 0, },
				["AutomationOut.Type"] = Input { Value = FuID { "Easing" }, },
				["AutomationOut.EaseIn"] = Input { Value = FuID { "Cubic" }, },
				["AutomationOut.EaseOut"] = Input { Value = FuID { "None" }, },
				["AutomationOut.CustomOut"] = Input {
					SourceOp = "Autosync2LookupOut1",
					Source = "Value",
				}
			},
		},
		Autosync2LookupIn1 = LUTBezier {
			KeyColorSplines = {
				[0] = {
					[0] = { 0, RH = { 0.333333333333333, 0.333333333333333 }, Flags = { Linear = true } },
					[1] = { 1, LH = { 0.666666666666667, 0.666666666666667 }, Flags = { Linear = true } }
				}
			},
			SplineColor = { Red = 0, Green = 0, Blue = 0 },
			NameSet = true,
		},
		Autosync2LookupOut1 = LUTBezier {
			KeyColorSplines = {
				[0] = {
					[0] = { 0, RH = { 0.333333333333333, 0.333333333333333 }, Flags = { Linear = true } },
					[1] = { 1, LH = { 0.666666666666667, 0.666666666666667 }, Flags = { Linear = true } }
				}
			},
			SplineColor = { Red = 0, Green = 0, Blue = 0 },
			NameSet = true,
		},
		Drop_In_Animation = PizzaBlu.Automate.Source {
			SmartCache = true,
			PluginInfo = {
				Version = "0.55.0",
				Release = 15,
				API = 1
			},
			CtrlWZoom = false,
			NameSet = true,
			Inputs = {
				Units = Input { Value = FuID { "Frames" }, },
				DurationFramesIn = Input { Value = 60, },
				DurationFramesOut = Input { Value = 60, },
				DurationSecondsIn = Input { Value = 1, },
				DurationSecondsOut = Input { Value = 1, },
				DelayFramesIn = Input { Value = 0, },
				DelayFramesOut = Input { Value = 0, },
				DelaySecondsIn = Input { Value = 0, },
				DelaySecondsOut = Input { Value = 0, },
				["AutomationIn.Type"] = Input { Value = FuID { "Easing" }, },
				["AutomationIn.EaseIn"] = Input { Value = FuID { "None" }, },
				["AutomationIn.EaseOut"] = Input { Value = FuID { "Cubic" }, },
				["AutomationIn.CustomIn"] = Input {
					SourceOp = "Drop_In_AnimationCustomIn",
					Source = "Value",
				},
				["AutomationOut.Nest"] = Input { Value = 0, },
				["AutomationOut.Type"] = Input { Value = FuID { "Easing" }, },
				["AutomationOut.EaseIn"] = Input { Value = FuID { "Cubic" }, },
				["AutomationOut.EaseOut"] = Input { Value = FuID { "None" }, },
				["AutomationOut.CustomOut"] = Input {
					SourceOp = "Drop_In_AnimationLookupOut",
					Source = "Value",
				}
			},
			ViewInfo = OperatorInfo { Pos = { 110, 16.5 } },
		},
		Drop_In_AnimationCustomIn = LUTBezier {
			KeyColorSplines = {
				[0] = {
					[0] = { 0, RH = { 0.66, 0 } },
					[1] = { 1, LH = { 0.33, 1 } }
				}
			},
			SplineColor = { Red = 96, Green = 128, Blue = 255 },
			NameSet = true,
		},
		Drop_In_AnimationLookupOut = LUTBezier {
			KeyColorSplines = {
				[0] = {
					[0] = { 0, RH = { 0.66, 0 } },
					[1] = { 1, LH = { 0.33, 1 } }
				}
			},
			SplineColor = { Red = 96, Green = 128, Blue = 255 },
			CtrlWZoom = false,
			NameSet = true,
		}
	}
}
```


### Custom Spline
> This example shows an Automate Node with the Spline Editor UI enabled
```lua (.setting)
{
	Tools = ordered() {
		Automate1 = PizzaBlu.Automate.Source {
			SmartCache = true,
			PluginInfo = {
				Version = "0.55.0",
				Release = 15,
				API = 1
			},
			CtrlWZoom = false,
			Inputs = {
				Units = Input { Value = FuID { "Frames" }, },
				DurationFramesIn = Input { Value = 60, },
				DurationFramesOut = Input { Value = 60, },
				DurationSecondsIn = Input { Value = 1, },
				DurationSecondsOut = Input { Value = 1, },
				DelayFramesIn = Input { Value = 0, },
				DelayFramesOut = Input { Value = 0, },
				DelaySecondsIn = Input { Value = 0, },
				DelaySecondsOut = Input { Value = 0, },
				["AutomationIn.Type"] = Input { Value = FuID { "Custom" }, },
				["AutomationIn.EaseIn"] = Input { Value = FuID { "None" }, },
				["AutomationIn.EaseOut"] = Input { Value = FuID { "Cubic" }, },
				["AutomationIn.CustomIn"] = Input {
					SourceOp = "Automate1CustomIn",
					Source = "Value",
				},
				["AutomationOut.Nest"] = Input { Value = 0, },
				["AutomationOut.Type"] = Input { Value = FuID { "Easing" }, },
				["AutomationOut.EaseIn"] = Input { Value = FuID { "Cubic" }, },
				["AutomationOut.EaseOut"] = Input { Value = FuID { "None" }, },
				["AutomationOut.CustomOut"] = Input {
					SourceOp = "Automate1LookupOut",
					Source = "Value",
				}
			},
			ViewInfo = OperatorInfo { Pos = { 110, 16.5 } },
		},
		Automate1CustomIn = LUTBezier {
			KeyColorSplines = {
				[0] = {
					[0] = { 0, RH = { 0.66, 0 } },
					[1] = { 1, LH = { 0.33, 1 } }
				}
			},
			SplineColor = { Red = 96, Green = 128, Blue = 255 },
			NameSet = true,
		},
		Automate1LookupOut = LUTBezier {
			KeyColorSplines = {
				[0] = {
					[0] = { 0, RH = { 0.66, 0 } },
					[1] = { 1, LH = { 0.33, 1 } }
				}
			},
			SplineColor = { Red = 96, Green = 128, Blue = 255 },
			CtrlWZoom = false,
			NameSet = true,
		}
	}
}
```
