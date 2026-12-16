---
title: Make a QR code on Linux
nav: QR code
description: Turn a link, text or Wi-Fi password into a QR code, save it as a sharp SVG or copy it, with Pentad's QR code tool. Read QR codes from the screen too.
---

To make a QR code on Linux with Pentad, press **Super+T**, open **QR code** and type or paste a link. The code appears as you type. **Save SVG** writes a vector file that stays sharp at any size, and **Copy SVG** puts it on the clipboard. The tool uses `qrencode` and works offline.

![The QR code tool with a link typed in and its QR code shown, with the size readout and Save SVG and Copy SVG buttons](../../assets/docs/tools/qr-code.png)

## What you need

```sh
sudo pacman -S qrencode
```

## Make a QR code from a link or text

1. Press **Super+T** and open **QR code** (section *Create*), or type `qr`.
2. Type or paste into **Text or a link**. A link copied in the browser and dropped on the panel works too.
3. The code appears below with its size in modules, for example *QR · 29 × 29*. Longer text makes a denser code.
4. Press **Save SVG** to choose where to save it, **Copy SVG** to paste it into a design tool or a document, or **Use in another tool** to hand it on.

The limit is 4 KiB of text. Shorter is better anyway: a short link scans faster from a poster across a room than a long one.

## Share your Wi-Fi with a QR code

Phones join a network when they scan a code in this format:

```text
WIFI:T:WPA;S:MyNetwork;P:my-password;;
```

Replace `MyNetwork` and `my-password` with yours, keep the semicolons, and paste it into the QR code tool. Save the SVG, print it and stick it on the fridge: guests point the camera at it and they are online. For an open network use `T:nopass` and leave out `P:`.

## More ideas

- **A link to a document on a slide or poster.** Save as SVG and put it into the slide; it stays sharp on a projector.
- **Contact card.** Paste a vCard (`BEGIN:VCARD` … `END:VCARD`) and phones offer to save the contact.
- **Move text to your phone.** Paste a long command or a note and scan it with the phone camera.

## Read a QR code from the screen

A code on a web page, in a video or in a chat: open [Capture](/docs/capture/), draw around the code and choose **Scan QR code** in the action bar. The content is copied. For a picture file, use [Image text](/docs/text-recognition/) → **Read QR code**. Both need `zbar`.

## Related

- [How the Tools panel works](/docs/tools/)
- [Text recognition](/docs/text-recognition/)
