---
layout: documentation
title: Macro Template
description: A template Macro for Automate based tools
---

> This example shows a full Automate based Macro. The Autosync/Automate Start/End/Hold values do not need to be visable here because the FontSize property is exposed and Automate's Start/Hold/End Inputs can be adjusted by changing the FontSize slider before/after the Automation. [Simple Filter Example](https://pizzablufx.com/developer/examples/pizzablu/automate/automate_simple_filter.html) shows a alternate control layouts using the Hold and Blend sliders.

```lua
{
	Tools = ordered() {
		AutomateSampleMacro = GroupOperator {
			CtrlWZoom = false,
			Inputs = ordered() {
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
				PresetTool1_PresetUpdateSeparator = InstanceInput {
					SourceOp = "PresetTool1",
					Source = "PresetUpdateSeparator",
				},
				Nest1 = Input {
					Value = 1,
					Type = "BeginNest",
					Page = "Controls",
					Name = "Text",
				},
				Text1_StyledText = InstanceInput {
					SourceOp = "Text1",
					Source = "StyledText",
				},
				Text1_Font = InstanceInput {
					SourceOp = "Text1",
					Source = "Font",
					ControlGroup = 1,
				},
				Text1_Style = InstanceInput {
					SourceOp = "Text1",
					Source = "Style",
					ControlGroup = 1,
				},
				Text1_Red1Clone = InstanceInput {
					SourceOp = "Text1",
					Source = "Red1Clone",
					Name = "Color",
					ControlGroup = 3,
					Default = 1,
				},
				Text1_Green1Clone = InstanceInput {
					SourceOp = "Text1",
					Source = "Green1Clone",
					ControlGroup = 3,
					Default = 1,
				},
				Text1_Blue1Clone = InstanceInput {
					SourceOp = "Text1",
					Source = "Blue1Clone",
					ControlGroup = 3,
					Default = 1,
				},
				Text1_Alpha1Clone = InstanceInput {
					SourceOp = "Text1",
					Source = "Alpha1Clone",
					ControlGroup = 3,
					Default = 1,
				},
				Text1_Size = InstanceInput {
					SourceOp = "Text1",
					Source = "Size",
					Default = 0.08,
				},
				Text1_CharacterSpacingClone = InstanceInput {
					SourceOp = "Text1",
					Source = "CharacterSpacingClone",
					Name = "Tracking",
					Default = 1,
				},
				Text1_LineSpacingClone = InstanceInput {
					SourceOp = "Text1",
					Source = "LineSpacingClone",
					Default = 1,
				},
				Text1_Center = InstanceInput {
					SourceOp = "Text1",
					Source = "Center",
					Name = "Center",
				},
				Text1_AngleZ = InstanceInput {
					SourceOp = "Text1",
					Source = "AngleZ",
					Name = "Angle",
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
					SourceOp = "Text1",
					Source = "Output",
				}
			},
			ViewInfo = GroupInfo { Pos = { 0, 0 } },
			Tools = ordered() {
				Automate1 = PizzaBlu.Automate.Source {
					SmartCache = true,
					PluginInfo = {
						Version = "0.55.0",
						Release = 15,
						API = 1
					},
					CtrlWShown = false,
					Inputs = {
						Direction = Input { Value = FuID { "Both" }, },
						Units = Input { Value = FuID { "Seconds" }, },
						DurationFramesIn = Input { Value = 60, },
						DurationFramesOut = Input { Value = 60, },
						DurationSecondsIn = Input { Value = 1, },
						DurationSecondsOut = Input { Value = 1, },
						DelayFramesIn = Input { Value = 0, },
						DelayFramesOut = Input { Value = 0, },
						DelaySecondsIn = Input { Value = 0, },
						DelaySecondsOut = Input { Value = 0, },
						["AutomationIn.Type"] = Input { Value = FuID { "Easing" }, },
						["AutomationIn.EaseIn"] = Input { Value = FuID { "None" }, },
						["AutomationIn.EaseOut"] = Input { Value = FuID { "Quint" }, },
						["AutomationIn.CustomIn"] = Input {
							SourceOp = "Automate1LookupIn",
							Source = "Value",
						},
						["AutomationOut.Type"] = Input { Value = FuID { "Easing" }, },
						["AutomationOut.EaseIn"] = Input { Value = FuID { "Cubic" }, },
						["AutomationOut.EaseOut"] = Input { Value = FuID { "None" }, },
						["AutomationOut.CustomOut"] = Input {
							SourceOp = "Automate1LookupOut",
							Source = "Value",
						}
					},
					ViewInfo = OperatorInfo { Pos = { 330, -16.5 } },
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
				Text1 = TextPlus {
					CtrlWZoom = false,
					CtrlWShown = false,
					Inputs = {
						MotionBlur = Input { Value = 1, },
						GlobalOut = Input { Value = 600, },
						Width = Input { Value = 1920, },
						Height = Input { Value = 1080, },
						UseFrameFormatSettings = Input { Value = 1, },
						["Gamut.SLogVersion"] = Input { Value = FuID { "SLog2" }, },
						Wrap = Input { Value = 1, },
						LayoutRotation = Input { Value = 1, },
						AngleZ = Input {
							SourceOp = "Autosync2",
							Source = "Value",
						},
						TransformRotation = Input { Value = 1, },
						Softness1 = Input { Value = 1, },
						StyledText = Input { Value = "Hello World", },
						Font = Input { Value = "Montserrat", },
						Style = Input { Value = "Bold", },
						Size = Input {
							SourceOp = "Autosync1",
							Source = "Value",
						},
						VerticalJustificationNew = Input { Value = 3, },
						HorizontalJustificationNew = Input { Value = 3, }
					},
					ViewInfo = OperatorInfo { Pos = { 385, 16.5 } },
					Version = 1
				},
				Autosync2 = PizzaBlu.Autosync.Spline {
					SmartCache = true,
					PluginInfo = {
						Version = "0.55.0",
						Release = 15,
						API = 1
					},
					CtrlWZoom = false,
					Inputs = {
						SyncSource = Input {
							SourceOp = "Automate1",
							Source = "Sync",
						},
						Start = Input { Value = -720, },
						Hold = Input { Value = 0, },
						End = Input { Value = 720, },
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
				Autosync1 = PizzaBlu.Autosync.Spline {
					SmartCache = true,
					PluginInfo = {
						Version = "0.55.0",
						Release = 15,
						API = 1
					},
					CtrlWZoom = false,
					Inputs = {
						SyncSource = Input {
							SourceOp = "Automate1",
							Source = "Sync",
						},
						Start = Input { Value = 0, },
						Hold = Input { Value = 0.1, },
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
				},
				PresetTool1 = PizzaBlu.Automate.PresetTool {
					CtrlWShown = false,
					ViewInfo = OperatorInfo { Pos = { 440, -16.5 } },
				}
			},
		}
	},
	ActiveTool = "AutomateSampleMacro"
}
```