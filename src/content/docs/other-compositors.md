---
title: "Pentad on Niri, Sway and MangoWC: what works and how to set it up"
nav: Niri, Sway and MangoWC
description: "Pentad is built for Hyprland and now also starts on Niri, Sway and MangoWC, with fewer features. How to bind its keys on each compositor and what is missing outside Hyprland."
---

Pentad is a shell for Hyprland, and Hyprland is where everything works. Since 0.4.0 it also starts on **Niri**, **Sway** and **MangoWC**: the bar, the island, Spotlight, the Tools panel, the control center, notifications, clipboard history, Stash, capture and the Ring. Some features need things only Hyprland gives a shell, and those step aside on the others.

This support is experimental. Sway and Niri are checked in a test session, MangoWC isn't checked on a running compositor yet. If something breaks, an issue on [GitHub](https://github.com/maxxxbond/pentad/issues) with your compositor's version helps.

## Start Pentad

Install Pentad as on the [install page](/docs/install/), then start it from your compositor's config instead of Hyprland's:

| Compositor | Line in its config |
| --- | --- |
| Niri (`~/.config/niri/config.kdl`) | `spawn-at-startup "pentad" "start"` |
| Sway (`~/.config/sway/config`) | `exec pentad start` |
| MangoWC (`~/.config/mango/config.conf`) | `exec-once=pentad start` |

Pentad finds out which compositor it runs on by itself. If it guesses wrong, set `PENTAD_COMPOSITOR` to `hyprland`, `niri`, `sway` or `mango` in the session's environment.

Turn off the compositor's own bar first (swaybar, Waybar) so you don't get two.

## Bind Pentad's keys

On Hyprland, Pentad registers its shortcuts itself. Other compositors own the keyboard, so every action from **Settings → Shortcuts** becomes a bind in the compositor that runs `pentad hotkey <action>`.

- **Sway**: nothing to do. Pentad adds the binds to the running session when it starts and whenever you change a key.
- **Niri**: Pentad writes `~/.config/pentad/niri-binds.kdl`. Add this line once to `~/.config/niri/config.kdl`:

  ```kdl
  include "~/.config/pentad/niri-binds.kdl"
  ```

  Use the full path (`/home/you/.config/…`) if your Niri version doesn't expand `~`.

- **MangoWC**: Pentad writes `~/.config/pentad/mango-binds.conf`. Add this line once to `~/.config/mango/config.conf`:

  ```ini
  source=~/.config/pentad/mango-binds.conf
  ```

If your own config already uses a key, the bind the compositor reads last wins. Change one of them in **Settings → Shortcuts** or in your config.

You can also call any action from a bind of your own, for example `pentad hotkey ring` or `pentad hotkey search`. On these compositors the Ring opens ready to be clicked, because Pentad can't wait for the key to be released.

## Workspaces

The bar follows your compositor's idea of workspaces:

- **Niri**: workspaces per monitor, appearing as you need them.
- **Sway**: numbered workspaces, as in your config.
- **MangoWC**: its tags show as workspaces. A window with several tags counts for the first.

## What is missing outside Hyprland

| Missing | Why |
| --- | --- |
| Live window pictures in Alt+Tab and the Board | the compositor gives a shell no window pictures yet, so cards show the app icon |
| Game mode, the game hub's display and window rules, window placement, pinned windows | they drive Hyprland options |
| Settings → Displays, Input and the keybind cheatsheet | they write Hyprland's config |
| Bare Super for search, touchpad gestures for the Board, night light | Hyprland features |
| **Keys** pieces on the Ring | only Hyprland lets Pentad press keys in another window |
| `pentad setup` and `pentad doctor` | they know Hyprland only for now |

Use your compositor's own tools for these: `wlr-randr` or Niri's output settings for displays, `gammastep` or `wlsunset` for night light, and its input section for keyboard and touchpad.

## Related

- [Install](/docs/install/) and [First steps](/docs/first-steps/): the Hyprland setup.
- [Shortcuts](/docs/shortcuts/): the actions you can bind.
- [Ring and shelf](/docs/ring/): the Ring's click mode on other compositors.
