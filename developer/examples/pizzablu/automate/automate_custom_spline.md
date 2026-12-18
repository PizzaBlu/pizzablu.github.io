---
layout: documentation
title: Custom Spline
description: Automate with a custom easing curve spline
---

```lua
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