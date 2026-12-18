---
layout: documentation
title: Quadractic Arc
description: Restting squish animation during Automated transition
---

> In this example, the text squishes while it moves from point A to B. This is done by modifying the character height with the QuadraticArc Modifier.

```lua
{
	Tools = ordered() {
		Text1 = TextPlus {
			CtrlWZoom = false,
			Inputs = {
				GlobalOut = Input { Value = 600, },
				Width = Input { Value = 1920, },
				Height = Input { Value = 1080, },
				["Gamut.SLogVersion"] = Input { Value = FuID { "SLog2" }, },
				Wrap = Input { Value = 1, },
				Center = Input {
					SourceOp = "Autosync1",
					Source = "Value",
				},
				LayoutRotation = Input { Value = 1, },
				SelectTransform = Input { Value = 2, },
				TransformRotation = Input { Value = 1, },
				TransformSize = Input { Value = 1, },
				LineSizeY = Input {
					SourceOp = "QuadraticArc1",
					Source = "Value",
				},
				Softness1 = Input { Value = 1, },
				StyledText = Input { Value = "test", },
				Font = Input { Value = "Open Sans", },
				Style = Input { Value = "Bold", },
				VerticalJustificationNew = Input { Value = 3, },
				HorizontalJustificationNew = Input { Value = 3, }
			},
			ViewInfo = OperatorInfo { Pos = { 550, 16.5 } },
			Version = 1
		},
		Autosync1 = PizzaBlu.Autosync.Path {
			SmartCache = true,
			PluginInfo = {
				Version = "0.55.0",
				Release = 15,
				API = 1
			},
			CtrlWZoom = false,
			Inputs = {
				SyncSource = Input {
					SourceOp = "Automate1",
					Source = "Sync",
				},
				Start = Input { Value = { 0.247326203208556, 0.5 }, },
				Hold = Input { Value = { 0.812834224598931, 0.5 }, },
				End = Input { Value = { 0.5, 0.5 }, },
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
			CtrlWZoom = false,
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
			CtrlWZoom = false,
			NameSet = true,
		},
		QuadraticArc1 = PizzaBlu.Automate.QuadraticArc {
			PluginInfo = {
				Version = "0.55.0",
				Release = 15,
				API = 1
			},
			Inputs = {
				t = Input {
					SourceOp = "Autosync2",
					Source = "Value",
				},
				Low = Input { Value = 1, },
				High = Input { Value = 0.1, }
			},
		},
		Autosync2 = PizzaBlu.Autosync.Spline {
			SmartCache = true,
			PluginInfo = {
				Version = "0.55.0",
				Release = 15,
				API = 1
			},
			Inputs = {
				SyncSource = Input {
					SourceOp = "Automate1",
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
					SourceOp = "Autosync2LookupIn",
					Source = "Value",
				},
				["AutomationOut.Nest"] = Input { Value = 0, },
				["AutomationOut.Type"] = Input { Value = FuID { "Easing" }, },
				["AutomationOut.EaseIn"] = Input { Value = FuID { "Cubic" }, },
				["AutomationOut.EaseOut"] = Input { Value = FuID { "None" }, },
				["AutomationOut.CustomOut"] = Input {
					SourceOp = "Autosync2LookupOut",
					Source = "Value",
				}
			},
		},
		Autosync2LookupIn = LUTBezier {
			KeyColorSplines = {
				[0] = {
					[0] = { 0, RH = { 0.333333333333333, 0.333333333333333 }, Flags = { Linear = true } },
					[1] = { 1, LH = { 0.666666666666667, 0.666666666666667 }, Flags = { Linear = true } }
				}
			},
			SplineColor = { Red = 0, Green = 0, Blue = 0 },
			NameSet = true,
		},
		Autosync2LookupOut = LUTBezier {
			KeyColorSplines = {
				[0] = {
					[0] = { 0, RH = { 0.333333333333333, 0.333333333333333 }, Flags = { Linear = true } },
					[1] = { 1, LH = { 0.666666666666667, 0.666666666666667 }, Flags = { Linear = true } }
				}
			},
			SplineColor = { Red = 0, Green = 0, Blue = 0 },
			NameSet = true,
		},
		Automate1 = PizzaBlu.Automate.Source {
			SmartCache = true,
			PluginInfo = {
				Version = "0.55.0",
				Release = 15,
				API = 1
			},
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
			ViewInfo = OperatorInfo { Pos = { 550, -16.5 } },
		},
		Automate1LookupIn = LUTBezier {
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