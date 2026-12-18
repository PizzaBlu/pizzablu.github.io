---
layout: documentation
title: Directional Blur
description: Faster motion blur using discrete finite derivative
---

> The built-in motion blur checkbox can perform quite slowly, in situations with simple motion a higher-quality, faster motion blur can be created.

```lua
{
	Tools = ordered() {
		DirectionalBlur1 = DirectionalBlur {
			CtrlWZoom = false,
			Inputs = {
				Length = Input {
					SourceOp = "Direction1",
					Source = "Magnitude",
				},
				Angle = Input {
					SourceOp = "Direction1",
					Source = "Angle",
				},
				Input = Input {
					SourceOp = "Ellipse1",
					Source = "Mask",
				}
			},
			ViewInfo = OperatorInfo { Pos = { 660, 16.5 } },
		},
		Direction1 = PizzaBlu.Automate.VectorDerivative {
			PluginInfo = {
				Version = "0.55.0",
				Release = 15,
				API = 1
			},
			Inputs = {
				Source = Input {
					SourceOp = "Perturb1",
					Source = "Value",
				}
			},
		},
		Perturb1 = PerturbPoint {
			CtrlWZoom = false,
		},
		Ellipse1 = EllipseMask {
			Inputs = {
				Filter = Input { Value = FuID { "Fast Gaussian" }, },
				MaskWidth = Input { Value = 1920, },
				MaskHeight = Input { Value = 1080, },
				PixelAspect = Input { Value = { 1, 1 }, },
				ClippingMode = Input { Value = FuID { "None" }, },
				Center = Input {
					SourceOp = "Perturb1",
					Source = "Value",
				},
				Width = Input { Value = 0.1, },
				Height = Input { Value = 0.1, }
			},
			ViewInfo = OperatorInfo { Pos = { 550, 16.5 } },
		}
	}
}
```