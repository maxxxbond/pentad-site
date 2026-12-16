---
title: Convert HEX, RGB, HSL and OKLCH colors and pick colors on Linux
nav: Color converter
description: Convert any color between HEX, RGB, HSL and OKLCH, with alpha, and pick a color from anywhere on the screen with Pentad's Color converter and Capture.
---

To convert a color on Linux with Pentad, press **Super+T**, open **Color converter**, type or paste the color, and pick the notation you need: **Hex**, **RGB**, **HSL** or **OKLCH**. A swatch shows the color, and **Pick from screen** takes a color from any pixel. Everything runs inside the shell.

![Color converter with #2bb673 typed in, the green swatch, and the OKLCH value selected](../../assets/docs/tools/color-converter.png)

## Convert a color

1. Press **Super+T** and open **Color converter** (section *Convert*), or type `hex` or `rgb`.
2. Type or paste a color in any of these forms:
   - `#2bb673`, `2bb673`, `#2b7` or with alpha `#2bb67380`;
   - `rgb(43, 182, 115)` or `rgba(43, 182, 115, 0.5)`;
   - `hsl(151 62% 44%)` or `hsla(…)`;
   - `oklch(70% 0.15 156)`.
3. Pick the **Notation** to convert to. The swatch shows the color and the line above it says what it was converted from and to.
4. **Copy** the result.

One color in every notation:

| Notation | `#2bb673` |
| --- | --- |
| Hex | `#2bb673` |
| RGB | `rgb(43, 182, 115)` |
| HSL | `hsl(151.1, 61.8%, 44.1%)` |
| OKLCH | `oklch(68.8% 0.152 156.66)` |

A color with transparency keeps it in every notation: `#2bb67380` becomes `rgba(43, 182, 115, 0.502)`.

Named CSS colors such as `tomato` are not understood; use one of the forms above.

## Why OKLCH

OKLCH describes a color by how light it looks, how colorful it is and its hue, in a way that matches what eyes see. Two OKLCH colors with the same lightness look equally light, which is not true for HSL. That makes it the easiest notation for building palettes and hover states in modern CSS, where `oklch()` works in every current browser. Pentad itself builds its theme colors in this space.

## Pick a color from the screen

- **In the tool:** press **Pick from screen**, click any pixel. The color lands in the field, converted to the notation you picked. Needs `hyprpicker` (`sudo pacman -S hyprpicker`).
- **From the bar:** press the **Capture** button and pick **Color** in the strip at the bottom; the color goes straight to the clipboard. Choose its format in **Settings → Bar → Tools → Color picker**.

**Example.** You like a button color in a web app: Capture → **Color**, click the button, paste `#…` into your CSS. Need it in OKLCH? Paste it into Color converter.

## Faster: with a key

The **Convert colour** [instant text action](/docs/instant-text-actions/) turns a selected hex code into RGB, and any other notation into hex.

## Related

- [Capture](/docs/capture/)
- [How the Tools panel works](/docs/tools/)
