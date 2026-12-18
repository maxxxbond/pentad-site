---
title: Instant replay on Linux - save the last minutes of a game
nav: Instant replay
description: Save the last 15 seconds to 2 hours of a game as a clip with Alt+F10, record a whole session, trim clips, make vertical videos and 10 MB copies for chat, with Pentad.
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
3. Pick the **Clip length**: 15 s, 30 s, 1 min, 2 min, 5 min, 10 min, 20 min, 1 h or 2 h. Up to about 1.5 GB stays in memory; a longer buffer is kept on the disk. With 1 h or 2 h you can save the whole session from the game hub after the match and cut the good part in the editor.
4. Optionally set **Quality**, **Frame rate** (30, 60 or 120 fps) and **Video format**: H.264 plays everywhere; HEVC and AV1 make smaller files where your card can encode them (AV1 needs an NVIDIA RTX 40, a Radeon RX 7000 or newer). A card that cannot encode your choice records H.264.

A small replay mark next to the status icons on the bar shows the buffer is running. Click it for the game hub.

## Save, record and screenshot in a game

| Keys | Action |
| --- | --- |
| **Alt+F10** | save the replay as a clip |
| **Alt+F9** | start or stop recording the whole game session |
| **Alt+F1** | game screenshot |
| **Alt+F8** | mark this moment on the replay timeline |
| **Alt+F7** | voice note on the timeline: press again or wait 30 s to stop |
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

## Marks on the timeline

Pentad keeps a timeline of moments next to the replay, so a long clip is easy to find your way in. The clip editor draws them as dots on its trim bar:

| Dot | Where it comes from |
| --- | --- |
| accent | your own marks (**Alt+F8**) and voice notes (**Alt+F7**) |
| white | highlights a game adapter caught, and loud moments |
| amber | a stutter or errors the game printed |
| red | a crash |
| grey | a game screenshot |

- Click a dot to play from three seconds before it. **N** and **P** go to the next and previous moment.
- The row under the bar names the moment at the playhead and plays a voice note.
- **Keep this moment** sets the trim to 10 seconds before the moment and 5 after, so one click turns an hour of replay into a clip.
- A voice note records your microphone for up to 30 seconds: "that flank was the round, cut it from here". It is kept only on your disk.
- **Mark loud moments** in Settings → Games (off by default) marks the moments you shouted. Pentad only measures the microphone's level; no sound is kept.
- In a game whose adapter reports rounds and deaths (Counter-Strike 2, for example), rounds show as a band under the trim bar in two shades, and a death shades the rest of its round.

Marks older than 30 days are deleted. The game hub's **Now** tab lists the moments still in the replay, newest first, each with the shortest save that holds it.

## Killcam

When an adapter reports that you died, the game hub's **Now** tab (**Alt+Z**) offers **Killcam**: **Watch it** saves the moments before the death and plays them from just before it. The offer stays for 90 seconds, long enough to look between rounds.

## Send a clip to your phone

The clip editor has two ways to get the clip you are looking at (or one of its exports) onto a phone:

- **To phone** sends the file through KDE Connect. It appears while a paired phone that takes files is in reach. Pair the phone once in the KDE Connect app.
- **Phone link** works without KDE Connect. It shares that one file on your home network and shows a QR code: scan it with the phone's camera and the video opens in the phone's browser, where you can play it, seek and save it. The link stops after 10 minutes, on **Stop sharing**, or when you share another file.

Phone link uses a port from 47610 to 47619; if the phone can't open it, allow that range in your firewall. The link isn't encrypted: anyone on the same network who sees it can fetch the file until it stops, so don't use it on public Wi-Fi. The QR code needs `qrencode` (`sudo pacman -S qrencode`); without it the link is shown as text.

## Moment tags

When an adapter caught something in a clip ("3 kills", "Ace"), the **Replays** tab shows it as a tag on the clip's tile and as a row of chips to see only the clips with that moment. Exports of a clip carry its tag.

## A friend's angle

If a friend who also uses Pentad sends you their clip of the same match, put it into the **Friends** folder inside your clips folder. When you open your own clip of the same moments, the editor offers their angle: it plays muted in the corner, in sync with yours. If your two computers' clocks differ a little, **−** and **+** move it by a tenth of a second.

## Troubleshooting

- **Alt+F10 does nothing.** Check that the replay is on and `gpu-screen-recorder` is installed (`pentad doctor`). With **Runs: In games**, it saves only while a game is open.
- **Choppy clips at 120 fps.** Lower the frame rate or the quality; the card shares its encoder with the game.
- **No microphone in the clip.** Turn the microphone on in Settings → Games and check the input device in Settings → Sound.

## Related

- [Games](/docs/games/): game mode, the game hub and per-game settings.
- [Video and audio](/docs/video-and-audio/): more conversions for any video.
- [Record the screen](/docs/screen-recording/): recordings outside games.
- [Game crashes and stutters](/docs/game-crashes/): where the amber and red marks come from.
- [Steam integration](/docs/steam-games/): the week in games card and save backups.
