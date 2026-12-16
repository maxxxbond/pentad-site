---
title: Take a screenshot of an area on Hyprland
nav: Capture
description: Use Pentad's Capture to screenshot an area, window or display on Hyprland, copy text from it, translate it, scan a QR code, pin it on top, pick a color or record it.
---

To take a screenshot of an area on Hyprland with Pentad, press **Super+Shift+S**, drag around what you want and press **Enter**: the picture is copied, and the editor lets you mark it up first. For everything else there is one **Capture** button on the bar. You choose an area first and decide afterwards what it becomes: a screenshot, a recording, copied text, a translation, a scanned QR code, a pinned picture or a color.

![The Capture overlay over a code window with the mode strip at the bottom and the scanner reading the text in the chosen area](../../assets/docs/capture.png)

## What you need

```sh
sudo pacman -S grim wl-clipboard python-cairo
```

Optional: `python-numpy` for the smart area suggestions, `tesseract` for text, `zbar` for QR codes, `hyprpicker` for colors, `wf-recorder` for recording.

## Screenshot keys

| Keys | What you get |
| --- | --- |
| **Super+Shift+S** | choose an area, then the editor to annotate, copy or save |
| **Super+Ctrl+S** | choose an area, copied at once without the editor |
| **Print** | the whole current display |
| **Alt+Print** | the active window |

Change any of them in **Settings → Shortcuts**, where every Capture mode (record area, copy text, translate, scan QR code, pick color…) can get its own key too.

## Choose an area

When Capture opens, the screen freezes under a light veil, so menus and tooltips stay exactly as they were.

- **Drag** for any rectangle. A readout shows its size in pixels.
- **Hover** and Pentad highlights the smallest thing under the pointer: a picture, a block of text, a panel, then the window, then the whole screen. **Scroll** to step up and down that chain and **click** to take it. Clicking a window takes exactly that window.
- After you choose, eight handles resize the area.

Everything happens on the display you start on. With several monitors, each one gets the overlay and the first area you draw picks the monitor.

## Decide what the area becomes

Before you draw, the strip at the bottom picks what letting go does:

- **Screenshot** shows an action bar next to the area (below);
- **Record** starts recording the area after a 3-2-1;
- **Text** recognizes the text and copies it at once;
- **Color** turns the pointer into a color picker.

The choice stays for the next capture. In **Screenshot** mode the action bar offers:

| Action | Does |
| --- | --- |
| **Copy** | copies the picture and closes (also **Enter**) |
| **Save** | saves a PNG to Pictures/Pentad |
| **Add to Stash** | saves it and parks it in the [Stash](/docs/stash/) |
| **Annotate** | turns the overlay into the [screenshot editor](/docs/screenshot-editor/) on the same frame |
| **Text** | lights up every recognized line, so you select words with the mouse |
| **Translate** | reads the text and translates it |
| **Search by image** | sends the area to Google Lens, TinEye, Bing or another engine you choose |
| **Scan QR code** | reads a QR code or barcode and copies what it holds |
| **Pin** | keeps the area above all windows |
| **Record area** | records this area |

While a tool reads the area, a scanner beam sweeps over it, and it flashes green with the result or red if nothing was found.

## Copy text from the screen

Pick **Text** in the strip and drag around the text, or take a screenshot and choose **Text** to select the words yourself: drag to select, double-click a line, Ctrl+A for all, then copy. The recognition languages are in **Settings → Bar → Tools → Recognize text** (`eng+deu` reads English and German). More on [Text recognition](/docs/text-recognition/).

## Pin a screenshot on top of all windows

Choose **Pin** and the area stays where it was, floating above every window. Use it to keep a reference picture, a part of a spec or a code snippet in sight while you work in another app.

- Drag it to move it, scroll to zoom, double-click to reset the zoom.
- Hover it for zoom, copy and close buttons. Middle-click closes it.
- Click it to use the keys: **Ctrl+C** copies, **+** and **-** zoom, **0** returns to the original size, the arrows move it by 8 px (64 px with Shift), **Escape** closes it.
- **Super+Shift+Escape** closes the newest pin from anywhere.

Up to 12 pins at once; they are gone after the shell restarts.

## Find an old screenshot by its text

Every saved screenshot is read in the background and remembered with its text. Find one two ways:

- In Capture, press **Captures** in the action bar and type a word that was in the picture. Click a result to copy it again.
- In [Spotlight](/docs/spotlight/), type `shot` and a word: `shot invoice` finds the screenshot of an invoice. Enter opens it.

Only the paths and the recognized text are stored, on your computer.

## Related

- [Screenshot editor](/docs/screenshot-editor/): arrows, blur, numbered steps, crop.
- [Record the screen](/docs/screen-recording/): area or full screen, with sound.
- [Color converter](/docs/color-converter/)
