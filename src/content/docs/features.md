---
title: Features
description: A tour of Pentad - the bar and its five sections, the live island, Capture, Spotlight, the Board, Tools, Stash, notifications and the rest.
---

The shell has five sections, and every widget lives in one of them: the left menu, the left of the bar, the center, the right of the bar and the right menu. The logo is cut the same way.

![The five sections: the left menu with content tools, the left bar section with statistics, the center with statuses and the shelf, the right section with quick tools for the screen, and the right menu with the control center](../../assets/docs/sections.svg)

## The bar

![Pentad at rest: only the bar over the wallpaper](../../assets/docs/rest.png)

Statistics on the left, statuses and the shelf in the center, quick tools for what is on screen and the clock on the right. Nothing asks for attention while you work.

- Scroll over the **left half** for brightness, over the **right half** for volume.
- Click the **left half** for the Tools menu, the **right half** for the control center.
- Rearrange it in **Settings → Widgets → Edit layout**: the bar turns into five drop zones, and a ghost shows where a widget will land. Presets: Classic, Quiet, Monitor and Studio, or save your own.

## The live island

![The music menu under the live island with Crawling by Linkin Park](../../assets/docs/media.png)

The middle of the bar shows whatever needs your eye right now:

- the current track, with lyrics synced word by word and an audio visualizer;
- a screen recording with its time (click to stop);
- a tool at work, a focus session, the timer;
- a game you left open in the background;
- for a moment, a charger or a Bluetooth device connecting, or the result of a capture.

One click takes you back to what it shows.

## Capture

![The Capture overlay over a code window with the mode strip and the scanner reading the text](../../assets/docs/capture.png)

One Capture button in the bar. Draw an area, then choose what it becomes: a **screenshot**, a **recording** with sound, **copied text** or a **color**. From there you can annotate it, pin it on top of all windows, select text right on the picture, translate it, scan a QR code or send it to the Stash. Recordings count down 3-2-1 and save as MP4.

Every saved screenshot goes into a history you can search by the words in it. More in the guides to [Capture](/docs/capture/) and [screen recording](/docs/screen-recording/).

### Screenshot editor

![The screenshot editor with a box, an arrow and a redacted token](../../assets/docs/screenshot-editor.png)

**Super+Shift+S** opens the editor directly: arrows, shapes, text, highlight, redaction and crop, then copy or save. A small properties card next to the tool changes color, width, line caps and dashes, also for an annotation you already drew. See the [screenshot editor guide](/docs/screenshot-editor/).

## Spotlight

![Spotlight with results for apps, files and web search](../../assets/docs/spotlight.png)

Tap **Super** (or Super+Space). Apps, files, a calculator, offline emoji search in 28 languages, clipboard history and web search.

- Type `>` for commands: any Settings page, Lock, Log out, Restart, toggles like Do not disturb.
- Type `games` and a space for your Steam, Heroic and Lutris games with their covers.

All prefixes, sources and keys: [Spotlight guide](/docs/spotlight/).

## Board and window switcher

![The Board: a card for each workspace in use and a Play column with a game](../../assets/docs/board.png)

**Super+Tab** opens the Board: a card for each workspace you use with its windows, and a Play column for games. Type to find a window, drag windows between workspaces or onto the plus for a new one.

![The window switcher: a row of window previews, each in its own proportions](../../assets/docs/switcher.png)

**Alt+Tab** shows every window as a preview in its own proportions; **Alt+`** the windows of one app.

## Tools

![The left menu with the catalogue of content tools](../../assets/docs/tools.png)

Press **Super+T**, or click the left half of the bar. About twenty tools for PDF, images, video and audio, text recognition, archives, converters and a translator. Drop a file on a tool, see the result before you run it, and walk away: the job keeps running after you close the panel. Progress shows on the island and in Activity, and the finished job becomes a card with its result.

Step-by-step guides for each one: [how the Tools panel works](/docs/tools/), [PDF tools](/docs/pdf-tools/), [Image converter](/docs/image-converter/), [Video and audio](/docs/video-and-audio/), [Archives](/docs/archives/), [Checksum](/docs/checksum/), [Text recognition](/docs/text-recognition/), [QR code](/docs/qr-code/), [Translate](/docs/translate/), [Text case](/docs/text-case/), [Encode / decode](/docs/encode-decode/), [Text cleaner](/docs/text-cleaner/), [JSON and YAML](/docs/json-and-yaml/), [Color converter](/docs/color-converter/), [Timestamp converter](/docs/timestamp-converter/) and [Unit converter](/docs/unit-converter/).

## Control center

The right half of the bar, or **Super+A**. An editable grid of quick settings (Wi-Fi, Bluetooth, VPN, power profile, do not disturb, night light and more), brightness and volume sliders, a per-app mixer, a calendar with tasks and the notification history. The network page shows live speeds, a connection check and a VPN page for Tailscale, WireGuard, Mullvad, NetBird and WARP: see [Tailscale and VPN](/docs/tailscale-vpn/).

## Everything else

| Feature | What it does |
| --- | --- |
| **Notifications** | Pentad's own server: actions and inline reply, history grouped by app, per-app rules, do not disturb that turns on by itself in fullscreen, while sharing the screen or on a schedule. |
| **Stash** (Super+B) | Park files, links, images, notes and clipboard content. Find them by day or type and drag them out where you need them. |
| **Wallpaper** | Gallery picker, fit modes, per-monitor choices, animated transitions, rotation through a folder. Can take the accent or the whole palette from the image. |
| **Light and dark** | Settings → Appearance → Mode: Dark, Light or Automatic (light at 07:00, dark at 19:00). GTK, libadwaita, Qt and browser apps switch with it. |
| **Displays** | Drag displays into place and set resolution, refresh rate, scale, rotation and adaptive sync. A change goes back by itself if the picture is wrong. |
| **Windows** | Tile side by side as Hyprland does, or open floating like most other desktops. Applied live, your config untouched. |
| **Keyboard, mouse, touchpad** | Layouts, key repeat, pointer speed, natural scrolling, tap to click. Applied live on top of your config. |
| **Calendars** | ICS links and CalDAV accounts (Nextcloud, Fastmail, iCloud and others). Passwords stay in the keyring. |
| **Phone** | With KDE Connect: battery, find my phone, send the clipboard, drop files or links straight to the phone. |
| **Updates** | A bar icon for official, AUR and Flatpak updates; amber while unread Arch news waits. Never upgrades on its own. |
| **Focus and screen time** | 15 to 90 minute sessions with do not disturb and a countdown on the island. Screen time stays on your computer. |
| **Session restore** | Remembers which apps were open on which workspace and starts them again after the next login. |
| **Battery care** | Warnings at 20, 10 and 5%, a shorter screen-off delay on battery, an 80% charge limit where the laptop supports it. |
| **Ring** (Super+\`) | A round menu of your own actions at the pointer, on a key or a mouse button. See [Ring and shelf](/docs/ring/). |
| **AI assistant** | Ask in your own words in the left panel; runs on a local Ollama or a provider you choose, every change undoable. See [AI assistant](/docs/ai-assistant/). |
| **Music sources** | The player resumes the last song and offers Spotify, YouTube Music, Tidal and others. See [Music sources](/docs/music-sources/). |
| **Other compositors** | Experimental support for Niri, Sway and MangoWC. See [Niri, Sway and MangoWC](/docs/other-compositors/). |
| **Administrator prompts** | Pentad's own polkit agent, in the same card style as the rest of the shell. |
