---
layout: documentation
title: Sliding Circle
description: Uses the Playhead Modifier to slide an EllipseMask in a direction forever
---

```lua
{
	Tools = ordered() {
		Ellipse1 = EllipseMask {
			CtrlWZoom = false,
			Inputs = {
				Filter = Input { Value = FuID { "Fast Gaussian" }, },
				MaskWidth = Input { Value = 1920, },
				MaskHeight = Input { Value = 1080, },
				PixelAspect = Input { Value = { 1, 1 }, },
				ClippingMode = Input { Value = FuID { "None" }, },
				Center = Input {
					SourceOp = "Vector1",
					Source = "Position",
				},
				Width = Input { Value = 0.1, },
				Height = Input { Value = 0.1, }
			},
			ViewInfo = OperatorInfo { Pos = { 550, 16.5 } },
		},
		Vector1 = Vector {
			Inputs = {
				Origin = Input { Value = { 0.1, 0.1 }, },
				Distance = Input {
					SourceOp = "Time1",
					Source = "Time",
				},
				Angle = Input { Value = 45, }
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
				Speed = Input { Value = 0.1, }
			},
		}
	},
	ActiveTool = "Ellipse1"
}
```