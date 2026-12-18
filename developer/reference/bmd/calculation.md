---
layout: documentation
title: Calculation
hero-description: <code>Calculation</code> <b>Reference</b>
---

## Inputs

| ID | DataType | InputControl | Default |
|---|---|---|---|
| `FirstOperand` | `Number` | `ScrewControl` | `0` |
| `Operator` | `Number` | `ComboControl` | `0` |
| `SecondOperand` | `Number` | `ScrewControl` | `0` |
| `FirstOperandTimeScale` | `Number` | `ScrewControl` | `1` |
| `FirstOperandTimeOffset` | `Number` | `ScrewControl` | `0` |
| `SecondOperandTimeScale` | `Number` | `ScrewControl` | `1` |
| `SecondOperandTimeOffset` | `Number` | `ScrewControl` | `0` |

## Outputs

| ID | DataType |
|---|---|
| `Result` | `Number` |

# Operators Order:
 - Add
 - Subtract (First - Second)
 - Multiply
 - Divide (First / Second)
 - Divide (Second / First)
 - Subrtract (First - Second)
 - Minimum
 - Maximum
 - First Only
 - Second Only
 - Add Random
 - Modulo (First % Second)
 - Modulo (Second % First)
