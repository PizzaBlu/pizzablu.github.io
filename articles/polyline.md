---
layout: documentation
title: Polygon Node
hero-description: Cheat Sheet for Polylines, the Polygon Node and the Path Modifier
description: Tips & Tricks for the Polygon Node and Path Modifier in DaVinci Resolve Fusion
hero-tall: true
---

<style>
    code {
        background-color: #aaa;
        border-bottom: 0.25em solid #666;
        color: #333;
        padding: 0.15em 0.6em;
        margin: 0.2em;
        font-family: inherit;
        font-weight: 500;
        opacity: 0.9;
        line-height: 2.2em;
    }

    table {
        --col-1: 120px;
        --col-2: 180px;
    }

    td:nth-child(2) {
        opacity: 1;
    }

    td:nth-child(1) {
        text-align: right;
    }
</style>

> The Polygon Node, Path Modifier and anything else that uses a shape in Fusion is based on the same Polyline editor. These tips will apply to all Polyline based nodes. Furthermore, Polylines are accessable via the 'Publish' and 'Connect to' system allowing you to transfer a Polyline from one tool to another.

### Modes

| Name      | Keys     | Description | Notes |
|-----------|----------|-------------|-------|
| Create    | `Shift` + `C` | Create new points at the end of an unfinished polygon | Default when creating a new polygon |
| Edit      | `Shift` + `I` | Edit and insert points on a closed polygon | Default after closing a polygon |
| Draw      | `Shift` + `D` | Draw to add points | Can be used to record a path animation if used during playback |
| Lock      | `Shift` + `N` | Locks the polygon from further edits | Switch to one of the other modes to continue editing |

### Actions

| Name           | Keys           | Description | Notes |
|----------------|----------------|-------------|-------|
| Double Poly    |                | Add a second outer ring of points to the polygon | Used for soft edges |
| Point Editor   | `E`            | Opens a popup to edit the position of the currently selected point | |
| Bounding Box   | `Shift` + `B`  | Open an editable bounding box around the selected points | |
| Publish Points | `Shift` + `P`  | Publish selected points to the inspector controls | |

#### Smoothing

| Name      | Keys     | Description | Notes |
|-----------|----------|-------------|-------|
| Smooth    | `Shift` + `S` | Smooth selected points | |
| Sharp     | `Shift` + `L` | Sharp edges for select points | |

#### Handles

| Name           | Keys     | Description | Notes |
|----------------|----------|-------------|-------|
| Toggle Points  | `Shift` + `K` | Hides/shows curve point | Edit smoothing handles only |
| Toggle Handles | `Shift` + `H` | Hides/shows smoothing handles | Edit point positions only |

### Modifiers

| Name           | Keys         | Description | Notes |
|----------------|--------------|-------------|-------|
| Area Drag      | `Alt`        | Hold `Alt` while dragging near polygon points to drag them | If no point is selected, the nearest one will be dragged |
| Split Handles  | `Ctrl`       | Hold `Ctrl` while dragging a smoothing handle to split the left and right handles | |
| Lock Handles   | `Shift`      | Hold `Shift` while dragging a smoothing handle to hold lock the angle and only adjust the length | |
| X/Y Drag       | `Shift`      | Hold `Shift` while dragging a curve point to lock movement to the X/Y axis | |
| Scale          | `S`          | Hold `S` while dragging to scale selected points | Scales relative to click position |
| X Scale        | `X`          | Hold `X` while dragging to scale selected points along the x-axis only | Scales relative to click position |
| Y Scale        | `Y`          | Hold `Y` while dragging to scale selected points along the y-axis only | Scales relative to click position |
| Center Scale   | `O`          | Hold `O` while dragging to scale selected points from the center of the shape | |
| Rotate         | `T`          | Hold `T` while dragging to rotate selected points about the click position | |
