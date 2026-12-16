---
title: Compress, trim and convert video on Linux
nav: Video and audio
description: Compress a video, fit it under Discord's 10 MB limit, trim it, make a GIF or a vertical 9:16 clip, or extract the audio as MP3, Opus or FLAC with Pentad.
---

To compress a video on Linux with Pentad, press **Super+T**, drop the file on **Video and audio**, choose **Compress video**, pick a quality and a size, and press **Compress**. You get an MP4 next to the original. The same tool fits a clip under a chat app's upload limit, trims it, turns it into a GIF or a vertical 9:16 video, and converts or extracts audio as MP3, M4A, Opus, FLAC or WAV. It all runs locally with FFmpeg.

![Video and audio with a screen recording loaded and Compress video selected at Balanced quality and 1080p](../../assets/docs/tools/video-compress.png)

## What you need

```sh
sudo pacman -S ffmpeg
```

The tool takes MP4, MKV, WebM, MOV, AVI and M4V video, and MP3, M4A, Opus, OGG, FLAC, WAV and AAC audio, up to 100 files at once.

## Open Video and audio

Press **Super+T** and click **Video and audio** (section *Convert*), or type `mp4`, `gif` or `trim`. Or drag videos onto the left part of the bar and release on a quick action: **Compress video**, **Make GIF**, **To MP3** or **Trim**.

Video work uses every core, so Pentad runs one video job at a time and queues the rest. You can close the panel: the island shows the progress ring with the percent of the video encoded, and a notification tells you when it is done.

## Compress a video

1. Add the videos.
2. Choose **Compress video**.
3. Pick **Quality**: *Small*, *Balanced* or *High*.
4. Pick **Size**: *Original*, *1080p*, *720p* or *480p*. A smaller size makes the biggest difference. Pentad never enlarges a video that is already smaller.
5. Press **Compress**.

The result is an H.264 MP4 with AAC sound that plays everywhere: browsers, phones, chat apps, video editors. An MP4 input gets `-compressed` added to its name. Any other format (MKV, MOV, WebM) keeps its name with the `.mp4` extension. If an MP4 would not get smaller, Pentad skips it.

**Example.** A 10-minute 4K screen recording from OBS of 2 GB: *Balanced* at *1080p* makes a file that is easy to upload to a cloud drive. For a quick share in a work chat, *Small* at *720p*.

## Make a video fit for Discord, Telegram or email

**Fit for chat** makes a copy that is guaranteed to stay under a size limit. Pick **Size**: *8 MB*, *10 MB* (Discord without Nitro), *25 MB* or *50 MB*. Optionally fill **From** and **To** to keep only part of the video.

Pentad computes the bitrate the length allows and encodes in two passes. When that bitrate is low it also lowers the resolution (to 720p or 480p) and the frame rate (to 30 fps), so the picture stays clean instead of turning into blocks. If the file still comes out too big, it tries again with less. Several audio tracks, such as game sound and a microphone, are mixed into one. The result is `name-10mb.mp4`.

If the panel says *Too long to fit in 10 MB; trim it first*, the video is too long for that size. Fill **From** and **To**, or pick a bigger limit.

## Trim a video or audio file

1. Add one file and choose **Trim**.
2. Type **From** and **To**. Leave **From** empty to start at the beginning and **To** empty to go to the end.
3. Press **Trim**.

Times can be written as seconds (`75`), minutes and seconds (`1:15`) or hours, minutes and seconds (`0:01:15.5`). The result is `name-trimmed.mp4` in the same format as the original.

Trimming copies the streams without re-encoding, so it takes seconds even for a long file and loses no quality. The cut lands on the nearest keyframe, which can be up to a couple of seconds from the time you typed. If you need a cut to the exact frame, use the clip editor of [instant replay](/docs/instant-replay/) or re-encode with **Compress video** afterwards.

## Convert a video to a GIF

Choose **To GIF**, pick **Width** (*320*, *480*, *640* or *800* pixels) and **Frame rate** (*10*, *15* or *24 fps*), and optionally **From** and **To**. Pentad builds a palette from the video itself, so colors stay true and gradients do not band. The GIF loops forever.

Keep GIFs short. A 5-second clip at *480* and *15 fps* is a good size for a bug report or a README; a 30-second one at *800* will be tens of megabytes. For anything longer, an MP4 is smaller and sharper.

## Make a vertical video for Reels, Shorts or TikTok

Choose **Vertical video** and pick **Fit**:

- **Crop the middle**: fills the 9:16 frame and cuts the sides. Good when the action is in the center.
- **Whole, blurred behind**: keeps the whole picture across the middle, over a blurred, darker copy of itself that fills the frame. Nothing is cut off, which suits games and screen recordings.

Add **From** and **To** to take only a part. The result is a 1080 × 1920 `name-vertical.mp4`.

## Extract audio or convert audio files

Choose **Audio** and a **Format**:

| Format | Use it for |
| --- | --- |
| MP3 | any player, any device |
| M4A | Apple devices, smaller than MP3 at the same quality |
| Opus | voice and podcasts, the smallest at good quality |
| FLAC | lossless archive copies |
| WAV | editing in an audio program |

On a video this **extracts the soundtrack**: drop a recorded talk and get `talk.mp3`. On an audio file it converts the format. If the panel says *This file has no audio track*, the video was recorded without sound.

## Troubleshooting

- **The job waits.** Another video or GIF job is running. They run one at a time.
- **"End must be after start".** Check the order of **From** and **To**.
- **"Could not read the length of the video".** The file is damaged or still being written. Wait for the recording to finish.

## Related

- [How the Tools panel works](/docs/tools/)
- [Record the screen](/docs/screen-recording/): make the video in the first place.
- [Instant replay](/docs/instant-replay/): save the last minutes of a game and cut clips.
