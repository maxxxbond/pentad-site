---
title: Games
description: Game mode, instant replay, the game hub and game adapters - how Pentad gets out of the way while you play and keeps the moments worth keeping.
---

## Game mode

Start a game and Pentad gives it a **Play space** of its own, holds notification popups, keeps the screen awake, turns night light off and picks the performance power profile. It can also hide the bar, turn on adaptive sync and allow tearing. Close the game and everything goes back.

Each effect has its own switch in **Settings → Games**. A fullscreen window alone is never taken for a game. Leave a game open in the background and the island leads back to it. Calls still get through while popups wait.

## Instant replay

Turn it on in **Settings → Games**. Choose a replay length from 15 seconds to 2 hours. The GPU encodes the screen while the replay is on; long buffers are stored on disk. Set it to run only while a game is open, or leave it on all the time. Needs `gpu-screen-recorder`.

| Keys | Action |
| --- | --- |
| Alt+F10 | Save the replay as a clip in `Videos/Clips` |
| Alt+F9 | Record the whole game session |
| Alt+F1 | Game screenshot (needs `grim`) |
| Alt+Z, or the gamepad's guide button | Game hub |

A clip opens in a small editor that trims it, makes a GIF, a vertical video or a 10 MB copy for chat, or copies it (needs `ffmpeg`). Game sound and the microphone can go on separate tracks, and clips can sort into a folder per game under a size limit. Notifications or a password dialog caught in a clip are blurred. The [instant replay guide](/docs/instant-replay/) goes through every setting, the replay timeline with its marks, the killcam and sending clips to a phone.

## Game hub

What runs now with quick saves, the game library, replays by game and the week's play time. When a game closes, the island sums it up: time played, average FPS and 1% lows (with MangoHud), GPU temperature and the clips you made. Each game can have its own replay length, refresh rate and voice and music levels.

For Steam games the hub also shows the ProtonDB rating, the Proton version and your achievements, backs up saves before updates and offers a week-in-games card on Monday: see [Steam integration](/docs/steam-games/). After a crash or a stuttery session, the island says why: see [Game crashes and stutters](/docs/game-crashes/).

## Game adapters

Adapters tell Pentad about the moments in a game, and a big one saves itself as a clip: a 3K or an ace in Counter-Strike 2, the Ender Dragon in Minecraft.

An adapter is a small manifest with **no code**. It cannot run programs, reach the network or open a file its manifest does not name. Pentad shows what an adapter may do before installing it, and asks again when an update wants more. In Settings → Games you pick how big a moment has to be: every moment, big moments (default) or only the best.

- Start from [pentad-cs2](https://github.com/maxxxbond/pentad-cs2) or [pentad-minecraft](https://github.com/maxxxbond/pentad-minecraft).
- The [adapter reference](https://github.com/maxxxbond/pentad/blob/main/packages/game-adapters/v1/README.md) covers the manifest, sources, conditions and limits.
- Check one locally with `pentad adapter check DIR` and `pentad adapter test DIR`.

## Per-game graphics

Settings → Games can give a game FSR upscaling through Gamescope, a frame limit and low latency, and on NVIDIA also DLSS and Reflex. These reach the game through a launch option, `pentad play -- %command%`, which Pentad adds by itself to your Steam, Heroic and Lutris games while any such setting is on, and takes out again when none is.

- A launcher is changed only while it is closed, because Steam and Heroic write their settings back when they quit. Until then Settings says "Quit Steam to finish".
- Every file is backed up next to itself (`*.pentad-backup`) before it is written.
- Flatpak launchers cannot start programs outside their sandbox and are left alone.
- If anything goes wrong, the command runs unchanged: a game always starts.

`pentad game-hook status` shows where the option stands, and `pentad play --dry-run -- COMMAND` prints what would run.
