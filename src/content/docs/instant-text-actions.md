---
title: Clean, convert and translate selected text with a key
nav: Instant text actions
description: "Pentad's instant text actions change selected text with one shortcut: translate, clean up, UPPERCASE, Title Case, decode Base64, format JSON, convert colors and timestamps."
---

Instant text actions change the text you selected in any app with one key, without opening a window. Select the text, press the action's key, and the result is on your clipboard; the island on the bar says what happened and shows the first line of it. Pentad, a Hyprland shell, has nine of them. Only Translate has a key out of the box (**Super+Alt+T**); you give the others the keys you like in **Settings → Shortcuts**.

## The actions

| Action | Selected text | Clipboard gets |
| --- | --- | --- |
| **Translate** | `Guten Morgen, wie geht's?` | `Good morning, how are you?` (into the interface language) |
| **Clean up** | text with spaces at line ends and empty lines around it | the same text, trimmed, with plain line endings |
| **UPPERCASE** | `release notes` | `RELEASE NOTES` |
| **lowercase** | `README.MD` | `readme.md` |
| **Title Case** | `the quick brown fox` | `The Quick Brown Fox` |
| **Decode** | `SGVsbG8sIHdvcmxkIQ==` | `Hello, world!` |
| **Format JSON** | `{"name":"pentad","sections":5}` | the same JSON, indented by two spaces |
| **Convert colour** | `#2bb673` | `rgb(43, 182, 115)`; any other notation gives the hex code |
| **Convert timestamp** | `1765843200` | the local date and time; a date gives Unix seconds |

**Decode** recognizes the encoding by itself: a JWT, URL encoding (`%20`), hex, Base64 or HTML entities (`&amp;`). If it cannot tell, the island says *Could not detect an encoding*.

## Set it up

1. Open **Settings → Shortcuts** (or press **Super+,** and pick *Shortcuts*).
2. Find the action under *Text*.
3. Click the row and press the keys, for example **Super+Alt+U** for UPPERCASE.

Pentad applies the key to Hyprland while it runs and does not edit your Hyprland config. If a key is already used by your config, the row says which bind has it. See [Shortcuts](/docs/shortcuts/).

## Use it

1. Select text in a browser, editor, terminal or chat.
2. Press the action's key.
3. Paste with Ctrl+V.

With nothing selected, the action works on what is on the clipboard. So the workflow "copy, press the key, paste" works too, in apps that do not share their selection.

Everything except Translate runs inside the shell, instantly and offline. Translate needs `translate-shell` or a local model, see [Translate](/docs/translate/). The limit is 256 KiB of text.

## Examples from daily work

- **A shouting headline.** Select `BREAKING: SERVERS DOWN`, press lowercase, then Title Case for `Breaking: Servers Down`.
- **A token in a log.** Select a Base64 blob in a terminal, press Decode, paste it into a note.
- **A config value.** A designer sends `rgb(43, 182, 115)`; Convert colour gives `#2bb673` for your CSS.
- **When did this happen?** Select `1765843200` in a database dump and Convert timestamp shows the date in your time zone.

## Related

- [Text case](/docs/text-case/), [Encode / decode](/docs/encode-decode/), [Text cleaner](/docs/text-cleaner/), [Color converter](/docs/color-converter/), [Timestamp converter](/docs/timestamp-converter/), [JSON formatter](/docs/json-and-yaml/): the same jobs in the Tools panel, with every option.
