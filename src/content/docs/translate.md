---
title: Translate text and screenshots on Linux
nav: Translate
description: Translate selected text with one key, translate a paragraph in the Tools panel, or translate text on the screen, with Pentad and translate-shell, DeepL or a local model.
---

To translate text on Linux with Pentad, select it in any app and press **Super+Alt+T**. The translation goes to your clipboard and the bar's island shows it for a moment. For longer text, open **Translate** in the Tools panel (**Super+T**), and for text you cannot select, draw around it with [Capture](/docs/capture/) and choose **Translate**.

![The Translate tool with a German paragraph translated into English, with the target language picker and Copy](../../assets/docs/tools/translate.png)

## What you need

```sh
sudo pacman -S translate-shell
```

`translate-shell` sends the text to an online translation service. If you would rather keep text on your machine, set a local model for the *translate* role on **Settings → Models**; Pentad then uses it instead. In safe mode Pentad never sends text out, so translation is off there.

## Translate selected text with a key

1. Select text in a browser, a document, a chat or a terminal.
2. Press **Super+Alt+T**.
3. Paste the translation wherever you need it.

The text is translated into the language of Pentad's interface. If nothing is selected, Pentad takes what is on the clipboard. Change the key in **Settings → Shortcuts → Translate**. This is one of the [instant text actions](/docs/instant-text-actions/).

## Translate in the Tools panel

1. Press **Super+T** and open **Translate** (section *Text*).
2. Type, paste or drop the text into **Text to translate**. Up to 64 KiB.
3. Pick the language under **To**: English, German, Spanish, French, Polish or Ukrainian. The source language is detected for you.
4. Press **Translate**.

**Copy** the result, or **Use in another tool** to clean it or change its case. Text you recognized from a picture with [Image text](/docs/text-recognition/) can be sent here with the same button.

## Translate text on the screen

For a menu in another language, a sign in a video or a screenshot someone sent you:

1. Press the **Capture** button on the bar.
2. Draw around the text.
3. Choose **Translate** in the action bar.

Pentad reads the text and translates it. Screen translation has its own settings in **Settings → Bar → Tools → Translate text**: the service (*DeepL* or *trans*) and the target language. DeepL needs an API key: save it in a file and point **DeepL key file** at that file, so the key never sits in Pentad's config.

## Troubleshooting

- **"Translation is off in safe mode".** Leave safe mode, or use a local model.
- **"The translation service is busy".** Wait a moment and try again; online services limit fast repeats.
- **"The translation did not finish in time".** Check the network, or translate a shorter piece.

## Related

- [Instant text actions](/docs/instant-text-actions/)
- [Text recognition](/docs/text-recognition/)
