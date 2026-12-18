---
layout: documentation
title: Autosync
description: Sample Fly In/Out Animation Macro
---

```lua
{
	Tools = ordered() {
		FlyBy = GroupOperator {
			CtrlWZoom = false,
			Inputs = ordered() {
				MainInput1 = InstanceInput {
					SourceOp = "MidTransform",
					Source = "Input",
				},
				UpdateText = InstanceInput { SourceOp = "PresetTool1", Source = "PresetUpdateText", Page = "Controls", },
                UpdateButton = InstanceInput { SourceOp = "PresetTool1", Source = "PresetUpdateButton", },
                UpdateSeparator = InstanceInput { SourceOp = "PresetTool1", Source = "PresetUpdateSeparator", },
				Flyby_Nest = Input {
					Value = 1,
					Type = "BeginNest",
					Page = "Controls",
					Name = "Flyby",
				},
				AngleButtons1_ButtonsSpacerTop = InstanceInput {
					SourceOp = "AngleButtons1",
					Source = "ButtonsSpacerTop",
				},
				AngleButtons1_TopButtons = InstanceInput {
					SourceOp = "AngleButtons1",
					Source = "TopButtons",
					Name = "Direction",
				},
				AngleButtons1_MiddleButtons = InstanceInput {
					SourceOp = "AngleButtons1",
					Source = "MiddleButtons",
				},
				AngleButtons1_BottomButtons = InstanceInput {
					SourceOp = "AngleButtons1",
					Source = "BottomButtons",
				},
				AngleButtons1_ButtonsSpacerBottom = InstanceInput {
					SourceOp = "AngleButtons1",
					Source = "ButtonsSpacerBottom",
				},
				AngleButtons1_Angle = InstanceInput {
					SourceOp = "AngleButtons1",
					Source = "Angle",
					Default = 180.0,
				},
				Edges_Amount = InstanceInput {
					SourceOp = "Edges",
					Source = "Amount",
					Name = "Distance",
					Default = 0.5,
				},
				Mids_Amount = InstanceInput {
					SourceOp = "Glide",
					Source = "Amount",
					Name = "Slide",
					Default = 0.05,
					EndNest = 1,
				},

				Effect_Nest = Input {
					Value = 1,
					Type = "BeginNest",
					Page = "Controls",
					Name = "Effect",
				},
				Direction1_Strength = InstanceInput {
					SourceOp = "Direction1",
					Source = "Strength",
					Name = "Motion Blur",
					Default = 1,
				},
				BrightnessContrast1_Blend = InstanceInput {
					SourceOp = "BrightnessContrast1",
					Source = "Blend",
					Name = "Fade In",
					Default = 1,
					EndNest = 1,
				},

				Motion_Nest = Input {
					Value = 1,
					Type = "BeginNest",
					Page = "Controls",
					Name = "Idle",
				},
				MidAnimationControls_Amount = InstanceInput {
					SourceOp = "MidAnimationControls",
					Source = "Amount",
					Name = "Strength",
					Default = 0.1,
				},
				CenterPerturb_Speed = InstanceInput {
					SourceOp = "CenterPerturb",
					Source = "Speed",
					Default = 0.2,
					MaxScale = 1,
				},
				CenterPerturb_Randomize = InstanceInput {
					SourceOp = "CenterPerturb",
					Source = "Randomize",
					Width = 0.385,
					Default = 0,
				},
				MotionSpacer = Input {
					Type = "Spacer",
				},
				MidAnimationControls_Amount1 = InstanceInput {
					SourceOp = "MidAnimationControls",
					Source = "Amount1",
					Name = "X",
					Default = 1,
				},
				MidAnimationControls_Amount2 = InstanceInput {
					SourceOp = "MidAnimationControls",
					Source = "Amount2",
					Name = "Y",
					Default = 1,
				},
				MidAnimationControls_Amount3 = InstanceInput {
					SourceOp = "MidAnimationControls",
					Source = "Amount3",
					Page = "Controls",
					Default = 12,
					EndNest = 1,
				},

				Shadow_Nest = Input {
					Value = 1,
					Type = "BeginNest",
					Page = "Controls",
					Name = "Shadow",
				},
				Vector5_Angle = InstanceInput {
					SourceOp = "Vector5",
					Source = "Angle",
				},
				Vector5_Distance = InstanceInput {
					SourceOp = "Vector5",
					Source = "Distance",
					MinScale = 0.0,
					MaxScale = 1.0,
				},
				Shadow1_Softness = InstanceInput {
					SourceOp = "Shadow1",
					Source = "Softness",
					Default = 0.05,
				},
				Shadow1_Blend = InstanceInput {
					SourceOp = "Shadow1",
					Source = "Blend",
					Name = "Opacity",
					Default = 0.2,
					EndNest = 1,
				},

				Automate1_Direction = InstanceInput { SourceOp = "Automate1", Source = "Direction", Page = "Motion", },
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

				PresetIcons1 = InstanceInput { SourceOp = "PresetTool1", Source = "PresetIcons", Page = "Controls", },
                PresetText1 = InstanceInput { SourceOp = "PresetTool1", Source = "PresetText", },
                PresetVersion1 = InstanceInput { SourceOp = "PresetTool1", Source = "PresetVersion", },
				PresetIcons2 = InstanceInput { SourceOp = "PresetTool1", Source = "PresetIcons", Page = "Motion", },
                PresetText2 = InstanceInput { SourceOp = "PresetTool1", Source = "PresetText", },
                PresetVersion2 = InstanceInput { SourceOp = "PresetTool1", Source = "PresetVersion", },
			},
			Outputs = {
				MainOutput1 = InstanceOutput {
					SourceOp = "Shadow1",
					Source = "Output",
				}
			},
			ViewInfo = GroupInfo { Pos = { 0, 0 } },
			Tools = ordered() {
				Automate1 = PizzaBlu.Automate.Source {
					SmartCache = true,
					PluginInfo = {
						Version = "0.32.1",
						Release = 11,
						API = 1
					},
					CtrlWShown = false,
					Inputs = {
						Direction = Input { Value = FuID { "Both" }, },
						Units = Input { Value = FuID { "Seconds" }, },
						DurationFramesIn = Input { Value = 30, },
						DurationFramesOut = Input { Value = 30, },
						DurationSecondsIn = Input { Value = 0.5, },
						DurationSecondsOut = Input { Value = 0.5, },
						DelayFramesIn = Input { Value = 0, },
						DelayFramesOut = Input { Value = 0, },
						DelaySecondsIn = Input { Value = 0, },
						DelaySecondsOut = Input { Value = 0, },
						["AutomationIn.Type"] = Input { Value = FuID { "Easing" }, },
						["AutomationIn.EaseIn"] = Input { Value = FuID { "None" }, },
						["AutomationIn.EaseOut"] = Input { Value = FuID { "Quint" }, },
						["AutomationIn.SaveLoad"] = Input { Disabled = true, },
						["AutomationIn.CustomIn"] = Input {
							SourceOp = "Automate1CustomIn",
							Source = "Value",
						},
						["AutomationOut.Type"] = Input { Value = FuID { "Easing" }, },
						["AutomationOut.EaseIn"] = Input { Value = FuID { "Back" }, },
						["AutomationOut.EaseOut"] = Input { Value = FuID { "None" }, },
						["AutomationOut.SaveLoad"] = Input { Disabled = true, },
						["AutomationOut.CustomOut"] = Input {
							SourceOp = "Automate1CustomOut",
							Source = "Value",
						}
					},
					ViewInfo = OperatorInfo { Pos = { 165, -49.5 } },
				},
				Automate1CustomIn = LUTBezier {
					KeyColorSplines = {
						[0] = {
							[0] = { 0, RH = { 0.66, 0 } },
							[1] = { 1, LH = { 0.33, 1 } }
						}
					},
					SplineColor = { Red = 96, Green = 128, Blue = 255 },
					CtrlWZoom = false,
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
				},
				AngleButtons1 = PizzaBlu.Automate.AngleButtons {
					Style = "Arrows.In",
					PluginInfo = {
						Version = "0.31.0",
						Release = 10,
						API = 1
					},
					CtrlWShown = false,
					Inputs = {
						Angle = Input { Value = -90, }
					},
					ViewInfo = OperatorInfo { Pos = { 275, -49.5 } },
				},
				MidAnimationControls = PizzaBlu.Automate.SliderGroup {
					PluginInfo = {
						Version = "0.31.0",
						Release = 10,
						API = 1
					},
					CtrlWShown = false,
					NameSet = true,
					Inputs = {
						Amount = Input { Value = 0.1, },
						["Channel1.Name"] = Input { Value = "Horizontal", },
						["Channel1.High"] = Input { Value = 0.25, },
						["Channel2.Name"] = Input { Value = "Vertical", },
						["Channel2.High"] = Input { Value = 0.25, },
						["Channel3.Name"] = Input { Value = "Angle", },
						["Channel4.Name"] = Input { Value = "", },
						["Channel5.Name"] = Input { Value = "", },
						["Channel6.Name"] = Input { Value = "", },
						["Channel7.Name"] = Input { Value = "", },
						["Channel8.Name"] = Input { Value = "", },
						Amount3 = Input { Value = 12, }
					},
					ViewInfo = OperatorInfo { Pos = { 165, -16.5 } },
					UserControls = ordered() {
						Amount3 = { ICS_ControlPage = "Motion", INPID_InputControl = "ScrewControl", }
					}
				},
				Glide = PizzaBlu.Automate.SliderGroup {
					PluginInfo = {
						Version = "0.31.0",
						Release = 10,
						API = 1
					},
					CtrlWShown = false,
					NameSet = true,
					Inputs = {
						Amount = Input { Value = 0.05, },
						["Channel1.Name"] = Input { Value = "Start", },
						["Channel1.High"] = Input { Value = 0.2, },
						["Channel2.Name"] = Input { Value = "End", },
						["Channel2.High"] = Input { Value = -0.2, },
						["Channel3.Name"] = Input { Value = "", },
						["Channel4.Name"] = Input { Value = "", },
						["Channel5.Name"] = Input { Value = "", },
						["Channel6.Name"] = Input { Value = "", },
						["Channel7.Name"] = Input { Value = "", },
						["Channel8.Name"] = Input { Value = "", }
					},
					ViewInfo = OperatorInfo { Pos = { 275, -16.5 } },
				},
				PresetTool1 = PizzaBlu.Automate.PresetTool {
					PluginInfo = {
						Version = "0.31.0",
						Release = 10,
						API = 1
					},
					CtrlWShown = false,
					ViewInfo = OperatorInfo { Pos = { 385, -49.5 } },
				},
				Edges = PizzaBlu.Automate.SliderGroup {
					PluginInfo = {
						Version = "0.31.0",
						Release = 10,
						API = 1
					},
					CtrlWShown = false,
					NameSet = true,
					Inputs = {
						Amount = Input { Value = 0.5, },
						["Channel1.Name"] = Input { Value = "Start", },
						["Channel2.Name"] = Input { Value = "End", },
						["Channel2.High"] = Input { Value = -1, },
						["Channel3.Name"] = Input { Value = "", },
						["Channel4.Name"] = Input { Value = "", },
						["Channel5.Name"] = Input { Value = "", },
						["Channel6.Name"] = Input { Value = "", },
						["Channel7.Name"] = Input { Value = "", },
						["Channel8.Name"] = Input { Value = "", }
					},
					ViewInfo = OperatorInfo { Pos = { 385, -16.5 } },
				},
				GlideTransform = Transform {
					CtrlWShown = false,
					NameSet = true,
					Inputs = {
						Center = Input {
							SourceOp = "Interpolate1",
							Source = "Value",
						},
						Input = Input {
							SourceOp = "MidTransform",
							Source = "Output",
						}
					},
					ViewInfo = OperatorInfo { Pos = { 275, 16.5 } },
				},
				Interpolate1 = PizzaBlu.Automate.Interpolate {
					PluginInfo = {
						Version = "0.31.0",
						Release = 10,
						API = 1
					},
					CtrlWZoom = false,
					Inputs = {
						Input = Input {
							SourceOp = "AnimCurves1",
							Source = "Value",
						},
						OutA = Input {
							SourceOp = "Vector3",
							Source = "Position",
						},
						OutB = Input {
							SourceOp = "Vector4",
							Source = "Position",
						}
					},
				},
				AnimCurves1 = LUTLookup {
					CtrlWZoom = false,
					Inputs = {
						Source = Input { Value = FuID { "Duration" }, },
						Lookup = Input {
							SourceOp = "InterpolateInputOutputLookup",
							Source = "Value",
						}
					},
				},
				InterpolateInputOutputLookup = LUTBezier {
					KeyColorSplines = {
						[0] = {
							[0] = { 0, RH = { 0.333333333333333, 0.333333333333333 }, Flags = { Linear = true } },
							[1] = { 1, LH = { 0.666666666666667, 0.666666666666667 }, Flags = { Linear = true } }
						}
					},
					SplineColor = { Red = 255, Green = 255, Blue = 255 },
					CtrlWZoom = false,
				},
				Vector3 = Vector {
					CtrlWZoom = false,
					Inputs = {
						Distance = Input {
							SourceOp = "Glide",
							Source = "Output1",
						},
						Angle = Input {
							SourceOp = "AngleButtons1",
							Source = "Value",
						}
					},
				},
				Vector4 = Vector {
					CtrlWZoom = false,
					Inputs = {
						Distance = Input {
							SourceOp = "Glide",
							Source = "Output2",
						},
						Angle = Input {
							SourceOp = "AngleButtons1",
							Source = "Value",
						}
					},
				},
				EdgesTransform = Transform {
					CtrlWShown = false,
					NameSet = true,
					Inputs = {
						Center = Input {
							SourceOp = "Autosync1",
							Source = "Value",
						},
						Input = Input {
							SourceOp = "GlideTransform",
							Source = "Output",
						}
					},
					ViewInfo = OperatorInfo { Pos = { 385, 16.5 } },
				},
				Autosync1 = PizzaBlu.Autosync.Path {
					SmartCache = true,
					PluginInfo = {
						Version = "0.31.0",
						Release = 10,
						API = 1
					},
					CtrlWZoom = false,
					Inputs = {
						SyncSource = Input {
							SourceOp = "Automate1",
							Source = "Sync",
						},
						Start = Input {
							SourceOp = "Vector1",
							Source = "Position",
						},
						Hold = Input { Value = { 0.5, 0.5 }, },
						End = Input {
							SourceOp = "Vector2",
							Source = "Position",
						},
						["AutomationIn.Type"] = Input { Value = FuID { "Easing" }, },
						["AutomationIn.EaseIn"] = Input { Value = FuID { "None" }, },
						["AutomationIn.EaseOut"] = Input { Value = FuID { "Cubic" }, },
						["AutomationIn.SaveLoad"] = Input { Disabled = true, },
						["AutomationIn.CustomIn"] = Input {
							SourceOp = "Autosync1AutosyncCustomIn",
							Source = "Value",
						},
						["AutomationOut.Type"] = Input { Value = FuID { "Easing" }, },
						["AutomationOut.EaseIn"] = Input { Value = FuID { "Cubic" }, },
						["AutomationOut.EaseOut"] = Input { Value = FuID { "None" }, },
						["AutomationOut.SaveLoad"] = Input { Disabled = true, },
						["AutomationOut.CustomOut"] = Input {
							SourceOp = "Autosync1AutosyncCustomOut",
							Source = "Value",
						}
					},
				},
				Vector1 = Vector {
					CtrlWZoom = false,
					Inputs = {
						Distance = Input {
							SourceOp = "Edges",
							Source = "Output1",
						},
						Angle = Input {
							SourceOp = "AngleButtons1",
							Source = "Value",
						}
					},
				},
				Vector2 = Vector {
					CtrlWZoom = false,
					Inputs = {
						Distance = Input {
							SourceOp = "Edges",
							Source = "Output2",
						},
						Angle = Input {
							SourceOp = "AngleButtons1",
							Source = "Value",
						}
					},
				},
				Autosync1AutosyncCustomIn = LUTBezier {
					KeyColorSplines = {
						[0] = {
							[0] = { 0, RH = { 0.333333333333333, 0.333333333333333 }, Flags = { Linear = true } },
							[1] = { 1, LH = { 0.666666666666667, 0.666666666666667 }, Flags = { Linear = true } }
						}
					},
					SplineColor = { Red = 0, Green = 0, Blue = 0 },
					CtrlWZoom = false,
				},
				Autosync1AutosyncCustomOut = LUTBezier {
					KeyColorSplines = {
						[0] = {
							[0] = { 0, RH = { 0.333333333333333, 0.333333333333333 }, Flags = { Linear = true } },
							[1] = { 1, LH = { 0.666666666666667, 0.666666666666667 }, Flags = { Linear = true } }
						}
					},
					SplineColor = { Red = 0, Green = 0, Blue = 0 },
					CtrlWZoom = false,
				},
				MidTransform = Transform {
					CtrlWShown = false,
					NameSet = true,
					Inputs = {
						Center = Input {
							SourceOp = "CenterPerturb",
							Source = "Value",
						},
						Angle = Input {
							SourceOp = "AnglePertub",
							Source = "Value",
						}
					},
					ViewInfo = OperatorInfo { Pos = { 165, 16.5 } },
				},
				CenterPerturb = PerturbPoint {
					CtrlWZoom = false,
					NameSet = true,
					Inputs = {
						XScale = Input {
							SourceOp = "MidAnimationControls",
							Source = "Output1",
						},
						YScale = Input {
							SourceOp = "MidAnimationControls",
							Source = "Output2",
						},
						RandomSeed = Input { Value = 5619, },
						Speed = Input { Value = 0.2, }
					},
				},
				AnglePertub = PerturbNumber {
					CtrlWZoom = false,
					NameSet = true,
					Inputs = {
						RandomSeed = Input {
							Value = 5619,
							Expression = "CenterPerturb.RandomSeed",
						},
						Strength = Input {
							SourceOp = "MidAnimationControls",
							Source = "Output3",
						},
						Wobble = Input { Expression = "CenterPerturb.Wobble", },
						Speed = Input {
							Value = 0.2,
							Expression = "CenterPerturb.Speed",
						}
					},
				},
				Shadow1 = Shadow {
					CtrlWShown = false,
					Inputs = {
						Blend = Input { Value = 0.2, },
						ShadowOffset = Input {
							SourceOp = "Vector5",
							Source = "Position",
						},
						Softness = Input { Value = 0.05, },
						Input = Input {
							SourceOp = "DirectionalBlur1",
							Source = "Output",
						}
					},
					ViewInfo = OperatorInfo { Pos = { 495, -49.5 } },
				},
				Vector5 = Vector {
					CtrlWZoom = false,
					Inputs = {
						Angle = Input { Value = -45, }
					},
				},
				DirectionalBlur1 = DirectionalBlur {
					CtrlWShown = false,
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
							SourceOp = "BrightnessContrast1",
							Source = "Output",
						}
					},
					ViewInfo = OperatorInfo { Pos = { 495, -16.5 } },
				},
				Direction1 = PizzaBlu.Automate.VectorDerivative {
					PluginInfo = {
						Version = "0.31.0",
						Release = 10,
						API = 1
					},
					CtrlWZoom = false,
					Inputs = {
						Source = Input {
							SourceOp = "Autosync1",
							Source = "Value",
						},
						Gain = Input { Value = 0.5, },
					},
				},
				BrightnessContrast1 = BrightnessContrast {
					CtrlWZoom = false,
					CtrlWShown = false,
					Inputs = {
						Alpha = Input { Value = 1, },
						Input = Input {
							SourceOp = "EdgesTransform",
							Source = "Output",
						},
						Gain = Input {
							SourceOp = "Autosync2",
							Source = "Value",
						}
					},
					ViewInfo = OperatorInfo { Pos = { 495, 16.5 } },
					UserControls = ordered() {
						Gain = {
							INP_MaxAllowed = 1,
							INP_Integer = false,
							INPID_InputControl = "SliderControl",
							IC_Steps = 101,
							INP_MaxScale = 1,
							INP_Default = 1,
							INP_MinScale = 0,
							INP_MinAllowed = 0,
							LINKID_DataType = "Number",
							ICS_ControlPage = "Controls",
							INP_SplineType = "Default",
							ICD_Center = 1,
							LINKS_Name = "Gain"
						}
					}
				},
				Autosync2 = PizzaBlu.Autosync.Spline {
					SmartCache = true,
					PluginInfo = {
						Version = "0.31.0",
						Release = 10,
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
						End = Input {
							Value = 0,
							Expression = "Start",
						},
						["AutomationIn.Type"] = Input { Value = FuID { "Easing" }, },
						["AutomationIn.EaseIn"] = Input { Value = FuID { "None" }, },
						["AutomationIn.EaseOut"] = Input { Value = FuID { "Cubic" }, },
						["AutomationIn.SaveLoad"] = Input { Disabled = true, },
						["AutomationIn.CustomIn"] = Input {
							SourceOp = "Autosync2AutosyncCustomIn",
							Source = "Value",
						},
						["AutomationOut.Type"] = Input { Value = FuID { "Easing" }, },
						["AutomationOut.EaseIn"] = Input { Value = FuID { "Cubic" }, },
						["AutomationOut.EaseOut"] = Input { Value = FuID { "None" }, },
						["AutomationOut.SaveLoad"] = Input { Disabled = true, },
						["AutomationOut.CustomOut"] = Input {
							SourceOp = "Autosync2AutosyncCustomOut",
							Source = "Value",
						}
					},
				},
				Autosync2AutosyncCustomIn = LUTBezier {
					KeyColorSplines = {
						[0] = {
							[0] = { 0, RH = { 0.333333333333333, 0.333333333333333 }, Flags = { Linear = true } },
							[1] = { 1, LH = { 0.666666666666667, 0.666666666666667 }, Flags = { Linear = true } }
						}
					},
					SplineColor = { Red = 0, Green = 0, Blue = 0 },
					CtrlWZoom = false,
				},
				Autosync2AutosyncCustomOut = LUTBezier {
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
	ActiveTool = "MacroTool1"
}
```