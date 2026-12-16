---
title: Stash - a shelf for files, links and notes on Linux
nav: Stash
description: Park files, links, web images, notes and clipboard content in Pentad's Stash, find them by day or type, and drag them out into any app when you need them.
---

The **Stash** is a shelf in Pentad, a Hyprland shell, for things you will need again soon: files, links, pictures from the web, notes and whatever is on the clipboard. Drop something on the left of the bar or paste it with **Ctrl+V**, and it waits there, sorted by day, until you drag it out into a chat, an email, a browser upload or a folder. Open it with **Super+B**.

![The Stash list, newest first: a video, a PDF, a photo, a note, a link and files, each with its time](../../assets/docs/tools/stash.png)

## Open the Stash

- **Super+B** opens the whole Stash over your windows.
- The left menu (**Super+T**) has a Stash card on top with your latest things.
- The island's panel in the middle of the bar shows recent photos and rows, with **All of Stash** to open everything.

The header button turns the overlay into a normal window and back, if you want the Stash to sit beside your work.

## Put things in

- **Drag** files from the file manager, a picture or a link from the browser, or selected text onto the left part of the bar, and release on the Stash card.
- **Paste**: open the Stash and press **Ctrl+V**. Text, a link, copied files or a copied image go in.
- **From a tool**: hover a finished job in the Tools panel's Activity list and choose **Keep in Stash**.
- **From Capture**: choose **Add to Stash** in the action bar, and the screenshot is saved and parked.
- **Write a note** in the Stash's field.

A file stays where it is on disk; the Stash keeps a reference to it. A picture dropped from a browser is saved as a real file in Pentad's own folder, so it shows the photo and drags out like any file. Removing that entry deletes Pentad's copy and nothing else.

## Find things

Entries are grouped by day (*Today*, *Yesterday*, then dates). Type to search, filter by kind, or press **/** to jump to the search field. Pin what you want to keep at the top with **P**. The Stash keeps up to 300 entries plus 50 pinned ones; the oldest unpinned ones make room for new ones.

## Take things out

- **Drag** a row or a photo into any app: a browser upload field, Telegram, Discord, Thunderbird, a folder. Links drag out as links, files as files.
- **Enter** opens the entry, **Ctrl+C** copies it, **Delete** removes it from the Stash.

**Example.** Collecting material for an email: drop three PDFs, a screenshot and a product link into the Stash over the day. In the evening, open the mail, press Super+B and drag them in one by one. Nothing had to be copied into a "temp" folder.

## Keys

| Key | Action |
| --- | --- |
| ↑ ↓ (Shift to extend) | select |
| Enter | open |
| Ctrl+C | copy |
| Ctrl+V | paste into the Stash |
| P | pin or unpin |
| Delete | remove |
| / | search |
| Esc | clear the search, then close |

## What it needs

Paste and copy need `wl-clipboard`. Thumbnails of files use `python-gobject`. Without them the Stash still works and says what is missing.

## Related

- [How the Tools panel works](/docs/tools/)
- [Clipboard history](/docs/clipboard-and-emoji/)
- [Capture](/docs/capture/)
