---
title: Instant replay on Linux - save the last minutes of a game
nav: Instant replay
description: Save the last 15 seconds to 20 minutes of a game as a clip with Alt+F10, record a whole session, trim clips, make vertical videos and 10 MB copies for chat, with Pentad.
---

Instant replay keeps the last moments of your screen ready to save, the way a console does. With Pentad, a Hyprland shell, you turn it on once in **Settings → Games**, play, and press **Alt+F10** when something worth keeping happens: the last 30 seconds (or anything from 15 seconds to 20 minutes) is saved as a clip in **Videos/Clips**. The graphics card does the encoding, so the game keeps its frame rate.

## What you need

```sh
sudo pacman -S gpu-screen-recorder ffmpeg
```

`gpu-screen-recorder` keeps the replay buffer on AMD, Intel and NVIDIA cards. `ffmpeg` cuts and converts clips in the editor, `grim` takes game screenshots, and `mangohud` adds FPS numbers to the summary after a game.

## Turn it on

1. Open **Settings → Games** (Super+, then *Games*).
2. Under **Clips and recordings**, switch on the replay and choose when it **Runs**:
   - **In games**: only while a game is open, also in the background;
   - **Always**: also while you work or browse, so any moment on the screen can become a clip.
3. Pick the **Clip length**: 15 s, 30 s, 1 min, 2 min, 5 min, 10 min or 20 min. Up to about 1.5 GB stays in memory; a longer buffer is kept on the disk.
4. Optionally set **Quality**, **Frame rate** (30, 60 or 120 fps) and **Video format**: H.264 plays everywhere; HEVC and AV1 make smaller files where your card can encode them (AV1 needs an NVIDIA RTX 40, a Radeon RX 7000 or newer). A card that cannot encode your choice records H.264.

A small replay mark next to the status icons on the bar shows the buffer is running. Click it for the game hub.

## Save, record and screenshot in a game

| Keys | Action |
| --- | --- |
| **Alt+F10** | save the replay as a clip |
| **Alt+F9** | start or stop recording the whole game session |
| **Alt+F1** | game screenshot |
| **Alt+Z**, or the gamepad's guide button | open the game hub |

A saved clip makes a short sound and shows *Clip saved* on the island, even while game mode hides the bar. All keys can be changed in **Settings → Shortcuts**.

## Choose what you hear in clips

- **Sound in clips: everything** records all you hear. **Game only** leaves out voice chat, music and the browser.
- Turn on the **microphone** to add your voice on its own audio track, so a video editor can turn it down or remove it later.

## Edit a clip

Click *Clip saved* on the island, or open the game hub (**Alt+Z**) → **Replays** and pick a clip. The editor plays it with a trim bar:

- **Trim**: drag the ends of the bar, or press **I** and **O** to set them at the playhead. **Space** or **K** plays and pauses, **J** and **L** jump 5 seconds, **Home** and **End** go to the ends. The cut is exact to the frame.
- **GIF**: the trimmed part as a looping GIF.
- **Vertical video**: a 1080 × 1920 version for Reels, Shorts or TikTok, optionally with a small mark naming the game (**Mark on vertical videos** in Settings → Games).
- **10 MB for chat**: a copy that fits Discord's upload limit without Nitro, made in two passes so it stays sharp.
- **Copy**: the clip on the clipboard as a file, ready to paste into a chat.

Exports run in the background and land next to the clip. The hub stays open while they work, and each export gets a **Watch clip**, **Copy** and **Show in folder** button when it is done. Versions of one clip fold into one tile with chips for *Vertical*, *10 MB*, *Trimmed* and *GIF*.

## Keep the clips folder tidy

- **Folder per game**: clips, recordings and screenshots made while a game is open go into `Videos/Clips/<game>`.
- **Clips folder limit**: 10, 25, 50, 100 or 200 GB. Above it, the oldest clips, recordings and screenshots Pentad made are deleted. Files you made or renamed yourself stay.
- **Clipboard**: a switch puts every new clip and recording on the clipboard as a file.

## Private things stay out of clips

If a notification or a password prompt appeared while a clip or recording was made, Pentad blurs it out before you see the clip. Saving takes a few seconds longer.

## Clips that save themselves

With a game adapter, Pentad knows about moments in a game and saves the big ones without a key: a 3K or an ace in Counter-Strike 2, the Ender Dragon in Minecraft. At most one clip every 20 seconds and 20 an hour per adapter. Pick how big a moment has to be in **Settings → Games → Automatic highlights**. See [Games](/docs/games/#game-adapters).

## Troubleshooting

- **Alt+F10 does nothing.** Check that the replay is on and `gpu-screen-recorder` is installed (`pentad doctor`). With **Runs: In games**, it saves only while a game is open.
- **Choppy clips at 120 fps.** Lower the frame rate or the quality; the card shares its encoder with the game.
- **No microphone in the clip.** Turn the microphone on in Settings → Games and check the input device in Settings → Sound.

## Related

- [Games](/docs/games/): game mode, the game hub and per-game settings.
- [Video and audio](/docs/video-and-audio/): more conversions for any video.
- [Record the screen](/docs/screen-recording/): recordings outside games.
