---
layout: documentation
title: Autosync Switch
description: Cut on motion transition
---

```lua
{
	Tools = ordered() {
		Text2 = TextPlus {
			NameSet = true,
			Inputs = {
				Width = Input { Value = 1920, },
				Height = Input { Value = 1080, },
				["Gamut.SLogVersion"] = Input { Value = FuID { "SLog2" }, },
				Wrap = Input { Value = 1, },
				Center = Input {
					SourceOp = "Autosync3",
					Source = "Value",
				},
				LayoutRotation = Input { Value = 1, },
				AngleZ = Input {
					SourceOp = "Autosync4",
					Source = "Value",
				},
				Red = Input { Value = 0.693, },
				Blue = Input { Value = 0.157, },
				Alpha = Input { Value = 1, },
				TransformRotation = Input { Value = 1, },
				Softness1 = Input { Value = 1, },
				StyledText = Input { Value = "Text2", },
				Font = Input { Value = "Open Sans", },
				Style = Input { Value = "Bold", },
				VerticalJustificationNew = Input { Value = 3, },
				HorizontalJustificationNew = Input { Value = 3, }
			},
			ViewInfo = OperatorInfo { Pos = { 275, 49.5 } },
		},
		Autosync3 = PizzaBlu.Autosync.Path {
			SmartCache = true,
			PluginInfo = {
				Version = "0.54.1",
				Release = 14,
				API = 1
			},
			Inputs = {
				SyncSource = Input {
					SourceOp = "Slide",
					Source = "Sync",
				},
				Start = Input { Value = { 0.5, 0.6 }, },
				Hold = Input { Value = { 0.5, 0.5 }, },
				End = Input { Value = { 0.5, 0.5 }, },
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
		Autosync4 = PizzaBlu.Autosync.Spline {
			SmartCache = true,
			PluginInfo = {
				Version = "0.54.1",
				Release = 14,
				API = 1
			},
			CtrlWZoom = false,
			Inputs = {
				SyncSource = Input {
					SourceOp = "Spin",
					Source = "Sync",
				},
				Start = Input { Value = 0, },
				Hold = Input { Value = 360, },
				End = Input { Value = 0, },
				["AutomationIn.Nest"] = Input { Value = 0, },
				["AutomationIn.Type"] = Input { Value = FuID { "Easing" }, },
				["AutomationIn.EaseIn"] = Input { Value = FuID { "None" }, },
				["AutomationIn.EaseOut"] = Input { Value = FuID { "Cubic" }, },
				["AutomationIn.CustomIn"] = Input {
					SourceOp = "Autosync4LookupIn",
					Source = "Value",
				},
				["AutomationOut.Nest"] = Input { Value = 0, },
				["AutomationOut.Type"] = Input { Value = FuID { "Easing" }, },
				["AutomationOut.EaseIn"] = Input { Value = FuID { "Cubic" }, },
				["AutomationOut.EaseOut"] = Input { Value = FuID { "None" }, },
				["AutomationOut.CustomOut"] = Input {
					SourceOp = "Autosync4LookupOut",
					Source = "Value",
				}
			},
		},
		Autosync4LookupIn = LUTBezier {
			KeyColorSplines = {
				[0] = {
					[0] = { 0, RH = { 0.333333333333333, 0.333333333333333 }, Flags = { Linear = true } },
					[1] = { 1, LH = { 0.666666666666667, 0.666666666666667 }, Flags = { Linear = true } }
				}
			},
			SplineColor = { Red = 0, Green = 0, Blue = 0 },
			NameSet = true,
		},
		Autosync4LookupOut = LUTBezier {
			KeyColorSplines = {
				[0] = {
					[0] = { 0, RH = { 0.333333333333333, 0.333333333333333 }, Flags = { Linear = true } },
					[1] = { 1, LH = { 0.666666666666667, 0.666666666666667 }, Flags = { Linear = true } }
				}
			},
			SplineColor = { Red = 0, Green = 0, Blue = 0 },
			NameSet = true,
		},
		Text3 = TextPlus {
			CtrlWZoom = false,
			NameSet = true,
			Inputs = {
				Width = Input { Value = 1920, },
				Height = Input { Value = 1080, },
				["Gamut.SLogVersion"] = Input { Value = FuID { "SLog2" }, },
				Wrap = Input { Value = 1, },
				LayoutRotation = Input { Value = 1, },
				AngleZ = Input {
					SourceOp = "Autosync4_1",
					Source = "Value",
				},
				Green = Input { Value = 0.732, },
				Blue = Input { Value = 0.157, },
				Alpha = Input { Value = 1, },
				TransformRotation = Input { Value = 1, },
				Softness1 = Input { Value = 1, },
				StyledText = Input { Value = "Text3", },
				Font = Input { Value = "Open Sans", },
				Style = Input { Value = "Bold", },
				VerticalJustificationNew = Input { Value = 3, },
				HorizontalJustificationNew = Input { Value = 3, }
			},
			ViewInfo = OperatorInfo { Pos = { 275, 82.5 } },
		},
		Autosync4_1 = PizzaBlu.Autosync.Spline {
			SmartCache = true,
			PluginInfo = {
				Version = "0.54.1",
				Release = 14,
				API = 1
			},
			CtrlWZoom = false,
			Inputs = {
				SyncSource = Input {
					SourceOp = "Spin",
					Source = "Sync",
				},
				Start = Input { Value = -360, },
				Hold = Input { Value = 0, },
				End = Input { Value = 0, },
				["AutomationIn.Nest"] = Input { Value = 0, },
				["AutomationIn.Type"] = Input { Value = FuID { "Easing" }, },
				["AutomationIn.EaseIn"] = Input { Value = FuID { "None" }, },
				["AutomationIn.EaseOut"] = Input { Value = FuID { "Cubic" }, },
				["AutomationIn.CustomIn"] = Input {
					SourceOp = "Autosync4_1LookupIn",
					Source = "Value",
				},
				["AutomationOut.Nest"] = Input { Value = 0, },
				["AutomationOut.Type"] = Input { Value = FuID { "Easing" }, },
				["AutomationOut.EaseIn"] = Input { Value = FuID { "Cubic" }, },
				["AutomationOut.EaseOut"] = Input { Value = FuID { "None" }, },
				["AutomationOut.CustomOut"] = Input {
					SourceOp = "Autosync4_1LookupOut",
					Source = "Value",
				}
			},
		},
		Autosync4_1LookupIn = LUTBezier {
			KeyColorSplines = {
				[0] = {
					[0] = { 0, RH = { 0.333333333333333, 0.333333333333333 }, Flags = { Linear = true } },
					[1] = { 1, LH = { 0.666666666666667, 0.666666666666667 }, Flags = { Linear = true } }
				}
			},
			SplineColor = { Red = 0, Green = 0, Blue = 0 },
			NameSet = true,
		},
		Autosync4_1LookupOut = LUTBezier {
			KeyColorSplines = {
				[0] = {
					[0] = { 0, RH = { 0.333333333333333, 0.333333333333333 }, Flags = { Linear = true } },
					[1] = { 1, LH = { 0.666666666666667, 0.666666666666667 }, Flags = { Linear = true } }
				}
			},
			SplineColor = { Red = 0, Green = 0, Blue = 0 },
			NameSet = true,
		},
		Spin = PizzaBlu.Automate.Source {
			SmartCache = true,
			PluginInfo = {
				Version = "0.54.1",
				Release = 14,
				API = 1
			},
			NameSet = true,
			Inputs = {
				SyncSource = Input {
					SourceOp = "Slide",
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
				["AutomationIn.EaseIn"] = Input { Value = FuID { "Cubic" }, },
				["AutomationIn.EaseOut"] = Input { Value = FuID { "Cubic" }, },
				["AutomationIn.CustomIn"] = Input {
					SourceOp = "SpinLookupIn",
					Source = "Value",
				},
				["AutomationOut.Nest"] = Input { Value = 0, },
				["AutomationOut.Type"] = Input { Value = FuID { "Easing" }, },
				["AutomationOut.EaseIn"] = Input { Value = FuID { "Cubic" }, },
				["AutomationOut.EaseOut"] = Input { Value = FuID { "None" }, },
				["AutomationOut.CustomOut"] = Input {
					SourceOp = "SpinLookupOut",
					Source = "Value",
				}
			},
			ViewInfo = OperatorInfo { Pos = { 385, -16.5 } },
		},
		SpinLookupIn = LUTBezier {
			KeyColorSplines = {
				[0] = {
					[0] = { 0, RH = { 0.66, 0 } },
					[1] = { 1, LH = { 0.33, 1 } }
				}
			},
			SplineColor = { Red = 96, Green = 128, Blue = 255 },
			NameSet = true,
		},
		SpinLookupOut = LUTBezier {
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
		Slide = PizzaBlu.Automate.Source {
			SmartCache = true,
			PluginInfo = {
				Version = "0.54.1",
				Release = 14,
				API = 1
			},
			NameSet = true,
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
				["AutomationIn.EaseIn"] = Input { Value = FuID { "Cubic" }, },
				["AutomationIn.EaseOut"] = Input { Value = FuID { "Cubic" }, },
				["AutomationIn.CustomIn"] = Input {
					SourceOp = "SlideLookupIn",
					Source = "Value",
				},
				["AutomationOut.Nest"] = Input { Value = 0, },
				["AutomationOut.Type"] = Input { Value = FuID { "Easing" }, },
				["AutomationOut.EaseIn"] = Input { Value = FuID { "Cubic" }, },
				["AutomationOut.EaseOut"] = Input { Value = FuID { "None" }, },
				["AutomationOut.CustomOut"] = Input {
					SourceOp = "SlideLookupOut",
					Source = "Value",
				}
			},
			ViewInfo = OperatorInfo { Pos = { 275, -16.5 } },
		},
		SlideLookupIn = LUTBezier {
			KeyColorSplines = {
				[0] = {
					[0] = { 0, RH = { 0.66, 0 } },
					[1] = { 1, LH = { 0.33, 1 } }
				}
			},
			SplineColor = { Red = 96, Green = 128, Blue = 255 },
			NameSet = true,
		},
		SlideLookupOut = LUTBezier {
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
		Text1 = TextPlus {
			Inputs = {
				Width = Input { Value = 1920, },
				Height = Input { Value = 1080, },
				["Gamut.SLogVersion"] = Input { Value = FuID { "SLog2" }, },
				Wrap = Input { Value = 1, },
				Center = Input {
					SourceOp = "Autosync2",
					Source = "Value",
				},
				LayoutRotation = Input { Value = 1, },
				Green = Input { Value = 0.244, },
				Blue = Input { Value = 0.409, },
				Alpha = Input { Value = 1, },
				TransformRotation = Input { Value = 1, },
				Softness1 = Input { Value = 1, },
				StyledText = Input { Value = "Text1", },
				Font = Input { Value = "Open Sans", },
				Style = Input { Value = "Bold", },
				VerticalJustificationNew = Input { Value = 3, },
				HorizontalJustificationNew = Input { Value = 3, }
			},
			ViewInfo = OperatorInfo { Pos = { 275, 16.5 } },
		},
		Autosync2 = PizzaBlu.Autosync.Path {
			SmartCache = true,
			PluginInfo = {
				Version = "0.54.1",
				Release = 14,
				API = 1
			},
			CtrlWZoom = false,
			Inputs = {
				SyncSource = Input {
					SourceOp = "Slide",
					Source = "Sync",
				},
				Start = Input { Value = { 0.5, 0.5 }, },
				Hold = Input { Value = { 0.5, 0.4 }, },
				End = Input { Value = { 0.5, 0.5 }, },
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
		Switch2 = Switch {
			NameSet = true,
			Inputs = {
				Source = Input {
					SourceOp = "Autosync1_1",
					Source = "Value",
				},
				Input0 = Input {
					SourceOp = "Switch1",
					Source = "Output",
				},
				Input1 = Input {
					SourceOp = "Text3",
					Source = "Output",
				}
			},
			ViewInfo = OperatorInfo { Pos = { 385, 82.5 } },
			Colors = { TileColor = { R = 0.372549019607843, G = 0.6, B = 0.125490196078431 }, }
		},
		Autosync1_1 = PizzaBlu.Autosync.Spline {
			SmartCache = true,
			PluginInfo = {
				Version = "0.54.1",
				Release = 14,
				API = 1
			},
			CtrlWZoom = false,
			Inputs = {
				SyncSource = Input {
					SourceOp = "Spin",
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
					SourceOp = "Autosync1_1LookupIn",
					Source = "Value",
				},
				["AutomationOut.Nest"] = Input { Value = 0, },
				["AutomationOut.Type"] = Input { Value = FuID { "Easing" }, },
				["AutomationOut.EaseIn"] = Input { Value = FuID { "Cubic" }, },
				["AutomationOut.EaseOut"] = Input { Value = FuID { "None" }, },
				["AutomationOut.CustomOut"] = Input {
					SourceOp = "Autosync1_1LookupOut",
					Source = "Value",
				}
			},
		},
		Autosync1_1LookupIn = LUTBezier {
			KeyColorSplines = {
				[0] = {
					[0] = { 0, RH = { 0.333333333333333, 0.333333333333333 }, Flags = { Linear = true } },
					[1] = { 1, LH = { 0.666666666666667, 0.666666666666667 }, Flags = { Linear = true } }
				}
			},
			SplineColor = { Red = 0, Green = 0, Blue = 0 },
			NameSet = true,
		},
		Autosync1_1LookupOut = LUTBezier {
			KeyColorSplines = {
				[0] = {
					[0] = { 0, RH = { 0.333333333333333, 0.333333333333333 }, Flags = { Linear = true } },
					[1] = { 1, LH = { 0.666666666666667, 0.666666666666667 }, Flags = { Linear = true } }
				}
			},
			SplineColor = { Red = 0, Green = 0, Blue = 0 },
			NameSet = true,
		},
		Switch1 = Switch {
			Inputs = {
				Source = Input {
					SourceOp = "Autosync1",
					Source = "Value",
				},
				Input0 = Input {
					SourceOp = "Text1",
					Source = "Output",
				},
				Input1 = Input {
					SourceOp = "Text2",
					Source = "Output",
				}
			},
			ViewInfo = OperatorInfo { Pos = { 385, 49.5 } },
			Colors = { TileColor = { R = 0.372549019607843, G = 0.6, B = 0.125490196078431 }, }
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
					SourceOp = "Slide",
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
		}
	}
}
```