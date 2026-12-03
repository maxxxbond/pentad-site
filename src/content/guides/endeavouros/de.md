---
title: "EndeavourOS neben Windows: die erste Installation mit Hyprland + Pentad"
description: "Schritt für Schritt, ohne Lücken: Windows vorbereiten, USB-Stick, BIOS, der grafische Installer von EndeavourOS für Dual Boot, GRUB mit Windows im Menü, Hyprland mit einem Befehl und der Pentad-Desktop."
date: 2026-12-03
tags: [linux, endeavouros, calamares, dual-boot, hyprland, pentad]
---

Diese Anleitung ist für alle, die Linux zum ersten Mal installieren und Windows nicht verlieren wollen. Am Ende hast du:

- Windows bleibt, wo es ist, und startet wie bisher;
- daneben EndeavourOS, beim Einschalten fragt ein GRUB-Menü, welches System starten soll;
- EndeavourOS mit Hyprland und dem [Pentad](https://github.com/maxxxbond/pentad)-Desktop, deine Tastaturbelegung und alle Pentad-Funktionen bereit.

Die Screenshots stammen aus einer virtuellen Maschine: Windows 11, eine 100-GB-Platte, 50 GB davon für Linux. Auf einem echten PC sehen die Bildschirme genauso aus, nur das BIOS und die Plattennamen unterscheiden sich.

> **Zeit:** etwa eine Stunde, davon 10–15 Minuten reines Warten auf Downloads.
> **Du brauchst:** einen USB-Stick ab 8 GB (er wird gelöscht), Internet (am besten per Kabel: Der EndeavourOS-Installer lädt Pakete aus dem Netz) und mindestens 50 GB freien Platz auf der Windows-Platte.

> **Warum EndeavourOS?** Das ist Arch Linux mit grafischem Installer und einer freundlichen Community. Hyprland gehört nicht zu den fertigen Desktops des Installers, also installieren wir das System ohne Desktop und fügen Hyprland nach der ersten Anmeldung mit einem Befehl hinzu. Andere Wege: [Arch über archinstall](/de/install/arch/) und [CachyOS](/de/install/cachyos/).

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

1. Lade das ISO von [endeavouros.com](https://endeavouros.com/) (Knopf Download, Spiegel in der Nähe wählen). Die Datei heißt `EndeavourOS_Titan-Nova-2026.08.15.iso` oder neuer, etwa 3,9 GB.
2. Schreibe es auf den Stick:
   - **[Rufus](https://rufus.ie)**: Stick und ISO wählen, Partitionsschema **GPT**, Zielsystem **UEFI**, Schreibmodus **DD**, falls Rufus fragt.
   - **[Ventoy](https://ventoy.net)**: Ventoy einmal auf den Stick installieren, danach ISO-Dateien einfach darauf kopieren. Praktisch, wenn du mehrere Distributionen ausprobieren willst.

> Alles auf dem Stick wird gelöscht.

---

## 3. BIOS: Secure Boot und Start vom USB-Stick

1. Starte den PC neu und gehe ins BIOS/UEFI. Meist ist das **Entf** oder **F2** direkt nach dem Einschalten, bei Laptops auch **F1**, **F10** oder **Esc**.
2. Suche **Secure Boot** (Reiter Boot oder Security) und stelle es auf **Disabled**. Verlass dich nicht darauf, dass das EndeavourOS-Image mit Secure Boot startet: Am einfachsten schaltest du es für die Installation ab. Windows läuft ohne Secure Boot ganz normal.
3. Speichern (F10) und neu starten.
4. Öffne das **Bootmenü**: **F12** (Dell, Lenovo, Gigabyte), **F8** (ASUS), **F11** (MSI, ASRock), **Esc** (HP). Wähle den Stick mit dem Zusatz **UEFI**.

> Auf manchen Intel-Laptops läuft die Platte im Modus **RST/RAID**, und Linux sieht sie nicht. Dann muss im BIOS der SATA-Modus auf **AHCI**. Suche vorher „AHCI switch Windows safe mode“ für dein Modell, sonst startet Windows nicht mehr.

---

## 4. Das EndeavourOS-Live-System

Im Menü des Sticks den ersten Eintrag lassen, **EndeavourOS with open source drivers: All GPUs**: Er startet nach ein paar Sekunden von selbst. Der zweite Eintrag, **with NVIDIA drivers**, ist nur für NVIDIA-RTX-Karten (Turing und neuer), falls der Bildschirm mit dem ersten schwarz bleibt.

![Bootmenü des USB-Sticks](img/10-live-boot-menu.png)

Ein Live-KDE-Desktop lädt mit dem Fenster **Welcome**. Internet per Kabel funktioniert sofort. Für WLAN klickst du rechts unten auf das Netzwerksymbol und wählst dein Netz.

Klicke **Start the Installer**.

![Welcome](img/11-welcome-app.png)

Der Installer fragt nach der Installationsart. Wähle **Online**: Nur damit lässt sich der Desktop wählen (auch „kein Desktop“), und das System wird gleich aktuell installiert. **Offline** installiert immer KDE.

![Online oder Offline](img/12-online.png)

---

## 5. Der Installer Schritt für Schritt

Der Installer (Calamares) ist ein Fenster mit Schritten links: **Welcome → Location → Keyboard → Desktop → Packages → Bootloader → Partitions → Users → Summary → Install → Finish**. Der Knopf **Next** ist unten rechts.

### Welcome

Der Installer öffnet sich eventuell in einer anderen Sprache (er rät sie anhand der IP; bei uns war es Deutsch). Wähle unten in der Liste **American English**: nach Deutsch ein paarmal Pfeil nach unten. Deutsch gibt es dort auch, aber englische Begriffe lassen sich leichter suchen, und die Sprache des Desktops stellen wir in Pentad ein.

![Welcome: American English](img/13-installer-welcome.png)

### Location

Klicke auf der Karte in die Nähe deiner Stadt, damit sie im Feld **Zone** steht. Datums- und Zahlenformat stellt der Installer selbst auf deine Region um.

![Location: Europe/Kyiv](img/14-location-kyiv.png)

### Keyboard

**English (US)** lassen. Deine Belegung und die Wechseltasten richten wir mit einem Klick in Pentad ein.

### Desktop: No Desktop

Hyprland steht nicht in dieser Liste. Wähle den obersten Eintrag, **No Desktop**.

![Desktop: No Desktop](img/16-no-desktop.png)

Warum das und nicht etwa KDE: Pentad ist der Desktop, und jede fertige Umgebung bringt eigene Leiste, Benachrichtigungen und Anmeldebildschirm mit, die man später entfernen müsste. „No Desktop“ installiert ein sauberes System, und Hyprland fügen wir nach der ersten Anmeldung mit einem Befehl hinzu (Abschnitt 7). Der Installer warnt ganz offen: Das System startet im Textmodus. Das ist normal und nur ein einziges Mal so.

### Packages

Hier nichts ändern. Auch ohne Desktop ist **Desktop-Base + Common packages** angehakt: Netzwerk (NetworkManager), Ton, Schriften, Bluetooth sowie `git` und die Build-Werkzeuge, die Pentad braucht. Firefox wird ebenfalls installiert.

![Packages](img/17-packages.png)

### Bootloader: Grub wählen

Voreingestellt ist **Systemd-boot**.

![Standard-Bootloader: Systemd-boot](img/18-bootloader-default.png)

Schalte auf **Grub** um.

![Bootloader: Grub](img/19-bootloader-grub.png)

Warum: systemd-boot legt den Linux-Kernel direkt auf die EFI-Partition, und die EFI-Partition, die Windows anlegt, hat oft nur 100 MB, der Kernel mit initramfs passt eventuell nicht hinein. GRUB hält die Kernel in der Linux-Partition und legt nur ein paar kleine Dateien auf die EFI-Partition. Der Installer schreibt es selbst: GRUB ist die Wahl, wenn man „need to use a smaller EFI partition“. In unserer VM waren nach der Installation auf der 100-MB-EFI-Partition 31 MB belegt, den Windows-Bootloader eingerechnet.

### Partitions: der wichtigste Schritt

Der Installer bietet vier Möglichkeiten.

![Optionen zur Partitionierung](img/20-partitions-options.png)

- **Install alongside** verkleinert die Windows-Partition. Brauchen wir nicht: Den Platz haben wir schon freigemacht.
- **Erase disk** löscht die ganze Platte samt Windows. **Niemals wählen.**
- **Manual partitioning** ist die manuelle Aufteilung. Hier nicht nötig.
- **Replace a partition** ist das, was wir wollen.

Wähle **Replace a partition** und klicke dann unten auf dem Balken **Current** das violette Stück **Free Space** (50 GiB). Der Balken **After** zeigt, dass daraus eine Partition `endeavouros` mit `ext4` wird, während die Windows-Partitionen (`sda1`, `sda2`, `sda3`, `sda4`) bleiben, wie sie sind. Die Zeile **EFI system partition: /dev/sda1** bedeutet: GRUB kommt auf dieselbe EFI-Partition wie der Windows-Bootloader. Sie wird nicht formatiert, es kommen nur Dateien dazu.

![Replace a partition: der freie Bereich](img/21-replace-free-space.png)

> **Vorsicht:** Klicke genau **Free Space**. Klickst du eine Windows-Partition (das rote NTFS), ersetzt der Installer sie und Windows ist weg. Prüfe den Balken After vor Next.

Das Dateisystem **ext4** (Standard) ist für die erste Installation das einfachste und zuverlässigste. Eine Swap-Partition ist nicht nötig.

### Users

- ein Name (in lateinischen Buchstaben); daraus wird der Login ausgefüllt;
- ein Rechnername, zum Beispiel `pentad-pc`;
- das Passwort zweimal;
- das Häkchen „Benutzerpasswort auch als Administratorpasswort verwenden“ lassen.

![Benutzer](img/22-users.png)

> Bei uns blieb diese Seite auf Deutsch, obwohl der Installer schon auf Englisch stand: Sie war vor dem Sprachwechsel geladen. Die Felder sind dieselben, in dieser Reihenfolge: vollständiger Name, Login, Rechnername, Passwort und Wiederholung. Ist es bei dir eine andere Sprache, orientiere dich an der Reihenfolge.

### Summary und Install

Lies die Zusammenfassung noch einmal. Unter Partitions sollten nur drei Zeilen stehen: „Create new 51200MiB partition“, „Set up fat32 partition /dev/sda1 with mount point /boot/efi“ und „Install EndeavourOS on new ext4 system partition“. Unter Bootloader: **grub**. Kein „Format“ oder „Delete“ für Windows-Partitionen.

![Summary](img/23-summary.png)

**Install** → **Install Now**. Die Installation dauert je nach Internet 5–15 Minuten (uns reichten vier).

---

## 6. Neustart

Auf dem Bildschirm **All done.** setzt du das Häkchen bei **Restart now** (standardmäßig ist es aus) und klickst **Done**. Wenn der Bildschirm dunkel wird, **zieh den USB-Stick ab**.

![All done](img/25-all-done.png)

> Hast du den Stick vergessen, startet der PC wieder davon. Kein Problem: abziehen und neu starten.

---

## 7. Erster Start: GRUB, Windows und Hyprland

### Das GRUB-Menü

![GRUB-Menü](img/26-grub-menu.png)

- **EndeavourOS Linux** startet nach 5 Sekunden automatisch;
- **Windows Boot Manager (on /dev/sda1)** und **Windows Boot Manager (EFI BootNext)** starten beide Windows;
- **UEFI Firmware Settings** öffnet das BIOS;
- die übrigen Zeilen **(EFI BootNext)** sind andere UEFI-Einträge; ignorieren.

Einzurichten war nichts: Der Installer hat Windows selbst gefunden und ins Menü aufgenommen.

Prüfe gleich, ob Windows lebt: Wähle mit den Pfeilen **Windows Boot Manager (on /dev/sda1)** und drücke Enter.

![Der Windows-Eintrag in GRUB](img/27-grub-windows.png)

![Windows startet aus GRUB](img/28-windows-boots.png)

> **Die Windows-Uhr geht ein paar Stunden falsch?** Linux speichert die Hardware-Uhr in UTC, Windows in Ortszeit. Die einfachste Lösung, in Windows: Admin-cmd → `reg add "HKLM\SYSTEM\CurrentControlSet\Control\TimeZoneInformation" /v RealTimeIsUniversal /t REG_DWORD /d 1 /f`, dann neu starten.

Neu starten und **EndeavourOS Linux** lassen.

### Anmeldung im Textmodus

Weil es noch keinen Desktop gibt, begrüßt dich das System mit einem schwarzen Bildschirm und der Zeile `pentad-pc login:`. Login eingeben, Enter, dann das Passwort (es wird nicht angezeigt, nicht einmal als Sternchen), Enter.

![Anmeldung im Textmodus](img/29-tty-login.png)

### Hyprland mit einem Befehl

```
sudo pacman -S --needed hyprland kitty sddm
```

Was wir installieren und warum:

- **hyprland** — der Fenstermanager, auf dem Pentad läuft;
- **kitty** — ein Terminal. Die Startkonfiguration von Hyprland öffnet genau dieses mit Super+Q;
- **sddm** — ein grafischer Anmeldebildschirm, damit du dich nicht nach jedem Einschalten im Textmodus anmeldest.

sudo fragt nach deinem Passwort, dann **Proceed with installation? [Y/n]** → Enter. Das sind 26 Pakete, etwa 77 MB.

![Hyprland wird installiert](img/30-pacman-hyprland.png)

Jetzt den Anmeldebildschirm einschalten:

```
sudo systemctl enable --now sddm
```

`enable` schaltet ihn dauerhaft ein, `--now` startet ihn sofort: Der Bildschirm wechselt gleich in den Grafikmodus.

> **Es geht auch ohne Anmeldebildschirm.** Pentad unterstützt offiziell auch diesen Weg: statt `sddm` und dem zweiten Befehl nach jeder Textanmeldung `start-hyprland` tippen. Für das erste Linux ist ein Anmeldebildschirm bequemer.

### Anmeldung

SDDM zeigt deinen Benutzer, Sitzung oben links: **Hyprland**. Passwort eingeben.

![SDDM](img/31-sddm.png)

### Hyprland

![Erster Start von Hyprland](img/32-hyprland-first-start.png)

- Das Begrüßungsfenster schließt du mit **Thanks, but I don't need help**.
- Der gelbe Balken oben („autogenerated config“) bleibt vorerst; Pentad entfernt ihn.
- **Super+Q** öffnet ein Terminal (Super ist die Taste mit dem Windows-Logo).

---

## 8. Pentad installieren

Im Terminal:

```
git clone https://github.com/maxxxbond/pentad.git
cd pentad/packaging/arch
makepkg -si
```

`makepkg` baut das Paket und installiert es. Unterwegs fragt es ein paar Dinge:

1. **[sudo] password for …**: dein Passwort.
2. **Proceed with installation? [Y/n]**: Enter. Das sind Quickshell und 6 weitere Pakete, auf denen Pentad läuft.

   ![Abhängigkeiten von Pentad](img/34-makepkg-deps.png)

3. Wieder **[sudo] password**, dann **There are 2 providers available for cargo: 1) rust 2) rustup**: Enter (also `rust`).

   ![Auswahl des cargo-Anbieters](img/35-makepkg-cargo-provider.png)

4. **Proceed with installation? [Y/n]**: Enter. Die Build-Werkzeuge (Node.js und Rust) belegen etwa 144 MB.
5. Das Bauen dauert ein, zwei Minuten, danach noch einmal **[sudo] password** und ein letztes **Proceed with installation? [Y/n]** → Enter.

> **Bleib in der Nähe:** Bekommt sudo 5 Minuten kein Passwort, gibt es auf, und du siehst `Failed to install built package(s)`. Kein Problem: `makepkg -si` noch einmal ausführen, dann installiert es das bereits gebaute Paket.

Am Ende listet makepkg die optionalen Programme von Pentad auf (`[installed]` heißt: schon da). Die installieren wir gleich in einem Rutsch.

![Paket installiert](img/36-makepkg-done.png)

### pentad setup

```
cd
pentad setup
```

Pentad zeigt genau, was es ändern wird:

- in `~/.config/hypr/hyprland.lua` kommentiert es die Zeile aus, die den gelben Balken verursacht hat, und fügt eine Zeile hinzu, die Pentad lädt;
- es legt `~/.config/hypr/pentad.lua` an: den Start von Pentad mit Hyprland und die Tasten von Pentad.

![pentad setup zeigt seine Änderungen](img/37-pentad-setup-diff.png)

**Apply these changes? [y/N]** → `y`. Der gelbe Balken verschwindet sofort, und Sicherungen der Dateien bleiben erhalten (alles rückgängig machen mit `pentad setup --undo`).

**Switch to Pentad now instead of at the next login? [y/N]** → `y`. Pentad antwortet „Pentad now holds: notifications, panels and overlays“, und oben erscheint die Pentad-Leiste.

![Wechsel zu Pentad](img/38-switch-now.png)

Auf einem sauberen EndeavourOS ist sonst nichts zu tun: Es gibt keine anderen Leisten oder Benachrichtigungsdienste, und Pentads Tasten werden automatisch aktiv. Wir haben es geprüft: Direkt nach diesem Schritt öffnet Super die Suche.

### Erste Einrichtung

Pentad öffnet eine kurze Einführung in sechs Schritten:

1. **Sprache der Oberfläche** → deine Sprache, dann **Loslegen**.

   ![Oberfläche in deiner Sprache](img/40-welcome-ukrainian.png)

2. **Wähle ein Aussehen**: dunkel, hell oder automatisch, und eine Akzentfarbe.
3. **Choose your widgets**: was die fünf Bereiche der Leiste zeigen. Du kannst es lassen, wie es ist; alles findest du später unter Einstellungen → Widgets.

   ![Widgets auswählen](img/42-widgets.png)

4. **Tastatur und Uhr** → „Belegung hinzufügen“ → den Anfangsbuchstaben deiner Sprache drücken, um dorthin zu springen → auswählen.

   ![Belegung hinzugefügt](img/43-layout-ukrainian.png)

   „Belegungen wechseln mit“ → **Alt+Shift** (oder Strg+Shift oder Caps Lock, wie du magst). Ohne das wechselt die Belegung nur per Klick auf die Leiste.

   ![Tasten zum Wechseln](img/44-layout-switch.png)

5. **Ein paar Tasten, die man kennen sollte**: Super (Suche), Super+Tab (Übersicht der Arbeitsbereiche), Alt+Tab (Fenster), Super+/ (alle Tastenkürzel).
6. **Mit Pentad loslegen**.

   ![Pentad ist bereit](img/46-pentad-ready.png)

### Zusatzfunktionen: pentad doctor --install

Screenshots, Bildschirmaufnahme, Zwischenablage-Verlauf, Texterkennung, PDF-Werkzeuge und mehr brauchen kleine Hilfsprogramme. Pentad zeigt, was fehlt, und installiert es mit einem Befehl:

```
pentad doctor --install
```

![pentad doctor --install](img/48-doctor-install.png)

**Install them now…? [y/N]** → `y` → Passwort.

Dann fragt pacman **There are 2 providers available for qt6-multimedia-backend: 1) qt6-multimedia-ffmpeg 2) qt6-multimedia-gstreamer** → Enter (also den ersten). Das wird für KDE Connect gebraucht, die Verbindung zum Handy.

![Auswahl des qt6-multimedia-backend-Anbieters](img/49-doctor-qt6-provider.png)

Dann **Proceed with installation? [Y/n]** → Enter (etwa 100 MB). Das englische Sprachpaket für die Texterkennung (`tesseract-data-eng`) steht schon auf der Liste, eine Frage nach Sprachpaketen kommt also nicht.

Prüfen:

```
pentad doctor
```

Alles sollte `ok` sein. Die Ausnahme ist **LocalSend**: Es ist nicht in den offiziellen Repositories und wird nur zum Senden von Dateien ans Handy gebraucht.

![pentad doctor](img/50-doctor-ok.png)

> Unten zeigt doctor einen Heads-up: „~/.config/hypr/hypridle.conf has no lock_cmd, so Super+L, idle and sleep do not lock the screen“. Auf einem sauberen System gibt es diese Datei schlicht nicht, daher sperrt **Super+L** zum Zeitpunkt der Aufnahme den Bildschirm nicht, und nach Leerlauf wird er auch nicht gesperrt.

---

## 9. Prüfen und Tipps

Neu starten (`reboot`), am Anmeldebildschirm das Passwort eingeben, und Pentad startet von selbst.

> Hyprland zeigt eventuell einmal ein Fenster „Hyprland updated to …“. Klicke **Thanks**.

![Nach einem Neustart](img/55-after-reboot.png)

Was du zuerst ausprobieren solltest:

- **Super** (drücken und loslassen): Spotlight — Apps, Dateien, Emoji und Websuche.

  ![Spotlight](img/51-spotlight.png)

  > Zum Zeitpunkt der Aufnahme wurde die App-Liste in Spotlight auf EndeavourOS beim Tippen nicht gefiltert (weder vor noch nach einem Neustart). Wir haben es den Pentad-Entwicklern gemeldet; siehst du dasselbe, aktualisiere Pentad (siehe unten). Bis dahin kannst du eine App mit den Pfeiltasten aus der Liste wählen.

- **Super+Tab**: die Übersicht der Arbeitsbereiche; Fenster lassen sich zwischen Bereichen ziehen.

  ![Übersicht der Arbeitsbereiche](img/52-overview.png)

- **Super+/**: ein Spickzettel der Tastenkürzel.

  ![Spickzettel der Tastenkürzel](img/53-cheatsheet.png)

- Rechts in der Leiste ist das Kontrollzentrum: Ton, Netzwerk, Bluetooth, Einstellungen.

### Das System aktualisieren

Alle ein, zwei Wochen:

```
sudo pacman -Syu
```

Pentad aktualisieren:

```
cd ~/pentad/packaging/arch
git pull
makepkg -si
```

### Wenn etwas schiefgeht

| Problem | Was tun |
| --- | --- |
| Kein Windows-Eintrag in GRUB | `sudo grub-mkconfig -o /boot/grub/grub.cfg` |
| Der PC startet direkt Windows, ohne GRUB | Im BIOS → Boot order **endeavouros** an die erste Stelle. Manche Laptops schieben Windows nach einem Windows-Update wieder nach oben |
| Windows fragt nach einem BitLocker-Schlüssel | Gib den Wiederherstellungsschlüssel aus Abschnitt 1.3 ein |
| Start vom USB-Stick klappt nicht | Ist Secure Boot aus? Hast du den Stick mit dem Zusatz UEFI gewählt? |
| Nach dem Einschalten nur ein Text-`login:` | Du hast `sudo systemctl enable --now sddm` aus Abschnitt 7 übersprungen. Anmelden und ausführen |
| Super, Super+Tab, Super+/ tun nichts | Prüfe, ob die Datei `~/.config/hypr/pentad.lua` existiert (`cat ~/.config/hypr/pentad.lua`). Wenn nicht, `pentad setup` noch einmal |
| Nach der Installation kein WLAN | `nmcli device wifi connect DeinNetzwerk --ask` oder das Netzwerkmenü in der Pentad-Leiste |
