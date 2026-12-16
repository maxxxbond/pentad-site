---
title: Remove trailing spaces and extra blank lines from text
nav: Text cleaner
description: Clean pasted text with Pentad's Text cleaner - trailing spaces and tabs, Windows line endings and blank lines at the start and end - live as you type.
---

Pentad's **Text cleaner** tidies text you copied from a PDF, a web page, a terminal or an email. It removes spaces and tabs at the end of every line, turns Windows (`CRLF`) and old Mac (`CR`) line endings into plain Linux ones, and drops empty lines at the start and the end. The clean text appears as you type or paste, with the character count before and after.

![Text cleaner with pasted text on top and the cleaned text below, showing how many characters were removed](../../assets/docs/tools/text-cleaner.png)

## Use it

1. Press **Super+T** and open **Text cleaner** (section *Text*), or type `trim` or `whitespace`.
2. Paste or drop text into **Paste or drop text**. Up to 64 KiB.
3. Read the clean text below. It updates on every keystroke; there is no button to press.
4. **Copy** it, or **Use in another tool**.

## When it helps

- **Code from a chat or a web page** often carries trailing spaces that show up as noise in a Git diff. Clean it before you paste it into your editor.
- **A file from Windows** has `CRLF` line endings that break shell scripts with `/bin/bash^M: bad interpreter`. Paste the script, copy it back clean.
- **Text from [Image text](/docs/text-recognition/) or a PDF** comes with stray blank lines around it. Send it here with **Use in another tool**.

Text cleaner never changes the words, the spaces between words or the blank lines inside the text. It only touches the ends.

## Faster: with a key

The **Clean up** [instant text action](/docs/instant-text-actions/) does the same to the selected text and puts the result on the clipboard.

## Related

- [Text case](/docs/text-case/)
- [How the Tools panel works](/docs/tools/)
