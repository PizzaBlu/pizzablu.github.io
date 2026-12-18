---
layout: documentation
title: Wind Effect
description: Wind Effect with a single FastNoise Node + Modifiers
---

```lua
{
	Tools = ordered() {
		FastNoise1 = FastNoise {
			CtrlWZoom = false,
			Inputs = {
				GlobalOut = Input { Value = 600, },
				Width = Input { Value = 1920, },
				Height = Input { Value = 1080, },
				["Gamut.SLogVersion"] = Input { Value = FuID { "SLog2" }, },
				Center = Input {
					SourceOp = "Vector1",
					Source = "Position",
				},
				Detail = Input { Value = 5, },
				Contrast = Input { Value = 2, },
				Brightness = Input { Value = -1, },
				LockXY = Input { Value = 0, },
				XScale = Input { Value = 1, },
				YScale = Input { Value = 50, },
				SeetheRate = Input { Value = 0.2, }
			},
			ViewInfo = OperatorInfo { Pos = { 495, 16.5 } },
		},
		Vector1 = Vector {
			Inputs = {
				Distance = Input {
					SourceOp = "Time1",
					Source = "Time",
				},
				Angle = Input { Value = 180, }
			},
		},
		Time1 = PizzaBlu.Automate.Time {
			PluginInfo = {
				Version = "0.55.0",
				Release = 15,
				API = 1
			},
			CtrlWZoom = false,
			Inputs = {
				Speed = Input { Value = 5, }
			},
		}
	},
	ActiveTool = "FastNoise1"
}
```