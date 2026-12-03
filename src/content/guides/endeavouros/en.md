---
title: "EndeavourOS next to Windows: a first install with Hyprland + Pentad"
description: "Step by step, nothing skipped: preparing Windows, the USB stick, BIOS, the EndeavourOS graphical installer for dual boot, GRUB with Windows in the menu, Hyprland in one command and the Pentad desktop."
date: 2026-12-03
tags: [linux, endeavouros, calamares, dual-boot, hyprland, pentad]
---


This guide is for people installing Linux for the first time who do not want to lose Windows. At the end you will have:

- Windows still in place, booting exactly as before;
- EndeavourOS next to it, with a GRUB menu at power-on to pick the system;
- EndeavourOS with Hyprland and the [Pentad](https://github.com/maxxxbond/pentad) desktop, your keyboard layout, and every Pentad feature ready.

The screenshots come from a virtual machine: Windows 11, a 100 GB disk, 50 GB given to Linux. On a real PC the screens are the same; only the BIOS and the disk names differ.

> **Time:** about an hour, 10–15 minutes of which is just waiting for downloads.
> **You need:** a USB stick of 8 GB or more (it will be wiped), internet (a cable is best: the EndeavourOS installer downloads packages), and at least 50 GB of free space on the Windows disk.

> **Why EndeavourOS?** It is Arch Linux with a graphical installer and a friendly community. Hyprland is not among the installer’s ready desktops, so we install the system without a desktop and add Hyprland with one command after the first login. Other routes: [Arch via archinstall](/install/arch/) and [CachyOS](/install/cachyos/).


## 1. Prepare Windows

Everything in this section happens in Windows, before the USB stick.

### 1.1. Back up

Partitioning is safe in itself, but one mistake at “which disk to format” costs all your data. Copy anything important to an external drive or the cloud.

### 1.2. Check that the PC runs in UEFI mode

`Win+R` → `msinfo32` → Enter. The **BIOS Mode** line must say **UEFI**.

![msinfo32: BIOS Mode UEFI](img/01-msinfo-uefi.png)

If it says **Legacy**, stop: this guide is written for UEFI. PCs made after 2015 are almost always UEFI.

### 1.3. BitLocker

Open **Command Prompt as administrator** (Start → `cmd` → right-click → “Run as administrator”) and type:

```
manage-bde -status C:
```

![manage-bde: Fully Decrypted, Protection Off](img/02-bitlocker-status.png)

- **Fully Decrypted / Protection Off**: all good, carry on.
- **Encrypted / Protection On**: save your recovery key (Settings → Privacy & security → Device encryption, or aka.ms/myrecoverykey for a Microsoft account). Otherwise, after the boot loader changes, Windows may ask for that key and will not let you in without it. The simplest option is to turn encryption off for the install: `manage-bde -off C:` and wait for **Fully Decrypted**.

### 1.4. Turn off Fast Startup

In the same window:

```
powercfg /h off
```

![powercfg /h off](img/03-powercfg-h-off.png)

This turns off hibernation and Fast Startup with it. With Fast Startup on, Windows never fully shuts down and leaves the disk “in use”; Linux could then damage those files or not see them.

### 1.5. Free up space for Linux

`Win+R` → `diskmgmt.msc`. Find the disk that holds **C:**.

![Disk Management: before shrinking](img/04-diskmgmt-before.png)

Right-click **C:** → **Shrink Volume…**.

![Shrink Volume](img/05-shrink-menu.png)

In “Enter the amount of space to shrink in MB” type the size in megabytes: **51200** is 50 GB. 50 GB is a comfortable minimum; if you have room, take 100 GB or more.

![Shrink dialog](img/06-shrink-dialog.png)

After “Shrink”, a black **Unallocated** bar appears next to C:. **Do nothing with it** and do not create a partition: the installer will partition it.

![50 GB of unallocated space](img/07-unallocated-50gb.png)

> If Windows lets you shrink less than you need, the page file or restore points are usually in the way. Turn them off for a while, reboot and try again.

---

## 2. The bootable USB stick

1. Download the ISO from [endeavouros.com](https://endeavouros.com/) (the Download button, pick a mirror near you). The file is called `EndeavourOS_Titan-Nova-2026.08.15.iso` or newer, about 3.9 GB.
2. Write it to the stick:
   - **[Rufus](https://rufus.ie)**: choose the stick and the ISO, partition scheme **GPT**, target system **UEFI**, and **DD** write mode if Rufus asks.
   - **[Ventoy](https://ventoy.net)**: install Ventoy on the stick once, then just copy ISO files onto it. Handy if you want to try several distributions.

> Everything on the stick will be erased.

---

## 3. BIOS: Secure Boot and booting from USB

1. Restart the PC and enter the BIOS/UEFI. It is usually **Del** or **F2** right after power-on; laptops sometimes use **F1**, **F10** or **Esc**.
2. Find **Secure Boot** (Boot or Security tab) and set it to **Disabled**. Do not count on the EndeavourOS image booting with Secure Boot on: the simplest is to turn it off for the install. Windows runs fine without Secure Boot.
3. Save (F10) and restart.
4. Open the **Boot Menu**: **F12** (Dell, Lenovo, Gigabyte), **F8** (ASUS), **F11** (MSI, ASRock), **Esc** (HP). Pick the stick marked **UEFI**.

> On some Intel laptops the disk runs in **RST/RAID** mode and Linux cannot see it. Then SATA Mode in the BIOS has to be switched to **AHCI**. Before doing that, search “AHCI switch Windows safe mode” for your model, or Windows will stop booting.

---

## 4. The EndeavourOS live system

In the USB menu keep the first entry, **EndeavourOS with open source drivers: All GPUs**: it starts by itself in a few seconds. The second entry, **with NVIDIA drivers**, is only for NVIDIA RTX cards (Turing and newer) if the first entry leaves the screen black.

![USB boot menu](img/10-live-boot-menu.png)

A live KDE desktop loads with the **Welcome** window. Wired internet works right away. For Wi-Fi click the network icon at the bottom right and pick your network.

Click **Start the Installer**.

![Welcome](img/11-welcome-app.png)

The installer asks for the install method. Choose **Online**: only it lets you pick the desktop (including “no desktop”), and the system installs up to date. **Offline** always installs KDE.

![Online or Offline](img/12-online.png)

---

## 5. The installer step by step

The installer (Calamares) is a window with steps on the left: **Welcome → Location → Keyboard → Desktop → Packages → Bootloader → Partitions → Users → Summary → Install → Finish**. The **Next** button is at the bottom right.

### Welcome

The installer may open in another language (it guesses from your IP; ours came up in German). Pick **American English** in the list at the bottom: after Deutsch press the down arrow a few times. Other languages are there too, but English names are easier to search for, and we will switch the desktop language in Pentad.

![Welcome: American English](img/13-installer-welcome.png)

### Location

Click the map near your city so that the **Zone** field shows it. The installer switches the date and number format to your region by itself.

![Location: Europe/Kyiv](img/14-location-kyiv.png)

### Keyboard

Keep **English (US)**. We will add your own layout and the switching keys in Pentad with one click.

### Desktop: No Desktop

Hyprland is not on this list. Pick the top entry, **No Desktop**.

![Desktop: No Desktop](img/16-no-desktop.png)

Why this and not, say, KDE: Pentad is the desktop, and any ready-made environment brings its own panel, notifications and login screen that you would have to remove later. “No Desktop” installs a clean system, and we add Hyprland with one command after the first login (section 7). The installer warns you plainly: the system starts in text mode. That is normal, and it happens only once.

### Packages

Change nothing here. Even without a desktop, **Desktop-Base + Common packages** is ticked: networking (NetworkManager), sound, fonts, Bluetooth, plus `git` and the build tools Pentad needs. Firefox gets installed too.

![Packages](img/17-packages.png)

### Bootloader: choose Grub

**Systemd-boot** is on by default.

![Default bootloader: Systemd-boot](img/18-bootloader-default.png)

Switch to **Grub**.

![Bootloader: Grub](img/19-bootloader-grub.png)

Why: systemd-boot puts the Linux kernel right on the EFI partition, and the EFI partition Windows creates is often only 100 MB, so the kernel with its initramfs may not fit. GRUB keeps the kernels in the Linux partition and puts just a few small files on the EFI partition. The installer says so itself: GRUB is the choice if you “need to use a smaller EFI partition”. In our VM, after the install, the 100 MB EFI partition had 31 MB in use, Windows’ boot loader included.

### Partitions: the step that matters most

The installer offers four options.

![Partitioning options](img/20-partitions-options.png)

- **Install alongside** shrinks the Windows partition. We do not need that: we already freed the space.
- **Erase disk** wipes the whole disk, Windows included. **Never choose it.**
- **Manual partitioning** is manual partitioning. Not needed here.
- **Replace a partition** is the one we want.

Choose **Replace a partition**, then click the purple **Free Space** block (50 GiB) on the **Current** bar at the bottom. The **After** bar shows it becoming an `endeavouros` partition with `ext4`, while the Windows partitions (`sda1`, `sda2`, `sda3`, `sda4`) stay as they were. The line **EFI system partition: /dev/sda1** means GRUB goes into the same EFI partition as the Windows boot loader: it is not formatted, files are only added.

![Replace a partition: the free space](img/21-replace-free-space.png)

> **Careful:** click exactly **Free Space**. If you click a Windows partition (the red NTFS), the installer replaces it and Windows is gone. Check the After bar before Next.

The **ext4** file system (the default) is the simplest and most reliable for a first install. No swap partition is needed.

### Users

- a name (in Latin letters); the login is filled in from it;
- a computer name, for example `pentad-pc`;
- the password twice;
- keep the “use the user password for the administrator” box ticked.

![User](img/22-users.png)

> For us this page stayed in German even though the installer was already in English: it had loaded before the language change. The fields are the same, in order: full name, login, computer name, password and password again. If yours is in another language, go by the order of the fields.

### Summary and Install

Read the summary once more. Under Partitions there should be only three lines: “Create new 51200MiB partition”, “Set up fat32 partition /dev/sda1 with mount point /boot/efi” and “Install EndeavourOS on new ext4 system partition”. Under Bootloader: **grub**. No “Format” or “Delete” for the Windows partitions.

![Summary](img/23-summary.png)

**Install** → **Install Now**. The install takes 5–15 minutes, depending on your internet speed (four were enough for us).

---

## 6. Reboot

On the **All done.** screen tick **Restart now** (it is unticked by default) and click **Done**. When the screen goes dark, **pull out the USB stick**.

![All done](img/25-all-done.png)

> If you forget to pull out the stick, the PC boots from it again. No harm done: pull it out and reboot.

---

## 7. First boot: GRUB, Windows and Hyprland

### The GRUB menu

![GRUB menu](img/26-grub-menu.png)

- **EndeavourOS Linux** boots by default after 5 seconds;
- **Windows Boot Manager (on /dev/sda1)** and **Windows Boot Manager (EFI BootNext)** both start Windows;
- **UEFI Firmware Settings** opens the BIOS;
- the other **(EFI BootNext)** lines are other UEFI menu entries; ignore them.

Nothing had to be configured: the installer found Windows by itself and added it to the menu.

Check right away that Windows is alive: pick **Windows Boot Manager (on /dev/sda1)** with the arrows and press Enter.

![The Windows entry in GRUB](img/27-grub-windows.png)

![Windows boots from GRUB](img/28-windows-boots.png)

> **Windows clock a few hours off?** Linux keeps the hardware clock in UTC, Windows in local time. The simplest fix, in Windows: admin cmd → `reg add "HKLM\SYSTEM\CurrentControlSet\Control\TimeZoneInformation" /v RealTimeIsUniversal /t REG_DWORD /d 1 /f`, then reboot.

Reboot and keep **EndeavourOS Linux**.

### Text login

Since there is no desktop yet, the system greets you with a black screen and the line `pentad-pc login:`. Type your login, Enter, then your password (it does not show, not even as asterisks), Enter.

![Text login](img/29-tty-login.png)

### Hyprland in one command

```
sudo pacman -S --needed hyprland kitty sddm
```

What we install and why:

- **hyprland** — the window manager Pentad runs on;
- **kitty** — a terminal. Hyprland’s starter config opens exactly this one with Super+Q;
- **sddm** — a graphical login screen, so you do not log in in text mode after every power-on.

sudo asks for your password, then **Proceed with installation? [Y/n]** → Enter. That is 26 packages, about 77 MB.

![Installing Hyprland](img/30-pacman-hyprland.png)

Now turn on the login screen:

```
sudo systemctl enable --now sddm
```

`enable` turns it on for good, `--now` starts it right away: the screen switches to graphical at once.

> **You can do without a login screen too.** Pentad officially supports that: instead of `sddm` and the second command, type `start-hyprland` after every text login. For a first Linux, a login screen is more convenient.

### Login

SDDM shows your user; the session at the top left: **Hyprland**. Enter your password.

![SDDM](img/31-sddm.png)

### Hyprland

![First Hyprland start](img/32-hyprland-first-start.png)

- Close the welcome window with **Thanks, but I don't need help**.
- The yellow banner at the top (“autogenerated config”) stays for now; Pentad removes it.
- **Super+Q** opens a terminal (Super is the key with the Windows logo).

---

## 8. Installing Pentad

In the terminal:

```
git clone https://github.com/maxxxbond/pentad.git
cd pentad/packaging/arch
makepkg -si
```

`makepkg` builds the package and installs it. Along the way it asks a few things:

1. **[sudo] password for …**: your password.
2. **Proceed with installation? [Y/n]**: Enter. These are Quickshell and 6 more packages Pentad runs on.

   ![Pentad dependencies](img/34-makepkg-deps.png)

3. **[sudo] password** again, then **There are 2 providers available for cargo: 1) rust 2) rustup**: Enter (that is, `rust`).

   ![Choosing the cargo provider](img/35-makepkg-cargo-provider.png)

4. **Proceed with installation? [Y/n]**: Enter. The build tools (Node.js and Rust) take about 144 MB.
5. The build takes a minute or two, then one more **[sudo] password** and a last **Proceed with installation? [Y/n]** → Enter.

> **Stay near the PC:** if sudo gets no password for 5 minutes, it gives up and you see `Failed to install built package(s)`. No harm done: run `makepkg -si` again and it installs the already built package.

At the end makepkg lists Pentad’s optional programs (`[installed]` means already there). We install them in one go a bit later.

![Package installed](img/36-makepkg-done.png)

### pentad setup

```
cd
pentad setup
```

Pentad shows exactly what it will change:

- in `~/.config/hypr/hyprland.lua` it comments out the line that caused the yellow banner and adds a line that loads Pentad;
- it creates `~/.config/hypr/pentad.lua`: starting Pentad with Hyprland, and Pentad’s keys.

![pentad setup shows its changes](img/37-pentad-setup-diff.png)

**Apply these changes? [y/N]** → `y`. The yellow banner disappears at once, and backups of the files are kept (undo everything with `pentad setup --undo`).

**Switch to Pentad now instead of at the next login? [y/N]** → `y`. Pentad answers “Pentad now holds: notifications, panels and overlays”, and the Pentad panel appears at the top.

![Switching to Pentad](img/38-switch-now.png)

On a clean EndeavourOS nothing else is needed: there are no other panels or notification daemons, and Pentad’s keys are plugged in automatically. We checked: right after this step Super opens the search.

### First-run setup

Pentad opens a short six-step introduction:

1. **Interface language** → your language, then **Get started**.

   ![Interface in your language](img/40-welcome-ukrainian.png)

2. **Pick a look**: dark, light or automatic, and an accent color.
3. **Choose your widgets**: what the five parts of the panel show. You can leave it as it is; it is all in Settings → Widgets later.

   ![Choosing widgets](img/42-widgets.png)

4. **Keyboard and clock** → “Add layout” → press the first letter of your language to jump to it → pick it.

   ![Layout added](img/43-layout-ukrainian.png)

   “Switch layouts” → **Alt+Shift** (or Ctrl+Shift or Caps Lock, whichever you like). Without it, the layout only switches by clicking the panel.

   ![Layout switching keys](img/44-layout-switch.png)

5. **A few keys worth knowing**: Super (search), Super+Tab (workspace overview), Alt+Tab (windows), Super+/ (every shortcut).
6. **Start using Pentad**.

   ![Pentad is ready](img/46-pentad-ready.png)

### Extra features: pentad doctor --install

Screenshots, screen recording, clipboard history, text recognition, PDF tools and so on need small helper programs. Pentad shows what is missing and installs it with one command:

```
pentad doctor --install
```

![pentad doctor --install](img/48-doctor-install.png)

**Install them now…? [y/N]** → `y` → password.

Then pacman asks **There are 2 providers available for qt6-multimedia-backend: 1) qt6-multimedia-ffmpeg 2) qt6-multimedia-gstreamer** → Enter (that is, the first). It is needed for KDE Connect, the phone link.

![Choosing the qt6-multimedia-backend provider](img/49-doctor-qt6-provider.png)

Then **Proceed with installation? [Y/n]** → Enter (about 100 MB). The English text recognition pack (`tesseract-data-eng`) is already on the list, so there is no question about language packs.

Check:

```
pentad doctor
```

Everything should be `ok`. The exception is **LocalSend**: it is not in the official repositories and is only needed to send files to a phone.

![pentad doctor](img/50-doctor-ok.png)

> At the bottom doctor shows a Heads-up: “~/.config/hypr/hypridle.conf has no lock_cmd, so Super+L, idle and sleep do not lock the screen”. A clean system simply has no such file, so at the time of recording **Super+L** does not lock the screen, and the screen does not lock after idling either.

---

## 9. Checks and tips

Reboot (`reboot`), enter your password at the login screen, and Pentad starts by itself.

> Hyprland may show a “Hyprland updated to …” window once. Click **Thanks**.

![After a reboot](img/55-after-reboot.png)

Things to try first:

- **Super** (press and release): Spotlight — apps, files, emoji and web search.

  ![Spotlight](img/51-spotlight.png)

  > At the time of recording, on EndeavourOS the Spotlight app list did not narrow down as we typed (neither before nor after a reboot). We reported it to the Pentad developers; if you see the same, update Pentad (below). Meanwhile you can pick an app from the list with the arrows.

- **Super+Tab**: the workspace overview; drag windows between workspaces.

  ![Workspace overview](img/52-overview.png)

- **Super+/**: a shortcut cheat sheet.

  ![Shortcut cheat sheet](img/53-cheatsheet.png)

- On the right of the panel is the control center: sound, network, Bluetooth, settings.

### Updating the system

Every week or two:

```
sudo pacman -Syu
```

Updating Pentad:

```
cd ~/pentad/packaging/arch
git pull
makepkg -si
```

### If something went wrong

| Problem | What to do |
| --- | --- |
| No Windows entry in GRUB | `sudo grub-mkconfig -o /boot/grub/grub.cfg` |
| The PC boots straight into Windows, no GRUB | In BIOS → Boot order put **endeavouros** first. Some laptops move Windows back to the top after a Windows update |
| Windows asks for a BitLocker key | Enter the recovery key from section 1.3 |
| It will not boot from the USB stick | Is Secure Boot off? Did you pick the stick marked UEFI? |
| Only a text `login:` after power-on | You skipped `sudo systemctl enable --now sddm` from section 7. Log in and run it |
| Super, Super+Tab, Super+/ do nothing | Check that `~/.config/hypr/pentad.lua` exists (`cat ~/.config/hypr/pentad.lua`). If not, run `pentad setup` again |
| No Wi-Fi after the install | `nmcli device wifi connect YourNetwork --ask`, or the network menu in the Pentad panel |

