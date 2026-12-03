---
title: "Arch Linux neben Windows: die erste Installation mit archinstall + Pentad"
description: "Schritt für Schritt, ohne Lücken: Windows vorbereiten, USB-Stick, BIOS, archinstall für Dual Boot, GRUB mit Windows im Menü, Hyprland und der Pentad-Desktop."
date: 2026-12-03
tags: [linux, arch, archinstall, dual-boot, hyprland, pentad]
---

Diese Anleitung ist für alle, die Linux zum ersten Mal installieren und Windows nicht verlieren wollen. Am Ende hast du:

- Windows bleibt, wo es ist, und startet wie bisher;
- daneben Arch Linux, beim Einschalten fragt ein GRUB-Menü, welches System starten soll;
- Arch mit Hyprland und dem [Pentad](https://github.com/maxxxbond/pentad)-Desktop, deine Tastaturbelegung und alle Pentad-Funktionen bereit.

Die Screenshots stammen aus einer virtuellen Maschine: Windows 11, eine 100-GB-Platte, 50 GB davon für Linux. Auf einem echten PC sehen die Bildschirme genauso aus, nur das BIOS und die Plattennamen unterscheiden sich.

> **Zeit:** 1-1,5 Stunden, davon etwa 20 Minuten reines Warten auf Downloads.
> **Du brauchst:** einen USB-Stick ab 4 GB (er wird gelöscht), Internet (am einfachsten per Kabel) und mindestens 50 GB freien Platz auf der Windows-Platte.

> **Weniger Schritte gewünscht?** Es gibt zwei einfachere Wege: [CachyOS](/de/install/cachyos/) (grafischer Installer, Hyprland inklusive) und [EndeavourOS](/de/install/endeavouros/). Für jeden gibt es ein eigenes Video und einen Artikel. Arch über archinstall ergibt das sauberste System, auf dem nur ist, was du ausgewählt hast.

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

1. Lade das ISO von [archlinux.org/download](https://archlinux.org/download/) über einen Spiegel in deiner Nähe. Die Datei heißt `archlinux-2026.12.01-x86_64.iso` oder neuer, etwa 1,4 GB.
2. Schreibe es auf den Stick:
   - **[Rufus](https://rufus.ie)**: Stick und ISO wählen, Partitionsschema **GPT**, Zielsystem **UEFI**, Schreibmodus **DD**, falls Rufus fragt.
   - **[Ventoy](https://ventoy.net)**: Ventoy einmal auf den Stick installieren, danach ISO-Dateien einfach darauf kopieren. Praktisch, wenn du mehrere Distributionen ausprobieren willst.

> Alles auf dem Stick wird gelöscht.

---

## 3. BIOS: Secure Boot und Start vom USB-Stick

1. Starte den PC neu und gehe ins BIOS/UEFI. Meist ist das **Entf** oder **F2** direkt nach dem Einschalten, bei Laptops auch **F1**, **F10** oder **Esc**.
2. Suche **Secure Boot** (Reiter Boot oder Security) und stelle es auf **Disabled**. Das offizielle Arch-Image ist nicht für Secure Boot signiert und startet damit schlicht nicht. Windows läuft ohne Secure Boot ganz normal.
3. Speichern (F10) und neu starten.
4. Öffne das **Bootmenü**: **F12** (Dell, Lenovo, Gigabyte), **F8** (ASUS), **F11** (MSI, ASRock), **Esc** (HP). Wähle den Stick mit dem Zusatz **UEFI**.

> Auf manchen Intel-Laptops läuft die Platte im Modus **RST/RAID**, und Linux sieht sie nicht. Dann muss im BIOS der SATA-Modus auf **AHCI**. Suche vorher „AHCI switch Windows safe mode“ für dein Modell, sonst startet Windows nicht mehr.

---

## 4. Das Live-System: Internet und Platten

Wähle im Bootmenü den ersten Eintrag, **Arch Linux install medium**. Nach etwa einer Minute erscheint die Eingabeaufforderung `root@archiso ~ #`.

Ist die Schrift zu klein (2K- oder 4K-Bildschirm), vergrößere sie:

```
setfont ter-132b
```

### Internet

- **Kabel**: funktioniert von selbst.
- **WLAN**:
  ```
  iwctl
  station wlan0 scan
  station wlan0 get-networks
  station wlan0 connect DeinNetzwerk
  exit
  ```
  (Wird `wlan0` nicht gefunden, zeigt `device list` den Namen des Adapters.)

Prüfe die Verbindung und sieh dir die Platten an:

```
ping -c 3 archlinux.org
lsblk -o NAME,SIZE,FSTYPE,LABEL,PARTLABEL
```

![ping und lsblk im Live-System](img/10-live-ping-lsblk.png)

Finde die Windows-Platte: Sie hat eine `ntfs`-Partition so groß wie dein C: und eine kleine `vfat` mit 100-300 MB. Das ist die EFI-Partition, von der beide Systeme starten. Hier ist es `sda`, auf NVMe-Laufwerken heißt sie etwa `nvme0n1`.

---

## 5. archinstall Schritt für Schritt

```
archinstall
```

![Das Hauptmenü von archinstall](img/11-archinstall-menu.png)

**Bedienung:**

- Pfeiltasten bewegen den Cursor, **Enter** öffnet einen Punkt oder bestätigt;
- in Listen mit Mehrfachauswahl setzt die **Leertaste** ein Häkchen (`[X]`), **Enter** speichert;
- **/** sucht in einer langen Liste;
- **Esc** geht zurück, ohne etwas zu ändern;
- **Strg+C** in einem Punkt setzt ihn auf den Standard zurück.

> **Falle:** Ist in einer Liste mit Mehrfachauswahl nichts angehakt und du drückst Enter, nimmt archinstall die Zeile unter dem Cursor. So landet schnell etwa unnötige Firmware im System. Abhilfe: den Punkt öffnen, Strg+C drücken und mit **Yes** bestätigen.

Die Punkte gehst du von oben nach unten durch.

### Archinstall language, Locales

So lassen (English, Belegung `us`, `en_US.UTF-8`). Deine Sprache und Belegung kommen später im Desktop; englische Systemmeldungen sind sogar praktischer, weil sich Fehler leichter suchen lassen.

### Mirrors and repositories

**Select regions** → `/` → dein Land → Leertaste → Enter. Spiegel in der Nähe beschleunigen die Downloads.

![Spiegelregion ausgewählt](img/12-mirrors-ukraine.png)

### Disk configuration: der wichtigste Punkt

**Partitioning** → **Manual Partitioning**.

![Manual Partitioning](img/13-disk-manual.png)

> **Wähle nie „Use a best-effort default partition layout“**, wenn Windows auf der Platte ist: Diese Option löscht die ganze Platte.

Wähle die Windows-Platte (Leertaste, dann Enter). In der Spalte **Free space** sollte dein nicht zugeordneter Platz stehen, hier 50 GiB.

![Platte auswählen](img/14-select-disk.png)

Die Partitionstabelle öffnet sich. Du brauchst zwei Schritte.

**1) Die EFI-Partition von Windows nutzen, aber NICHT formatieren.** Cursor auf die kleine `fat32`-Partition (Flag `esp`, 100 MiB) → Enter → **Assign mountpoint** → `/efi` → Enter. **Mark to be formatted** nicht anfassen: Formatieren würde den Windows-Bootloader löschen.

![EFI-Partition ohne Formatieren unter /efi eingehängt](img/15-efi-mountpoint.png)

**2) Die Linux-Partition im freien Bereich anlegen.** Cursor auf die Zeile **free** → Enter → Standardgröße lassen (der ganze freie Platz) → Dateisystem **ext4** → Einhängepunkt `/`.

![Neue ext4-Partition unter /](img/16-root-ext4.png)

Prüfe die Tabelle. Die Windows-Partitionen (`ntfs`, MSR, Wiederherstellung) müssen unverändert bleiben: kein `create`, kein „formatted“. Dann **Confirm and exit**.

![Aufteilung bestätigen](img/17-confirm-layout.png)

Die nächste Frage betrifft die Plattenverschlüsselung. Für die erste Installation überspringen.

> **Warum ext4 und nicht btrfs?** ext4 ist einfacher und am leichtesten zu retten. Btrfs bietet System-Snapshots, aber das ist ein Thema für später.

### Swap

**zram** lassen: komprimierter Swap im Arbeitsspeicher, keine eigene Partition nötig.

### Bootloader

**Bootloader** → **Grub**. GRUB findet Windows von selbst und nimmt es ins Menü auf.

![Bootloader: Grub](img/18-bootloader-grub.png)

Unter Grub gibt es zwei weitere Punkte, beide sind zu prüfen:

- **Unified kernel images** → **No**.
- **Install to removable location** → **No** (in der Zusammenfassung sollte „Will install to custom location with NVRAM entry“ stehen). Yes legt GRUB an den „Ersatz“-Ort für Bootloader, den Windows bei Updates überschreibt. Wir wollen einen normalen Eintrag im UEFI-Menü.

![Install to custom location with NVRAM entry](img/19-not-removable.png)

### Kernels

`linux` lassen.

### Additional firmware

**Leer** lassen. Diese Pakete sind nur für seltene Netzwerkkarten. Die üblichen Treiber (`linux-firmware`) installiert archinstall sowieso.

### Hostname

Der Netzwerkname des Rechners in lateinischen Buchstaben, zum Beispiel `pentad-pc`.

### Authentication

- **Root password**: kann leer bleiben; Verwaltungsaufgaben laufen über `sudo` von deinem Benutzer.
- **User account** → **Add a user** → ein lateinischer Name in Kleinbuchstaben → Passwort (zweimal) → „Should … be a superuser (sudo)?“ → **Yes**. Ohne das kannst du keine Programme installieren.

![Ein Benutzer mit sudo-Rechten](img/20-user-sudo.png)

> Das Passwort wird beim Tippen nicht angezeigt, nicht einmal als Sternchen. Das ist normal.

### Profile

**Type** → **Desktop** → `/` → `Hyprland` → Leertaste → Enter.

![Profil Hyprland](img/21-profile-hyprland.png)

Danach:

- **seat access** → **systemd-logind**;
- **Graphics driver**: **All open-source** für AMD/Intel/VMs. Für NVIDIA RTX 20xx und neuer **Nvidia (open kernel module…)**; bei älteren NVIDIA-Karten vorher das Arch-Wiki lesen;

  ![Grafiktreiber](img/22-graphics-driver.png)

- **Greeter** → **sddm** (ein grafischer Anmeldebildschirm).

  ![Greeter: sddm](img/23-greeter-sddm.png)

### Applications

- **Bluetooth** → **Yes** (falls vorhanden);
- **Audio** → **pipewire**.

### Network configuration

**Use NetworkManager (default backend)**: Das Netzwerkmenü von Pentad arbeitet damit.

![NetworkManager](img/24-networkmanager.png)

### Additional packages

Mit `/` suchen und mit der Leertaste anhaken:

| Paket | Wozu |
| --- | --- |
| `git` | Pentad herunterladen |
| `base-devel` | das Pentad-Paket bauen |
| `noto-fonts` | Schriften für Programme |
| `noto-fonts-emoji` | Emoji |

> `os-prober`, das ältere Anleitungen empfehlen, ist nicht nötig: GRUB nimmt Windows von selbst ins Menü auf (siehe Abschnitt 6).

### Timezone, NTP

**Timezone** → `/` → deine Stadt. **Automatic time sync (NTP)** → **Yes**.

### Install

Geh auf **Install** und prüfe rechts noch einmal die Zusammenfassung: Grub, Manual layout, Hyprland, sddm, NetworkManager, deine Pakete.

![Ready to install](img/26-ready-to-install.png)

Enter → archinstall zeigt die Konfiguration als JSON (prüfe `"removable": false`, `"uki": false`) → **Yes**. Die Installation dauert je nach Internet 3-15 Minuten.

![Installation completed](img/27-installation-completed.png)

---

## 6. Neustart

Auf dem Bildschirm „What would you like to do next?“ wählst du **Reboot system**. Wenn der Bildschirm dunkel wird, **zieh den USB-Stick ab**.

Sonst ist nichts einzurichten. GRUB 2.16 übernimmt die Einträge aus dem UEFI-Menü, Windows steht also schon in seinem Menü.

---

## 7. Erster Start

### Das GRUB-Menü

![GRUB-Menü](img/29-grub-menu.png)

- **Arch Linux** startet nach 5 Sekunden automatisch;
- **Windows Boot Manager (EFI BootNext)** startet Windows;
- **UEFI Firmware Settings** öffnet das BIOS;
- die übrigen Zeilen **(EFI BootNext)** sind andere UEFI-Einträge (die Platte, GRUB selbst); ignorieren.

Prüfe gleich, ob Windows lebt: Wähle mit den Pfeilen **Windows Boot Manager (EFI BootNext)** und drücke Enter. Der PC startet kurz neu und bootet Windows.

![Der Windows-Eintrag in GRUB](img/29b-grub-windows-bootnext.png)

![Windows startet aus GRUB](img/30-windows-boots.png)

> **Die Windows-Uhr geht ein paar Stunden falsch?** Linux speichert die Hardware-Uhr in UTC, Windows in Ortszeit. Die einfachste Lösung, in Windows: Admin-cmd → `reg add "HKLM\SYSTEM\CurrentControlSet\Control\TimeZoneInformation" /v RealTimeIsUniversal /t REG_DWORD /d 1 /f`, dann neu starten.

Neu starten und **Arch Linux** wählen.

### Anmeldung

SDDM zeigt deinen Benutzer. Sitzung oben links: **Hyprland (uwsm-managed)**. Passwort eingeben.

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

1. **[sudo] password**: dein Passwort (für Quickshell und andere Abhängigkeiten).
2. **Proceed with installation? [Y/n]**: Enter.
3. **There are 2 providers available for cargo: 1) rust 2) rustup**: Enter (also `rust`).

   ![Auswahl des cargo-Anbieters](img/33-makepkg-cargo-provider.png)

4. Wieder **Proceed with installation? [Y/n]**: Enter. Die Build-Werkzeuge (Node.js und Rust) belegen etwa 144 MB.
5. Das Bauen dauert ein paar Minuten, danach ein letztes **[sudo] password**.

> **Bleib in der Nähe:** Bekommt sudo 5 Minuten kein Passwort, gibt es auf, und du siehst `Failed to install built package(s)`. Kein Problem: `makepkg -si` noch einmal ausführen, dann installiert es das bereits gebaute Paket ohne neuen Build.
>
> Zeilen wie `gdb-add-index: No index was created…` beim Bauen sind keine Fehler.

![Paket installiert](img/34-makepkg-done.png)

### pentad setup

```
cd
pentad setup
```

Pentad zeigt genau, was es ändern wird:

- es erkennt, dass Benachrichtigungen gerade von **dunst** kommen (vom Hyprland-Profil installiert), und bietet an, dessen Dienst abzuschalten (`systemctl --user mask dunst.service`), weil Pentad ab jetzt die Benachrichtigungen übernimmt;
- es fügt in `~/.config/hypr/hyprland.lua` eine Zeile hinzu, die Pentad lädt, und kommentiert die Zeile aus, die den gelben Balken verursacht hat.

![pentad setup zeigt seine Änderungen](img/35-pentad-setup-diff.png)

**Apply these changes? [y/N]** → `y`. Der gelbe Balken verschwindet sofort, und Sicherungen der Dateien bleiben erhalten (alles rückgängig machen mit `pentad setup --undo`).

**Switch to Pentad now instead of at the next login? [y/N]** → `y`.

![Wechsel zu Pentad](img/36-switch-now.png)

### Erste Einrichtung

Pentad startet und öffnet eine kurze Einführung in fünf Schritten:

1. **Sprache der Oberfläche** → deine Sprache.

   ![Willkommen bei Pentad](img/37-welcome-ukrainian.png)

2. **Aussehen**: dunkel, hell oder automatisch, und eine Akzentfarbe.
3. **Tastatur und Uhr** → „Belegung hinzufügen“ → den Anfangsbuchstaben deiner Sprache drücken, um dorthin zu springen → auswählen.

   ![Belegung hinzugefügt](img/38-layout-ukrainian.png)

   „Belegungen wechseln mit“ → **Alt+Shift** (oder Caps Lock, wie du magst). Ohne das wechselt die Belegung nur per Klick auf die Leiste.

   ![Tasten zum Wechseln](img/39-layout-switch.png)

4. **Ein paar Tasten, die man kennen sollte**: Super (Suche), Super+Tab (Übersicht der Arbeitsbereiche), Alt+Tab (Fenster), Super+/ (alle Tastenkürzel).
5. **Mit Pentad loslegen**.

   ![Pentad ist bereit](img/40-pentad-ready.png)

### Zusatzfunktionen: pentad doctor --install

Screenshots, Bildschirmaufnahme, Zwischenablage-Verlauf, Texterkennung, PDF-Werkzeuge und mehr brauchen kleine Hilfsprogramme. Pentad zeigt, was fehlt, und installiert es mit einem Befehl:

```
pentad doctor --install
```

![pentad doctor --install](img/41-doctor-install.png)

**Install them now…? [y/N]** → `y` → Passwort → Enter bei „Proceed with installation“.

> **Fragt pacman „There are 128 providers available for tessdata“**, gib **30** ein (`tesseract-data-eng`, Englisch) und drücke Enter. Der Standard (1) ist Afrikaans. Weitere Sprachen kannst du einzeln nachinstallieren, etwa `sudo pacman -S tesseract-data-deu`. *(Neuere Pentad-Versionen fragen das nicht mehr.)*

![Auswahl des tesseract-Sprachpakets](img/42-tessdata-provider.png)

Prüfen:

```
pentad doctor
```

Alles sollte `ok` sein. Eine mögliche Ausnahme ist **LocalSend**: Es ist nicht in den offiziellen Repositories und wird nur zum Senden von Dateien ans Handy gebraucht (aus dem AUR installieren).

---

## 9. Prüfen und Tipps

Neu starten (`reboot`), anmelden, und Pentad startet von selbst.

![Nach einem Neustart](img/46-after-reboot.png)

> Hyprland zeigt eventuell einmal ein Fenster „Hyprland updated to …“. Klicke **Thanks**.

Was du zuerst ausprobieren solltest:

- **Super**: Spotlight - Apps, Dateien, Emoji und Websuche. Einfach lostippen.

  ![Spotlight](img/43-spotlight.png)

- **Super+Tab**: die Übersicht der Arbeitsbereiche; Fenster lassen sich zwischen Bereichen ziehen.

  ![Übersicht der Arbeitsbereiche](img/44-overview.png)

- **Super+/**: ein Spickzettel mit allen Tastenkürzeln.

  ![Spickzettel der Tastenkürzel](img/45-cheatsheet.png)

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
| Kein Windows-Eintrag in GRUB | `sudo grub-mkconfig -o /efi/grub/grub.cfg` ausführen (`/efi`, nicht `/boot` wie im Wiki: Wir haben die EFI-Partition unter `/efi` eingehängt). Hilft das nicht, `os-prober` installieren, in `/etc/default/grub` die Zeile `GRUB_DISABLE_OS_PROBER=false` einkommentieren und den Befehl wiederholen |
| Der PC startet direkt Windows, ohne GRUB | Im BIOS → Boot order **GRUB** (oder „arch“) an die erste Stelle. Manche Laptops schieben Windows nach einem Windows-Update wieder nach oben |
| Windows fragt nach einem BitLocker-Schlüssel | Gib den Wiederherstellungsschlüssel aus Abschnitt 1.3 ein |
| Start vom USB-Stick klappt nicht | Ist Secure Boot aus? Hast du den Stick mit dem Zusatz UEFI gewählt? |
| Nach der Installation kein WLAN | `nmcli device wifi connect DeinNetzwerk --ask` oder das Netzwerkmenü in der Pentad-Leiste |
