---
layout: documentation
title: Polygon
hero-description: with published points
description: A polygon with published points
---

```lua
{
	Tools = ordered() {
		Polygon1 = PolylineMask {
			DrawMode = "InsertAndModify",
			DrawMode2 = "InsertAndModify",
			CtrlWZoom = false,
			Inputs = {
				Filter = Input { Value = FuID { "Fast Gaussian" }, },
				MaskWidth = Input { Value = 1920, },
				MaskHeight = Input { Value = 1080, },
				PixelAspect = Input { Value = { 1, 1 }, },
				ClippingMode = Input { Value = FuID { "None" }, },
				Polyline = Input {
					Value = Polyline {
						Closed = true,
						Points = {
							{ Linear = true, X = -0.5, Y = 0.5, LX = 0, LY = -0.333333333333333, RX = 0.333333333333333, RY = 0, PublishID = "Point0" },
							{ Linear = true, X = 0.5, Y = 0.5, LX = -0.333333333333333, LY = 0, RX = 0, RY = -0.333333333333333, PublishID = "Point1" },
							{ Linear = true, X = 0.5, Y = -0.5, LX = 0, LY = 0.333333333333333, RX = -0.333333333333333, RY = 0, PublishID = "Point2" },
							{ Linear = true, X = -0.5, Y = -0.5, LX = 0.333333333333333, LY = 0, RX = 0, RY = 0.333333333333333, PublishID = "Point3" }
						}
					},
				},
				Polyline2 = Input {
					Value = Polyline {
					},
					Disabled = true,
				},
				Point0 = Input { Value = { 0, 1 }, },
				Point1 = Input { Value = { 1, 1 }, },
				Point2 = Input { Value = { 1, 0 }, },
				Point3 = Input { Value = { 0, 0 }, }
			},
			ViewInfo = OperatorInfo { Pos = { 495, -16.5 } },
		}
	},
	ActiveTool = "Polygon1"
}
```