---
title: Install Pentad on an existing Linux system
nav: Install
description: Install Pentad on Arch Linux with one command, by hand from its signed repository, or from a tarball or source on any distribution.
---

For full feature support, use **Hyprland**, **Quickshell 0.3.2 or newer** (with the Qt 5 Compatibility and Qt SVG modules) and **Python 3**. Niri, Sway and MangoWC have [experimental support with fewer features](/docs/other-compositors/). Optional programs enable individual features; a missing one turns off only the feature that uses it. The Geist typeface and three wallpapers ship with Pentad.

> **Starting from Windows?** Use the [Linux dual-boot guides](/install/). If you only want to try Pentad, the [live USB image](/try/) boots Hyprland from a stick without installing anything.

## Quick start on Arch Linux

If you don't want to run a downloaded shell script, use the [manual pacman instructions](#the-same-steps-by-hand). The optional installer below adds the signed package repository, runs a full system update and replaces the stock `quickshell` package if it is installed:

```sh
curl -fsSL https://maxxxbond.github.io/pentad/install.sh | sh
```

The script shows what it is about to do and waits for your yes. Running it again changes nothing. It:

- checks the signing key's fingerprint (`17F12EB62F7BC091FE25022500326A8AA7050737`) and trusts it;
- adds `[pentad]` to `/etc/pacman.conf`;
- installs `pentad` with `pentad-quickshell`;
- on a system with nothing but `base`, also installs Hyprland, kitty and `noto-fonts`.

Then start Hyprland from the TTY and continue with [First steps](/docs/first-steps/):

```sh
start-hyprland
```

### Why pentad-quickshell

Quickshell uses private parts of Qt, so a build made for the previous Qt can crash the shell after a Qt update, and Arch's own `quickshell` package is rebuilt only some time later. `pentad-quickshell` is Quickshell rebuilt for every Qt release in Arch, usually within an hour or two, and replaces that package. If Qt and Quickshell ever disagree anyway, pacman says so right after the update and tells you what to run.

## The same steps by hand

Import the public key and display its full fingerprint:

```sh
curl -fsSL https://maxxxbond.github.io/pentad/pentad.asc | sudo pacman-key --add -
sudo pacman-key --finger 17F12EB62F7BC091FE25022500326A8AA7050737
```

Compare the fingerprint with the one in the [versioned project README](https://github.com/maxxxbond/pentad/blob/v0.4.0/README.md#install). If they differ, stop. Only after a match, trust that key locally:

```sh
sudo pacman-key --lsign-key 17F12EB62F7BC091FE25022500326A8AA7050737
```

Add these two lines at the end of `/etc/pacman.conf`:

```ini
[pentad]
Server = https://maxxxbond.github.io/pentad/$arch
```

Install, and answer yes when pacman offers to replace `quickshell`:

```sh
sudo pacman -Syu --needed pentad pentad-quickshell hyprland kitty noto-fonts
```

The repository has `x86_64` packages of each release.

## Other ways

| You have | Do this |
| --- | --- |
| Arch with your own Hyprland config | The same one-line command. It leaves an installed Hyprland alone. Then run `pentad setup` inside Hyprland. |
| Arch, and you want the newest commit | `git clone https://github.com/maxxxbond/pentad.git`, then `cd pentad/packaging/arch && makepkg -si`. This builds `pentad-git` from `main` and replaces `pentad`. Pull and run `makepkg -si` again to update. |
| No build tools | Unpack `pentad-<version>.tar.gz` from the releases, enter the folder and run `packaging/install.sh`. |
| Any other distribution | Run `packaging/install.sh` in a clone. It needs Node.js while installing, not pnpm. |

`packaging/install.sh` installs into `~/.local` without sudo. With `sudo` it installs into `/usr/local`, and `--prefix DIR` picks another place. If `~/.local/bin` is not in your `PATH`, the installer tells you how to add it. On Arch it offers to install anything Pentad cannot start without; elsewhere it names what to install.

## Check what Pentad finds

```console
$ pentad doctor
Pentad doctor

Required
  ok       Pentad files
  ok       Quickshell 0.3.2
  ok       Hyprland
  …
Features
  ok       Screenshots
  missing  Screen recording: needs wf-recorder
  …
```

On Arch it ends with the `pacman` command that installs whatever is missing, and `pentad doctor --install` runs it for you after asking. Elsewhere it names the programs to install.

## Update

- **From the pacman repository:** Pentad updates with the rest of the system, `sudo pacman -Syu`. The updates icon in the bar shows a new release like any other package. Restart Pentad afterwards with `pentad restart`, or log out and back in.
- **With `packaging/install.sh`:** run `pentad stop`, install the new version the same way, then `pentad start`.

## Uninstall

Run `sudo pacman -R pentad` (or `pentad-git`), or `packaging/install.sh --uninstall` with the same prefix you installed with. Your settings stay in `~/.config/pentad`. If you ran `pentad setup`, run `pentad setup --undo` first to give your Hyprland config back exactly as it was.

Packagers: the [packaging notes](https://github.com/maxxxbond/pentad/blob/main/packaging/README.md) have the install layout and the full dependency list.
