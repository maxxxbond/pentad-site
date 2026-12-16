---
title: Clipboard history and emoji picker on Hyprland
nav: Clipboard and emoji
description: Set up clipboard history on Hyprland with cliphist and browse, search, paste and delete entries with Super+V in Pentad, and pick emoji in 28 languages with Super+.
---

Pentad, a Hyprland shell, has a clipboard history and an emoji picker built into [Spotlight](/docs/spotlight/). **Super+V** opens the history: text and pictures you copied, searchable, with a preview. **Super+.** opens the emoji picker, which searches about 4,000 emoji offline in 28 languages.

## Set up clipboard history

The history is kept by `cliphist`. Install it with `wl-clipboard`:

```sh
sudo pacman -S cliphist wl-clipboard
```

Then make Hyprland start the watcher that records every copy. In `hyprland.lua`:

```lua
hl.on("hyprland.start", function () hl.exec_cmd("wl-paste --watch cliphist store") end)
```

Or in `hyprland.conf`:

```ini
exec-once = wl-paste --watch cliphist store
```

Log out and back in (or run the command once by hand). From then on, everything you copy is kept.

## Use the clipboard history

1. Press **Super+V**.
2. Scroll the list or type to search: `cb token` in Spotlight does the same from the normal search.
3. The preview on the right shows the whole text or the picture.
4. **Enter** copies the entry back to the clipboard; **Shift+Enter** offers the other choice (paste instead of copy, or the other way round).
5. **Ctrl+Delete** removes the entry from the history, for example a password you copied by mistake.

**Example.** You copied a link an hour ago and a dozen things since. Super+V, type `github`, Enter, paste.

## Pick an emoji

1. Press **Super+.** (or type `:` in Spotlight).
2. Type a name, a keyword or a shortcode in any of 28 languages: `:fire`, `:feuer`, `:heart eyes`, `:woman technologist`, `:flag_ua`.
3. **Enter** copies the emoji. Paste it anywhere.

The search ignores case and accents, forgives a small typo in longer words, and needs every word you type to match. Everything runs offline. Install `noto-fonts-emoji` so every emoji shows; `noto-fonts-emoji-3d` gives them the 3D look.

## Park things longer: the Stash

The clipboard history keeps what you copied, newest first. For files, pictures and notes you want to keep at hand for days, use the [Stash](/docs/stash/).

## Related

- [Spotlight](/docs/spotlight/)
- [Stash](/docs/stash/)
