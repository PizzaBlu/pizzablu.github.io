---
layout: documentation
title: PositionButtons
hero-description: <code>PizzaBlu.Automate.PositionButtons</code> <b>Reference</b>
---

## Inputs

| ID | DataType | InputControl | Default |
|---|---|---|---|
| `ButtonsSpacerTop` | `Number` | `SpacerControl` | `0` |
| `TopButtons` | `FuID` | `MultiButtonIDControl` |  |
| `MiddleButtons` | `FuID` | `MultiButtonIDControl` |  |
| `BottomButtons` | `FuID` | `MultiButtonIDControl` |  |
| `ButtonsSpacerBottom` | `Number` | `SpacerControl` | `0` |
| `Center` | `Point` | `OffsetControl` | `(0, 0)` |
| `SetupX` | `Number` | `NestControl` | `1` |
| `SetupXLeft` | `Number` | `SliderControl` | `0` |
| `SetupXCenter` | `Number` | `SliderControl` | `0.5` |
| `SetupXRight` | `Number` | `SliderControl` | `1` |
| `SetupY` | `Number` | `NestControl` | `1` |
| `SetupYBottom` | `Number` | `SliderControl` | `0` |
| `SetupYCenter` | `Number` | `SliderControl` | `0.5` |
| `SetupYTop` | `Number` | `SliderControl` | `1` |

## Outputs

| ID | DataType |
|---|---|
| `Value` | `Point` |
| `X` | `Number` |
| `Y` | `Number` |