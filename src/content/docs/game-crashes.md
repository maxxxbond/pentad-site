---
title: "Why did my game crash on Linux? Crash and stutter explanations in Pentad"
nav: Game crashes and stutters
description: "Pentad watches a game while it runs and, after a crash, names the likely cause (out of memory, GPU reset, missing library, anti-cheat) with the log line that gave it away. Stutters get the program that was busy at that moment."
---

When a game on Linux crashes, the reason is usually written somewhere: the kernel log, the game's own output, Proton's errors. Pentad reads those places for you. After a crash the island in the middle of the bar says **… crashed** and, when you open it, names the likely cause in plain words with the line that gave it away, ready to copy into a bug report. After a session with stutters, it says what was busy at that moment.

Crash and stutter explanations are new in Pentad 0.4.0. Until that release is out, try them on the dev channel: `pentad channel dev`.

## Turn it on

It is on by default: **Settings → Games → After a game → Explain crashes and stutters**. It works through Pentad's launch option, `pentad play -- %command%`, which Pentad adds to your Steam, Heroic and Lutris games by itself. Steam has to be closed for that once; Settings says **Quit Steam to finish** until then.

For stutters you also need [MangoHud](https://github.com/flightlessmango/MangoHud), which measures every frame:

```sh
sudo pacman -S mangohud lib32-mangohud
```

and **Measure the frame rate** on in the same section.

Nothing leaves your computer. Everything is kept in `~/.local/state/pentad/diagnostics` and deleted after a week.

## What it watches

While a game is open, Pentad writes a short line every two seconds: how busy the processor and graphics card are, what the game's own processes use (Wine's helpers count as the game), the three busiest other programs and the two that read or write the disk most, free memory and swap, the card's memory and temperature, the processor's temperature and clock, and any error lines the game printed. With Proton, Pentad asks it to print errors only, which costs far less than a full Proton log.

## After a crash

A game counts as crashed only when something says so: an out-of-memory kill, a GPU reset or NVIDIA Xid error in the kernel log, a crash signal such as SIGSEGV, or a telling line among the last 40 of the game's log (lost device, out of video memory, a missing library, anti-cheat, a page fault, a fatal error). A game that quits normally never counts as a crash, whatever it printed.

The island keeps **… crashed** (or **… did not start** when it died in the first 45 seconds) until you dismiss it. Open it to see:

- the cause in one line, for example *The graphics card ran out of video memory* or *Missing library: libGL.so.1*;
- the log line that shows it;
- **Copy for report**: a text report with your home folder and user name taken out, ready for a GitHub issue, ProtonDB or the game's forum;
- **Show log**: the game's full output of that run;
- **Dismiss**.

### What the common causes mean

| Cause | What to try |
| --- | --- |
| The computer ran out of memory | Close the browser and other heavy apps, or add swap or zram. |
| The graphics card ran out of video memory | Lower texture quality or resolution; close apps that use the graphics card (browsers, video). |
| The graphics driver stopped answering | Often a driver bug or an unstable overclock. Update the driver, remove the overclock, try another Proton version. |
| A library the game needs is missing | A native Linux game needs a 32-bit or older library. The log line names it; install it with pacman (`lib32-…`). |
| The disk is full | Free space on the drive with the game and on `/home` (shader caches grow). |
| The anti-cheat refused to run | The game's anti-cheat doesn't allow Linux. Check [Are We Anti-Cheat Yet?](https://areweanticheatyet.com) |
| The game could not start its graphics | Usually the driver or Vulkan. Check that `vulkan-radeon`, `vulkan-intel` or `nvidia-utils` and their `lib32-` versions are installed, then try Proton Experimental or GE-Proton. |

## Stutters

With MangoHud on, every frame that took more than 2.5 times the usual frame (and at least 16 ms longer) counts as a stutter. Frames less than 1.5 s apart are one stutter. For each one, Pentad looks at the seconds around it and names what stands out:

- the video memory or the system memory was full, or the system was swapping;
- another program took the processor (named, and only if it wasn't busy the whole session);
- Steam was processing shaders;
- the disk was busy;
- the processor or card was too hot, or at its limit;
- the game was loading, or started printing errors;
- it started right after something else, such as a clip being saved.

When nothing measured explains it, the card says that too, instead of guessing.

Five stutters or more in a session leave a card of their own with the main cause. Fewer are only named in the summary after the game.

Stutters, errors and crashes are also marked on the [replay timeline](/docs/instant-replay/#marks-on-the-timeline), so a clip that caught one shows exactly where it happened.

## Troubleshooting

- **No explanation after a crash**: the game didn't start through Pentad's launch option. Check with `pentad game-hook status`, and close Steam once so Pentad can add it.
- **No stutter card ever**: MangoHud isn't installed or **Measure the frame rate** is off.
- **Flatpak Steam**: a Flatpak can't start programs outside its sandbox, so Pentad leaves its games alone. Use the Steam package from your distribution.

## Related

- [Steam integration](/docs/steam-games/): ProtonDB ratings, achievements and save backups.
- [Games](/docs/games/): game mode and the game hub.
