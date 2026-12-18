---
layout: documentation
title: Karaoke
hero-description: Word by Word Animation
description: Word by Word Animation Example
---

```lua
{
	Tools = ordered() {
		PizzaKaraoke = GroupOperator {
			CtrlWZoom = false,
			Inputs = ordered() {
				Nest1 = Input {
					Value = 1,
					Type = "BeginNest",
					Page = "Text",
					Name = "Text",
				},
				WordAnimation1_StyledText = InstanceInput {
					SourceOp = "WordAnimation1",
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
				Text1_Size = InstanceInput {
					SourceOp = "Text1",
					Source = "Size",
					Default = 0.06,
				},
				Text1_CharacterSpacingClone = InstanceInput {
					SourceOp = "Text1",
					Source = "CharacterSpacingClone",
					Name = "Tracking",
					Default = 1,
					EndNest = 1,
				},
				Nest2 = Input {
					Value = 1,
					Type = "BeginNest",
					Page = "Text",
					Name = "Emphasis",
				},
				WordAnimation1_Keywords = InstanceInput {
					SourceOp = "WordAnimation1",
					Source = "Keywords",
					EndNest = 1,
				},
				Nest3 = Input {
					Value = 1,
					Type = "BeginNest",
					Page = "Text",
					Name = "Timing",
				},
				WordAnimation1_DelayMode = InstanceInput {
					SourceOp = "WordAnimation1",
					Source = "DelayMode",
				},
				WordAnimation1_KeyframeDelay = InstanceInput {
					SourceOp = "WordAnimation1",
					Source = "KeyframeDelay",
					Default = 0,
				},
				WordAnimation1_LetterDelay = InstanceInput {
					SourceOp = "WordAnimation1",
					Source = "LetterDelay",
					Default = 0.025,
				},
				WordAnimation1_WordDelay = InstanceInput {
					SourceOp = "WordAnimation1",
					Source = "WordDelay",
					Default = 0.1,
				},
				WordAnimation1_GlobalDelay = InstanceInput {
					SourceOp = "WordAnimation1",
					Source = "GlobalDelay",
					Default = 0.025,
					EndNest = 1,
				},
				Nest4 = Input {
					Value = 1,
					Type = "BeginNest",
					Page = "Text",
					Name = "Layout",
				},
				Text1_LayoutType = InstanceInput {
					SourceOp = "Text1",
					Source = "LayoutType",
					Name = "Type",
					Default = 1,
				},
				Text1_Center = InstanceInput {
					SourceOp = "Text1",
					Source = "Center",
					Name = "Center",
				},
				Text1_LayoutWidth = InstanceInput {
					SourceOp = "Text1",
					Source = "LayoutWidth",
					Name = "Width",
					Default = 0.66,
				},
				Text1_LayoutHeight = InstanceInput {
					SourceOp = "Text1",
					Source = "LayoutHeight",
					Name = "Height",
					Default = 0.5,
				},
				Text1_Clip = InstanceInput {
					SourceOp = "Text1",
					Source = "Clip",
					Default = 0,
				},
				Text1_Wrap = InstanceInput {
					SourceOp = "Text1",
					Source = "Wrap",
					Default = 1,
					EndNest = 1,
				},
				Primary_Color = Input {
					Value = 1,
					Type = "BeginNest",
					Page = "Style",
					Name = "Primary Color",
				},
				WordAnimation1_MainRed4 = InstanceInput {
					SourceOp = "WordAnimation1",
					Source = "MainRed4",
					Name = "Color",
					ControlGroup = 3,
					Default = 0.18,
				},
				WordAnimation1_MainGreen4 = InstanceInput {
					SourceOp = "WordAnimation1",
					Source = "MainGreen4",
					ControlGroup = 3,
					Default = 0.468,
				},
				WordAnimation1_MainBlue4 = InstanceInput {
					SourceOp = "WordAnimation1",
					Source = "MainBlue4",
					ControlGroup = 3,
					Default = 0.9,
				},
				WordAnimation1_MainAlpha4 = InstanceInput {
					SourceOp = "WordAnimation1",
					Source = "MainAlpha4",
					ControlGroup = 3,
					Default = 1,
					EndNest = 1,
				},
				Emphasis_Color = Input {
					Value = 1,
					Type = "BeginNest",
					Page = "Style",
					Name = "Emphasis Color",
				},
				WordAnimation1_EmphasisRed4 = InstanceInput {
					SourceOp = "WordAnimation1",
					Source = "EmphasisRed4",
					Name = "Color",
					ControlGroup = 11,
					Default = 0.95,
				},
				WordAnimation1_EmphasisGreen4 = InstanceInput {
					SourceOp = "WordAnimation1",
					Source = "EmphasisGreen4",
					ControlGroup = 11,
					Default = 0.456,
				},
				WordAnimation1_EmphasisBlue4 = InstanceInput {
					SourceOp = "WordAnimation1",
					Source = "EmphasisBlue4",
					ControlGroup = 11,
					Default = 0,
				},
				WordAnimation1_EmphasisAlpha4 = InstanceInput {
					SourceOp = "WordAnimation1",
					Source = "EmphasisAlpha4",
					ControlGroup = 11,
					Default = 1,
					EndNest = 1,
				},
				Automate1_Time = InstanceInput { SourceOp = "Automate1", Source = "Time", Page = "Motion" },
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

				Automate1_BrandIcon1 = InstanceInput { SourceOp = "Automate1", Source = "BrandIcon", Default = 0, Page = "Text" },
				Automate1_BrandLink1 = InstanceInput { SourceOp = "Automate1", Source = "BrandLink", },
				Automate1_BrandIcon2 = InstanceInput { SourceOp = "Automate1", Source = "BrandIcon", Default = 0, Page = "Style" },
				Automate1_BrandLink2 = InstanceInput { SourceOp = "Automate1", Source = "BrandLink", },
				Automate1_BrandIcon3 = InstanceInput { SourceOp = "Automate1", Source = "BrandIcon", Default = 0, Page = "Motion" },
				Automate1_BrandLink3 = InstanceInput { SourceOp = "Automate1", Source = "BrandLink", },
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
						Version = "0.33.0",
						Release = 11,
						API = 1
					},
					CtrlWShown = false,
					NameSet = true,
					Inputs = {
						Units = Input { Value = FuID { "Seconds" }, },
						DurationFramesIn = Input { Value = 7, },
						DurationFramesOut = Input { Value = 60, },
						DurationSecondsIn = Input { Value = 0.12, },
						DurationSecondsOut = Input { Value = 1, },
						DelayFramesIn = Input { Value = 0, },
						DelayFramesOut = Input { Value = 0, },
						DelaySecondsIn = Input { Value = 0, },
						DelaySecondsOut = Input { Value = 0, },
						["AutomationIn.Type"] = Input { Value = FuID { "Easing" }, },
						["AutomationIn.EaseIn"] = Input { Value = FuID { "None" }, },
						["AutomationIn.EaseOut"] = Input { Value = FuID { "Back" }, },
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
					ViewInfo = OperatorInfo { Pos = { 550, 16.5 } },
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
						Level5 = Input {
							Value = Number {
								Value = 2
							},
						},
						Softness2 = Input {
							Value = Number {
								Value = 1
							},
						},
						SoftnessY5 = Input {
							Value = Number {
								Value = 20
							},
						},
						SoftnessX5 = Input {
							Value = Number {
								Value = 20
							},
						},
						ElementShape5 = Input {
							Value = Number {
								Value = 2
							},
						},
						Opacity5 = Input {
							Value = Number {
								Value = 0.2
							},
						},
						Softness5 = Input {
							Value = Number {
								Value = 1
							},
						},
						Softness3 = Input {
							Value = Number {
								Value = 1
							},
						},
						SoftnessX3 = Input {
							Value = Number {
								Value = 12
							},
						},
						SoftnessY3 = Input {
							Value = Number {
								Value = 12
							},
						},
						Offset3 = Input {
							Value = Point {
								X = 0,
								Y = 0
							},
						},
						GlobalOut = Input { Value = 600, },
						Width = Input { Value = 1920, },
						Height = Input { Value = 1080, },
						["Gamut.SLogVersion"] = Input { Value = FuID { "SLog2" }, },
						LayoutType = Input { Value = 1, },
						Wrap = Input { Value = 1, },
						LayoutWidth = Input { Value = 0.66, },
						LayoutHeight = Input { Value = 0.66, },
						LayoutRotation = Input { Value = 1, },
						SelectTransform = Input { Value = 1, },
						WordSpacing = Input { Value = 1.2, },
						TransformRotation = Input { Value = 1, },
						SelectElement = Input { Value = 2, },
						Select = Input { Value = 2, },
						Enabled4 = Input { Value = 1, },
						Softness1 = Input { Value = 1, },
						StyledText = Input {
							SourceOp = "WordAnimation1",
							Source = "Output",
						},
						Font = Input { Value = "Montserrat", },
						Style = Input { Value = "Bold", },
						Size = Input { Value = 0.06, },
						VerticalJustificationNew = Input { Value = 3, },
						HorizontalJustificationNew = Input { Value = 3, },
						Level4 = Input { Value = 2, },
						ExtendHorizontal4 = Input { Value = -0.02, },
						ExtendVertical4 = Input { Value = -0.02, },
						Round4 = Input { Value = 0.1, },
						Softness4 = Input { Value = 1, },
						Offset4 = Input { Value = { 0, -0.001 }, }
					},
					ViewInfo = OperatorInfo { Pos = { 550, 49.5 } },
					Version = 1
				},
				WordAnimation1 = PizzaBlu.Automate.WordAnimation {
					PluginInfo = {
						Version = "0.33.0",
						Release = 11,
						API = 1
					},
					CtrlWZoom = false,
					Inputs = {
						StyledText = Input { Value = "Pizza Karaoke", },
						KeyframeDelay = Input {
							SourceOp = "WordAnimation1DelayIndex",
							Source = "Value",
						},
						GlobalDelay = Input { Value = 0.025, },
						Keywords = Input { Value = "", },
						ShowAll = Input { Value = 1, },
						EditAnimation = Input { Value = 2, },
						SelectElement = Input { Value = 4, },
						MainOpacity1 = Input {
							SourceOp = "Autosync3",
							Source = "Value",
						},
						MainOpacity3 = Input {
							SourceOp = "Autosync6",
							Source = "Value",
						},
						MainForceColor4 = Input { Value = 1, },
						MainRed4 = Input { Value = 0.2, },
						MainGreen4 = Input { Value = 0.52, },
						MainSize4 = Input {
							SourceOp = "Autosync1",
							Source = "Value",
						},
						NextSize4 = Input {
							SourceOp = "Autosync2",
							Source = "Value",
						},
						EmphasisForceColor4 = Input { Value = 1, },
						EmphasisRed4 = Input { Value = 0.52364, },
						EmphasisGreen4 = Input { Value = 0.323, },
						EmphasisBlue4 = Input { Value = 0.95, },
						MainRed5 = Input { Value = 0, },
						MainGreen5 = Input { Value = 0, },
						MainBlue5 = Input { Value = 0, },
						NextOpacity5 = Input {
							SourceOp = "Autosync5",
							Source = "Value",
						},
						EmphasisRed5 = Input { Value = 0, },
						EmphasisGreen5 = Input { Value = 0, },
						EmphasisBlue5 = Input { Value = 0, },
						EmphasisSignal1 = Input { Value = 0, },
						EmphasisSignal4 = Input { Value = 1, },
					},
					Integrations = {
						Emphasis = { 0, 0, 0, 1, 0, 0, 0, 0 }
					}
				},
				WordAnimation1DelayIndex = BezierSpline {
					SplineColor = { Red = 193, Green = 106, Blue = 231 },
					CtrlWZoom = false,
					KeyFrames = {
						[0] = { 0, Flags = { StepIn = true } }
					}
				},
				Autosync3 = PizzaBlu.Autosync.Spline {
					SmartCache = true,
					PluginInfo = {
						Version = "0.33.0",
						Release = 11,
						API = 1
					},
					CtrlWZoom = false,
					Inputs = {
						SyncSource = Input {
							SourceOp = "Automate1",
							Source = "Sync",
						},
						EasingSource = Input { Value = 1, },
						Start = Input { Value = 0, },
						Hold = Input { Value = 1, },
						End = Input { Value = 0, },
						["AutomationIn.Type"] = Input { Value = FuID { "Easing" }, },
						["AutomationIn.EaseIn"] = Input { Value = FuID { "None" }, },
						["AutomationIn.EaseOut"] = Input { Value = FuID { "Cubic" }, },
						["AutomationIn.CustomIn"] = Input {
							SourceOp = "Autosync3LookupIn",
							Source = "Value",
						},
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
					CtrlWZoom = false,
				},
				Autosync3LookupOut = LUTBezier {
					KeyColorSplines = {
						[0] = {
							[0] = { 0, RH = { 0.333333333333333, 0.333333333333333 }, Flags = { Linear = true } },
							[1] = { 1, LH = { 0.666666666666667, 0.666666666666667 }, Flags = { Linear = true } }
						}
					},
					SplineColor = { Red = 0, Green = 0, Blue = 0 },
					CtrlWZoom = false,
				},
				Autosync6 = PizzaBlu.Autosync.Spline {
					SmartCache = true,
					PluginInfo = {
						Version = "0.33.0",
						Release = 11,
						API = 1
					},
					CtrlWZoom = false,
					Inputs = {
						SyncSource = Input {
							SourceOp = "Automate1",
							Source = "Sync",
						},
						EasingSource = Input { Value = 1, },
						Start = Input { Value = 0, },
						Hold = Input { Value = 0.25, },
						End = Input { Value = 0, },
						["AutomationIn.Type"] = Input { Value = FuID { "Easing" }, },
						["AutomationIn.EaseIn"] = Input { Value = FuID { "None" }, },
						["AutomationIn.EaseOut"] = Input { Value = FuID { "Cubic" }, },
						["AutomationIn.CustomIn"] = Input {
							SourceOp = "Autosync6LookupIn",
							Source = "Value",
						},
						["AutomationOut.Type"] = Input { Value = FuID { "Easing" }, },
						["AutomationOut.EaseIn"] = Input { Value = FuID { "Cubic" }, },
						["AutomationOut.EaseOut"] = Input { Value = FuID { "None" }, },
						["AutomationOut.CustomOut"] = Input {
							SourceOp = "Autosync6LookupOut",
							Source = "Value",
						}
					},
				},
				Autosync6LookupIn = LUTBezier {
					KeyColorSplines = {
						[0] = {
							[0] = { 0, RH = { 0.333333333333333, 0.333333333333333 }, Flags = { Linear = true } },
							[1] = { 1, LH = { 0.666666666666667, 0.666666666666667 }, Flags = { Linear = true } }
						}
					},
					SplineColor = { Red = 0, Green = 0, Blue = 0 },
					CtrlWZoom = false,
				},
				Autosync6LookupOut = LUTBezier {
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
						Version = "0.33.0",
						Release = 11,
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
				Autosync2 = PizzaBlu.Autosync.Spline {
					SmartCache = true,
					PluginInfo = {
						Version = "0.33.0",
						Release = 11,
						API = 1
					},
					CtrlWZoom = false,
					Inputs = {
						SyncSource = Input {
							SourceOp = "Automate1",
							Source = "Sync",
						},
						EasingSource = Input { Value = 1, },
						Start = Input { Value = 1, },
						Hold = Input { Value = 0, },
						End = Input { Value = 0, },
						["AutomationIn.Type"] = Input { Value = FuID { "Easing" }, },
						["AutomationIn.EaseIn"] = Input { Value = FuID { "Cubic" }, },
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
				Autosync5 = PizzaBlu.Autosync.Spline {
					SmartCache = true,
					PluginInfo = {
						Version = "0.33.0",
						Release = 11,
						API = 1
					},
					CtrlWZoom = false,
					Inputs = {
						SyncSource = Input {
							SourceOp = "Automate1",
							Source = "Sync",
						},
						EasingSource = Input { Value = 1, },
						Start = Input { Value = 1, },
						Hold = Input { Value = 0, },
						End = Input { Value = 0, },
						["AutomationIn.Type"] = Input { Value = FuID { "Easing" }, },
						["AutomationIn.EaseIn"] = Input { Value = FuID { "Cubic" }, },
						["AutomationIn.EaseOut"] = Input { Value = FuID { "Cubic" }, },
						["AutomationIn.CustomIn"] = Input {
							SourceOp = "Autosync5LookupIn",
							Source = "Value",
						},
						["AutomationOut.Type"] = Input { Value = FuID { "Easing" }, },
						["AutomationOut.EaseIn"] = Input { Value = FuID { "Cubic" }, },
						["AutomationOut.EaseOut"] = Input { Value = FuID { "None" }, },
						["AutomationOut.CustomOut"] = Input {
							SourceOp = "Autosync5LookupOut",
							Source = "Value",
						}
					},
				},
				Autosync5LookupIn = LUTBezier {
					KeyColorSplines = {
						[0] = {
							[0] = { 0, RH = { 0.333333333333333, 0.333333333333333 }, Flags = { Linear = true } },
							[1] = { 1, LH = { 0.666666666666667, 0.666666666666667 }, Flags = { Linear = true } }
						}
					},
					SplineColor = { Red = 0, Green = 0, Blue = 0 },
					CtrlWZoom = false,
				},
				Autosync5LookupOut = LUTBezier {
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
	ActiveTool = "PizzaKaraoke"
}
```