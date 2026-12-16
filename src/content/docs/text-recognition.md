---
title: Copy text from images and screenshots on Linux (OCR)
nav: Text recognition (OCR)
description: Recognize text in photos, screenshots and scans with Tesseract OCR, in many languages, and read QR codes and barcodes from pictures with Pentad.
---

To copy text from an image on Linux with Pentad, press **Super+T**, drop the picture on **Image text**, pick the language and press **Recognize**. The text appears in the panel, ready to copy, translate or clean up. For text that is on your screen right now there is an even shorter way: open [Capture](/docs/capture/), switch to **Text** and draw around it. Both run Tesseract on your computer, so nothing is uploaded.

![Image text with a photographed page loaded and the recognized text shown below it with Copy and Use in another tool](../../assets/docs/tools/image-text.png)

## What you need

```sh
sudo pacman -S tesseract tesseract-data-eng
```

Add a data package for every language you read: `tesseract-data-deu` for German, `tesseract-data-fra` for French, `tesseract-data-ukr` for Ukrainian, `tesseract-data-chi_sim` for simplified Chinese, and so on. Reading QR codes and barcodes needs `zbar`.

## Copy text from a picture

1. Press **Super+T** and open **Image text** (section *Text*), or type `ocr`. Or drag pictures onto the left part of the bar and release on **Copy text**.
2. Add up to 20 pictures: PNG, JPEG, WebP, AVIF, HEIC, GIF, BMP or TIFF.
3. Choose **Recognize text** and pick the **Language**. The list shows only the languages whose data you installed.
4. Press **Recognize**.

The text of all pictures appears in the panel, separated by blank lines, with the number of words found. Then:

- **Copy** puts it on the clipboard;
- **Use in another tool** sends it to [Translate](/docs/translate/), [Text cleaner](/docs/text-cleaner/) or [Text case](/docs/text-case/).

**Example: a scanned contract.** If a PDF turns out to be a scan with no text, run [PDF tools](/docs/pdf-tools/) → **To images** at 300 dpi, then drop the page pictures here.

## Copy text from anything on the screen

Text in a video, an image in a browser, an error dialog you cannot select, a slide in a call:

1. Press the bar's **Capture** button (or the Capture key from [Shortcuts](/docs/shortcuts/)).
2. In the strip at the bottom pick **Text**.
3. Draw around the text.

A scanner beam sweeps the area, it flashes green, and the text is on your clipboard. Or pick **Screenshot**, draw the area and choose **Text** in the action bar: every recognized line lights up on the frozen picture, and you select words with the mouse just like in a document. Drag to select, double-click for a line, Ctrl+A for everything.

The languages for screen capture are set in **Settings → Bar → Tools → Recognize text**. Join Tesseract codes with `+` to read two languages at once, for example `eng+deu`.

## Read a QR code or barcode from a picture

Choose **Read QR code** in Image text and press **Read**. Every code found is listed, one per line: a link, a Wi-Fi password, a ticket number. Up to 20 pictures at once. On screen, use Capture's action bar → **Scan QR code** on an area instead.

## Get better results

- **Bigger is better.** Tesseract needs letters of about 20 pixels or more. Zoom into a small screenshot before you capture it.
- **Pick the right language.** English data reads Latin letters only roughly with accents, and not Cyrillic or Chinese at all.
- **Straight and sharp.** A photo of a page taken at an angle or in dim light loses words. Crop and rotate it with [Image converter](/docs/image-converter/) first.
- **Handwriting** is mostly out of reach for Tesseract.

## Troubleshooting

- **"No text recognized".** The picture has no clear text, or its language is missing. Install its `tesseract-data-*` package.
- **"OCR language … is not installed".** Install the data package for that code.
- **"No QR code or barcode found".** The code is too small, cut off or blurred. Capture it bigger.

## Related

- [Capture](/docs/capture/): text, screenshots, recordings and colors from one button.
- [Translate](/docs/translate/): translate what you recognized.
- [Spotlight](/docs/spotlight/): type `shot` and a word to find a saved screenshot by its text.
