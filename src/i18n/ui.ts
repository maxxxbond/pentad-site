export const LANGS = ["en", "uk", "de"] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = "en";

export const LANG_LABEL: Record<Lang, string> = { en: "English", uk: "Українська", de: "Deutsch" };
export const LANG_SHORT: Record<Lang, string> = { en: "EN", uk: "UK", de: "DE" };

/** Site path for a language: English lives at the root. */
export const href = (lang: Lang, path = "/") => (lang === DEFAULT_LANG ? path : `/${lang}${path}`);

export const REPO = "https://github.com/maxxxbond/pentad";

export const DISTROS = ["arch", "cachyos", "endeavouros"] as const;
export type Distro = (typeof DISTROS)[number];

type Dict = Record<string, string>;

const en = {
  "meta.title": "Pentad: the Hyprland shell that gives you time back",
  "meta.description":
    "A complete desktop shell for Hyprland: bar, launcher, control center, notifications, screenshot editor and content tools in one consistent design. Free and open source.",
  "nav.features": "Features",
  "nav.install": "Install",
  "nav.github": "GitHub",
  "nav.language": "Language",
  "nav.skip": "Skip to content",

  "hero.kicker": "A complete desktop shell for Hyprland",
  "hero.title": "The Hyprland shell that gives you time back.",
  "hero.lead": "A universal everyday tool for real work, and for play after it. You pick the pieces; Pentad keeps them consistent and pleasant to use.",
  "hero.install": "Install guide",
  "hero.github": "Star on GitHub",
  "hero.watch": "Watch the tour",
  "hero.free": "Free and open source · GPL-3.0",
  "hero.alt": "Pentad on Hyprland: the bar over an emerald wallpaper with the control center open on the right",

  "manifesto": "Technology should give us time back, not take it.",
  "manifesto.lead":
    "A notification that pulls you out of work, an app you open for a five-second job, a setting that needs a forum thread: each takes a few minutes, many times a day. Pentad is built to hand those minutes back.",

  "sections.kicker": "Why “Pentad”",
  "sections.title": "Five sections. One shell.",
  "sections.lead":
    "Every widget lives in one of five sections, and the logo is cut the same way: five pieces around a core. The core is your work.",
  "sections.alt":
    "The five sections: the left menu with content tools, statistics on the left of the bar, statuses and the shelf in the centre, quick screen tools on the right and the control center in the right menu",

  "principles.kicker": "Five principles",
  "principles.title": "What every decision comes back to.",
  "p1.t": "Time back, not taken.",
  "p1.b": "Nothing calls for you while you work. When you reach for the shell, every action is a keystroke or a drag away.",
  "p2.t": "You choose the pieces.",
  "p2.b": "You decide which widgets and buttons you use and where they go. Pentad keeps them fitting together.",
  "p3.t": "Anyone can add their own.",
  "p3.b": "Your widgets use the same manifest as the built-in ones, and so does a translation into your language.",
  "p4.t": "Automate and tune everything.",
  "p4.b": "As much automation and as many settings as we can offer, so the shell adapts to you.",
  "p5.t": "Pleasant first.",
  "p5.b": "One shape for one kind of thing, motion that explains, nothing that looks bolted on.",

  "flow.kicker": "Capture, transform, route",
  "flow.title": "From where it is to where it needs to be. In one step.",
  "flow.lead":
    "A screenshot into a comment, a clip into an editor, a file to a teammate. Pentad captures it, changes it on the way and sends it on.",
  "flow.alt":
    "Capture a screenshot, a dropped file, the clipboard or a link; transform it by recognising text, cropping, converting or translating; route it by copying, opening, sending or parking it in the Stash",

  "f.rest.t": "At rest",
  "f.rest.b": "Only the bar, nothing asking for attention.",
  "f.media.t": "Live island",
  "f.media.b": "What is playing, with lyrics word by word, one click from the bar.",
  "f.tools.t": "Tools",
  "f.tools.b": "PDF, images, video and audio, converters and a translator.",
  "f.shot.t": "Screenshots",
  "f.shot.b": "Capture, annotate, redact, copy or save.",
  "f.spotlight.t": "Spotlight",
  "f.spotlight.b": "Apps, files, a calculator, emoji, clipboard and the web.",
  "f.cc.t": "Control center",
  "f.cc.b": "Quick settings, mixer, calendar and notifications.",
  "f.board.t": "Board",
  "f.board.b": "Super+Tab shows the workspaces you use, with games in a column of their own.",
  "f.switcher.t": "Alt+Tab",
  "f.switcher.b": "Windows as previews in their own proportions.",
  "f.settings.t": "Settings",
  "f.settings.b": "Every page starts with the control you came for.",
  "f.welcome.t": "First start",
  "f.welcome.b": "A short tour where you pick your widgets.",

  "more.title": "And everything a bare Hyprland session is missing",
  "more.1": "Notifications with actions, reply and do not disturb",
  "more.2": "Administrator password prompts in the same style",
  "more.3": "Displays, keyboard, mouse and touchpad, applied live",
  "more.4": "Game mode that steps aside on its own",
  "more.5": "Focus sessions and screen time that stay on your PC",
  "more.6": "Stash for files, links, images and notes",
  "more.7": "Light and dark themes, accent from your wallpaper",
  "more.8": "Calendars, phone link, battery care, session restore",

  "install.kicker": "Install",
  "install.title": "Linux next to Windows, in about an hour.",
  "install.lead":
    "Three step-by-step guides for a first Linux install that keeps Windows exactly as it is. Each has a video with every step labelled on screen, and a written version with every command.",
  "install.cta": "Open the guide",
  "install.video": "Video",
  "install.time": "≈ 1 hour",
  "install.windows": "Windows stays",
  "d.arch.name": "Arch Linux",
  "d.arch.tag": "The cleanest system",
  "d.arch.b": "archinstall in the terminal, menu by menu. Only what you choose ends up on disk.",
  "d.cachyos.name": "CachyOS",
  "d.cachyos.tag": "The easiest route",
  "d.cachyos.b": "A graphical installer with Hyprland out of the box. Pentad then replaces its own shell.",
  "d.endeavouros.name": "EndeavourOS",
  "d.endeavouros.tag": "A clean middle ground",
  "d.endeavouros.b": "A graphical installer with no desktop, then Hyprland in one command.",

  "guide.back": "All install guides",
  "guide.watch": "Watch the video",
  "guide.chapters": "Chapters",
  "guide.contents": "On this page",
  "guide.play": "Play video",
  "guide.lite": "The video loads when you press play, so this page stays light on slow connections.",
  "guide.other": "Other routes",
  "guide.updated": "Updated",

  "nav.try": "Live USB",
  "hero.try": "Try from a USB stick",
  "new.kicker": "New in {v}",
  "new.title": "Games got a home of their own.",
  "new.lead": "Pentad {v} adds a game hub, gamepad control, interface sounds and a live image you can boot from a USB stick.",
  "new.1.t": "Game hub",
  "new.1.b": "Alt+Z or the guide button on a gamepad: what runs now, your library, replays by game and the week's play time.",
  "new.2.t": "The whole shell on a gamepad",
  "new.2.b": "Focus moves where the stick points, buttons are named after the pad in use, with rumble and the DualSense light bar.",
  "new.3.t": "Clips without extra apps",
  "new.3.b": "Instant replay, game screenshots and a clip editor that makes a GIF, a vertical video or a 10 MB copy for chat.",
  "new.4.t": "Sound per device",
  "new.4.b": "The island mixes game, voice chat and music, each on its own output.",
  "new.5.t": "Interface sounds",
  "new.5.b": "Short, quiet sounds for captures, notifications and devices.",
  "new.6.t": "Live USB",
  "new.6.b": "Boot Pentad from a stick and try it before you install anything.",
  "new.notes": "All changes in {v}",
  "try.banner.t": "Not sure yet?",
  "try.banner.b": "Boot Pentad from a USB stick first. Nothing on your disks changes.",
  "faq.kicker": "FAQ",
  "faq.title": "Before you start",
  "faq.1.q": "Does it work with my graphics card?",
  "faq.1.a": "AMD and Intel work with the open drivers your distribution installs. NVIDIA works too: for RTX 20xx and newer pick the open kernel module in the installer; for older cards read the Arch Wiki first. Game launches and capture support NVIDIA since 0.3.",
  "faq.2.q": "Is it good on a laptop?",
  "faq.2.a": "Yes. Battery warnings at 20%, 10% and 5%, a shorter screen-off delay on battery, and an 80% charge limit where the laptop supports it. Each set of displays (the laptop alone, the laptop at the desk) keeps its own layout.",
  "faq.3.q": "Can I run it in a virtual machine?",
  "faq.3.a": "Yes, with 3D acceleration turned on; without it Hyprland does not start. The brightness, Wi-Fi, Bluetooth and sound tiles say \"unavailable\" there, because the machine has no such devices.",
  "faq.4.q": "Which distributions are supported?",
  "faq.4.a": "Arch Linux and distributions based on it, on x86_64. The guides cover Arch, CachyOS and EndeavourOS step by step.",
  "faq.5.q": "Will it change my Hyprland config?",
  "faq.5.a": "Only when you run pentad setup and confirm the edits it shows. It writes its own file and adds one line to yours; pentad setup --undo puts everything back.",
  "faq.6.q": "Can I try it before installing?",
  "faq.6.a": "Yes. The live USB image boots Hyprland with Pentad straight from a stick, without touching your disks.",
  "faq.7.q": "Something does not work. What now?",
  "faq.7.a": "Run pentad doctor first, and pentad restart --safe-mode to rule out your own widgets. If that does not help, open an issue on GitHub with the doctor output.",

  "footer.tagline": "The Hyprland shell that gives you time back.",
  "footer.license": "Free and open source under GPL-3.0. The Pentad name and logo are trademarks.",
  "footer.by": "Made by",
  "footer.issues": "Report an issue",
  "footer.top": "Back to top",
  "notfound.title": "This page is not here.",
  "notfound.back": "Back to Pentad",
} satisfies Dict;

type Key = keyof typeof en;

const uk: Record<Key, string> = {
  "meta.title": "Pentad: шелл для Hyprland, що повертає вам час",
  "meta.description":
    "Повноцінний робочий стіл для Hyprland: панель, пошук, центр керування, сповіщення, редактор скриншотів і інструменти для файлів в одному дизайні. Безкоштовно і з відкритим кодом.",
  "nav.features": "Можливості",
  "nav.install": "Встановлення",
  "nav.github": "GitHub",
  "nav.language": "Мова",
  "nav.skip": "До вмісту",

  "hero.kicker": "Повноцінний робочий стіл для Hyprland",
  "hero.title": "Шелл для Hyprland, що повертає вам час.",
  "hero.lead": "Універсальний щоденний інструмент для справжньої роботи і для відпочинку після неї. Ви обираєте частини, Pentad тримає їх цілісними і приємними.",
  "hero.install": "Гайд зі встановлення",
  "hero.github": "Зірочка на GitHub",
  "hero.watch": "Дивитися огляд",
  "hero.free": "Безкоштовно і з відкритим кодом · GPL-3.0",
  "hero.alt": "Pentad на Hyprland: панель на смарагдових шпалерах, праворуч відкритий центр керування",

  "manifesto": "Технології мають повертати нам час, а не забирати його.",
  "manifesto.lead":
    "Сповіщення, що висмикує з роботи, програма, яку відкриваєш заради п'ятисекундної дії, налаштування, по яке треба йти на форум: кожне забирає кілька хвилин, і так багато разів на день. Pentad зроблений, щоб повертати ці хвилини.",

  "sections.kicker": "Чому «Pentad»",
  "sections.title": "П'ять частин. Один шелл.",
  "sections.lead":
    "Кожен віджет живе в одній із п'яти частин, і логотип розрізаний так само: п'ять шматків навколо ядра. А ядро і є ваша робота.",
  "sections.alt":
    "П'ять частин: ліве меню з інструментами, статистика ліворуч на панелі, статуси й полиця в центрі, швидкі інструменти для екрана праворуч і центр керування в правому меню",

  "principles.kicker": "П'ять принципів",
  "principles.title": "До чого зводиться кожне рішення.",
  "p1.t": "Повертати час, а не забирати.",
  "p1.b": "Ніщо не кличе вас, поки ви працюєте. А коли потрібен шелл, кожна дія займає одну клавішу або одне перетягування.",
  "p2.t": "Частини обираєте ви.",
  "p2.b": "Ви вирішуєте, які віджети й кнопки потрібні і де вони стоять. Pentad стежить, щоб усе пасувало одне до одного.",
  "p3.t": "Додати своє може кожен.",
  "p3.b": "Ваші віджети мають той самий маніфест, що й вбудовані, як і переклад інтерфейсу вашою мовою.",
  "p4.t": "Автоматизувати й налаштувати все.",
  "p4.b": "Стільки автоматизації й налаштувань, скільки ми можемо дати, щоб шелл підлаштовувався під вас.",
  "p5.t": "Спершу приємно.",
  "p5.b": "Одна форма для одного типу речей, рух, що пояснює, і нічого прикрученого збоку.",

  "flow.kicker": "Захопити, змінити, передати",
  "flow.title": "Звідти, де воно є, туди, де воно потрібне. За один крок.",
  "flow.lead":
    "Скриншот у коментар, кліп у редактор, файл колезі. Pentad захоплює, змінює по дорозі і передає далі.",
  "flow.alt":
    "Захопити скриншот, перетягнутий файл, буфер обміну або посилання; змінити: розпізнати текст, обрізати, конвертувати чи перекласти; передати: скопіювати, відкрити, надіслати або відкласти в Stash",

  "f.rest.t": "У спокої",
  "f.rest.b": "Лише панель, нічого не вимагає уваги.",
  "f.media.t": "Живий острів",
  "f.media.b": "Що грає, з текстом пісні слово за словом, за один клік від панелі.",
  "f.tools.t": "Інструменти",
  "f.tools.b": "PDF, зображення, відео й аудіо, конвертери і перекладач.",
  "f.shot.t": "Скриншоти",
  "f.shot.b": "Зняти, підписати, приховати, скопіювати або зберегти.",
  "f.spotlight.t": "Spotlight",
  "f.spotlight.b": "Програми, файли, калькулятор, емодзі, буфер обміну й інтернет.",
  "f.cc.t": "Центр керування",
  "f.cc.b": "Швидкі налаштування, мікшер, календар і сповіщення.",
  "f.board.t": "Board",
  "f.board.b": "Super+Tab показує ваші робочі простори, а ігри показує окремою колонкою.",
  "f.switcher.t": "Alt+Tab",
  "f.switcher.b": "Вікна як прев'ю у своїх пропорціях.",
  "f.settings.t": "Налаштування",
  "f.settings.b": "Кожна сторінка починається з того, по що ви прийшли.",
  "f.welcome.t": "Перший запуск",
  "f.welcome.b": "Коротке знайомство, де ви обираєте свої віджети.",

  "more.title": "І все, чого бракує голому Hyprland",
  "more.1": "Сповіщення з діями, відповіддю і режимом «не турбувати»",
  "more.2": "Запити пароля адміністратора в тому самому стилі",
  "more.3": "Монітори, клавіатура, миша й тачпад застосовуються одразу",
  "more.4": "Ігровий режим, що сам відходить убік",
  "more.5": "Сесії фокусу й екранний час, що лишаються на вашому ПК",
  "more.6": "Stash для файлів, посилань, зображень і нотаток",
  "more.7": "Світла й темна теми, акцент зі шпалер",
  "more.8": "Календарі, зв'язок із телефоном, догляд за батареєю, відновлення сесії",

  "install.kicker": "Встановлення",
  "install.title": "Linux поруч із Windows приблизно за годину.",
  "install.lead":
    "Три покрокові гайди для першого встановлення Linux, після якого Windows лишається такою, як була. До кожного є відео, де кожен крок підписано на екрані, і текстова версія з усіма командами.",
  "install.cta": "Відкрити гайд",
  "install.video": "Відео",
  "install.time": "≈ 1 година",
  "install.windows": "Windows лишається",
  "d.arch.name": "Arch Linux",
  "d.arch.tag": "Найчистіша система",
  "d.arch.b": "archinstall у терміналі, меню за меню. На диск потрапляє лише те, що ви обрали.",
  "d.cachyos.name": "CachyOS",
  "d.cachyos.tag": "Найпростіший шлях",
  "d.cachyos.b": "Графічний інсталятор і Hyprland у комплекті. Потім Pentad замінює вбудовану оболонку.",
  "d.endeavouros.name": "EndeavourOS",
  "d.endeavouros.tag": "Чиста золота середина",
  "d.endeavouros.b": "Графічний інсталятор без робочого столу, а потім Hyprland однією командою.",

  "guide.back": "Усі гайди зі встановлення",
  "guide.watch": "Дивитися відео",
  "guide.chapters": "Розділи",
  "guide.contents": "На цій сторінці",
  "guide.play": "Увімкнути відео",
  "guide.lite": "Відео завантажується після натискання, тож на повільному інтернеті сторінка лишається легкою.",
  "guide.other": "Інші шляхи",
  "guide.updated": "Оновлено",

  "nav.try": "Live-флешка",
  "hero.try": "Спробувати з флешки",
  "new.kicker": "Нове у {v}",
  "new.title": "Ігри отримали власний дім.",
  "new.lead": "Pentad {v} додає ігровий хаб, керування геймпадом, звуки інтерфейсу і live-образ, з якого можна завантажитися з флешки.",
  "new.1.t": "Ігровий хаб",
  "new.1.b": "Alt+Z або кнопка guide на геймпаді: що зараз запущено, бібліотека, повтори за іграми і час у грі за тиждень.",
  "new.2.t": "Весь шелл на геймпаді",
  "new.2.b": "Фокус іде туди, куди вказує стік, кнопки названі як на вашому геймпаді, є вібрація і підсвітка DualSense.",
  "new.3.t": "Кліпи без зайвих програм",
  "new.3.b": "Миттєвий повтор, ігрові скріншоти і редактор кліпів, що робить GIF, вертикальне відео або копію на 10 МБ для чату.",
  "new.4.t": "Звук на окремі пристрої",
  "new.4.b": "Острів мікшує гру, голосовий чат і музику, кожне на свій вихід.",
  "new.5.t": "Звуки інтерфейсу",
  "new.5.b": "Короткі тихі звуки для захоплень екрана, сповіщень і пристроїв.",
  "new.6.t": "Live-флешка",
  "new.6.b": "Завантажте Pentad з флешки і спробуйте, перш ніж щось встановлювати.",
  "new.notes": "Усі зміни у {v}",
  "try.banner.t": "Ще вагаєтесь?",
  "try.banner.b": "Спершу завантажте Pentad з флешки. На ваших дисках нічого не зміниться.",
  "faq.kicker": "Питання",
  "faq.title": "Перед початком",
  "faq.1.q": "Чи працюватиме з моєю відеокартою?",
  "faq.1.a": "AMD та Intel працюють на відкритих драйверах, які ставить дистрибутив. NVIDIA теж: для RTX 20xx і новіших виберіть в інсталяторі відкритий модуль ядра, для старіших карт спершу почитайте Arch Wiki. Запуск ігор і запис підтримують NVIDIA з версії 0.3.",
  "faq.2.q": "А на ноутбуці?",
  "faq.2.a": "Так. Попередження про заряд на 20%, 10% і 5%, коротша затримка вимкнення екрана від батареї і ліміт заряду 80%, якщо ноутбук його підтримує. Кожен набір екранів (сам ноутбук, ноутбук за столом) пам'ятає своє розташування.",
  "faq.3.q": "Чи можна у віртуальній машині?",
  "faq.3.a": "Так, з увімкненим 3D-прискоренням; без нього Hyprland не стартує. Плитки яскравості, Wi-Fi, Bluetooth і звуку там пишуть \"недоступно\", бо таких пристроїв у машині немає.",
  "faq.4.q": "Які дистрибутиви підтримуються?",
  "faq.4.a": "Arch Linux і дистрибутиви на його основі, x86_64. Гайди крок за кроком покривають Arch, CachyOS і EndeavourOS.",
  "faq.5.q": "Він змінить мій конфіг Hyprland?",
  "faq.5.a": "Лише коли ви запустите pentad setup і підтвердите правки, які він покаже. Він пише власний файл і додає один рядок у ваш; pentad setup --undo повертає все як було.",
  "faq.6.q": "Можна спробувати до встановлення?",
  "faq.6.a": "Так. Live-образ запускає Hyprland з Pentad прямо з флешки, не чіпаючи ваші диски.",
  "faq.7.q": "Щось не працює. Що робити?",
  "faq.7.a": "Спершу запустіть pentad doctor, а pentad restart --safe-mode допоможе виключити ваші власні віджети. Якщо не допомогло, відкрийте issue на GitHub з виводом doctor.",

  "footer.tagline": "Шелл для Hyprland, що повертає вам час.",
  "footer.license": "Безкоштовно і з відкритим кодом під GPL-3.0. Назва й логотип Pentad є торговими марками.",
  "footer.by": "Автор",
  "footer.issues": "Повідомити про проблему",
  "footer.top": "Нагору",
  "notfound.title": "Такої сторінки тут немає.",
  "notfound.back": "На головну Pentad",
};

const de: Record<Key, string> = {
  "meta.title": "Pentad: die Hyprland-Shell, die dir Zeit zurückgibt",
  "meta.description":
    "Eine vollständige Desktop-Shell für Hyprland: Leiste, Launcher, Kontrollzentrum, Benachrichtigungen, Screenshot-Editor und Werkzeuge für Dateien in einem stimmigen Design. Kostenlos und quelloffen.",
  "nav.features": "Funktionen",
  "nav.install": "Installation",
  "nav.github": "GitHub",
  "nav.language": "Sprache",
  "nav.skip": "Zum Inhalt",

  "hero.kicker": "Eine vollständige Desktop-Shell für Hyprland",
  "hero.title": "Die Hyprland-Shell, die dir Zeit zurückgibt.",
  "hero.lead": "Ein universelles Werkzeug für echte Arbeit und für das Spiel danach. Du wählst die Teile, Pentad hält sie stimmig und angenehm.",
  "hero.install": "Installationsanleitung",
  "hero.github": "Stern auf GitHub",
  "hero.watch": "Tour ansehen",
  "hero.free": "Kostenlos und quelloffen · GPL-3.0",
  "hero.alt": "Pentad auf Hyprland: die Leiste über einem smaragdgrünen Hintergrund, rechts das geöffnete Kontrollzentrum",

  "manifesto": "Technik sollte uns Zeit zurückgeben, nicht nehmen.",
  "manifesto.lead":
    "Eine Benachrichtigung, die dich aus der Arbeit reißt, eine App für eine Fünf-Sekunden-Aufgabe, eine Einstellung, für die man ins Forum muss: Jedes davon kostet ein paar Minuten, viele Male am Tag. Pentad ist gebaut, um dir diese Minuten zurückzugeben.",

  "sections.kicker": "Warum „Pentad“",
  "sections.title": "Fünf Bereiche. Eine Shell.",
  "sections.lead":
    "Jedes Widget lebt in einem von fünf Bereichen, und das Logo ist genauso geschnitten: fünf Teile um einen Kern. Der Kern ist deine Arbeit.",
  "sections.alt":
    "Die fünf Bereiche: das linke Menü mit Werkzeugen, Statistiken links in der Leiste, Status und Ablage in der Mitte, schnelle Bildschirmwerkzeuge rechts und das Kontrollzentrum im rechten Menü",

  "principles.kicker": "Fünf Prinzipien",
  "principles.title": "Worauf jede Entscheidung zurückgeht.",
  "p1.t": "Zeit zurückgeben, nicht nehmen.",
  "p1.b": "Nichts ruft nach dir, während du arbeitest. Wenn du die Shell brauchst, ist jede Aktion einen Tastendruck oder ein Ziehen entfernt.",
  "p2.t": "Du wählst die Teile.",
  "p2.b": "Du entscheidest, welche Widgets und Knöpfe du nutzt und wo sie sitzen. Pentad sorgt dafür, dass alles zusammenpasst.",
  "p3.t": "Jeder kann Eigenes beitragen.",
  "p3.b": "Deine Widgets nutzen dasselbe Manifest wie die eingebauten, ebenso eine Übersetzung in deine Sprache.",
  "p4.t": "Alles automatisieren und anpassen.",
  "p4.b": "So viel Automatisierung und so viele Einstellungen wie möglich, damit sich die Shell dir anpasst.",
  "p5.t": "Zuerst angenehm.",
  "p5.b": "Eine Form für eine Art von Ding, Bewegung, die erklärt, nichts, was angeschraubt wirkt.",

  "flow.kicker": "Erfassen, umwandeln, weiterleiten",
  "flow.title": "Von dort, wo es ist, dorthin, wo es hin soll. In einem Schritt.",
  "flow.lead":
    "Ein Screenshot in einen Kommentar, ein Clip in einen Editor, eine Datei an eine Kollegin. Pentad erfasst es, ändert es unterwegs und gibt es weiter.",
  "flow.alt":
    "Einen Screenshot, eine abgelegte Datei, die Zwischenablage oder einen Link erfassen; umwandeln durch Texterkennung, Zuschneiden, Konvertieren oder Übersetzen; weiterleiten durch Kopieren, Öffnen, Senden oder Ablegen im Stash",

  "f.rest.t": "In Ruhe",
  "f.rest.b": "Nur die Leiste, nichts verlangt Aufmerksamkeit.",
  "f.media.t": "Live-Insel",
  "f.media.b": "Was gerade läuft, mit Songtext Wort für Wort, einen Klick von der Leiste entfernt.",
  "f.tools.t": "Werkzeuge",
  "f.tools.b": "PDF, Bilder, Video und Audio, Konverter und ein Übersetzer.",
  "f.shot.t": "Screenshots",
  "f.shot.b": "Aufnehmen, beschriften, schwärzen, kopieren oder speichern.",
  "f.spotlight.t": "Spotlight",
  "f.spotlight.b": "Apps, Dateien, ein Rechner, Emoji, Zwischenablage und das Web.",
  "f.cc.t": "Kontrollzentrum",
  "f.cc.b": "Schnelleinstellungen, Mixer, Kalender und Benachrichtigungen.",
  "f.board.t": "Board",
  "f.board.b": "Super+Tab zeigt deine Arbeitsbereiche, Spiele in einer eigenen Spalte.",
  "f.switcher.t": "Alt+Tab",
  "f.switcher.b": "Fenster als Vorschau in ihren eigenen Proportionen.",
  "f.settings.t": "Einstellungen",
  "f.settings.b": "Jede Seite beginnt mit dem Regler, für den du gekommen bist.",
  "f.welcome.t": "Erster Start",
  "f.welcome.b": "Eine kurze Tour, in der du deine Widgets wählst.",

  "more.title": "Und alles, was einer nackten Hyprland-Sitzung fehlt",
  "more.1": "Benachrichtigungen mit Aktionen, Antwort und Nicht stören",
  "more.2": "Administrator-Passwortabfragen im selben Stil",
  "more.3": "Bildschirme, Tastatur, Maus und Touchpad, sofort angewendet",
  "more.4": "Spielmodus, der von selbst Platz macht",
  "more.5": "Fokus-Sitzungen und Bildschirmzeit, die auf deinem PC bleiben",
  "more.6": "Stash für Dateien, Links, Bilder und Notizen",
  "more.7": "Helles und dunkles Thema, Akzent aus dem Hintergrundbild",
  "more.8": "Kalender, Handy-Verbindung, Akkupflege, Sitzung wiederherstellen",

  "install.kicker": "Installation",
  "install.title": "Linux neben Windows, in etwa einer Stunde.",
  "install.lead":
    "Drei Schritt-für-Schritt-Anleitungen für eine erste Linux-Installation, nach der Windows genau so bleibt, wie es ist. Zu jeder gibt es ein Video mit jedem Schritt auf dem Bildschirm beschriftet und eine Textfassung mit allen Befehlen.",
  "install.cta": "Anleitung öffnen",
  "install.video": "Video",
  "install.time": "≈ 1 Stunde",
  "install.windows": "Windows bleibt",
  "d.arch.name": "Arch Linux",
  "d.arch.tag": "Das sauberste System",
  "d.arch.b": "archinstall im Terminal, Menü für Menü. Auf die Platte kommt nur, was du wählst.",
  "d.cachyos.name": "CachyOS",
  "d.cachyos.tag": "Der einfachste Weg",
  "d.cachyos.b": "Ein grafischer Installer mit Hyprland ab Werk. Danach ersetzt Pentad dessen eigene Shell.",
  "d.endeavouros.name": "EndeavourOS",
  "d.endeavouros.tag": "Die saubere Mitte",
  "d.endeavouros.b": "Ein grafischer Installer ohne Desktop, danach Hyprland mit einem Befehl.",

  "guide.back": "Alle Installationsanleitungen",
  "guide.watch": "Video ansehen",
  "guide.chapters": "Kapitel",
  "guide.contents": "Auf dieser Seite",
  "guide.play": "Video abspielen",
  "guide.lite": "Das Video lädt erst beim Abspielen, damit die Seite auch bei langsamer Verbindung leicht bleibt.",
  "guide.other": "Andere Wege",
  "guide.updated": "Aktualisiert",

  "nav.try": "Live-USB",
  "hero.try": "Vom USB-Stick testen",
  "new.kicker": "Neu in {v}",
  "new.title": "Spiele haben ein eigenes Zuhause.",
  "new.lead": "Pentad {v} bringt einen Spiele-Hub, Gamepad-Steuerung, Interface-Sounds und ein Live-Image, das du vom USB-Stick startest.",
  "new.1.t": "Spiele-Hub",
  "new.1.b": "Alt+Z oder die Guide-Taste am Gamepad: was gerade läuft, deine Bibliothek, Replays nach Spiel und die Spielzeit der Woche.",
  "new.2.t": "Die ganze Shell am Gamepad",
  "new.2.b": "Der Fokus folgt dem Stick, Tasten heißen wie auf deinem Pad, mit Vibration und der DualSense-Lightbar.",
  "new.3.t": "Clips ohne Extra-Apps",
  "new.3.b": "Instant Replay, Spiel-Screenshots und ein Clip-Editor, der GIFs, Hochkant-Videos oder eine 10-MB-Kopie für den Chat macht.",
  "new.4.t": "Ton pro Gerät",
  "new.4.b": "Die Insel mischt Spiel, Voice-Chat und Musik, jedes auf seinem eigenen Ausgang.",
  "new.5.t": "Interface-Sounds",
  "new.5.b": "Kurze, leise Töne für Aufnahmen, Benachrichtigungen und Geräte.",
  "new.6.t": "Live-USB",
  "new.6.b": "Starte Pentad vom Stick und probier es aus, bevor du etwas installierst.",
  "new.notes": "Alle Änderungen in {v}",
  "try.banner.t": "Noch unsicher?",
  "try.banner.b": "Starte Pentad zuerst vom USB-Stick. Auf deinen Festplatten ändert sich nichts.",
  "faq.kicker": "FAQ",
  "faq.title": "Bevor du anfängst",
  "faq.1.q": "Läuft es mit meiner Grafikkarte?",
  "faq.1.a": "AMD und Intel laufen mit den offenen Treibern deiner Distribution. NVIDIA auch: Für RTX 20xx und neuer wähle im Installer das offene Kernelmodul, für ältere Karten lies zuerst das Arch Wiki. Spielstarts und Aufnahmen unterstützen NVIDIA seit 0.3.",
  "faq.2.q": "Taugt es für Laptops?",
  "faq.2.a": "Ja. Akkuwarnungen bei 20 %, 10 % und 5 %, eine kürzere Bildschirm-Aus-Zeit im Akkubetrieb und ein Ladelimit von 80 %, wo der Laptop es unterstützt. Jede Bildschirmkombination (Laptop allein, Laptop am Schreibtisch) behält ihr eigenes Layout.",
  "faq.3.q": "Läuft es in einer virtuellen Maschine?",
  "faq.3.a": "Ja, mit eingeschalteter 3D-Beschleunigung; ohne startet Hyprland nicht. Die Kacheln für Helligkeit, WLAN, Bluetooth und Ton zeigen dort \"nicht verfügbar\", weil die Maschine solche Geräte nicht hat.",
  "faq.4.q": "Welche Distributionen werden unterstützt?",
  "faq.4.a": "Arch Linux und darauf basierende Distributionen, auf x86_64. Die Anleitungen führen Schritt für Schritt durch Arch, CachyOS und EndeavourOS.",
  "faq.5.q": "Ändert es meine Hyprland-Konfiguration?",
  "faq.5.a": "Nur wenn du pentad setup ausführst und die angezeigten Änderungen bestätigst. Es schreibt eine eigene Datei und fügt deiner eine Zeile hinzu; pentad setup --undo stellt alles wieder her.",
  "faq.6.q": "Kann ich es vor der Installation testen?",
  "faq.6.a": "Ja. Das Live-USB-Image startet Hyprland mit Pentad direkt vom Stick, ohne deine Festplatten anzufassen.",
  "faq.7.q": "Etwas funktioniert nicht. Was nun?",
  "faq.7.a": "Führe zuerst pentad doctor aus, und pentad restart --safe-mode schließt deine eigenen Widgets aus. Hilft das nicht, öffne ein Issue auf GitHub mit der Ausgabe von doctor.",

  "footer.tagline": "Die Hyprland-Shell, die dir Zeit zurückgibt.",
  "footer.license": "Kostenlos und quelloffen unter GPL-3.0. Name und Logo von Pentad sind Marken.",
  "footer.by": "Von",
  "footer.issues": "Problem melden",
  "footer.top": "Nach oben",
  "notfound.title": "Diese Seite gibt es hier nicht.",
  "notfound.back": "Zurück zu Pentad",
};

const DICTS: Record<Lang, Record<Key, string>> = { en, uk, de };

export function useT(lang: Lang) {
  return (key: Key) => DICTS[lang][key] ?? en[key];
}

export function langFromUrl(url: URL): Lang {
  const first = url.pathname.split("/")[1];
  return (LANGS as readonly string[]).includes(first) ? (first as Lang) : DEFAULT_LANG;
}

/** The same page in another language. */
export function switchLang(url: URL, to: Lang): string {
  const parts = url.pathname.split("/").filter(Boolean);
  if ((LANGS as readonly string[]).includes(parts[0])) parts.shift();
  const rest = "/" + parts.join("/") + (parts.length ? "/" : "");
  return href(to, rest);
}
