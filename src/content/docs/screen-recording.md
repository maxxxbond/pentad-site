---
title: Record your screen with sound on Hyprland
nav: Screen recording
description: Record an area or the whole screen on Hyprland with system audio, a microphone or both, with a 3-2-1 countdown and a stop button on the bar, using Pentad's Capture.
---

To record your screen on Hyprland with Pentad, press the **Capture** button on the bar, pick **Record** in the strip at the bottom and drag around the area. After a 3-2-1 the recording starts, with a red frame around the area. The island in the middle of the bar shows the time; click it to stop. The video is saved as an MP4 in **Pictures/Pentad**, with system sound, your microphone or both.

![A recording frame around the chosen area with a 2-second countdown and the hint Press again to cancel](../../assets/docs/tools/record-countdown.png)

## What you need

```sh
sudo pacman -S wf-recorder libpulse ffmpeg
```

`wf-recorder` records the screen, `libpulse` provides `pactl` to find audio devices, and `ffmpeg` mixes system sound and the microphone when you record both.

## Record an area

1. Click **Capture** on the bar.
2. Pick **Record** in the strip at the bottom of the screen.
3. Drag around what you want to record, or click a window to take exactly that window.
4. A frame appears just outside the area and counts down 3-2-1. Press record again during the count to cancel.
5. Do what you want to show. The frame breathes red while it records and stays out of the video.
6. Click the timer on the island to stop.

Or take a screenshot of the area first and press **Record area** in the action bar: the same area is recorded without drawing it again.

## Record the whole screen

Right-click **Capture** and choose **Record full screen**. The menu also shows which display it will record (**Full screen output**) when you have more than one.

## Choose the sound

Right-click **Capture** to see the recording controls before you start. **Recording audio** has four choices:

| Choice | Records |
| --- | --- |
| No audio | picture only |
| System audio (default) | what plays through your speakers or headphones |
| Microphone | your voice, from the input you choose |
| System + microphone | both, mixed into one track |

The microphone list has the system default and every input device. The choice stays for the next recording. Pentad never changes your default device or reroutes apps to record them. If the chosen microphone is unplugged during a recording, the recording stops with an error instead of quietly switching to another microphone.

If mixing fails at the end, the video is kept and your voice is saved beside it as a separate `.microphone.wav`, so nothing is lost.

## Give recording a key

Open **Settings → Shortcuts** and give **Record area** and **Record full screen** their own keys, for example **Super+Shift+R**. Press the same key again to stop.

## After recording

The island shows the finished recording for a moment. From there:

- send it to [Video and audio](/docs/video-and-audio/) to **compress** it, **trim** it, make a **GIF** for a bug report, or **Fit for chat** under 10 MB;
- drag it from Activity or the Stash straight into a chat or an upload field.

**Example: a bug report.** Record the area of the broken dialog with *No audio*, then **To GIF** at *640* and *15 fps*. The GIF plays inline in a GitHub issue.

## Troubleshooting

- **No sound in the video.** Check the Recording audio choice, and that `libpulse` is installed.
- **The microphone was unplugged.** Plug it back in or choose another input in the Capture menu, then record again.
- **Recording for games.** Use [Instant replay](/docs/instant-replay/) instead: it records on the GPU without costing frames.

## Related

- [Capture](/docs/capture/)
- [Video and audio](/docs/video-and-audio/)
