---
title: "Local AI assistant on Linux: chat with your desktop through Ollama in Pentad"
nav: AI assistant and models
description: "Ask Pentad in plain words to change a setting or close a frozen app. Runs on a local Ollama model or a cloud provider you choose, with every change undoable and nothing run in a shell."
---

Pentad's left panel can take a request in your own words: "make the bar transparent", "remind me to take a break every hour and a half", "what is eating my memory?". The assistant answers in a chat, changes the setting for you and puts an **Undo** button right under the change. It runs on a model you choose, and the simplest choice is a local [Ollama](https://ollama.com) model, so nothing leaves your computer.

![A chat in Pentad's left panel: a request for a break reminder every hour and a half, a change card showing Break reminder 2 h to 1.5 h with Undo, and a request to close a frozen Steam with a Close Steam card waiting for a click](../../assets/docs/integrations/assistant-chat.png)

<figure class="demo tall"><video src="/docs/video/assistant-chat.mp4" poster="/docs/video/assistant-chat.jpg" autoplay muted loop playsinline preload="metadata" aria-label="The assistant changes a setting, the change is undone, then closing Steam waits for a click"></video><figcaption>"Make the bar transparent" runs at once and is undone with one click; closing Steam waits for a click. Rendered from Pentad's code.</figcaption></figure>


The assistant and the model chip are new in Pentad 0.4.0. Until that release is out, try them on the dev channel: `pentad channel dev`.

## What it can and can't do

The model never gets a shell, your files or the network. It can only name actions from a short, fixed list, and Pentad decides what each one may do:

| Kind | Examples | What happens |
| --- | --- | --- |
| **Read** | find a setting, open Settings at it, memory and load, the apps using the most CPU and memory | runs at once, changes nothing |
| **Change** | a setting of the theme, layout, bar and panels, Spotlight, wallpaper or displays | runs at once, is written to the change journal, **Undo** is one click |
| **Confirm** | close an app, suggest a restart | waits for your click on a card Pentad draws itself |

Some limits are built in:

- **Display changes go back by themselves after 15 seconds** unless you press **Keep**, so a resolution your monitor can't show never leaves you with a black screen.
- It can only close your own apps that aren't protected, and only after you click **Close** on the card. The card states facts Pentad read itself, such as "Not answering for 40 s · 1.3 GB of memory", not the model's words.
- Once text from outside the chat enters it (a process name, for example), every further change in that chat waits for a click.
- The model settings, keys and the assistant's own settings are out of its reach. So is anything that weakens a protection, such as the password dialog.
- At most 20 changes per chat in 10 minutes. Past that, every change waits for a click.

## Set up a model in one click

1. Install Ollama and pull a chat model:

   ```sh
   sudo pacman -S ollama          # ollama-rocm or ollama-cuda for the graphics card
   sudo systemctl enable --now ollama
   ollama pull qwen3.5:9b
   ```

   Any chat model works. A model of 7 to 14 billion parameters answers well on a graphics card with 8 to 16 GB of memory; a small one like `qwen3.5:0.8b` runs on almost anything but understands less.

2. Open the left panel (**Super+T**). With no model set, a card names the model your Ollama would use and offers **Use Ollama**. Press it. Pentad adds Ollama as a provider and binds the chat model, the smallest model as the fast one and an embedding model if you have one.

3. Type a request and press **Enter**. While the field also finds tools, **Ctrl+Enter** always sends it to the assistant.

**Another model** on the same card opens the Models page instead, for a cloud provider or a different server.

## Switch the model from the field

The model that answers shows as a small chip at the end of the field. Click it for a list of the chat models of all your providers, local ones first, grouped by provider. Pick one and the next answer comes from it. **Add models and keys…** at the end of the list opens Settings.

## The Models page

**Settings → Behavior → Models** is the one place for every AI model Pentad uses: the assistant, the chat widget, Translate and any widget that asks for a model.

- **Providers**: Ollama, any OpenAI-compatible server (llama.cpp, LM Studio, vLLM, OpenAI itself), Anthropic, Gemini and OpenRouter. A server on your computer shows green, a remote one amber.
- **Keys** go into the system keyring (GNOME Keyring or KWallet, through `secret-tool`), or you name an environment variable. A key is never written into a config file, and the field clears as soon as you save it.
- **Roles**: pick a model for **chat**, **fast**, **vision**, **embed** and **translate**. Each list shows the model's size and what it can do (vision, tools, thinking). **Warm up** loads a local model now so the first answer doesn't wait.
- **Installed models** lists your Ollama models with their size. A model larger than your graphics memory is marked.
- A meter shows how the graphics memory splits between loaded models, everything else and free memory.
- **Privacy and access**: the **local only** switch refuses every cloud model for everything. Widgets from other people get a cloud model only if you switch **cloud allowed** on for that widget.

A local model whose server is down is reported as unavailable. Pentad never quietly sends the request to a cloud model instead.

## Undo, Activity and chats

Every settings change, from the assistant or from the Settings window, lands in the **Activity** list of the left panel with its own **Undo**. A chat has **Undo all** at the top for every change it made. If you changed the same setting again by hand since, Undo tells you instead of overwriting it.

When the assistant helps with a problem ("my sound crackles"), it keeps a small case: what it tried and whether it helped. After an attempt it asks how it went: **Helped**, **No change** or **Worse**. Anything but **Helped** rolls the attempt back, so the next try starts clean, and the next time something similar happens it starts with what worked before.

Chats are kept in `~/.local/state/pentad/threads.json`, the last 30 of them.

## Turn the chat off

If you want the left panel to be only tools, switch off **Settings → Widgets → Left panel → Chat with Pentad**. The field then only searches tools, and nothing you type there goes to a model.

## Troubleshooting

- **"Set up a model to ask Pentad"** stays even with Ollama installed: check that it runs (`systemctl status ollama`) and holds at least one chat model (`ollama list`).
- **Answers are slow the first time**: the model is loading into memory. **Warm up** on the Models page, or keep a role loaded longer with its keep-alive time.
- **A cloud provider says the key is missing** while you stored it: a locked keyring looks the same as a missing key. Unlock it (signing in usually does) and try again.
- **The assistant says it can't do something**: it can only change Pentad's own settings and close your apps. For anything else it tells you where to look.

## Related

- [Tools panel](/docs/tools/): the panel the chat lives in.
- [Translate](/docs/translate/): uses the translate role when you set one.
- [Configuration](/docs/configuration/): where `models.json` and the other files live.
