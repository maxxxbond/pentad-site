---
title: "Resume the last song on Linux: Spotify, YouTube Music and more in Pentad's player"
nav: Music sources
description: "Pentad's player remembers the song that played last and starts it again with one click, even after the app was closed. Pick your music sources: Spotify, YouTube Music, Tidal, Deezer, Bandcamp or your own."
---

When nothing is playing, Pentad's player doesn't go blank. It shows the song that played last, with its cover, the app it came from and where you stopped, and a play button. Press it and Pentad starts that app, waits for it to come up and presses play for you. Under the song sit your music sources as round marks, so starting music is one click even on a fresh boot.

![Pentad's player with nothing playing: the last song Northern Static by Glass Harbour from Spotify, stopped at 1:23, a play button, and the music sources Music, Spotify, YouTube Music, Tidal and Bandcamp with a plus to add more](../../assets/docs/integrations/music-sources.png)

Resuming the last song and custom sources are new in Pentad 0.4.0. Until that release is out, try them on the dev channel: `pentad channel dev`.

## Find the player

Click the island in the middle of the bar. The music is the first tab of the panel that opens, also when nothing plays. The player works with any app that speaks MPRIS, the standard Linux media interface: Spotify, browsers playing YouTube, mpv, Strawberry, Amberol and most others.

## Start the last song again

Pentad remembers the last song any player played: its cover, title, artist, the app, and the place where you paused it. That survives closing the app and restarting the computer.

- **Play** starts the song's app (Spotify, for example) and presses play as soon as its player appears, within 20 seconds. Most apps pick up where they stopped.
- A song from a browser tab or a file opens its own link or file instead.
- The line under the title says **stopped at 1:23** when you paused it there. If the app closed while it was playing, there is no reliable place, so the time is left out.

Before anything has played, the player says **Nothing playing** and the sources carry their names.

## Choose your music sources

Open **Settings → Sound → Player → Music sources**, or press **+** under the player. Ready-made sources:

| Source | Opens |
| --- | --- |
| **Music** | your local music player |
| **Spotify** | the Spotify app, or open.spotify.com |
| **YouTube Music** | the desktop app (also the Flatpak), or music.youtube.com |
| **Deezer** | the app, or deezer.com |
| **Tidal** | tidal-hifi, or listen.tidal.com |
| **SoundCloud** | soundcloud.com |
| **Apple Music** | Cider, or music.apple.com |
| **Bandcamp** | bandcamp.com |

An installed app wins over the website: Pentad tries the native app, then the Flatpak, then the link. Each source has a switch; the ones you switch on appear under the player.

## Add your own source

Press **Add a source** and give it:

- a **name**, shown on the card, and
- an **app** (its desktop entry, such as `org.gnome.Rhythmbox3` or `com.github.th_ch.youtube_music`) **or** an `https://` link, such as your Plex, Jellyfin or Navidrome web player, or a radio station.

Your own sources get a plain mark and can be removed with **Remove**. To find an app's desktop entry name, look in `/usr/share/applications` or `~/.local/share/flatpak/exports/share/applications`, and drop the `.desktop` ending.

## Troubleshooting

- **Play opens the app but the music doesn't start**: the app took longer than 20 seconds to register its player, or doesn't take a play command at start. Press play once in the app; the next time usually works.
- **A web player isn't remembered**: browsers report a tab's media only while it plays. Play something for a few seconds so the player sees it.
- **The song's cover is missing**: the app didn't send one. Spotify and YouTube Music do; some local players only send it when the file has embedded art.

## Related

- [Features](/docs/features/): the island and the panel under it.
- [Configuration](/docs/configuration/): the `musicSources` setting in `interface.json`.
