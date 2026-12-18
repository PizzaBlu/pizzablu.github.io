---
layout: documentation
title: Flow Grid
description: Coordinates of Nodes on the flow forming a normal grid inside a macro
---

```lua
{
	Tools = ordered() {
		Group1 = GroupOperator {
			ViewInfo = GroupInfo {
				Pos = { 330, 16.5 },
				Flags = {
					Expanded = true,
					AllowPan = false,
					GridSnap = true,
					AutoSnap = true,
					RemoveRouters = true
				},
				Size = { 676, 132.364, 338, 24.2424 },
				Direction = "Horizontal",
				PipeStyle = "Direct",
				Scale = 1,
				Offset = { -330, -7.86364 }
			},
			Tools = ordered() {
				a1 = Background {
					ViewInfo = OperatorInfo { Pos = { 55, 16.5 } },
				},
				a2 = Background {
					ViewInfo = OperatorInfo { Pos = { 165, 16.5 } },
				},
				a3 = Background {
					ViewInfo = OperatorInfo { Pos = { 275, 16.5 } },
				},
				a4 = Background {
					ViewInfo = OperatorInfo { Pos = { 385, 16.5 } },
				},
				a5 = Background {
					ViewInfo = OperatorInfo { Pos = { 495, 16.5 } },
				},
				a6 = Background {
					ViewInfo = OperatorInfo { Pos = { 605, 16.5 } },
				},
				b1 = Background {
					ViewInfo = OperatorInfo { Pos = { 55, 49.5 } },
				},
				b2 = Background {
					ViewInfo = OperatorInfo { Pos = { 165, 49.5 } },
				},
				b3 = Background {
					ViewInfo = OperatorInfo { Pos = { 275, 49.5 } },
				},
				b4 = Background {
					ViewInfo = OperatorInfo { Pos = { 385, 49.5 } },
				},
				b5 = Background {
					ViewInfo = OperatorInfo { Pos = { 495, 49.5 } },
				},
				b6 = Background {
					ViewInfo = OperatorInfo { Pos = { 605, 49.5 } },
				},
				c1 = Background {
					ViewInfo = OperatorInfo { Pos = { 55, 82.5 } },
				},
				c2 = Background {
					ViewInfo = OperatorInfo { Pos = { 165, 82.5 } },
				},
				c3 = Background {
					ViewInfo = OperatorInfo { Pos = { 275, 82.5 } },
				},
				c4 = Background {
					ViewInfo = OperatorInfo { Pos = { 385, 82.5 } },
				},
				c5 = Background {
					ViewInfo = OperatorInfo { Pos = { 495, 82.5 } },
				},
				c6 = Background {
					ViewInfo = OperatorInfo { Pos = { 605, 82.5 } },
				}
			},
		}
	},
}
```