---
title: "CachyOS neben Windows: die erste Installation mit Hyprland + Pentad"
description: "Schritt für Schritt, ohne Lücken: Windows vorbereiten, USB-Stick, BIOS, der grafische Installer von CachyOS für Dual Boot, GRUB mit Windows im Menü, Hyprland und der Wechsel von Noctalia zum Pentad-Desktop."
date: 2026-12-03
tags: [linux, cachyos, calamares, dual-boot, hyprland, pentad]
---

Diese Anleitung ist für alle, die Linux zum ersten Mal installieren und Windows nicht verlieren wollen. Am Ende hast du:

- Windows bleibt, wo es ist, und startet wie bisher;
- daneben CachyOS, beim Einschalten fragt ein GRUB-Menü, welches System starten soll;
- CachyOS mit Hyprland und dem [Pentad](https://github.com/maxxxbond/pentad)-Desktop, deine Tastaturbelegung und alle Pentad-Funktionen bereit.

Die Screenshots stammen aus einer virtuellen Maschine: Windows 11, eine 100-GB-Platte, 50 GB davon für Linux. Auf einem echten PC sehen die Bildschirme genauso aus, nur das BIOS und die Plattennamen unterscheiden sich.

> **Zeit:** etwa eine Stunde, davon 10–15 Minuten reines Warten auf Downloads.
> **Du brauchst:** einen USB-Stick ab 8 GB (er wird gelöscht), Internet (am besten per Kabel: Der CachyOS-Installer lädt Pakete aus dem Netz) und mindestens 50 GB freien Platz auf der Windows-Platte.

> **Warum CachyOS?** Das ist Arch Linux mit grafischem Installer: Alles geht per Mausklick, und Hyprland ist eine fertige Desktop-Option. Das System ist dasselbe wie in unserer Arch-Anleitung, nur schneller installiert. Andere Wege: [Arch über archinstall](/de/install/arch/) und [EndeavourOS](/de/install/endeavouros/).

## 1. Windows vorbereiten

Alles in diesem Abschnitt passiert in Windows, noch vor dem USB-Stick.

### 1.1. Sicherung

Das Partitionieren selbst ist sicher, aber ein Fehler bei „welche Platte formatieren“ kostet alle Daten. Kopiere Wichtiges auf eine externe Platte oder in die Cloud.

### 1.2. Prüfe, ob der PC im UEFI-Modus läuft

`Win+R` → `msinfo32` → Enter. In der Zeile **BIOS-Modus** muss **UEFI** stehen.

![msinfo32: BIOS-Modus UEFI](img/01-msinfo-uefi.png)

Steht dort **Legacy**, hör hier auf: Diese Anleitung ist für UEFI geschrieben. PCs ab etwa 2015 sind fast immer UEFI.

### 1.3. BitLocker

Öffne die **Eingabeaufforderung als Administrator** (Start → `cmd` → Rechtsklick → „Als Administrator ausführen“) und gib ein:

```
manage-bde -status C:
```

![manage-bde: Fully Decrypted, Protection Off](img/02-bitlocker-status.png)

- **Fully Decrypted / Protection Off**: alles gut, weiter.
- **Encrypted / Protection On**: Sichere deinen Wiederherstellungsschlüssel (Einstellungen → Datenschutz und Sicherheit → Geräteverschlüsselung, oder aka.ms/myrecoverykey für ein Microsoft-Konto). Sonst kann Windows nach den Änderungen am Bootloader nach diesem Schlüssel fragen und ohne ihn nicht starten. Am einfachsten schaltest du die Verschlüsselung für die Installation ab: `manage-bde -off C:` und wartest auf **Fully Decrypted**.

### 1.4. Schnellstart ausschalten

Im selben Fenster:

```
powercfg /h off
```

![powercfg /h off](img/03-powercfg-h-off.png)

Das schaltet den Ruhezustand und damit auch den Schnellstart aus. Mit Schnellstart fährt Windows nie ganz herunter und lässt die Platte „belegt“; Linux könnte solche Dateien dann beschädigen oder nicht sehen.

### 1.5. Platz für Linux freimachen

`Win+R` → `diskmgmt.msc`. Suche die Platte mit **C:**.

![Datenträgerverwaltung: vor dem Verkleinern](img/04-diskmgmt-before.png)

Rechtsklick auf **C:** → **Volume verkleinern…**.

![Volume verkleinern](img/05-shrink-menu.png)

Bei „Zu verkleinernder Speicherplatz in MB“ gibst du die Größe in Megabyte ein: **51200** sind 50 GB. 50 GB sind ein bequemes Minimum; wenn Platz da ist, nimm 100 GB oder mehr.

![Dialog zum Verkleinern](img/06-shrink-dialog.png)

Nach „Verkleinern“ erscheint neben C: ein schwarzer Balken **Nicht zugeordnet**. **Lass ihn, wie er ist**, und lege keine Partition an: Das macht der Installer.

![50 GB nicht zugeordneter Speicher](img/07-unallocated-50gb.png)

> Lässt Windows weniger verkleinern als nötig, sind meist die Auslagerungsdatei oder Wiederherstellungspunkte im Weg. Schalte sie kurz ab, starte neu und versuche es noch einmal.

---

## 2. Der bootfähige USB-Stick

1. Lade das ISO von [cachyos.org/download](https://cachyos.org/download/), Variante **Desktop**. Die Datei heißt `cachyos-desktop-linux-261123.iso` oder neuer, etwa 3,2 GB.
2. Schreibe es auf den Stick:
   - **[Rufus](https://rufus.ie)**: Stick und ISO wählen, Partitionsschema **GPT**, Zielsystem **UEFI**, Schreibmodus **DD**, falls Rufus fragt.
   - **[Ventoy](https://ventoy.net)**: Ventoy einmal auf den Stick installieren, danach ISO-Dateien einfach darauf kopieren. Praktisch, wenn du mehrere Distributionen ausprobieren willst.

> Alles auf dem Stick wird gelöscht.

---

## 3. BIOS: Secure Boot und Start vom USB-Stick

1. Starte den PC neu und gehe ins BIOS/UEFI. Meist ist das **Entf** oder **F2** direkt nach dem Einschalten, bei Laptops auch **F1**, **F10** oder **Esc**.
2. Suche **Secure Boot** (Reiter Boot oder Security) und stelle es auf **Disabled**. Verlass dich nicht darauf, dass das CachyOS-Image mit Secure Boot startet: Am einfachsten schaltest du es für die Installation ab. Windows läuft ohne Secure Boot ganz normal.
3. Speichern (F10) und neu starten.
4. Öffne das **Bootmenü**: **F12** (Dell, Lenovo, Gigabyte), **F8** (ASUS), **F11** (MSI, ASRock), **Esc** (HP). Wähle den Stick mit dem Zusatz **UEFI**.

> Auf manchen Intel-Laptops läuft die Platte im Modus **RST/RAID**, und Linux sieht sie nicht. Dann muss im BIOS der SATA-Modus auf **AHCI**. Suche vorher „AHCI switch Windows safe mode“ für dein Modell, sonst startet Windows nicht mehr.

---

## 4. Das CachyOS-Live-System

Im Bootmenü den ersten Eintrag lassen, **CachyOS**: Er startet nach ein paar Sekunden von selbst.

![Bootmenü des USB-Sticks](img/10-live-grub.png)

Ein Live-KDE-Desktop lädt mit dem Fenster **CachyOS Hello**. Internet per Kabel funktioniert sofort. Für WLAN klickst du rechts unten auf das Netzwerksymbol und wählst dein Netz.

Klicke **Launch installer**.

![CachyOS Hello](img/11-cachyos-hello.png)

---

## 5. Der Installer Schritt für Schritt

Der Installer (Calamares) ist ein Fenster mit Schritten am unteren Rand: **Welcome → Location → Keyboard → Bootloader → Partitions → Desktop → Packages → Users → Summary → Install**. Der Knopf **Next** ist unten rechts. Mit dem Knopf in der Titelleiste lässt sich das Fenster maximieren.

### Welcome

Der Installer öffnet sich eventuell in einer anderen Sprache (er rät sie anhand der IP; bei uns war es Deutsch). Wähle unten in der Liste **American English**. Deutsch gibt es dort auch, aber englische Begriffe lassen sich leichter suchen, und die Sprache des Desktops stellen wir in Pentad ein.

![Welcome: American English](img/12-installer-welcome.png)

### Location

Klicke auf der Karte in die Nähe deiner Stadt, damit sie im Feld **Zone** steht. Datums- und Zahlenformat stellt der Installer selbst auf deine Region um.

![Location: Europe/Kyiv](img/13-location-kyiv.png)

### Keyboard

**English (US)** lassen. Deine Belegung und die Wechseltasten richten wir mit einem Klick in Pentad ein.

![Keyboard: English (US)](img/14-keyboard-us.png)

### Bootloader: GRUB wählen

Voreingestellt ist **Limine**.

![Standard-Bootloader: Limine](img/15-bootloader-default-limine.png)

Wähle **GRUB**.

![Bootloader: GRUB](img/16-bootloader-grub.png)

Warum: Limine und systemd-boot legen den Linux-Kernel direkt auf die EFI-Partition, und die EFI-Partition, die Windows anlegt, hat oft nur 100 MB, der Kernel passt eventuell nicht hinein. GRUB hält die Kernel in der Linux-Partition und legt nur eine kleine Datei auf die EFI-Partition. Außerdem findet GRUB in CachyOS Windows von selbst und nimmt es ins Menü auf (geprüft, siehe Abschnitt 7).

### Partitions: der wichtigste Schritt

Der Installer bietet vier Möglichkeiten.

![Optionen zur Partitionierung](img/17-partitions-options.png)

- **Install alongside** verkleinert die Windows-Partition. Brauchen wir nicht: Den Platz haben wir schon freigemacht.
- **Erase disk** löscht die ganze Platte samt Windows. **Niemals wählen.**
- **Replace a partition** im freien Bereich sieht am einfachsten aus, aber mit der kleinen EFI-Partition von Windows lässt der Installer nicht weiter: „The EFI system partition is too small (recommended 512 MiB), please use manual partition“.

  ![Replace a partition: EFI-Partition zu klein](img/18-replace-esp-too-small.png)

Also **Manual partitioning** → **Next**.

![Manual partitioning](img/19-manual-partitioning.png)

Die Partitionstabelle öffnet sich. Die Windows-Partitionen (`FAT32 SYSTEM`, `unknown 16 MiB`, `NTFS Windows`, ein weiteres `NTFS`) **gar nicht anfassen**. Wir arbeiten nur mit der Zeile **Free Space** mit 50 GiB.

![Partitionstabelle](img/20-manual-table.png)

Wir legen für Linux eine eigene EFI-Partition und die Hauptpartition an. So wird die EFI-Partition von Windows nicht einmal eingehängt, und der Installer schreibt nichts darauf.

**1) Eine neue EFI-Partition.** Klicke **Free Space** (50 GiB) → **Create**:

- **Size**: `1024` MiB;
- **File System**: **fat32**;
- **Mount Point**: **/boot/efi**;
- **Flags**: Häkchen bei **boot** (genau boot; die Liste verschiebt sich leicht unter dem Cursor, prüfe, dass die anderen leer sind).

**OK**.

![Neue EFI-Partition mit 1 GB](img/21-new-esp.png)

**2) Die Hauptpartition.** Klicke die verbliebene Zeile **Free Space** (49 GiB) → **Create**. Die ganze Größe lassen, **File System** bleibt **btrfs** (wie CachyOS empfiehlt: damit funktionieren System-Snapshots), **Mount Point**: **/**. **OK**.

![btrfs-Hauptpartition unter /](img/22-root-btrfs.png)

Prüfe die Tabelle: zwei neue Partitionen (**New Partition**, `FAT32 /boot/efi` und `Btrfs /`), die Windows-Partitionen unverändert. Eine Swap-Partition ist nicht nötig: CachyOS schaltet zram ein, komprimierten Swap im Arbeitsspeicher.

![Fertige Aufteilung](img/23-partitions-final.png)

**Next**.

### Desktop

Wähle **Hyprland**.

![Desktop: Hyprland](img/24-desktop-hyprland.png)

### Packages

Hier nichts ändern. **Base-devel + Common packages** ist schon angehakt, und darin sind `git` und die Build-Werkzeuge, die Pentad braucht.

![Packages](img/25-packages.png)

Klappst du **Hyprland** auf, siehst du, dass CachyOS dazu seine eigene Shell **Noctalia** (`cachyos-hypr-noctalia`) und den Anmeldebildschirm **noctalia-greeter** installiert. So lassen: Pentad schaltet die Noctalia-Shell später ab, der Anmeldebildschirm bleibt.

![Die Gruppe Hyprland](img/26-packages-hyprland-noctalia.png)

### Users

- **What is your name?**: ein Name in lateinischen Buchstaben; daraus wird der Login ausgefüllt;
- **What is the name of this computer?**: zum Beispiel `pentad-pc`;
- das Passwort zweimal;
- das Häkchen **Use the same password for the administrator account** lassen.

![Benutzer](img/27-users.png)

### Summary und Install

Lies die Zusammenfassung noch einmal. Unter Partitions sollten nur „Create new … partition“, „Set up new fat32 partition with mount point /boot/efi“ und „Install CachyOS on new btrfs system partition“ stehen. Nichts über NTFS oder das Formatieren von `/dev/sda1`.

![Summary](img/28-summary.png)

**Install** → **Install Now**. Die Installation dauert je nach Internet 5–15 Minuten.

![Installation läuft](img/29-installing.png)

---

## 6. Neustart

Auf dem Bildschirm **All done.** setzt du das Häkchen bei **Restart now** und klickst **Done**. Wenn der Bildschirm dunkel wird, **zieh den USB-Stick ab**.

![All done](img/30-all-done.png)

> Der Live-Desktop braucht beim Herunterfahren eventuell lange („A stop job is running…“). Tut sich nach zwei, drei Minuten nichts, drück ruhig den Reset-Knopf am Gehäuse: Das System ist schon installiert und auf der Platte.

---

## 7. Erster Start

### Das GRUB-Menü

![GRUB-Menü](img/31-grub-menu.png)

- **CachyOS Linux** startet nach 5 Sekunden automatisch;
- **Windows Boot Manager (on /dev/sda1)** startet Windows;
- **UEFI Firmware Settings** öffnet das BIOS;
- **CachyOS Linux snapshots** sind btrfs-Snapshots des Systems, nützlich, wenn ein Update etwas kaputt macht.

Einzurichten war nichts: CachyOS hat Windows bei der Installation selbst gefunden.

Prüfe gleich, ob Windows lebt: Wähle mit den Pfeilen **Windows Boot Manager** und drücke Enter.

![Der Windows-Eintrag in GRUB](img/32-grub-windows.png)

![Windows startet aus GRUB](img/33-windows-boots.png)

> **Die Windows-Uhr geht ein paar Stunden falsch?** Linux speichert die Hardware-Uhr in UTC, Windows in Ortszeit. Die einfachste Lösung, in Windows: Admin-cmd → `reg add "HKLM\SYSTEM\CurrentControlSet\Control\TimeZoneInformation" /v RealTimeIsUniversal /t REG_DWORD /d 1 /f`, dann neu starten.

Neu starten und **CachyOS Linux** lassen.

### Anmeldung

Der Noctalia-Anmeldebildschirm zeigt deinen Benutzer, Sitzung **Hyprland (uwsm-managed)**. Passwort eingeben.

![Anmeldebildschirm](img/34-noctalia-greeter.png)

### Hyprland mit Noctalia

Es öffnen sich die Begrüßung von Noctalia und das Fenster CachyOS Hello. In Noctalia klickst du **Get Started** (diese Einstellungen zählen ohnehin nur bis zum Wechsel zu Pentad), Hello schließt du mit dem Kreuz.

![Erster Start: Noctalia und CachyOS Hello](img/35-noctalia-first-start.png)

![Der Noctalia-Desktop](img/36-noctalia-desktop.png)

**Super+Enter** öffnet ein Terminal (Super ist die Taste mit dem Windows-Logo). Es ist kitty mit der Shell fish.

![Terminal](img/37-terminal-fish.png)

---

## 8. Pentad installieren

Im Terminal:

```
git clone https://github.com/maxxxbond/pentad.git
cd pentad/packaging/arch
makepkg -si
```

`makepkg` baut das Paket und installiert es. Unterwegs fragt es ein paar Dinge:

1. **[sudo] password for …**: dein Passwort. Es wird nicht angezeigt, nicht einmal als Sternchen.
2. **Proceed with installation? [Y/n]**: Enter. Das sind Quickshell und ein paar weitere Pakete, die CachyOS fertig gebaut in seinen Repositories hat.

   ![Abhängigkeiten von Pentad](img/38-makepkg-deps.png)

3. Wieder **[sudo] password**, dann **There are 2 providers available for cargo: 1) rust 2) rustup**: Enter (also `rust`).

   ![Auswahl des cargo-Anbieters](img/39-makepkg-cargo-provider.png)

4. **Proceed with installation? [Y/n]**: Enter. Die Build-Werkzeuge (Node.js und Rust) belegen etwa 120 MB.
5. Das Bauen dauert ein, zwei Minuten, danach noch einmal **[sudo] password** und ein letztes **Proceed with installation? [Y/n]** → Enter.

> **Bleib in der Nähe:** Bekommt sudo 5 Minuten kein Passwort, gibt es auf, und du siehst `Failed to install built package(s)`. Kein Problem: `makepkg -si` noch einmal ausführen, dann installiert es das bereits gebaute Paket.

![Paket installiert](img/40-makepkg-done.png)

### pentad setup

```
cd
pentad setup
```

Pentad zeigt genau, was es ändern wird:

- **Found: noctalia (pid …) holds: notifications, wallpaper, panels and overlays** — es hat die Noctalia-Shell gefunden;
- in `~/.config/hypr/config/autostart.lua` kommentiert es die Zeile `hl.exec_cmd("noctalia")` aus, damit Noctalia nicht mehr startet;
- es legt `~/.config/hypr/pentad.lua` an und fügt in `~/.config/hypr/hyprland.lua` eine Zeile hinzu, die sie lädt.

![pentad setup findet Noctalia](img/41-pentad-setup-noctalia.png)

Im Block **Heads-up** steht eine Zeile zu den Tasten: „Pentad's key bindings unbind the keys it uses first: add dofile(…) at the end of your key bindings“. Darauf kommen wir gleich zurück.

**Apply these changes? [y/N]** → `y`. Sicherungen bleiben erhalten (alles rückgängig machen mit `pentad setup --undo`).

**Switch to Pentad now instead of at the next login? [y/N]** → `y`. Pentad antwortet „Pentad now holds: notifications, wallpaper, panels and overlays“: Die Noctalia-Leiste verschwindet, es bleibt nur die Pentad-Leiste.

![Wechsel zu Pentad](img/42-switch-now.png)

### Erste Einrichtung

Pentad öffnet eine kurze Einführung in fünf Schritten:

1. **Sprache der Oberfläche** → deine Sprache.

   ![Willkommen bei Pentad](img/43-pentad-welcome.png)

   ![Oberfläche in deiner Sprache](img/44-welcome-ukrainian.png)

2. **Aussehen**: dunkel, hell oder automatisch, und eine Akzentfarbe.
3. **Tastatur und Uhr** → „Belegung hinzufügen“ → den Anfangsbuchstaben deiner Sprache drücken, um dorthin zu springen → auswählen.

   ![Belegung hinzugefügt](img/45-layout-ukrainian.png)

   „Belegungen wechseln mit“ → **Alt+Shift** (oder Caps Lock, wie du magst). Ohne das wechselt die Belegung nur per Klick auf die Leiste.

   ![Tasten zum Wechseln](img/46-layout-switch.png)

4. **Ein paar Tasten, die man kennen sollte**: Super (Suche), Super+Tab (Übersicht der Arbeitsbereiche), Alt+Tab (Fenster), Super+/ (alle Tastenkürzel).
5. **Mit Pentad loslegen**.

### Pentads Tasten: eine Zeile in der Konfiguration

In CachyOS sind Super+Tab, Super+Space, Super+V und andere Tasten schon mit Noctalia-Befehlen belegt, und nach dem Wechsel tun sie nichts. Pentads eigene Tasten werden erst aktiv, wenn du sie in die Tastendatei von CachyOS einträgst (darum ging es im Heads-up). Ein Befehl:

```
echo 'dofile("/usr/share/pentad/quickshell/defaults/hyprland-quickshell.lua")' >> ~/.config/hypr/config/binds.lua
```

![Die Zeile ist in binds.lua eingetragen](img/46b-binds-dofile.png)

Hyprland liest die Konfiguration innerhalb einer Sekunde neu ein. Prüfen: **Super** drücken und loslassen, die Pentad-Suche sollte sich öffnen.

### Zusatzfunktionen: pentad doctor --install

Bildschirmaufnahme, Zwischenablage-Verlauf, Texterkennung, PDF-Werkzeuge und mehr brauchen kleine Hilfsprogramme. Pentad zeigt, was fehlt, und installiert es mit einem Befehl:

```
pentad doctor --install
```

![pentad doctor --install](img/47-doctor-install.png)

**Install them now…? [y/N]** → `y` → Passwort (falls gefragt) → Enter bei „Proceed with installation“. Das englische Sprachpaket für die Texterkennung (`tesseract-data-eng`) steht schon auf der Liste, es gibt also keine zusätzlichen Fragen.

Prüfen:

```
pentad doctor
```

Alles sollte `ok` sein. Die Ausnahme ist **LocalSend**: Es ist nicht in den offiziellen Repositories und wird nur zum Senden von Dateien ans Handy gebraucht.

![pentad doctor](img/48-doctor-ok.png)

> Unten zeigt doctor einen Heads-up: „~/.config/hypr/hypridle.conf has no lock_cmd, so Super+L, idle and sleep do not lock the screen“. CachyOS mit Noctalia hat diese Datei gar nicht, und **Super+L** rief den Sperrbildschirm von Noctalia auf. Zum Zeitpunkt der Aufnahme sperrt Super+L nach dem Wechsel also nicht.

---

## 9. Prüfen und Tipps

Neu starten (`reboot`), anmelden, und Pentad startet von selbst: eine Leiste, auch die Benachrichtigungen übernimmt Pentad.

![Nach einem Neustart](img/54-after-reboot.png)

> Öffnet sich nach der Anmeldung wieder CachyOS Hello, schalte darin rechts unten **Launch at start** aus.
>
> ![CachyOS Hello: Launch at start](img/50-after-reboot-hello.png)

Was du zuerst ausprobieren solltest:

- **Super**: Spotlight — Apps, Dateien, Emoji und Websuche. Einfach lostippen.

  ![Spotlight](img/51-spotlight.png)

- **Super+Tab**: die Übersicht der Arbeitsbereiche; Fenster lassen sich zwischen Bereichen ziehen.

  ![Übersicht der Arbeitsbereiche](img/52-overview.png)

- **Super+/**: ein Spickzettel mit allen Tastenkürzeln.

  ![Spickzettel der Tastenkürzel](img/53-cheatsheet.png)

- Rechts in der Leiste ist das Kontrollzentrum: Ton, Netzwerk, Bluetooth, Einstellungen.

### Das System aktualisieren

Alle ein, zwei Wochen:

```
sudo pacman -Syu
```

Vor jedem Update legt CachyOS selbst einen btrfs-Snapshot an (snapper). Geht nach einem Update etwas kaputt, hat das GRUB-Menü einen Eintrag **CachyOS Linux snapshots**.

Pentad aktualisieren:

```
cd ~/pentad/packaging/arch
git pull
makepkg -si
```

### Wenn etwas schiefgeht

| Problem | Was tun |
| --- | --- |
| Kein Windows-Eintrag in GRUB | `sudo grub-mkconfig -o /boot/grub/grub.cfg` (CachyOS ruft os-prober selbst auf) |
| Der PC startet direkt Windows, ohne GRUB | Im BIOS → Boot order **cachyos** an die erste Stelle. Manche Laptops schieben Windows nach einem Windows-Update wieder nach oben |
| Windows fragt nach einem BitLocker-Schlüssel | Gib den Wiederherstellungsschlüssel aus Abschnitt 1.3 ein |
| Start vom USB-Stick klappt nicht | Ist Secure Boot aus? Hast du den Stick mit dem Zusatz UEFI gewählt? |
| Super, Super+Tab, Super+/ tun nichts | Prüfe, ob die Zeile `dofile(…)` aus Abschnitt 8 am Ende von `~/.config/hypr/config/binds.lua` steht: `tail -2 ~/.config/hypr/config/binds.lua` |
| Ich will Noctalia zurück | `pentad setup --undo` und abmelden |
| Nach der Installation kein WLAN | `nmcli device wifi connect DeinNetzwerk --ask` oder das Netzwerkmenü in der Pentad-Leiste |
