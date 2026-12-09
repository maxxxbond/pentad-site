---
title: Languages
description: How Pentad picks its interface language, and how to add a translation on your own computer or for everyone.
---

The interface is written in English and ships with a Ukrainian translation. It follows the system language when a translation exists, and **Settings → Language** switches it. Text without a translation stays English.

## Add a language on your computer

One catalog file is enough, and you do not touch Pentad itself:

1. Put `<code>.json` (a language tag such as `de` or `pt-BR`) in `~/.config/pentad/catalogs/`.
2. Choose it in **Settings → Language**.

The keys are the English text, the values your translation. A message the catalog does not have, or an empty translation, shows the English text, so you can translate a little at a time.

## Share it with everyone

Contributing a language is welcome and a good first contribution. The [translations guide](https://github.com/maxxxbond/pentad/blob/main/docs/development/translations.md) covers the catalog format, plurals and context, and how to send it in.

## Widgets

A widget can carry its own `catalogs/<code>.json`. For a widget's text, its own catalog wins, then yours, then Pentad's.
