---
title: Shortcuts
description: Pentad's default key bindings and how to give any feature, capture mode or tool its own key without editing your Hyprland config.
---

## Defaults

These come with `defaults/hyprland-quickshell.lua`, loaded by `pentad setup` or by the `dofile(…)` line from [First steps](/docs/first-steps/). A default takes its key only when your config leaves it free.

| Keys | Action |
| --- | --- |
| Super (tap) or Super+Space | Spotlight |
| Super+Tab | Board |
| Alt+Tab, Alt+Shift+Tab | Next or previous window |
| Alt+\`, Alt+Shift+\` | Next or previous window of the same app |
| Super+V | Clipboard history |
| Super+. | Emoji |
| Super+/ | Shortcut cheatsheet |
| Super+T | Tools panel |
| Super+B | Stash |
| Super+A | Control center |
| Super+, | Settings |
| Super+L | Lock |
| Super+Shift+S | Screenshot of a region, to edit |
| Super+Ctrl+S | Screenshot of a region, straight to the clipboard |
| Print, Alt+Print | Screenshot of the display or the window |
| Super+Alt+T | Translate the selected text |

Game keys (instant replay, game hub) are on [Games](/docs/games/).

## Set your own

Open **Settings → Shortcuts**. It lists everything you can start from the keyboard: Spotlight, the Board, every capture mode, every tool, text actions, Lock. Click a row and press a key.

- **No config to edit.** Pentad applies your keys while it runs and applies them again after every Hyprland reload. Your files stay as they are.
- **Taken keys are named.** If your Hyprland config already binds a key, the row says which bind has it. Record it anyway and Pentad takes it over while it runs; clear it and the old bind comes back after the next reload.
- **No doubles.** Two Pentad actions never share a key: recording a key another action has moves it.
- The window switcher keys are fixed, because the switcher closes when Alt is released.

Your choices are saved in `~/.config/pentad/hotkeys.json`. An empty string turns an action off; a missing entry means the default.

## Cheatsheet

**Super+/** shows your Hyprland key bindings as keycaps, grouped by the `Group: text` descriptions in your config, with a search over keys and actions.
