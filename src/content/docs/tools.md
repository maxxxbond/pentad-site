---
title: How the Tools panel works
nav: How Tools work
description: Open the Tools panel, drop a file, pick an action, and find the result. How every Pentad tool for PDF, images, video, text and data works.
---

The Tools panel is the left menu of Pentad, a Hyprland shell built on Quickshell. It holds about twenty tools for everyday file and text jobs: compress a PDF, convert a photo to WebP, cut a video, read the text in a screenshot, format JSON, translate a paragraph. They run on your computer (Translate is the only one that goes online) and every one works the same way, so once you know one you know them all.

![The Tools panel: a search field, category chips, pinned tools, the Activity list with a running job and the tools grouped by category](../../assets/docs/tools.png)

## Open the panel

- Press **Super+T**.
- Click the left half of the bar.
- Drag a file, a picture from the browser, some text or a link onto the left part of the bar and hold it there for a moment. The panel opens under the pointer and offers the tools that can take what you hold.

## Find a tool

At rest the panel shows four **pinned** tools (your favorites first, then what you used recently), the **Activity** list, and every tool grouped by section: Documents, Convert, Files, Text, Data, Create and AI.

- Type in **Find a tool or action…** to search by name, category or keyword. `webp`, `merge`, `ocr` and `base64` all find the right tool.
- The chips under the field filter by section, by Favorites or by Recent.
- Hover a tool and click the star to make it a favorite. Favorites stay in the pinned row.

## Give a tool its input

There are four ways, and they can be mixed:

1. **Drop.** Drag files from the file manager onto the panel or onto a tool. A row of quick actions appears while you hold them: *Merge PDFs*, *To WebP*, *Copy text*, *Make GIF*, *Extract here* and so on. Release over one to start it at once.
2. **Choose files.** The **Choose files** row at the bottom opens a file picker. Inside a tool, **Add** does the same.
3. **Paste or type.** Text tools have a text field. Paste with Ctrl+V or type, and the result updates as you type.
4. **Use in another tool.** Every result has a **Use in another tool** button. The text that Text recognition read from a picture can go straight to Translate; a PDF you just merged can go straight to Compress.

## Pick an action and run it

File tools show the files on top, a preview of what will happen in the middle, and the actions under it.

1. Pick an action, for example **Compress**, **Convert** or **Rotate**.
2. Pick its options. They are buttons, not menus: *Small / Balanced / High*, *JPG / PNG / WebP / AVIF / HEIC*, *Right / Left / 180°*.
3. Read the preview line. It shows only facts, such as `6016 × 3384 › 1280 × 720` for a resize, or `JPG › WebP` for a conversion. Pentad never guesses the size of a result before it exists.
4. Press the big button at the bottom. Its label says what will happen: **Compress**, **Convert 12 files**, **Merge**.

Each action remembers the choices you made the last time it finished, so a job you repeat takes one click. Pages, times, hashes and passwords are never remembered.

## Walk away while it works

A job belongs to the shell, not to the panel. Close the panel and the job goes on.

- The middle of the bar, the **island**, turns into a progress ring while a job runs. With several jobs it takes turns between the newest one and the whole queue.
- The **Activity** list at the top of the panel shows every job as **Working**, **Waiting** or **Done**, with a percent where the tool can count it (files done out of many, encoded length of a video, bytes of a checksum).
- Up to three jobs run at once. Video compression and GIFs use every core, so only one of them runs at a time; the rest wait their turn.
- A job that took 30 seconds or more ends with a desktop notification.
- Cancel a job with the cross on its row. **Cancel all** stops everything that runs.

Finished jobs stay in Activity for seven days (at most 50). A job cut off by a restart comes back as *Interrupted* with **Retry**.

## Where the results go

A result is saved **next to the original file**, with a name that says what happened: `report-compressed.pdf`, `photo-rotated.jpg`, `clip-trimmed.mp4`. Pentad never overwrites a file. If the name is taken, it adds a number: `report-compressed (2).pdf`.

When the original folder cannot be written to (a read-only USB stick, a system folder), the result goes to **Downloads/Pentad** instead.

From a finished row in Activity you can:

- click it to open the file;
- click the folder button to show it in the file manager;
- drag it straight into a browser upload, a chat or another folder;
- hover it and choose **Keep in Stash** or **Use in another tool**.

## Give a tool its own key

Every tool can have a shortcut. Open **Settings → Shortcuts**, find the tool under *Tools*, click the row and press the keys. See [Shortcuts](/docs/shortcuts/) for how keys reach Hyprland without editing your config.

## What each tool needs

Each tool calls a well-known command-line program, and a missing program turns off only that tool. Run `pentad doctor` to see what is missing and `pentad doctor --install` to install it on Arch.

| Tool | Programs (Arch packages) |
| --- | --- |
| [PDF tools](/docs/pdf-tools/) | `qpdf`, `ghostscript`, `poppler` |
| [Image converter](/docs/image-converter/) | `imagemagick` |
| [Video and audio](/docs/video-and-audio/) | `ffmpeg` |
| [Archive](/docs/archives/) | `7zip`, `zstd` |
| [Checksum](/docs/checksum/) | none |
| [Image text](/docs/text-recognition/) | `tesseract` with a language pack such as `tesseract-data-eng`, `zbar` for QR codes |
| [QR code](/docs/qr-code/) | `qrencode` |
| [Translate](/docs/translate/) | `translate-shell` |
| [YAML ↔ JSON](/docs/json-and-yaml/) | `go-yq` |
| [Color converter](/docs/color-converter/) | `hyprpicker` for picking from the screen |
| [Text case](/docs/text-case/), [Encode / decode](/docs/encode-decode/), [Text cleaner](/docs/text-cleaner/), [JSON formatter](/docs/json-and-yaml/), [Timestamp](/docs/timestamp-converter/), [Units](/docs/unit-converter/) | none, they run inside the shell |

## Related

- [Instant text actions](/docs/instant-text-actions/): clean, convert or translate selected text with a key, without opening the panel.
- [Capture](/docs/capture/): the same tools work on an area of the screen.
- [Stash](/docs/stash/): park files and results until you need them.
