---
title: Spotlight - the app launcher and search for Hyprland
nav: Spotlight
description: Launch apps, switch windows, find files as you type, calculate, run commands, search the web, open SSH hosts and find screenshots by their text with Pentad's Spotlight.
---

Spotlight is the launcher and search of Pentad, a shell for Hyprland. Tap **Super** (or press **Super+Space**) and type: apps, open windows, files anywhere in your home folder, a calculator, commands, emoji, clipboard history, games and web search answer in one list. It replaces rofi, wofi or fuzzel without a config file.

![Spotlight with results for apps, files and web search, and a preview pane on the right](../../assets/docs/spotlight.png)

## Open Spotlight

| Keys | Opens |
| --- | --- |
| **Super** (tap) or **Super+Space** | Spotlight |
| **Super+V** | clipboard history |
| **Super+.** | emoji |

With nothing typed, Spotlight shows your pinned and recent apps as tiles, and chips for what you can type. ↓ on an empty field or the apps button lists every app.

## Launch an app or switch to its window

Type a few letters of the name and press **Enter**. If the app already has a window open, Enter takes you to it, and the preview shows its windows as pictures: click one to go to exactly that window. **Shift+Enter** opens a new window instead.

Spotlight learns what you pick: what you use often and recently comes first, fading over a couple of weeks. **Ctrl+Shift+P** pins an app to the home tiles.

## Find a file

Type two or more letters and files appear by name. With `pentad-find` (built with Pentad's package), Spotlight keeps every file and folder name in your home folder in memory and follows changes live, so a file you saved a second ago is found at once.

- Several words narrow it down: `pentad readme` finds `README.md` inside a `pentad` folder.
- End with `/` for folders only: `proj/`.
- Skipped letters are fine: `rdme` finds `readme.md`.

**Enter** opens a file, **Shift+Enter** shows it in its folder, and you can drag a file row straight into another app. On a million files a search takes about 10 ms. Hidden folders, `node_modules` and network mounts are skipped.

## Type a prefix for a mode

| Type | Mode | Example |
| --- | --- | --- |
| `=` | calculator | `= 24 * 7`, `= 1920 / 16 * 9` |
| `>` | commands | `> lock`, `> do not disturb`, `> wallpaper` |
| `:` | emoji | `:fire`, `:heart` |
| `?` | web search | `? arch hyprland nvidia` |
| `cb` | clipboard history | `cb token` |
| `games` | your games | `games cyberpunk` |

**Commands** (`>`) reach every Settings page, the capture tools, toggles such as Do not disturb and night light, Lock, Log out, Restart and Shut down. Text that matches no command can be **run**: `> htop` offers *Run in terminal*.

## Search sources

Type a keyword and a space to search one source:

| Keyword | Finds | Enter does |
| --- | --- | --- |
| `ssh` | hosts from `~/.ssh/config` | connects in the terminal |
| `code` | folders recently opened in VS Code, VSCodium or Cursor | opens the folder |
| `tmux` | running tmux sessions | attaches |
| `notes` | Obsidian notes | opens the note |
| `shot` | saved screenshots, by the text in them | opens the picture |

Without a keyword, a few items of each source join ordinary results, below apps. **Tab** shows an item's other actions, such as *Copy command* or *Copy path*. Turn sources on and off in **Settings → Spotlight**.

## Keys

| Keys | Action |
| --- | --- |
| ↑ ↓, Ctrl+N, Ctrl+P | move through results |
| Enter | run the result |
| Alt+1 … Alt+9 | run a result by its position |
| Shift+Enter | new window, or show a file in its folder |
| Tab, Ctrl+K, right-click | more actions |
| Ctrl+C | copy the result |
| Esc | back, then close |

## Privacy

Pins and how often you chose each result are stored in `~/.local/state/pentad/spotlight.json`. Calculations, commands you typed, search terms and clipboard contents are not written there. The file index lives in `~/.cache/pentad/file-index` and can be deleted any time. Web search runs only when you choose it.

## Related

- [Clipboard history and emoji](/docs/clipboard-and-emoji/)
- [Shortcuts](/docs/shortcuts/)
- [Capture](/docs/capture/): saved screenshots become searchable with `shot`.
