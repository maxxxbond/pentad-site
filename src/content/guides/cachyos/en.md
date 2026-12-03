---
title: "CachyOS next to Windows: a first install with Hyprland + Pentad"
description: "Step by step, nothing skipped: preparing Windows, the USB stick, BIOS, the CachyOS graphical installer for dual boot, GRUB with Windows in the menu, Hyprland and the switch from Noctalia to the Pentad desktop."
date: 2026-12-03
tags: [linux, cachyos, calamares, dual-boot, hyprland, pentad]
---


This guide is for people installing Linux for the first time who do not want to lose Windows. At the end you will have:

- Windows still in place, booting exactly as before;
- CachyOS next to it, with a GRUB menu at power-on to pick the system;
- CachyOS with Hyprland and the [Pentad](https://github.com/maxxxbond/pentad) desktop, your keyboard layout, and every Pentad feature ready.

The screenshots come from a virtual machine: Windows 11, a 100 GB disk, 50 GB given to Linux. On a real PC the screens are the same; only the BIOS and the disk names differ.

> **Time:** about an hour, 10–15 minutes of which is just waiting for downloads.
> **You need:** a USB stick of 8 GB or more (it will be wiped), internet (a cable is best: the CachyOS installer downloads packages), and at least 50 GB of free space on the Windows disk.

> **Why CachyOS?** It is Arch Linux with a graphical installer: everything is point-and-click, and Hyprland is a ready desktop option. The system is the same as in our Arch guide, just faster to install. Other routes: [Arch via archinstall](/install/arch/) and [EndeavourOS](/install/endeavouros/).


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

1. Download the ISO from [cachyos.org/download](https://cachyos.org/download/), the **Desktop** edition. The file is called `cachyos-desktop-linux-261123.iso` or newer, about 3.2 GB.
2. Write it to the stick:
   - **[Rufus](https://rufus.ie)**: choose the stick and the ISO, partition scheme **GPT**, target system **UEFI**, and **DD** write mode if Rufus asks.
   - **[Ventoy](https://ventoy.net)**: install Ventoy on the stick once, then just copy ISO files onto it. Handy if you want to try several distributions.

> Everything on the stick will be erased.

---

## 3. BIOS: Secure Boot and booting from USB

1. Restart the PC and enter the BIOS/UEFI. It is usually **Del** or **F2** right after power-on; laptops sometimes use **F1**, **F10** or **Esc**.
2. Find **Secure Boot** (Boot or Security tab) and set it to **Disabled**. Do not count on the CachyOS image booting with Secure Boot on: the simplest is to turn it off for the install. Windows runs fine without Secure Boot.
3. Save (F10) and restart.
4. Open the **Boot Menu**: **F12** (Dell, Lenovo, Gigabyte), **F8** (ASUS), **F11** (MSI, ASRock), **Esc** (HP). Pick the stick marked **UEFI**.

> On some Intel laptops the disk runs in **RST/RAID** mode and Linux cannot see it. Then SATA Mode in the BIOS has to be switched to **AHCI**. Before doing that, search “AHCI switch Windows safe mode” for your model, or Windows will stop booting.

---

## 4. The CachyOS live system

In the boot menu keep the first entry, **CachyOS**: it starts by itself in a few seconds.

![USB boot menu](img/10-live-grub.png)

A live KDE desktop loads with the **CachyOS Hello** window. Wired internet works right away. For Wi-Fi click the network icon at the bottom right and pick your network.

Click **Launch installer**.

![CachyOS Hello](img/11-cachyos-hello.png)

---

## 5. The installer step by step

The installer (Calamares) is a window with steps along the bottom: **Welcome → Location → Keyboard → Bootloader → Partitions → Desktop → Packages → Users → Summary → Install**. The **Next** button is at the bottom right. You can maximize the window with the button in its title bar.

### Welcome

The installer may open in another language (it guesses from your IP; ours came up in German). Pick **American English** in the list at the bottom. Other languages are there too, but English names are easier to search for, and we will switch the desktop language in Pentad.

![Welcome: American English](img/12-installer-welcome.png)

### Location

Click the map near your city so that the **Zone** field shows it. The installer switches the date and number format to your region by itself.

![Location: Europe/Kyiv](img/13-location-kyiv.png)

### Keyboard

Keep **English (US)**. We will add your own layout and the switching keys in Pentad with one click.

![Keyboard: English (US)](img/14-keyboard-us.png)

### Bootloader: choose GRUB

The default is **Limine**.

![Default bootloader: Limine](img/15-bootloader-default-limine.png)

Pick **GRUB**.

![Bootloader: GRUB](img/16-bootloader-grub.png)

Why: Limine and systemd-boot put the Linux kernel right on the EFI partition, and the EFI partition Windows creates is often only 100 MB, so the kernel may not fit. GRUB keeps the kernels in the Linux partition and puts just one small file on the EFI partition. On top of that, GRUB in CachyOS finds Windows by itself and adds it to the menu (checked, see section 7).

### Partitions: the step that matters most

The installer offers four options.

![Partitioning options](img/17-partitions-options.png)

- **Install alongside** shrinks the Windows partition. We do not need that: we already freed the space.
- **Erase disk** wipes the whole disk, Windows included. **Never choose it.**
- **Replace a partition** on the free space looks simplest, but with the small Windows EFI partition the installer will not continue: “The EFI system partition is too small (recommended 512 MiB), please use manual partition”.

  ![Replace a partition: EFI partition too small](img/18-replace-esp-too-small.png)

So choose **Manual partitioning** → **Next**.

![Manual partitioning](img/19-manual-partitioning.png)

The partition table opens. **Do not touch** the Windows partitions (`FAT32 SYSTEM`, `unknown 16 MiB`, `NTFS Windows`, another `NTFS`) at all. We only work with the 50 GiB **Free Space** row.

![Partition table](img/20-manual-table.png)

We will create an EFI partition of Linux’s own plus the main partition. That way the Windows EFI partition is not even mounted, and the installer writes nothing to it.

**1) A new EFI partition.** Click **Free Space** (50 GiB) → **Create**:

- **Size**: `1024` MiB;
- **File System**: **fat32**;
- **Mount Point**: **/boot/efi**;
- **Flags**: tick **boot** (exactly boot; the list easily shifts under the cursor, so check that the other boxes are empty).

**OK**.

![A new 1 GB EFI partition](img/21-new-esp.png)

**2) The main partition.** Click the remaining **Free Space** row (49 GiB) → **Create**. Keep the full size, keep **File System** as **btrfs** (as CachyOS recommends: it enables system snapshots), **Mount Point**: **/**. **OK**.

![Main btrfs partition at /](img/22-root-btrfs.png)

Check the table: two new partitions (**New Partition**, `FAT32 /boot/efi` and `Btrfs /`), the Windows partitions unchanged. No swap partition is needed: CachyOS turns on zram, compressed swap in memory.

![Finished layout](img/23-partitions-final.png)

**Next**.

### Desktop

Choose **Hyprland**.

![Desktop: Hyprland](img/24-desktop-hyprland.png)

### Packages

Change nothing here. **Base-devel + Common packages** is already ticked, and it includes `git` and the build tools Pentad needs.

![Packages](img/25-packages.png)

If you expand **Hyprland**, you can see that CachyOS installs its own **Noctalia** shell (`cachyos-hypr-noctalia`) and the **noctalia-greeter** login screen with it. Leave them: Pentad will switch the Noctalia shell off later, and the login screen stays.

![The Hyprland group](img/26-packages-hyprland-noctalia.png)

### Users

- **What is your name?**: a name in Latin letters; the login is filled in from it;
- **What is the name of this computer?**: for example `pentad-pc`;
- the password twice;
- keep **Use the same password for the administrator account** ticked.

![User](img/27-users.png)

### Summary and Install

Read the summary once more. Under Partitions there should only be “Create new … partition”, “Set up new fat32 partition with mount point /boot/efi” and “Install CachyOS on new btrfs system partition”. Nothing about NTFS or formatting `/dev/sda1`.

![Summary](img/28-summary.png)

**Install** → **Install Now**. The install takes 5–15 minutes, depending on your internet speed.

![Installing](img/29-installing.png)

---

## 6. Reboot

On the **All done.** screen tick **Restart now** and click **Done**. When the screen goes dark, **pull out the USB stick**.

![All done](img/30-all-done.png)

> The live desktop can take a long time to shut down (“A stop job is running…”). If nothing changes after two or three minutes, just press the Reset button on the case: the system is already installed and written to disk.

---

## 7. First boot

### The GRUB menu

![GRUB menu](img/31-grub-menu.png)

- **CachyOS Linux** boots by default after 5 seconds;
- **Windows Boot Manager (on /dev/sda1)** starts Windows;
- **UEFI Firmware Settings** opens the BIOS;
- **CachyOS Linux snapshots** are btrfs system snapshots, handy if an update breaks something.

Nothing had to be configured: CachyOS found Windows by itself during the install.

Check right away that Windows is alive: pick **Windows Boot Manager** with the arrows and press Enter.

![The Windows entry in GRUB](img/32-grub-windows.png)

![Windows boots from GRUB](img/33-windows-boots.png)

> **Windows clock a few hours off?** Linux keeps the hardware clock in UTC, Windows in local time. The simplest fix, in Windows: admin cmd → `reg add "HKLM\SYSTEM\CurrentControlSet\Control\TimeZoneInformation" /v RealTimeIsUniversal /t REG_DWORD /d 1 /f`, then reboot.

Reboot and keep **CachyOS Linux**.

### Login

The Noctalia login screen shows your user, session **Hyprland (uwsm-managed)**. Enter your password.

![Login screen](img/34-noctalia-greeter.png)

### Hyprland with Noctalia

The Noctalia welcome and the CachyOS Hello window open. In Noctalia click **Get Started** (these settings only matter until we switch to Pentad); close Hello with its close button.

![First start: Noctalia and CachyOS Hello](img/35-noctalia-first-start.png)

![The Noctalia desktop](img/36-noctalia-desktop.png)

**Super+Enter** opens a terminal (Super is the key with the Windows logo). It is kitty with the fish shell.

![Terminal](img/37-terminal-fish.png)

---

## 8. Installing Pentad

In the terminal:

```
git clone https://github.com/maxxxbond/pentad.git
cd pentad/packaging/arch
makepkg -si
```

`makepkg` builds the package and installs it. Along the way it asks a few things:

1. **[sudo] password for …**: your password. It does not show, not even as asterisks.
2. **Proceed with installation? [Y/n]**: Enter. These are Quickshell and a few other packages; CachyOS ships them prebuilt in its repositories.

   ![Pentad dependencies](img/38-makepkg-deps.png)

3. **[sudo] password** again, then **There are 2 providers available for cargo: 1) rust 2) rustup**: Enter (that is, `rust`).

   ![Choosing the cargo provider](img/39-makepkg-cargo-provider.png)

4. **Proceed with installation? [Y/n]**: Enter. The build tools (Node.js and Rust) take about 120 MB.
5. The build takes a minute or two, then one more **[sudo] password** and a last **Proceed with installation? [Y/n]** → Enter.

> **Stay near the PC:** if sudo gets no password for 5 minutes, it gives up and you see `Failed to install built package(s)`. No harm done: run `makepkg -si` again and it installs the already built package.

![Package installed](img/40-makepkg-done.png)

### pentad setup

```
cd
pentad setup
```

Pentad shows exactly what it will change:

- **Found: noctalia (pid …) holds: notifications, wallpaper, panels and overlays** — it found the Noctalia shell;
- in `~/.config/hypr/config/autostart.lua` it comments out the line `hl.exec_cmd("noctalia")`, so Noctalia no longer starts;
- it creates `~/.config/hypr/pentad.lua` and adds a line to `~/.config/hypr/hyprland.lua` that loads it.

![pentad setup finds Noctalia](img/41-pentad-setup-noctalia.png)

The **Heads-up** block has a line about keys: “Pentad's key bindings unbind the keys it uses first: add dofile(…) at the end of your key bindings”. We will come back to it in a minute.

**Apply these changes? [y/N]** → `y`. Backups are kept (undo everything with `pentad setup --undo`).

**Switch to Pentad now instead of at the next login? [y/N]** → `y`. Pentad answers “Pentad now holds: notifications, wallpaper, panels and overlays”: the Noctalia panel disappears and only the Pentad panel is left.

![Switching to Pentad](img/42-switch-now.png)

### First-run setup

Pentad opens a short five-step introduction:

1. **Interface language** → your language.

   ![Welcome to Pentad](img/43-pentad-welcome.png)

   ![Interface in your language](img/44-welcome-ukrainian.png)

2. **Appearance**: dark, light or automatic, and an accent color.
3. **Keyboard and clock** → “Add layout” → press the first letter of your language to jump to it → pick it.

   ![Layout added](img/45-layout-ukrainian.png)

   “Switch layouts” → **Alt+Shift** (or Caps Lock, whichever you like). Without it, the layout only switches by clicking the panel.

   ![Layout switching keys](img/46-layout-switch.png)

4. **A few keys worth knowing**: Super (search), Super+Tab (workspace overview), Alt+Tab (windows), Super+/ (every shortcut).
5. **Start using Pentad**.

### Pentad’s keys: one line in the config

In CachyOS the keys Super+Tab, Super+Space, Super+V and others are already bound to Noctalia commands, and after the switch they do nothing. Pentad’s own keys are not plugged in until you add them to CachyOS’s key file (that is what the Heads-up was about). One command:

```
echo 'dofile("/usr/share/pentad/quickshell/defaults/hyprland-quickshell.lua")' >> ~/.config/hypr/config/binds.lua
```

![The line added to binds.lua](img/46b-binds-dofile.png)

Hyprland rereads its config within a second. Check: press and release **Super**; the Pentad search should open.

### Extra features: pentad doctor --install

Screen recording, clipboard history, text recognition, PDF tools and so on need small helper programs. Pentad shows what is missing and installs it with one command:

```
pentad doctor --install
```

![pentad doctor --install](img/47-doctor-install.png)

**Install them now…? [y/N]** → `y` → password (if asked) → Enter at “Proceed with installation”. The English text recognition pack (`tesseract-data-eng`) is already on the list, so there are no extra questions.

Check:

```
pentad doctor
```

Everything should be `ok`. The exception is **LocalSend**: it is not in the official repositories and is only needed to send files to a phone.

![pentad doctor](img/48-doctor-ok.png)

> At the bottom doctor shows a Heads-up: “~/.config/hypr/hypridle.conf has no lock_cmd, so Super+L, idle and sleep do not lock the screen”. CachyOS with Noctalia has no such file at all, and **Super+L** used to call Noctalia’s lock screen. So, at the time of recording, Super+L does not lock the screen after the switch.

---

## 9. Checks and tips

Reboot (`reboot`), log in, and Pentad starts by itself: one panel, and Pentad handles notifications too.

![After a reboot](img/54-after-reboot.png)

> If CachyOS Hello opens again after login, switch off **Launch at start** at its bottom right.
>
> ![CachyOS Hello: Launch at start](img/50-after-reboot-hello.png)

Things to try first:

- **Super**: Spotlight — apps, files, emoji and web search. Just start typing.

  ![Spotlight](img/51-spotlight.png)

- **Super+Tab**: the workspace overview; drag windows between workspaces.

  ![Workspace overview](img/52-overview.png)

- **Super+/**: a cheat sheet with every shortcut.

  ![Shortcut cheat sheet](img/53-cheatsheet.png)

- On the right of the panel is the control center: sound, network, Bluetooth, settings.

### Updating the system

Every week or two:

```
sudo pacman -Syu
```

Before every update CachyOS takes a btrfs snapshot (snapper). If something breaks after an update, the GRUB menu has a **CachyOS Linux snapshots** entry.

Updating Pentad:

```
cd ~/pentad/packaging/arch
git pull
makepkg -si
```

### If something went wrong

| Problem | What to do |
| --- | --- |
| No Windows entry in GRUB | `sudo grub-mkconfig -o /boot/grub/grub.cfg` (CachyOS runs os-prober itself) |
| The PC boots straight into Windows, no GRUB | In BIOS → Boot order put **cachyos** first. Some laptops move Windows back to the top after a Windows update |
| Windows asks for a BitLocker key | Enter the recovery key from section 1.3 |
| It will not boot from the USB stick | Is Secure Boot off? Did you pick the stick marked UEFI? |
| Super, Super+Tab, Super+/ do nothing | Check that the `dofile(…)` line from section 8 is at the end of `~/.config/hypr/config/binds.lua`: `tail -2 ~/.config/hypr/config/binds.lua` |
| I want Noctalia back | `pentad setup --undo` and log out |
| No Wi-Fi after the install | `nmcli device wifi connect YourNetwork --ask`, or the network menu in the Pentad panel |

