---
layout: documentation
title: Simple Filter
description: A blur filter that eases in/out with the clip it is placed on.
---

```lua
{
	Tools = ordered() {
		SimpleFilter = GroupOperator {
			CtrlWZoom = false,
			Inputs = ordered() {
				Blur1_Input = InstanceInput {
					SourceOp = "Blur1",
					Source = "Input",
				},
				PresetTool1_PresetUpdateText = InstanceInput {
					SourceOp = "PresetTool1",
					Source = "PresetUpdateText",
					Page = "Controls",
					Width = -1,
					Default = 0,
				},
				PresetTool1_PresetUpdateButton = InstanceInput {
					SourceOp = "PresetTool1",
					Source = "PresetUpdateButton",
					Default = 0,
				},
				Nest1 = Input {
					Value = 1,
					Type = "BeginNest",
					Page = "Controls",
					Name = "Blur",
				},
				Blur1_Filter = InstanceInput {
					SourceOp = "Blur1",
					Source = "Filter",
				},
				Autosync1_Hold = InstanceInput {
					SourceOp = "Autosync1",
					Source = "Hold",
					Name = "Blur Size",
					Default = 30,
					EndNest = 1,
				},
				Nest2 = Input {
					Value = 1,
					Type = "BeginNest",
					Page = "Controls",
					Name = "Brightness / Contrast",
				},
				BrightnessContrast1_Red = InstanceInput {
					SourceOp = "BrightnessContrast1",
					Source = "Red",
					Name = " ",
					ControlGroup = 1,
					Default = 1,
				},
				BrightnessContrast1_Green = InstanceInput {
					SourceOp = "BrightnessContrast1",
					Source = "Green",
					ControlGroup = 1,
					Default = 1,
				},
				BrightnessContrast1_Blue = InstanceInput {
					SourceOp = "BrightnessContrast1",
					Source = "Blue",
					ControlGroup = 1,
					Default = 1,
				},
				BrightnessContrast1_Alpha = InstanceInput {
					SourceOp = "BrightnessContrast1",
					Source = "Alpha",
					ControlGroup = 1,
					Default = 0,
				},
				BrightnessContrast1_Gain = InstanceInput {
					SourceOp = "BrightnessContrast1",
					Source = "Gain",
					Default = 1,
				},
				BrightnessContrast1_Lift = InstanceInput {
					SourceOp = "BrightnessContrast1",
					Source = "Lift",
					Default = 0,
				},
				BrightnessContrast1_Gamma = InstanceInput {
					SourceOp = "BrightnessContrast1",
					Source = "Gamma",
					Default = 1,
				},
				BrightnessContrast1_Contrast = InstanceInput {
					SourceOp = "BrightnessContrast1",
					Source = "Contrast",
					Default = 0,
				},
				BrightnessContrast1_Brightness = InstanceInput {
					SourceOp = "BrightnessContrast1",
					Source = "Brightness",
					Default = 0,
				},
				BrightnessContrast1_Saturation = InstanceInput {
					SourceOp = "BrightnessContrast1",
					Source = "Saturation",
					Default = 1,
				},
				BrightnessContrast1_ClipBlack = InstanceInput {
					SourceOp = "BrightnessContrast1",
					Source = "ClipBlack",
					Name = "Black",
					Width = 0.5,
					Default = 0,
				},
				BrightnessContrast1_ClipWhite = InstanceInput {
					SourceOp = "BrightnessContrast1",
					Source = "ClipWhite",
					Name = "White",
					Width = 0.5,
					Default = 0,
				},
				BrightnessContrast1_PreDividePostMultiply = InstanceInput {
					SourceOp = "BrightnessContrast1",
					Source = "PreDividePostMultiply",
					Default = 0,
					EndNest = 1,
				},
				PresetTool1_PresetIcons = InstanceInput {
					SourceOp = "PresetTool1",
					Source = "PresetIcons",
					Default = 0,
				},
				PresetTool1_PresetText = InstanceInput {
					SourceOp = "PresetTool1",
					Source = "PresetText",
					Width = -1,
				},
				PresetTool1_PresetVersion = InstanceInput {
					SourceOp = "PresetTool1",
					Source = "PresetVersion",
				},
                				Automate1_Direction = InstanceInput { SourceOp = "Automate1", Source = "Direction", Page = "Automate", },
				Automate1_Time = InstanceInput { SourceOp = "Automate1", Source = "Time" },
				Automate1_SyncSource = InstanceInput { SourceOp = "Automate1", Source = "SyncSource" },
				Automate1_Units = InstanceInput { SourceOp = "Automate1", Source = "Units" },
				Automate1_DurationFramesIn = InstanceInput { SourceOp = "Automate1", Source = "DurationFramesIn", Default = 60 },
				Automate1_DurationFramesOut = InstanceInput { SourceOp = "Automate1", Source = "DurationFramesOut", Default = 60 },
				Automate1_DurationSecondsIn = InstanceInput { SourceOp = "Automate1", Source = "DurationSecondsIn", Default = 1 },
				Automate1_DurationSecondsOut = InstanceInput { SourceOp = "Automate1", Source = "DurationSecondsOut", Default = 1 },
				Automate1_DelayFramesIn = InstanceInput { SourceOp = "Automate1", Source = "DelayFramesIn", Default = 0 },
				Automate1_DelayFramesOut = InstanceInput { SourceOp = "Automate1", Source = "DelayFramesOut", Default = 0 },
				Automate1_DelaySecondsIn = InstanceInput { SourceOp = "Automate1", Source = "DelaySecondsIn", Default = 0 },
				Automate1_DelaySecondsOut = InstanceInput { SourceOp = "Automate1", Source = "DelaySecondsOut", Default = 0 },
				["Automate1_AutomationIn.Nest"] = InstanceInput { SourceOp = "Automate1", Source = "AutomationIn.Nest" },
				["Automate1_AutomationIn.Type"] = InstanceInput { SourceOp = "Automate1", Source = "AutomationIn.Type" },
				["Automate1_AutomationIn.EaseIn"] = InstanceInput { SourceOp = "Automate1", Source = "AutomationIn.EaseIn", Width = 0.5 },
				["Automate1_AutomationIn.EaseOut"] = InstanceInput { SourceOp = "Automate1", Source = "AutomationIn.EaseOut", Width = 0.5 },
				["Automate1_AutomationIn.CustomIn"] = InstanceInput { SourceOp = "Automate1", Source = "AutomationIn.CustomIn" },
				["Automate1_AutomationOut.Nest"] = InstanceInput { SourceOp = "Automate1", Source = "AutomationOut.Nest" },
				["Automate1_AutomationOut.Type"] = InstanceInput { SourceOp = "Automate1", Source = "AutomationOut.Type" },
				["Automate1_AutomationOut.EaseIn"] = InstanceInput { SourceOp = "Automate1", Source = "AutomationOut.EaseIn", Width = 0.5 },
				["Automate1_AutomationOut.EaseOut"] = InstanceInput { SourceOp = "Automate1", Source = "AutomationOut.EaseOut", Width = 0.5 },
				["Automate1_AutomationOut.CustomOut"] = InstanceInput { SourceOp = "Automate1", Source = "AutomationOut.CustomOut" },
				Automate1_BrandIcon = InstanceInput { SourceOp = "Automate1", Source = "BrandIcon" },
				Automate1_BrandLink = InstanceInput { SourceOp = "Automate1", Source = "BrandLink" },
			},
			Outputs = {
				MainOutput1 = InstanceOutput {
					SourceOp = "BrightnessContrast1",
					Source = "Output",
				}
			},
			ViewInfo = GroupInfo { Pos = { 0, 0 } },
			Tools = ordered() {
				Automate1 = PizzaBlu.Automate.Source {
					SmartCache = true,
					PluginInfo = {
						Version = "0.54.1",
						Release = 14,
						API = 1
					},
					CtrlWShown = false,
					Inputs = {
						Direction = Input { Value = FuID { "Both" }, },
						Units = Input { Value = FuID { "Seconds" }, },
						DurationFramesIn = Input { Value = 15, },
						DurationFramesOut = Input { Value = 15, },
						DurationSecondsIn = Input { Value = 0.5, },
						DurationSecondsOut = Input { Value = 0.5, },
						DelayFramesIn = Input { Value = 0, },
						DelayFramesOut = Input { Value = 0, },
						DelaySecondsIn = Input { Value = 0, },
						DelaySecondsOut = Input { Value = 0, },
						["AutomationIn.Type"] = Input { Value = FuID { "Easing" }, },
						["AutomationIn.EaseIn"] = Input { Value = FuID { "Quad" }, },
						["AutomationIn.EaseOut"] = Input { Value = FuID { "Quad" }, },
						["AutomationIn.CustomIn"] = Input {
							SourceOp = "Automate1LookupIn",
							Source = "Value",
						},
						["AutomationOut.Type"] = Input { Value = FuID { "Easing" }, },
						["AutomationOut.EaseIn"] = Input { Value = FuID { "Quad" }, },
						["AutomationOut.EaseOut"] = Input { Value = FuID { "Quad" }, },
						["AutomationOut.CustomOut"] = Input {
							SourceOp = "Automate1LookupOut",
							Source = "Value",
						}
					},
					ViewInfo = OperatorInfo { Pos = { 220, -16.5 } },
				},
				Automate1LookupIn = LUTBezier {
					KeyColorSplines = {
						[0] = {
							[0] = { 0, RH = { 0.66, 0 } },
							[1] = { 1, LH = { 0.33, 1 } }
						}
					},
					SplineColor = { Red = 96, Green = 128, Blue = 255 },
					CtrlWZoom = false,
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
				},
				PresetTool1 = PizzaBlu.Automate.PresetTool {
					PluginInfo = {
						Version = "0.0.0",
						Release = 0,
						API = 0
					},
					CtrlWShown = false,
					ViewInfo = OperatorInfo { Pos = { 330, -16.5 } },
				},
				BrightnessContrast1 = BrightnessContrast {
					CtrlWZoom = false,
					CtrlWShown = false,
					Inputs = {
						Blend = Input {
							SourceOp = "Autosync2",
							Source = "Value",
						},
						Input = Input {
							SourceOp = "Blur1",
							Source = "Output",
						}
					},
					ViewInfo = OperatorInfo { Pos = { 330, 16.5 } },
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
							SourceOp = "Automate1",
							Source = "Sync",
						},
						Start = Input { Value = 0, },
						Hold = Input { Value = 1, },
						End = Input { Value = 0, },
						["AutomationIn.Type"] = Input { Value = FuID { "Easing" }, },
						["AutomationIn.EaseIn"] = Input { Value = FuID { "None" }, },
						["AutomationIn.EaseOut"] = Input { Value = FuID { "Cubic" }, },
						["AutomationIn.CustomIn"] = Input {
							SourceOp = "Autosync2LookupIn",
							Source = "Value",
						},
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
					CtrlWZoom = false,
				},
				Autosync2LookupOut = LUTBezier {
					KeyColorSplines = {
						[0] = {
							[0] = { 0, RH = { 0.333333333333333, 0.333333333333333 }, Flags = { Linear = true } },
							[1] = { 1, LH = { 0.666666666666667, 0.666666666666667 }, Flags = { Linear = true } }
						}
					},
					SplineColor = { Red = 0, Green = 0, Blue = 0 },
					CtrlWZoom = false,
				},
				Blur1 = Blur {
					CtrlWShown = false,
					Inputs = {
						Filter = Input { Value = FuID { "Fast Gaussian" }, },
						XBlurSize = Input {
							SourceOp = "Autosync1",
							Source = "Value",
						}
					},
					ViewInfo = OperatorInfo { Pos = { 220, 16.5 } },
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
						Hold = Input { Value = 30, },
						End = Input { Value = 0, },
						["AutomationIn.Type"] = Input { Value = FuID { "Easing" }, },
						["AutomationIn.EaseIn"] = Input { Value = FuID { "None" }, },
						["AutomationIn.EaseOut"] = Input { Value = FuID { "Cubic" }, },
						["AutomationIn.CustomIn"] = Input {
							SourceOp = "Autosync1LookupIn",
							Source = "Value",
						},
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
				}
			},
		}
	},
	ActiveTool = "SimpleFilter"
}
```