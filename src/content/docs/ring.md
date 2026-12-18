---
title: "Pie menu on Linux: the Ring and the shelf at the pointer in Pentad"
nav: Ring and shelf
description: "A radial menu of your own actions on Hyprland: hold Super+` or a mouse button, flick toward a piece, let go. Plus a shelf at the pointer for dragging files between apps."
---

The Ring is a round menu of your own actions that opens right where the pointer is. Hold **Super+`** (the key under Esc) or a mouse button you pick, move a little toward a piece and let go: the piece runs. Eight places sit around the pointer, and each one can start an app, run a Pentad action, run a command, press keys in the window you were in, or open a group of up to five more pieces.

![The Ring open over a desktop: eight round pieces around the pointer, the Capture group opened outward with its five pieces and the label Copy text under the one being pointed at](../../assets/docs/integrations/ring.png)

<figure class="demo"><video src="/docs/video/ring.mp4" poster="/docs/video/ring.jpg" autoplay muted loop playsinline preload="metadata" aria-label="The Ring opens at the pointer, the Capture group fans out and Copy text runs, then a flick to Spotlight"></video><figcaption>Two flicks: to Copy text in the Capture group, then to Spotlight. Rendered from Pentad's code.</figcaption></figure>


The Ring and the shelf are new in Pentad 0.4.0. Until that release is out, try them on the dev channel: `pentad channel dev`.

A new ring comes filled with Pentad's own actions, so it works on any machine: the Board, a **Capture** group (screenshot to edit, window screenshot, copy text from the screen, record, color picker), clipboard history, a **Selected text** group (translate, clean up, upper case, format JSON), the shelf, a **Pentad** group (Tools panel, control center, Settings), Spotlight and Do not disturb.

## Open and use the Ring

1. Hold **Super+`**, or the mouse button you set in **Settings → Ring**.
2. Move the pointer toward a piece. Only the direction counts, so a short flick is enough and you don't have to stop on the piece.
3. Let go. The ring closes first and then runs the piece, so a screenshot from the ring never catches the ring itself, and the window you were in gets the keyboard back.

Other ways to use it:

- A short press without moving leaves the ring open. Click a piece.
- With the keyboard: the arrow keys go round the pieces, **Enter** runs the one in focus.
- **Esc**, a click beside the pieces, the key again or the middle of the ring close it without running anything.
- A group piece opens its pieces outside its own place. Move on to one of them and let go.

## Put the Ring on a mouse button

Gaming and office mice have spare buttons, and the Ring fits them well. In **Settings → Ring**, under **Opens with**, choose **Ring on a mouse button** and pick the button: middle, side, extra, forward, back or task button (Mouse3 to Mouse8). The keyboard shortcut keeps working next to it.

Pick a button your browser doesn't need. If the back button already goes back a page for you, the extra or task button is a better home for the Ring.

## Make the Ring yours

**Settings → Ring** shows the ring itself as a preview. Click a place to edit it:

| Kind of piece | What it does |
| --- | --- |
| **Pentad action** | Any action from Settings → Shortcuts, the same as its key: screenshot, record, Spotlight, color picker, lock… |
| **App** | Starts an installed app. Type to search. |
| **Command** | Runs a command line in a shell, like an `exec` line in your compositor's config. |
| **Keys** | Presses a key combination in the window you were in, for example Ctrl+Shift+T to reopen a tab. Hyprland only. |
| **Group** | Holds up to five pieces that open outward from its place. A group can't hold another group. |

Every piece gets a name and an icon that are **Shown on the ring**. **Start over** under **Restore the ring** puts back the ring Pentad ships.

A few rings that work well:

- **Windows**: Command pieces such as `hyprctl dispatch togglefloating`, `hyprctl dispatch fullscreen 1`, `hyprctl dispatch pin` and `hyprctl dispatch killactive`.
- **Editor keys** for an app without good shortcuts: undo, redo, save, find, comment line, each sent as keys.
- **Launch**: the five apps you open most, in a group, so the other seven places stay for actions.

## The shelf at the pointer

Press **Super+Shift+B** and a small card opens beside the pointer. It never covers the screen. What it shows depends on what you are doing:

- **While you drag something** (a file from Files, a picture from the browser, some text), the card is a drop target that says **Keep in Stash**. Drop it there. The card becomes a stack of what you collected, and you can drop more on it.
- **Drag the stack out** to carry everything in one go into another app, a chat or a folder (**Drag to move all**).
- **With nothing in hand**, the card is a short list of the newest items in the [Stash](/docs/stash/) or the clipboard history, with a switch between them. Drag an item out or click it.

This is the quick way to collect files from three folders and drop them into one email: open the shelf, drop each file on it, drag the stack into the mail.

The shell can only see a drag from another app once it reaches one of Pentad's own surfaces. So the shelf opens under the pointer and waits a moment: if your drag enters it, it becomes the target, otherwise it turns into the list.

## On other compositors

The Ring works on Niri, Sway and MangoWC too, where Pentad writes its keys as compositor binds (see [Other compositors](/docs/other-compositors/)). There it opens ready to be clicked, because Pentad can't wait for a key release, and **Keys** pieces don't work: only Hyprland lets Pentad press keys in another window.

## Troubleshooting

- **Nothing opens on Super+`**: another bind in your Hyprland config owns the key. Pick another one in **Settings → Shortcuts → Ring**, or free it.
- **The mouse button still does its old thing**: some mouse tools (Piper, the vendor's app) remap buttons before the compositor sees them. Set that button to its plain default there.
- **A Command piece does nothing**: it runs without a terminal. Test the line in a terminal first, and use full paths for your own scripts.

## Related

- [Shortcuts](/docs/shortcuts/): every action you can put on a piece.
- [Stash](/docs/stash/): where the shelf keeps what you drop on it.
- [Capture](/docs/capture/): the screenshot and recording actions.
