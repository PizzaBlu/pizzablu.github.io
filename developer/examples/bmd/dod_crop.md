---
layout: documentation
title: DoD Crop
description: Crop an Image to its domain using expressions
---


```lua
{
	Tools = ordered() {
		Crop1 = Crop {
			CtrlWZoom = false,
			Inputs = {
				XOffset = Input {
					Value = 872,
					Expression = "self.Input.DataWindow[1]",
				},
				YOffset = Input {
					Value = 506,
					Expression = "self.Input.DataWindow[2]",
				},
				XSize = Input {
					Value = 175,
					Expression = "self.Input.DataWindow[3]-self.Input.DataWindow[1]",
				},
				YSize = Input {
					Value = 63,
					Expression = "self.Input.DataWindow[4]-self.Input.DataWindow[2]",
				},
				ClippingMode = Input { Value = FuID { "None" }, }
			},
			ViewInfo = OperatorInfo { Pos = { 220, 16.5 } },
		}
	},
	ActiveTool = "Crop1"
}
```