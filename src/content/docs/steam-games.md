---
title: "Steam on Linux with Pentad: ProtonDB ratings, achievements, save backups and your week in games"
nav: Steam integration
description: "See a game's ProtonDB rating and Proton version before you press Play, a shelf of your Steam achievements, automatic save backups before updates, friends starting games and a weekly recap card."
---

Pentad reads what Steam already keeps on your computer and puts it where you look before and after a game. The game hub (**Alt+Z**, or the guide button on a gamepad) shows each Steam game's ProtonDB rating, the Proton version it starts with and your achievements. Before a game or its Proton updates, Pentad packs your saves. On Monday it offers a card of last week's play, and if you add a Steam key, the island tells you when a friend starts a game.

![The week in games card: 15 h 40 min played from 7 to 13 December, Counter-Strike 2 at 63 percent, hours per day, 11 sessions, the longest 3 h 12 min, 14 clips, 6 highlights and the latest session ending at 01:25](../../assets/docs/integrations/week-in-games.png)

Everything on this page is new in Pentad 0.4.0. Until that release is out, try it on the dev channel: `pentad channel dev`.

## ProtonDB rating and Proton version on the game page

Open the game hub, go to **Games** and pick a Steam game. Next to its play time the page shows two more facts:

- the game's **ProtonDB tier** (Platinum, Gold, Silver, Bronze, Borked), from the reports other Linux players send to ProtonDB;
- the **Proton version** Steam starts it with: the game's own choice in its Properties, or your default.

When the rating says something you can act on, the page adds one tip: the game doesn't start (Borked), it runs poorly (Bronze, so try Proton Experimental or GE-Proton), or the recent reports are two tiers worse than the overall rating, which usually means an update broke something.

Only the game's Steam app id is sent to ProtonDB. The answer is kept for a week in `~/.cache/pentad/protondb` and used offline.

To change the Proton version, right-click the game in Steam → **Properties → Compatibility**. GE-Proton comes from [ProtonUp-Qt](https://davidotek.github.io/protonup-qt/) or the AUR package `proton-ge-custom-bin`.

## Steam achievements on the game page

A Steam game with achievements gets a trophy shelf on its page:

- a ring with how many you unlocked out of all;
- the **rarest** one you have, with the share of all players who have it too;
- the **last** one you unlocked, and when;
- the pictures: half are your newest unlocked ones in color, the rest are the locked ones most players have, in grey. A hidden achievement keeps its secret, as in Steam.

No Steam key or sign-in is needed. Names, descriptions and what you unlocked come from Steam's own cache on your disk. The pictures and the shares of players are fetched by the game's app id alone and kept for a day; offline, the shelf shows empty places and no shares. Other stores don't keep achievements on the computer in a form Pentad can read reliably, so their games have no shelf.

## Back up saves before an update

A game update or a new Proton can break a save. With **Settings → Games → After a game → Back up saves before updates** on (it is on by default), the first time a Steam game starts after the game or its Proton changed, Pentad first packs:

- the game's Steam Cloud saves on your disk (`~/.local/share/Steam/userdata/<you>/<appid>`), and
- the Windows user folder inside its Proton prefix (`drive_c/users/steamuser`), where most games keep their saves, without caches and temporary files.

The archive goes to `~/.local/share/pentad/save-backups/<appid>/`, named by date and reason (`update` or `proton`). The newest five are kept. A notification tells you it is done. Saves larger than 2 GB are skipped.

The backup runs through Pentad's launch option, `pentad play -- %command%`, which Pentad adds to your Steam games by itself while the setting is on. Steam must be closed for that, so Settings says **Quit Steam to finish** until you do.

**To restore**, close the game, find the archive's app id folder and unpack it over the old place:

```sh
cd ~/.local/share/pentad/save-backups/730
ls                                    # pick the archive from before the update
tar -tzf 2026-12-14_update.tar.gz | head   # see what's inside first
```

The archive keeps the paths, so you can see where each file belongs before you copy it back.

## Your week in games

On Monday, or the first day after it that you are not in a game, the island offers last week's card once. Press it and the game hub opens on **Stats** with the card: hours played and how that compares with the week before, the game you played most and its share, hours per day, sessions, the longest one, clips, highlights and how late the latest session ended.

- **Save picture** writes it at 1600 × 900 as `week-<monday>.png` into your clips folder, ready for a chat or a story.
- **To phone** sends that picture to your phone through KDE Connect.

It needs **Play time** on. Turn the card off with **Your week in games on Monday**.

## Break reminders that wait for the round

**Settings → Games → Play time → Break reminder** reminds you after 1, 1.5, 2 or 3 hours of play without a ten-minute pause. The bar comes back over the game for a few seconds with the reminder; nothing pops up in the middle of the screen. **Late reminder** reminds you once a night after 22:00, 23:00, midnight or 01:00.

In a game whose [adapter](/docs/games/#game-adapters) reports rounds, such as Counter-Strike 2, a break reminder that comes due waits for the round to end, for at most five minutes. The late reminder doesn't wait.

## Friends playing

Turn on **Settings → Games → Friends playing**, and when a Steam friend starts a game while you are not playing, the island says who started what. Press it and Steam opens your chat with them.

This one needs a Steam Web API key, because the friend list is only online:

1. Get a key at [steamcommunity.com/dev/apikey](https://steamcommunity.com/dev/apikey) (any domain name will do).
2. Save it:

   ```sh
   mkdir -p ~/.config/pentad
   echo 'YOUR_KEY' > ~/.config/pentad/steam-api-key
   chmod 600 ~/.config/pentad/steam-api-key
   ```

Pentad asks Steam every three minutes, only while no game is open, and tells you about each friend and game at most once in 30 minutes. If your friends list is private in your Steam privacy settings, Steam refuses and Settings says so.

## Related

- [Games](/docs/games/): game mode, the game hub and per-game graphics.
- [Game crashes and stutters](/docs/game-crashes/): why a game crashed, in plain words.
- [Instant replay](/docs/instant-replay/): clips, the replay timeline and sending clips to a phone.
