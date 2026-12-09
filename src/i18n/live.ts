// Copy for the live USB page (/try/), in every site language. Kept apart from ui.ts so the page can be reworked
// without touching the rest of the site. {version}, {size} and {iso} are filled in by the page.
// Facts come from packaging/live/README.md in maxxxbond/pentad: change them there first.
import type { Lang } from "./ui";

const en = {
  "meta.title": "Try Pentad from a USB stick · Pentad",
  "meta.description": "A bootable live image with Hyprland and Pentad. Write it to a USB stick, boot, and try the shell without installing anything.",

  "hero.kicker": "Live USB",
  "hero.title": "Try Pentad without installing anything.",
  "hero.lead": "A bootable image with Hyprland and Pentad. Write it to a USB stick, start the computer from it, and the welcome tour opens. Your disks stay untouched.",
  "hero.download": "Download the ISO",
  "hero.meta": "Version {version} · {size} · x86_64",
  "hero.checksum": "SHA-256 checksum",
  "hero.notes": "What's new in {version}",

  "req.title": "What you need",
  "req.pc": "A 64-bit PC (x86_64) with UEFI or legacy BIOS",
  "req.usb": "A USB stick of 4 GB or more. Writing the image erases it.",
  "req.secureboot": "Secure Boot turned off in the firmware settings",
  "req.time": "About 15 minutes, most of it the download",

  "steps.title": "Four steps",
  "steps.1.t": "Download",
  "steps.1.b": "Get {iso} and its .sha256 file. On Linux, check the download is complete:",
  "steps.2.t": "Write it to the stick",
  "steps.2.b": "Use any image writer. On Linux, dd works too; replace /dev/sdX with your stick, the command erases it:",
  "steps.3.t": "Boot from the stick",
  "steps.3.b": "Restart and open the boot menu, usually F12, F11, F8 or Esc right after power-on. Pick the USB stick.",
  "steps.4.t": "Look around",
  "steps.4.b": "Hyprland starts with Pentad and the welcome tour opens. Everything you change lives in memory and is gone after a reboot.",

  "inside.title": "What is on the image",
  "inside.lead": "EndeavourOS's live base with Hyprland and Pentad in place of Plasma.",
  "inside.1": "Pentad and everything most of its widgets use",
  "inside.2": "Hyprland with Pentad's key bindings, started on login",
  "inside.3": "Firefox, Nautilus and the foot terminal",
  "inside.4": "Network, Bluetooth, Mesa drivers and firmware for most hardware",
  "inside.list": "Full package list",

  "notes.title": "Good to know",
  "notes.disk.t": "Nothing on your disks changes",
  "notes.disk.b": "The live system runs from the stick and from memory. Windows and your files are not touched.",
  "notes.nvidia.t": "NVIDIA cards run on open drivers",
  "notes.nvidia.b": "Nouveau and NVK: the proprietary driver would push the image past GitHub's 2 GiB limit for release files. Expect lower performance than after a real install.",
  "notes.installer.t": "There is no installer on the image yet",
  "notes.installer.b": "It is for trying Pentad. To keep it, install Arch, CachyOS or EndeavourOS and follow one of the install guides.",
  "notes.blank.t": "If you only see a text console",
  "notes.blank.b": "Hyprland could not start, for example in a virtual machine without 3D acceleration. Turn 3D on, or pick the \"nomodeset\" boot entry. The log is in {log}; {restart} starts the session again.",

  "next.title": "Liked it? Make it yours.",
  "next.lead": "Install Linux next to Windows and add Pentad with one command. Each guide has a video.",
  "next.cta": "Open the install guides",
  "next.issue": "Something did not work? Report an issue",
  "next.build": "How the image is built",
};

export type LiveKey = keyof typeof en;

const uk: Record<LiveKey, string> = {
  "meta.title": "Спробуйте Pentad з флешки · Pentad",
  "meta.description": "Завантажувальний live-образ з Hyprland і Pentad. Запишіть на флешку, завантажтеся й спробуйте шелл без встановлення.",

  "hero.kicker": "Live-флешка",
  "hero.title": "Спробуйте Pentad, нічого не встановлюючи.",
  "hero.lead": "Завантажувальний образ з Hyprland і Pentad. Запишіть його на флешку, увімкніть з неї комп'ютер, і відкриється привітальний тур. Ваші диски лишаються недоторканими.",
  "hero.download": "Завантажити ISO",
  "hero.meta": "Версія {version} · {size} · x86_64",
  "hero.checksum": "Контрольна сума SHA-256",
  "hero.notes": "Що нового у {version}",

  "req.title": "Що знадобиться",
  "req.pc": "64-бітний ПК (x86_64) з UEFI або звичайним BIOS",
  "req.usb": "Флешка від 4 ГБ. Запис образу її зітре.",
  "req.secureboot": "Вимкнений Secure Boot у налаштуваннях BIOS",
  "req.time": "Близько 15 хвилин, здебільшого на завантаження",

  "steps.title": "Чотири кроки",
  "steps.1.t": "Завантажте",
  "steps.1.b": "Візьміть {iso} і файл .sha256 до нього. На Linux перевірте, що файл завантажився повністю:",
  "steps.2.t": "Запишіть на флешку",
  "steps.2.b": "Підійде будь-яка програма для запису образів. На Linux можна й через dd; замініть /dev/sdX на свою флешку, команда її зітре:",
  "steps.3.t": "Завантажтеся з флешки",
  "steps.3.b": "Перезавантажте комп'ютер і відкрийте меню завантаження, зазвичай F12, F11, F8 або Esc одразу після увімкнення. Виберіть флешку.",
  "steps.4.t": "Роздивіться",
  "steps.4.b": "Hyprland стартує з Pentad, і відкривається привітальний тур. Усе, що ви зміните, живе в пам'яті й зникає після перезавантаження.",

  "inside.title": "Що в образі",
  "inside.lead": "Live-основа EndeavourOS, де замість Plasma стоять Hyprland і Pentad.",
  "inside.1": "Pentad і все, що потрібно більшості його віджетів",
  "inside.2": "Hyprland з гарячими клавішами Pentad, запускається після входу",
  "inside.3": "Firefox, Nautilus і термінал foot",
  "inside.4": "Мережа, Bluetooth, драйвери Mesa і прошивки для більшості заліза",
  "inside.list": "Повний список пакетів",

  "notes.title": "Варто знати",
  "notes.disk.t": "На ваших дисках нічого не змінюється",
  "notes.disk.b": "Live-система працює з флешки та з пам'яті. Windows і ваші файли не чіпаються.",
  "notes.nvidia.t": "Відеокарти NVIDIA працюють на відкритих драйверах",
  "notes.nvidia.b": "Nouveau і NVK: пропрієтарний драйвер роздув би образ понад ліміт GitHub у 2 ГіБ на файл релізу. Швидкодія буде нижчою, ніж після справжнього встановлення.",
  "notes.installer.t": "Інсталятора в образі поки немає",
  "notes.installer.b": "Він для того, щоб спробувати Pentad. Щоб лишити його собі, встановіть Arch, CachyOS чи EndeavourOS за одним із гайдів.",
  "notes.blank.t": "Якщо бачите лише текстову консоль",
  "notes.blank.b": "Hyprland не зміг стартувати, наприклад у віртуальній машині без 3D-прискорення. Увімкніть 3D або виберіть пункт меню \"nomodeset\". Лог лежить у {log}; {restart} запускає сесію знову.",

  "next.title": "Сподобалось? Встановіть собі.",
  "next.lead": "Поставте Linux поруч із Windows і додайте Pentad однією командою. До кожного гайду є відео.",
  "next.cta": "Відкрити гайди з встановлення",
  "next.issue": "Щось не спрацювало? Напишіть про проблему",
  "next.build": "Як збирається образ",
};

const de: Record<LiveKey, string> = {
  "meta.title": "Pentad vom USB-Stick ausprobieren · Pentad",
  "meta.description": "Ein bootfähiges Live-Image mit Hyprland und Pentad. Auf einen USB-Stick schreiben, booten und die Shell ohne Installation ausprobieren.",

  "hero.kicker": "Live-USB",
  "hero.title": "Pentad ausprobieren, ohne etwas zu installieren.",
  "hero.lead": "Ein bootfähiges Image mit Hyprland und Pentad. Auf einen USB-Stick schreiben, den Rechner davon starten, und die Einführung öffnet sich. Deine Festplatten bleiben unberührt.",
  "hero.download": "ISO herunterladen",
  "hero.meta": "Version {version} · {size} · x86_64",
  "hero.checksum": "SHA-256-Prüfsumme",
  "hero.notes": "Neu in {version}",

  "req.title": "Was du brauchst",
  "req.pc": "Einen 64-Bit-PC (x86_64) mit UEFI oder Legacy-BIOS",
  "req.usb": "Einen USB-Stick ab 4 GB. Das Schreiben löscht ihn.",
  "req.secureboot": "Secure Boot in den Firmware-Einstellungen ausgeschaltet",
  "req.time": "Etwa 15 Minuten, die meiste Zeit für den Download",

  "steps.title": "Vier Schritte",
  "steps.1.t": "Herunterladen",
  "steps.1.b": "Lade {iso} und die .sha256-Datei dazu. Unter Linux prüfst du so, ob der Download vollständig ist:",
  "steps.2.t": "Auf den Stick schreiben",
  "steps.2.b": "Jedes Image-Programm geht. Unter Linux auch dd; ersetze /dev/sdX durch deinen Stick, der Befehl löscht ihn:",
  "steps.3.t": "Vom Stick starten",
  "steps.3.b": "Neu starten und das Bootmenü öffnen, meist F12, F11, F8 oder Esc direkt nach dem Einschalten. Den USB-Stick wählen.",
  "steps.4.t": "Umsehen",
  "steps.4.b": "Hyprland startet mit Pentad und die Einführung öffnet sich. Alles, was du änderst, liegt im Arbeitsspeicher und ist nach einem Neustart weg.",

  "inside.title": "Was auf dem Image ist",
  "inside.lead": "Die Live-Basis von EndeavourOS, mit Hyprland und Pentad statt Plasma.",
  "inside.1": "Pentad und alles, was die meisten Widgets brauchen",
  "inside.2": "Hyprland mit Pentads Tastenkürzeln, startet nach der Anmeldung",
  "inside.3": "Firefox, Nautilus und das Terminal foot",
  "inside.4": "Netzwerk, Bluetooth, Mesa-Treiber und Firmware für die meiste Hardware",
  "inside.list": "Vollständige Paketliste",

  "notes.title": "Gut zu wissen",
  "notes.disk.t": "Auf deinen Festplatten ändert sich nichts",
  "notes.disk.b": "Das Live-System läuft vom Stick und aus dem Arbeitsspeicher. Windows und deine Dateien bleiben unberührt.",
  "notes.nvidia.t": "NVIDIA-Karten laufen mit offenen Treibern",
  "notes.nvidia.b": "Nouveau und NVK: Der proprietäre Treiber würde das Image über GitHubs Grenze von 2 GiB pro Release-Datei bringen. Rechne mit weniger Leistung als nach einer echten Installation.",
  "notes.installer.t": "Noch kein Installer auf dem Image",
  "notes.installer.b": "Es ist zum Ausprobieren. Um Pentad zu behalten, installiere Arch, CachyOS oder EndeavourOS mit einer der Anleitungen.",
  "notes.blank.t": "Wenn du nur eine Textkonsole siehst",
  "notes.blank.b": "Hyprland konnte nicht starten, zum Beispiel in einer virtuellen Maschine ohne 3D-Beschleunigung. Schalte 3D ein oder wähle den Booteintrag \"nomodeset\". Das Log liegt in {log}; {restart} startet die Sitzung neu.",

  "next.title": "Gefällt es dir? Dann behalte es.",
  "next.lead": "Installiere Linux neben Windows und füge Pentad mit einem Befehl hinzu. Zu jeder Anleitung gibt es ein Video.",
  "next.cta": "Zu den Installationsanleitungen",
  "next.issue": "Hat etwas nicht geklappt? Melde ein Problem",
  "next.build": "Wie das Image gebaut wird",
};

const DICTS: Record<Lang, Record<LiveKey, string>> = { en, uk, de };

/** t("hero.meta", { version: "0.3.0" }) fills {version}. Missing keys fall back to English. */
export function useLiveT(lang: Lang) {
  return (key: LiveKey, vars: Record<string, string> = {}) =>
    (DICTS[lang][key] ?? en[key]).replace(/\{(\w+)\}/g, (m, k) => vars[k] ?? m);
}
