---
title: Convert, resize and compress images on Linux
nav: Image converter
description: Convert images to JPG, PNG, WebP, AVIF or HEIC, resize, compress, rotate, remove EXIF and GPS data, or join pictures into a PDF with Pentad's Image converter.
---

To convert an image on Linux with Pentad, press **Super+T**, drop the picture on **Image converter**, pick **Convert** and a format such as **WebP**, and press **Convert**. The new file appears next to the original with the new extension. The same tool resizes, compresses, rotates and mirrors pictures, removes EXIF and GPS data, and joins pictures into one PDF. It takes up to 100 files at once and works offline.

![Image converter with a wallpaper photo loaded, Resize selected and the preview reading 3.0 MB to longest side 1280](../../assets/docs/tools/image-resize.png)

## What you need

```sh
sudo pacman -S imagemagick
```

ImageMagick reads PNG, JPEG, WebP, AVIF, HEIC, GIF, BMP, TIFF, SVG and JPEG XL. AVIF and HEIC go through `libheif`; if those formats fail, install it with `sudo pacman -S libheif`.

## Open Image converter

- Press **Super+T** and click **Image converter** (section *Convert*), or type `webp`, `resize` or `exif` in the search field.
- Or drag pictures from the file manager or a browser onto the left part of the bar. The quick actions **To JPG**, **To WebP**, **Resize to 1920**, **Compress**, **Remove metadata** and **Images to PDF** appear while you hold them.

The preview in the middle shows the first picture and what the action will make of it: `JPG › WebP`, `6016 × 3384 › 1280 × 720`, or the picture turned or mirrored the way it will be saved.

## Convert images to WebP, AVIF, JPG, PNG or HEIC

1. Add the pictures.
2. Choose **Convert** and a **Format**: *JPG*, *PNG*, *WebP*, *AVIF* or *HEIC*.
3. Press **Convert** (or **Convert 12 files**).

The file keeps its name and gets the new extension: `holiday.heic` becomes `holiday.jpg`.

| Format | Pick it for | Quality Pentad uses |
| --- | --- | --- |
| JPG | photos for anyone, any app | 90 |
| PNG | screenshots, logos, anything with sharp edges or transparency | lossless |
| WebP | pictures for a website or chat, smaller than JPG at the same look | 85 |
| AVIF | the smallest files for the web | 60 |
| HEIC | photos for Apple devices | 70 |

A few details that save surprises:

- **Phone photos keep their orientation.** Pentad applies the EXIF rotation before it converts, so a portrait photo stays upright everywhere.
- **Transparency in JPG.** JPG has no transparency, so transparent areas become white.
- **Animated GIFs** stay animated when you convert them to WebP. For any other format Pentad takes the first frame.

**Example: HEIC photos from an iPhone.** Copy the photos to your computer, select them all in the file manager, drag them onto the bar and release on **To JPG**. Every `IMG_1234.HEIC` gets an `IMG_1234.jpg` beside it.

## Resize images

Choose **Resize** and pick the **Longest side**: *3840*, *2560*, *1920*, *1280*, *640* or *Half*. The other side follows, so the proportions never change. A 4000 × 3000 photo at *1920* becomes 1920 × 1440; a 1080 × 1920 portrait becomes 1080 × 1920 unchanged, because Pentad never enlarges a picture that is already smaller than the size you chose. *Half* always halves both sides.

The result is `name-1920.jpg` (or `name-half.png`), in the original format.

## Compress images

Choose **Compress** and a **Quality**: *Small* (60), *Balanced* (75) or *High* (85). JPEG, WebP, AVIF and HEIC are re-encoded at that quality. PNG stays lossless and is packed with the strongest settings, so it looks exactly the same.

Compression also strips metadata. When the compressed copy would not be smaller, Pentad skips the file instead of saving a bigger one, and the panel says how much it saved in total. Results are `name-compressed.jpg`.

**Example.** Twenty phone photos for a website: add them, **Resize** to *1920*, then send the results to **Compress** at *Balanced* with **Use in another tool**. Or do it in one step with **Convert** to *WebP*, which is usually smaller still.

## Remove EXIF and GPS data from photos

Choose **Remove metadata** and press it. Pentad writes `name-clean.jpg` without EXIF, GPS location, camera model, dates and other tags, turned the right way up. Do this before you post a photo taken at home: the GPS tag in a phone photo can show where you live.

## Rotate or mirror images

Choose **Rotate** and pick **Turn**: *Right* (90° clockwise), *Left*, *180°*, *Mirror* (left to right) or *Flip* (top to bottom). The preview turns with your choice. Results are `name-rotated.jpg`.

## Combine images into one PDF

Add the pictures in page order and choose **To PDF**, then press **Make PDF**. Every picture becomes one page of `first-picture-name.pdf`. This is how you turn photos of a signed document or a set of receipts into one file you can email.

## Troubleshooting

- **"compression supports JPEG, PNG, WebP, AVIF and HEIC".** Convert GIF, BMP or TIFF to one of those first.
- **AVIF or HEIC fails.** Install `libheif`.
- **The panel says the file was skipped.** It was already as small as that quality allows.

## Related

- [How the Tools panel works](/docs/tools/)
- [Image text](/docs/text-recognition/): read the text or a QR code in a picture.
- [PDF tools](/docs/pdf-tools/): compress the PDF you just made.
