---
layout: documentation
title: Autosync
description: An EllipseMask with multiple properties animated using Autosync grouping
---

> In this sample an EllipseMask is animated in using Automate + Autosync. The Automate Node provides easy access to the timing/easing of the controls. The Autosync modifiers connect the level and center properties of the EllipseMask to the animation.

```lua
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