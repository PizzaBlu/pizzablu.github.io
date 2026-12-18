---
layout: documentation
title: Quadratic Arc
hero-description: <code>PizzaBlu.Automate.QuadraticArc</code> <b>Reference</b>
---

> Transforms from a Number t[0-1] Input to an A->B->A arc where A and B are selected using Low and High Number Inputs.

## Inputs

| ID | DataType | InputControl | Default |
|---|---|---|---|
| `t` | `Number` | `SliderControl` | `0` |
| `RangeNest` | `Number` | `NestControl` | `1` |
| `Low` | `Number` | `ScrewControl` | `0` |
| `High` | `Number` | `ScrewControl` | `1` |

## Outputs

| ID | DataType |
|---|---|
| `Value` | `Number` |