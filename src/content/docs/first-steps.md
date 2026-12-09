---
title: First steps
description: Switch your Hyprland session to Pentad, load its key bindings, take the welcome tour and find Settings.
---

## 1. Switch the session to Pentad

Inside Hyprland, open a terminal (Super+Q on Hyprland's first config) and run:

```sh
pentad setup
```

It shows the exact edits first and applies them only after your yes:

- writes Pentad's own `~/.config/hypr/pentad.lua` (or `pentad.conf`) with the start line;
- adds **one line** to your config that loads it, so your own file stays yours;
- takes another shell, notification daemon or wallpaper program out of autostart: Waybar, AGS, illogical-impulse, Noctalia, DankMaterialShell, Caelestia, HyprPanel, mako, dunst, hyprpaper, swaybg and the like.

Then it asks Hyprland to reload and checks `hyprctl configerrors`. If new errors appear, it puts everything back by itself. After a clean apply, answer yes to **Switch to Pentad now** and the bar appears at once.

> **Changed your mind?** `pentad setup --undo` restores every file it touched. If you edited a file after setup, it undoes only its own marked lines and shows you the diff first.

### Or by hand

Add to `hyprland.lua`:

```lua
hl.on("hyprland.start", function () hl.exec_cmd("pentad start") end)
```

or to `hyprland.conf`:

```ini
exec-once = pentad start
```

## 2. Key bindings

`pentad setup` loads Pentad's bindings when your config is the one Hyprland generated, or when the shell it replaces had bindings of its own. With a config of your own it leaves your keys alone and prints one line to add at the end of your bindings:

```lua
dofile("/usr/share/pentad/quickshell/defaults/hyprland-quickshell.lua")
```

The path follows your install prefix. A default takes its key only when your config leaves it free. The full list is on [Shortcuts](/docs/shortcuts/).

## 3. Install what the features need

```sh
pentad doctor --install
```

It lists what the optional features need (recording, OCR, instant replay and so on) and installs it with one `pacman` command after your yes.

## 4. Welcome tour

On a first start Pentad opens a short tour: language, look, your widgets for each of the five sections, keyboard layouts and the keys worth knowing. Skip leaves at any time, and **Settings → About** opens it again.

## 5. Settings

Click the clock to open the control center, then the gear. Or press **Super+,**. Every page starts with the control you came for: wallpaper, appearance, language, bar layout, control center tiles, widgets, shortcuts and games.

Until you choose a wallpaper, Pentad draws one of its own (Emerald, or Mist in the light theme). Put your pictures in `~/Pictures/Wallpapers`, or pick another folder in **Settings → Wallpaper**.
