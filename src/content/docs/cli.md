---
title: Command line
description: Every pentad command - start, stop, setup, doctor, wallpaper, screenshot, panels, games and channels.
---

Everything has a place in Settings, but the `pentad` command is there for scripts, key bindings and when something goes wrong.

## Run and inspect

| Command | What it does |
| --- | --- |
| `pentad start` | Start the shell |
| `pentad stop`, `pentad restart` | Stop or restart it |
| `pentad restart --safe-mode` | Start without external widgets and without changing system settings |
| `pentad status` | Whether Pentad runs |
| `pentad logs` | Follow what it reports |
| `pentad lock` | Lock the screen |

## Set up and check

| Command | What it does |
| --- | --- |
| `pentad setup` | Switch the Hyprland session to Pentad, after showing the edits |
| `pentad setup --undo` | Put your Hyprland config back as it was |
| `pentad doctor` | List what is installed and which features are missing what |
| `pentad doctor --install` | Install what is missing, after asking (Arch) |

## Drive the shell

| Command | What it does |
| --- | --- |
| `pentad wallpaper random` / `next` / `previous` | Change the wallpaper |
| `pentad wallpaper set PATH` | Set a picture |
| `pentad screenshot capture` / `edit` / `copy` / `window` / `monitor` | Capture overlay, region to the editor or clipboard, window, display |
| `pentad panel left` / `right` / `activity` `open` / `close` / `toggle` | Tools, control center, Activity |
| `pentad overview open` / `close` / `toggle` | The Board |
| `pentad cheatsheet open` / `close` / `toggle` | Shortcut cheatsheet |
| `pentad recolor-wallpaper IN [OUT]` | Recolor a picture to a gradient (`--stops 0:#RRGGBB,…,1:#RRGGBB`) |

## Games

| Command | What it does |
| --- | --- |
| `pentad play -- COMMAND` | Start a game with its graphics profile (Steam: `pentad play -- %command%`) |
| `pentad game-hook apply` / `remove` / `status` | Add, remove or show Pentad's launch option in Steam, Heroic and Lutris |
| `pentad adapter check DIR` / `test DIR` | Validate and test a game adapter |

## Test builds

| Command | What it does |
| --- | --- |
| `pentad channel dev` | Switch to a test build of the dev branch for your user |
| `pentad channel stable` | Go back to the release |
| `pentad update` | On the dev channel: fetch, rebuild and restart |

Most commands take `--development` or `--path INSTALL_ROOT` to target a checkout instead of the installed shell.
