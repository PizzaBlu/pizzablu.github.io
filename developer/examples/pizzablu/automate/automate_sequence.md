---
layout: documentation
title: Automate Chaining
description: A sequence of Automations play one after another
---

```lua
{
	Tools = ordered() {
		Automate3 = PizzaBlu.Automate.Source {
			SmartCache = true,
			PluginInfo = {
				Version = "0.54.1",
				Release = 14,
				API = 1
			},
			NameSet = true,
			Inputs = {
				SyncSource = Input {
					SourceOp = "Automate2",
					Source = "Sync",
				},
				Units = Input { Value = FuID { "Seconds" }, },
				DurationFramesIn = Input { Value = 30, },
				DurationFramesOut = Input { Value = 30, },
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
					SourceOp = "Automate3CustomIn",
					Source = "Value",
				},
				["AutomationOut.Nest"] = Input { Value = 0, },
				["AutomationOut.Type"] = Input { Value = FuID { "Easing" }, },
				["AutomationOut.EaseIn"] = Input { Value = FuID { "Cubic" }, },
				["AutomationOut.EaseOut"] = Input { Value = FuID { "None" }, },
				["AutomationOut.CustomOut"] = Input {
					SourceOp = "Automate3CustomOut",
					Source = "Value",
				}
			},
			ViewInfo = OperatorInfo { Pos = { 495, 16.5 } },
		},
		Automate3CustomIn = LUTBezier {
			KeyColorSplines = {
				[0] = {
					[0] = { 0, RH = { 0.66, 0 } },
					[1] = { 1, LH = { 0.33, 1 } }
				}
			},
			SplineColor = { Red = 96, Green = 128, Blue = 255 },
			CtrlWZoom = false,
			NameSet = true,
		},
		Automate3CustomOut = LUTBezier {
			KeyColorSplines = {
				[0] = {
					[0] = { 0, RH = { 0.66, 0 } },
					[1] = { 1, LH = { 0.33, 1 } }
				}
			},
			SplineColor = { Red = 96, Green = 128, Blue = 255 },
			CtrlWZoom = false,
			NameSet = true,
		},
		Automate2 = PizzaBlu.Automate.Source {
			SmartCache = true,
			PluginInfo = {
				Version = "0.54.1",
				Release = 14,
				API = 1
			},
			NameSet = true,
			Inputs = {
				SyncSource = Input {
					SourceOp = "Automate1",
					Source = "Sync",
				},
				Units = Input { Value = FuID { "Seconds" }, },
				DurationFramesIn = Input { Value = 30, },
				DurationFramesOut = Input { Value = 30, },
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
					SourceOp = "Automate2CustomIn",
					Source = "Value",
				},
				["AutomationOut.Nest"] = Input { Value = 0, },
				["AutomationOut.Type"] = Input { Value = FuID { "Easing" }, },
				["AutomationOut.EaseIn"] = Input { Value = FuID { "Cubic" }, },
				["AutomationOut.EaseOut"] = Input { Value = FuID { "None" }, },
				["AutomationOut.CustomOut"] = Input {
					SourceOp = "Automate2CustomOut",
					Source = "Value",
				}
			},
			ViewInfo = OperatorInfo { Pos = { 385, 16.5 } },
		},
		Automate2CustomIn = LUTBezier {
			KeyColorSplines = {
				[0] = {
					[0] = { 0, RH = { 0.66, 0 } },
					[1] = { 1, LH = { 0.33, 1 } }
				}
			},
			SplineColor = { Red = 96, Green = 128, Blue = 255 },
			NameSet = true,
		},
		Automate2CustomOut = LUTBezier {
			KeyColorSplines = {
				[0] = {
					[0] = { 0, RH = { 0.66, 0 } },
					[1] = { 1, LH = { 0.33, 1 } }
				}
			},
			SplineColor = { Red = 96, Green = 128, Blue = 255 },
			CtrlWZoom = false,
			NameSet = true,
		},
		Automate1 = PizzaBlu.Automate.Source {
			SmartCache = true,
			PluginInfo = {
				Version = "0.54.1",
				Release = 14,
				API = 1
			},
			CtrlWZoom = false,
			Inputs = {
				Units = Input { Value = FuID { "Seconds" }, },
				DurationFramesIn = Input { Value = 30, },
				DurationFramesOut = Input { Value = 30, },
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
					SourceOp = "Automate1CustomIn",
					Source = "Value",
				},
				["AutomationOut.Nest"] = Input { Value = 0, },
				["AutomationOut.Type"] = Input { Value = FuID { "Easing" }, },
				["AutomationOut.EaseIn"] = Input { Value = FuID { "Cubic" }, },
				["AutomationOut.EaseOut"] = Input { Value = FuID { "None" }, },
				["AutomationOut.CustomOut"] = Input {
					SourceOp = "Automate1CustomOut",
					Source = "Value",
				}
			},
			ViewInfo = OperatorInfo { Pos = { 275, 16.5 } },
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
		Automate1CustomOut = LUTBezier {
			KeyColorSplines = {
				[0] = {
					[0] = { 0, RH = { 0.66, 0 } },
					[1] = { 1, LH = { 0.33, 1 } }
				}
			},
			SplineColor = { Red = 96, Green = 128, Blue = 255 },
			CtrlWZoom = false,
			NameSet = true,
		},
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
				Center = Input { Value = { 0.25, 0.5 }, },
				Width = Input { Value = 0.2, },
				Height = Input { Value = 0.2, }
			},
			ViewInfo = OperatorInfo { Pos = { 275, 49.5 } },
		},
		Autosync1 = PizzaBlu.Autosync.Spline {
			SmartCache = true,
			PluginInfo = {
				Version = "0.54.1",
				Release = 14,
				API = 1
			},
			CtrlWZoom = false,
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
		Ellipse3 = EllipseMask {
			NameSet = true,
			Inputs = {
				Level = Input {
					SourceOp = "Autosync3",
					Source = "Value",
				},
				Filter = Input { Value = FuID { "Fast Gaussian" }, },
				MaskWidth = Input { Value = 1920, },
				MaskHeight = Input { Value = 1080, },
				PixelAspect = Input { Value = { 1, 1 }, },
				ClippingMode = Input { Value = FuID { "None" }, },
				Center = Input { Value = { 0.75, 0.5 }, },
				Width = Input { Value = 0.2, },
				Height = Input { Value = 0.2, },
				EffectMask = Input {
					SourceOp = "Ellipse2",
					Source = "Mask",
				}
			},
			ViewInfo = OperatorInfo { Pos = { 495, 49.5 } },
		},
		Autosync3 = PizzaBlu.Autosync.Spline {
			SmartCache = true,
			PluginInfo = {
				Version = "0.54.1",
				Release = 14,
				API = 1
			},
			CtrlWZoom = false,
			Inputs = {
				SyncSource = Input {
					SourceOp = "Automate3",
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
					SourceOp = "Autosync3LookupIn",
					Source = "Value",
				},
				["AutomationOut.Nest"] = Input { Value = 0, },
				["AutomationOut.Type"] = Input { Value = FuID { "Easing" }, },
				["AutomationOut.EaseIn"] = Input { Value = FuID { "Cubic" }, },
				["AutomationOut.EaseOut"] = Input { Value = FuID { "None" }, },
				["AutomationOut.CustomOut"] = Input {
					SourceOp = "Autosync3LookupOut",
					Source = "Value",
				}
			},
		},
		Autosync3LookupIn = LUTBezier {
			KeyColorSplines = {
				[0] = {
					[0] = { 0, RH = { 0.333333333333333, 0.333333333333333 }, Flags = { Linear = true } },
					[1] = { 1, LH = { 0.666666666666667, 0.666666666666667 }, Flags = { Linear = true } }
				}
			},
			SplineColor = { Red = 0, Green = 0, Blue = 0 },
			NameSet = true,
		},
		Autosync3LookupOut = LUTBezier {
			KeyColorSplines = {
				[0] = {
					[0] = { 0, RH = { 0.333333333333333, 0.333333333333333 }, Flags = { Linear = true } },
					[1] = { 1, LH = { 0.666666666666667, 0.666666666666667 }, Flags = { Linear = true } }
				}
			},
			SplineColor = { Red = 0, Green = 0, Blue = 0 },
			NameSet = true,
		},
		Ellipse2 = EllipseMask {
			NameSet = true,
			Inputs = {
				Level = Input {
					SourceOp = "Autosync2",
					Source = "Value",
				},
				Filter = Input { Value = FuID { "Fast Gaussian" }, },
				MaskWidth = Input { Value = 1920, },
				MaskHeight = Input { Value = 1080, },
				PixelAspect = Input { Value = { 1, 1 }, },
				ClippingMode = Input { Value = FuID { "None" }, },
				Width = Input { Value = 0.2, },
				Height = Input { Value = 0.2, },
				EffectMask = Input {
					SourceOp = "Ellipse1",
					Source = "Mask",
				}
			},
			ViewInfo = OperatorInfo { Pos = { 385, 49.5 } },
		},
		Autosync2 = PizzaBlu.Autosync.Spline {
			SmartCache = true,
			PluginInfo = {
				Version = "0.54.1",
				Release = 14,
				API = 1
			},
			CtrlWZoom = false,
			Inputs = {
				SyncSource = Input {
					SourceOp = "Automate2",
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
		}
	}
}
```