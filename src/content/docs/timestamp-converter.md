---
title: Convert a Unix timestamp to a date on Linux
nav: Timestamp converter
description: Turn Unix seconds or milliseconds into a local date, or an ISO 8601 or RFC 2822 date into Unix time, with Pentad's Timestamp converter.
---

To convert a Unix timestamp to a date with Pentad, press **Super+T**, open **Timestamp converter** and paste the number. You get the moment in your local time, how long ago it was, ISO 8601 in UTC, and Unix seconds and milliseconds, each with its own copy button. It works the other way too: paste a date and get the Unix time.

![Timestamp converter with 1765843200 pasted in, showing the local date, the relative time, ISO 8601 and Unix seconds and milliseconds](../../assets/docs/tools/timestamp.png)

## Use it

1. Press **Super+T** and open **Timestamp converter** (section *Convert*), or type `unix` or `epoch`.
2. Paste into **Unix time, ISO 8601 or RFC 2822**.
3. Copy the row you need.

The readout for `1765843200`, read in Berlin:

| Row | Value |
| --- | --- |
| Local, UTC+01:00 | `2025-12-16 01:00:00` |
| Relative | `1 year ago` (counted from now) |
| ISO 8601 UTC | `2025-12-16T00:00:00.000Z` |
| Unix seconds | `1765843200` |
| Unix ms | `1765843200000` |

## What it understands

- **Unix seconds**, as in most logs and databases: `1765843200`.
- **Unix milliseconds**, as JavaScript and many APIs give them: `1765843200000`. Pentad tells them apart by size: a number of eleven or more digits is read as milliseconds.
- **ISO 8601**: `2026-12-18T09:30:00Z` or `2026-12-18T09:30:00+02:00`.
- **RFC 2822**, the format of email headers: `Fri, 18 Dec 2026 09:30:00 +0200`.

## Examples

- **A log line** says `ts=1765843200`. Paste the number: was it before or after the deploy?
- **A JWT** has `exp: 1797465600`. [Encode / decode](/docs/encode-decode/) shows it already, or paste it here for the local time.
- **A cron job** needs the Unix time of next Monday 09:00: type `2026-12-21T09:00:00+01:00` and copy the seconds.

## Faster: with a key

The **Convert timestamp** [instant text action](/docs/instant-text-actions/) turns a selected Unix time into your local date, or a selected date into Unix seconds, straight to the clipboard.

## Related

- [How the Tools panel works](/docs/tools/)
- [Unit converter](/docs/unit-converter/)
