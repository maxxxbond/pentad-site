---
title: Annotate screenshots on Linux - arrows, blur and steps
nav: Screenshot editor
description: Pentad's screenshot editor adds arrows, curved lines, boxes, text, highlights, numbered steps, blur and redaction to a screenshot, then crops, copies or saves it.
---

Pentad's screenshot editor marks up a screenshot right where you took it. Press **Super+Shift+S**, drag around an area, and a toolbar appears beside it: arrows, lines, shapes, text, highlight, numbered steps, blur, focus areas, redaction and crop. Press **Enter** to copy the result or **Ctrl+S** to save it. It is built into the shell, so there is no separate app to install.

![The screenshot editor with a box, an arrow and a redacted token on a terminal screenshot](../../assets/docs/screenshot-editor.png)

## Open the editor

- **Super+Shift+S**: choose an area, then edit.
- From [Capture](/docs/capture/): choose an area, then **Annotate** in the action bar.

The toolbar wraps around the area. Next to the active tool, a small **properties card** holds only what that tool has: color, width or text size, and for lines and arrows the caps and dashes. Select an annotation you already drew and the card edits it.

## Tools and keys

| Key | Tool | Use it for |
| --- | --- | --- |
| **V** | Select | move, resize or delete an annotation; double-click a text to edit it |
| **B** | Brush | free drawing |
| **L** | Line | straight or bent lines |
| **A** | Arrow | point at something |
| **R** | Rectangle | frame a button or a field |
| **O** | Ellipse | circle something |
| **T** | Text | a note; Enter commits, Shift+Enter adds a line |
| **H** | Highlight | a marker stroke over text |
| **X** | Redact | an opaque box over a password, token or name |
| **C** | Crop | keep only part of the picture |

The toolbar also has **numbered steps**, **blur** and **focus area** (below), the **Layers** list, undo and redo.

| Keys | Action |
| --- | --- |
| Ctrl+Z, Ctrl+Shift+Z | undo, redo |
| Delete | delete the selection |
| Enter | copy and close |
| Ctrl+C | copy and keep editing |
| Ctrl+S | save |
| Escape | cancel the current gesture; asks before discarding changes |
| Mouse wheel, middle drag | zoom around the pointer, pan |

## Curved arrows and lines

A new line or arrow stays selected with its handles: round ends, and a small dot in the middle of each piece. Drag that dot to bend the line through it; up to 16 bend points make a smooth curve around anything in the way. Double-click the path to add a point and double-click a point to remove it. Hold **Shift** to keep angles to steps of 15°. In the properties card, pick the cap at each end (none, arrowhead, dot or crossbar) and a solid or dashed line.

## Make a step-by-step guide from one screenshot

1. Pick **numbered steps** and click on each place in order. Every click adds a filled circle with the next number; the text size sets how big it is.
2. Add short **Text** notes next to the numbers.
3. **Blur** or **Redact** anything private.
4. Use a **focus area** to dim everything except what matters.
5. **Crop** to the part you need and press **Enter**.

## Hide private information

- **Redact** (X) draws an opaque box. Nothing of what is under it is in the exported picture.
- **Blur** pixelates a rectangle of the screenshot itself; the stroke size sets the square size, from 6 to 64 pixels.

For passwords, tokens and keys use **Redact**: a solid box leaves nothing to reconstruct.

## Layers

The **Layers** button lists every annotation, topmost first. Click a row to select it, drag rows to change the stacking order, double-click to rename. The eye hides a layer (it is not exported) and the lock keeps it from being moved by accident. All of this can be undone.

## Crop without losing work

Crop lets you move the crop frame and drag its corners. Annotations outside the crop are kept: widen the crop again and they come back. Only what is inside the crop is exported, at the full resolution of your screen, whatever the zoom.

## Where screenshots are saved

**Ctrl+S** saves a PNG to **Pictures/Pentad**. Change the folder, the keys and whether a copy is also saved automatically in **Settings → Screenshots**. Saved screenshots are read for text in the background, so you can find them later by a word in them (type `shot` and the word in [Spotlight](/docs/spotlight/)).

## Related

- [Capture](/docs/capture/)
- [Stash](/docs/stash/): park screenshots you will need later.
