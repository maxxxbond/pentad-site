---
title: Configuration
description: Where Pentad keeps its settings, what each file holds, and how to change things from Settings or by hand.
---

![The Sound page of Settings: a large volume card above the microphone and output cards](../../assets/docs/settings.png)

Almost everything is changed in **Settings** (Super+, or the gear in the control center), and every change applies at once. You never need to edit a file. When you want to, the files are plain JSON and Pentad picks up a change while it runs.

## Where things are

| Path | What is there |
| --- | --- |
| `~/.config/pentad/` | Settings, one JSON document per area (below). Follows `$XDG_CONFIG_HOME`. |
| `~/.config/pentad/plugins/` | Your own widgets, one folder each. See [Widgets](/docs/widgets/). |
| `~/.config/pentad/catalogs/` | Your own translations. See [Languages](/docs/languages/). |
| `~/.local/state/pentad/` | History: notifications, the shelf, activity, Spotlight pins. |
| `~/.config/hypr/pentad.lua` | The fragment `pentad setup` writes (or `pentad.conf`). Your own config only loads it. |

## The documents

| File | Holds |
| --- | --- |
| `theme.json` | Mode (dark, light, automatic), accent and palette |
| `wallpaper.json` | Wallpaper, folder, fit, per-monitor choices, rotation |
| `layout.json` | Which widgets sit in which section, bar tools, control center tiles |
| `interface.json` | Interface options, including games |
| `hotkeys.json` | Your shortcuts. See [Shortcuts](/docs/shortcuts/) |
| `displays.json`, `input.json` | Display layouts and keyboard, mouse and touchpad settings |
| `calendars.json` | Calendar subscriptions. Passwords live in the keyring, not here |
| `spotlight.json`, `screenshots.json`, `session.json` | Spotlight, capture and session options |
| `models.json` | AI model providers for the tools that use them. Keys go in the keyring or an environment variable |

> **Secrets never go in a file.** Pentad refuses a value that looks like a password, token or key in its documents. Put it in the keyring, and refer to it from Settings.

## Pentad and your Hyprland config

Pentad does not edit your Hyprland files while it runs. Shortcuts, window behavior, displays and input are applied live through `hyprctl`, and applied again after every config reload. The only file it writes is the fragment from `pentad setup`, and only after you confirm. `pentad setup --undo` takes it back.

## When something breaks

`pentad restart --safe-mode` starts without external widgets and changes no system settings. A file you are fixing by hand is never replaced with defaults: while its last read failed, Pentad writes nothing to it.
