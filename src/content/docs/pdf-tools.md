---
title: Compress, merge and split PDFs on Linux
nav: PDF tools
description: Compress, merge, split, rotate, extract or delete PDF pages, turn a PDF into images or text, and add or remove a password with Pentad's PDF tools.
---

To compress a PDF on Linux with Pentad, press **Super+T**, drop the file on **PDF tools**, pick **Compress** and a quality, and press **Compress**. The smaller copy appears next to the original as `name-compressed.pdf`. The same tool merges, splits, rotates, extracts and deletes pages, renders pages as images, pulls out the text and adds or removes a password. Everything runs on your computer; no file is uploaded anywhere.

![PDF tools with quarterly-report.pdf loaded, the Compress action selected and the Balanced quality chosen](../../assets/docs/tools/pdf-compress.png)

## What you need

PDF tools call three standard programs. On Arch:

```sh
sudo pacman -S qpdf ghostscript poppler
```

`qpdf` edits pages and passwords, Ghostscript compresses, and Poppler renders pages and reads text. `pentad doctor` tells you if one is missing.

## Open PDF tools

1. Press **Super+T** (or click the left half of the bar).
2. Click **PDF tools** under *Documents*, or type `pdf` in the search field.
3. Drop PDFs on the panel, or click **Add** and choose them.

Faster: drag PDFs from your file manager onto the left part of the bar. Quick actions appear while you hold them: **Merge PDFs** (two or more files), **Compress PDF**, **Pick pages**, **PDF to images**, **PDF to text** and **Protect PDF**. Release over one and it starts.

## Compress a PDF

1. Add one or more PDFs.
2. Choose **Compress**.
3. Choose a **Quality**:
   - **Small**: 72 dpi pictures. Good for email and chat, where the file only has to be read on a screen.
   - **Balanced** (default): 150 dpi. Good for most documents.
   - **High**: 300 dpi. For a file that will be printed.
4. Press **Compress** (or **Compress 5 files**).

The result is `name-compressed.pdf`. When the compressed copy would come out the same size or bigger, which happens with PDFs that are already optimized or have no pictures, Pentad throws it away and tells you the file was skipped, so you never end up with a "compressed" file that is larger.

**Example.** A 24 MB scanned contract with photos of every page usually drops a lot at *Small*, because the page pictures are the whole file. A 300 KB PDF exported from a text editor usually stays as it is: there is nothing to squeeze.

## Merge PDFs into one

1. Add two or more PDFs **in the order you want them**. The first file in the list becomes the first pages.
2. Choose **Merge** and press **Merge**.

The result is named after the first file: `first-merged.pdf`. A file in the wrong place? Remove it with its cross and add it again at the end.

## Extract or reorder pages

**Extract pages** makes a new PDF from the pages you name, in the order you name them.

1. Add one PDF and choose **Extract pages**.
2. Type the pages in **Pages** and press **Extract**.

| You type | You get |
| --- | --- |
| `1-3, 5` | pages 1, 2, 3 and 5 |
| `8-` | page 8 to the end |
| `-2` | pages 1 and 2 |
| `end` (or `last`, `z`) | the last page |
| `3, 1, 2` | pages 3, 1, 2 in that order |
| `10-1` | all ten pages backwards |

The last two rows are how you **reorder** pages: list them in the new order. A page that is named twice is taken once. The result is `name-pages.pdf`.

## Delete pages from a PDF

Choose **Delete pages**, type the pages to remove (same syntax as above) and press **Delete pages**. The rest stays in order in `name-edited.pdf`.

## Split a PDF

Choose **Split** and pick **Every**: *Page*, *2 pages*, *5 pages* or *10 pages*. Pentad makes a folder `name-split` with the parts, numbered in order. Split a 40-page handout by *10 pages* and you get four PDFs of ten pages each.

## Rotate pages

Choose **Rotate**, pick **Turn**: *Right*, *Upside down* or *Left*. Leave **Pages** empty to turn every page, or name pages (`2, 4-6`) to turn only those, for example the landscape tables in a portrait report. The result is `name-rotated.pdf`. Rotation works on many PDFs at once.

## Turn a PDF into images

Choose **To images**, then:

- **Format**: *PNG* (sharp text, bigger files) or *JPEG* (photos, smaller files);
- **Resolution**: *72 dpi* for a quick look, *150 dpi* for the screen, *300 dpi* for print or for cutting out a figure.

Pentad makes a folder `name-images` with one picture per page.

## Copy the text out of a PDF

Choose **To text** and press **Extract text**. The text appears in the panel with a word count, ready to **Copy** or to send to another tool with **Use in another tool** (Translate, Text cleaner). A `name.txt` file is saved next to the PDF too. The layout of columns and tables is kept as well as plain text allows.

If the panel says *No text layer found; the PDF may be scanned*, the PDF is a set of pictures. Use **To images** and then [Image text](/docs/text-recognition/) to recognize the words.

## Protect a PDF with a password

Choose **Protect**, type a **New password** and press **Protect**. Pentad encrypts the file with 256-bit AES into `name-protected.pdf`; the original stays as it was. Anyone who opens the new file has to type the password.

## Remove a PDF password

Choose **Unlock**, type the current **Password** and press **Unlock**. You get `name-unlocked.pdf`, which opens without asking. This only works when you know the password; Pentad does not guess or break passwords. Other actions refuse a protected PDF and tell you to unlock it first.

Passwords are never saved in the tool's history.

## Troubleshooting

- **"is password-protected; unlock it first".** Run **Unlock** first, then the action you wanted on the unlocked copy.
- **"Page 12 is outside 1–10".** The PDF has fewer pages than you typed. Use `end` instead of a number for the last page.
- **Compress skipped the file.** It was already as small as Ghostscript can make it at that quality. Try *Small*, or leave it.
- **Nothing happens on drop.** Make sure the file really is a PDF. A file named `.pdf` that is something else is refused.

## Related

- [How the Tools panel works](/docs/tools/): jobs, Activity, where results go.
- [Image converter](/docs/image-converter/): turn photos into one PDF with **To PDF**.
- [Image text](/docs/text-recognition/): read the words in a scanned page.
