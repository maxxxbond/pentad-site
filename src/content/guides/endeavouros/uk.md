---
title: "EndeavourOS поруч із Windows: перше встановлення з Hyprland + Pentad"
description: "Покроково, без пропусків: підготовка Windows, флешка, BIOS, графічний інсталятор EndeavourOS для dual boot, GRUB з Windows у меню, Hyprland однією командою і робочий стіл Pentad."
date: 2026-12-03
tags: [linux, endeavouros, calamares, dual-boot, hyprland, pentad]
---


Цей гайд для тих, хто ставить Linux уперше і не хоче втратити Windows. Наприкінці у вас буде:

- Windows лишається на місці й завантажується як раніше;
- поруч EndeavourOS, при ввімкненні ПК меню GRUB пропонує обрати систему;
- EndeavourOS з Hyprland і робочим столом [Pentad](https://github.com/maxxxbond/pentad), українська розкладка, усі функції Pentad готові.

Скриншоти зроблено у віртуальній машині: Windows 11, диск на 100 ГБ, 50 ГБ віддано під Linux. На реальному ПК екрани ті самі, відрізняються лише BIOS і назви дисків.

> **Скільки часу:** близько години, з них 10–15 хвилин просто чекаєте завантажень.
> **Що потрібно:** флешка від 8 ГБ (її буде стерто), інтернет (краще кабель: інсталятор EndeavourOS завантажує пакети з мережі), щонайменше 50 ГБ вільного місця на диску з Windows.

> **Чому EndeavourOS?** Це Arch Linux із графічним інсталятором і дружньою спільнотою. Hyprland серед готових робочих столів інсталятора немає, тому ми ставимо систему без робочого столу, а Hyprland додаємо однією командою після першого входу. Інші шляхи: [Arch через archinstall](/uk/install/arch/) і [CachyOS](/uk/install/cachyos/).


## 1. Підготовка Windows

Усе в цьому розділі робиться у Windows, ще до флешки.

### 1.1. Резервна копія

Розмітка диска сама по собі безпечна, але одна помилка в пункті «який диск форматувати» коштує всіх даних. Скопіюйте важливе на зовнішній диск або в хмару.

### 1.2. Перевірте, що ПК працює в режимі UEFI

`Win+R` → `msinfo32` → Enter. Рядок **BIOS Mode** має показувати **UEFI**.

![msinfo32: BIOS Mode UEFI](img/01-msinfo-uefi.png)

Якщо там **Legacy**, зупиніться: цей гайд розрахований на UEFI. На ПК, випущених після 2015 року, це майже завжди UEFI.

### 1.3. BitLocker

Відкрийте **Командний рядок від імені адміністратора** (Пуск → `cmd` → правою кнопкою → «Запуск від імені адміністратора») і введіть:

```
manage-bde -status C:
```

![manage-bde: Fully Decrypted, Protection Off](img/02-bitlocker-status.png)

- **Fully Decrypted / Protection Off**: усе гаразд, переходьте далі.
- **Encrypted / Protection On**: збережіть ключ відновлення (Налаштування → Конфіденційність і захист → Шифрування пристрою, або aka.ms/myrecoverykey для облікового запису Microsoft). Інакше після змін у завантажувачі Windows може попросити цей ключ, а без нього не пустить. Найпростіше на час встановлення вимкнути шифрування: `manage-bde -off C:` і дочекатися статусу **Fully Decrypted**.

### 1.4. Вимкніть швидкий запуск (Fast Startup)

У тому самому вікні:

```
powercfg /h off
```

![powercfg /h off](img/03-powercfg-h-off.png)

Команда вимикає гібернацію, а разом із нею швидкий запуск. З увімкненим Fast Startup Windows не вимикається до кінця й лишає диск «зайнятим», а Linux потім може пошкодити такі файли або не побачити їх.

### 1.5. Звільніть місце під Linux

`Win+R` → `diskmgmt.msc`. Знайдіть диск із **C:**.

![Керування дисками: до стиснення](img/04-diskmgmt-before.png)

Правою кнопкою на **C:** → **Стиснути том…** (Shrink Volume).

![Стиснути том](img/05-shrink-menu.png)

У полі «Розмір стисненого простору» введіть розмір у мегабайтах: **51200** — це 50 ГБ. Мінімум для комфорту 50 ГБ, а якщо місце є, беріть 100 ГБ і більше.

![Діалог стиснення](img/06-shrink-dialog.png)

Після «Стиснути» поруч із C: з'явиться чорна смуга **Не розподілено** (Unallocated). **Нічого з нею не робіть**, не створюйте розділ: її розмітить інсталятор.

![50 ГБ нерозподіленого простору](img/07-unallocated-50gb.png)

> Якщо Windows дає стиснути менше, ніж треба, причина зазвичай у файлі підкачки або точках відновлення. Тимчасово вимкніть їх, перезавантажтеся і спробуйте знову.

---

## 2. Завантажувальна флешка

1. Завантажте ISO з [endeavouros.com](https://endeavouros.com/) (кнопка Download, оберіть дзеркало поруч). Файл називається `EndeavourOS_Titan-Nova-2026.08.15.iso` або новіше, близько 3,9 ГБ.
2. Запишіть його на флешку:
   - **[Rufus](https://rufus.ie)**: оберіть флешку й ISO, схема розділів **GPT**, цільова система **UEFI**, режим запису **DD**, якщо Rufus спитає.
   - **[Ventoy](https://ventoy.net)**: один раз встановіть Ventoy на флешку, далі просто копіюйте туди ISO-файли. Зручно, якщо захочете спробувати кілька дистрибутивів.

> Усе з флешки буде стерто.

---

## 3. BIOS: Secure Boot і завантаження з флешки

1. Перезавантажте ПК і зайдіть у BIOS/UEFI. Зазвичай це **Del** або **F2** одразу після ввімкнення, на ноутбуках буває **F1**, **F10** чи **Esc**.
2. Знайдіть **Secure Boot** (вкладка Boot або Security) і переведіть у **Disabled**. Не розраховуйте, що образ EndeavourOS завантажиться з увімкненим Secure Boot: найпростіше вимкнути його на час встановлення. Windows без Secure Boot працює нормально.
3. Збережіть (F10) і перезавантажтеся.
4. Відкрийте **Boot Menu**: **F12** (Dell, Lenovo, Gigabyte), **F8** (ASUS), **F11** (MSI, ASRock), **Esc** (HP). Оберіть флешку з позначкою **UEFI**.

> На деяких ноутбуках з Intel диск працює в режимі **RST/RAID** і Linux його не бачить. Тоді в BIOS треба перемкнути SATA Mode на **AHCI**. Перед цим загугліть «AHCI switch Windows safe mode» для вашої моделі, бо інакше Windows не завантажиться.

---

## 4. Live-система EndeavourOS

У меню флешки лишайте перший пункт, **EndeavourOS with open source drivers: All GPUs**: він стартує сам за кілька секунд. Другий пункт, **with NVIDIA drivers**, потрібен лише для відеокарт NVIDIA RTX (Turing і новіших), якщо з першим пунктом екран лишається чорним.

![Меню завантаження флешки](img/10-live-boot-menu.png)

Завантажиться живий робочий стіл KDE і вікно **Welcome**. Інтернет по кабелю працює одразу. Для Wi-Fi клацніть значок мережі праворуч унизу й оберіть свою мережу.

Натисніть **Start the Installer**.

![Welcome](img/11-welcome-app.png)

Інсталятор спитає спосіб встановлення. Оберіть **Online**: лише він дає вибрати робочий стіл (зокрема «без робочого столу»), і система одразу ставиться оновленою. **Offline** завжди ставить KDE.

![Online чи Offline](img/12-online.png)

---

## 5. Інсталятор крок за кроком

Інсталятор (Calamares) — це вікно з кроками ліворуч: **Welcome → Location → Keyboard → Desktop → Packages → Bootloader → Partitions → Users → Summary → Install → Finish**. Кнопка **Next** праворуч унизу.

### Welcome

Інсталятор може відкритися іншою мовою (він вгадує її за IP; у нас була німецька). У списку внизу оберіть **American English**: після Deutsch натисніть стрілку вниз кілька разів. Українська там теж є, але англійські назви легше гуглити, а мову робочого столу ми ввімкнемо в Pentad.

![Welcome: American English](img/13-installer-welcome.png)

### Location

Клацніть на карті біля Києва, щоб у полі **Zone** було **Kyiv**. Формат дат і чисел інсталятор сам переключить на українську.

![Location: Europe/Kyiv](img/14-location-kyiv.png)

### Keyboard

Лишайте **English (US)**. Українську розкладку й клавіші перемикання налаштуємо в Pentad одним кліком.

### Desktop: No Desktop

Hyprland у цьому списку немає. Оберіть верхній пункт, **No Desktop**.

![Desktop: No Desktop](img/16-no-desktop.png)

Чому так, а не, скажімо, KDE: Pentad — це і є робочий стіл, а будь-яке готове середовище принесе свою панель, сповіщення і екран входу, які потім довелося б прибирати. «No Desktop» ставить чисту систему, а Hyprland ми додамо однією командою після першого входу (розділ 7). Інсталятор прямо попереджає: система стартує в текстовому режимі. Це нормально, і це лише один раз.

### Packages

Тут нічого не міняйте. Навіть без робочого столу позначено **Desktop-Base + Common packages**: мережа (NetworkManager), звук, шрифти, Bluetooth, а також `git` і інструменти збирання, потрібні для Pentad. Firefox теж поставиться.

![Packages](img/17-packages.png)

### Bootloader: оберіть Grub

За замовчуванням увімкнено **Systemd-boot**.

![Bootloader за замовчуванням: Systemd-boot](img/18-bootloader-default.png)

Перемкніть на **Grub**.

![Bootloader: Grub](img/19-bootloader-grub.png)

Чому так: systemd-boot кладе ядро Linux прямо на EFI-розділ, а EFI-розділ, який створює Windows, часто лише 100 МБ, ядро з initramfs туди може не влізти. GRUB тримає ядра в розділі Linux, а на EFI-розділ кладе кілька маленьких файлів. Сам інсталятор пише в описі: GRUB — вибір, якщо «need to use a smaller EFI partition». У нашій VM після встановлення на 100-мегабайтному EFI-розділі зайнято 31 МБ разом із завантажувачем Windows.

### Partitions: найважливіший крок

Інсталятор пропонує чотири варіанти.

![Варіанти розмітки](img/20-partitions-options.png)

- **Install alongside** зменшує розділ Windows. Нам не треба: місце ми вже звільнили.
- **Erase disk** стирає весь диск разом із Windows. **Ніколи не обирайте його.**
- **Manual partitioning** — ручна розмітка. Тут не знадобиться.
- **Replace a partition** — те, що нам треба.

Оберіть **Replace a partition**, а потім на смузі **Current** унизу клацніть фіолетовий шматок **Free Space** (50 GiB). Смуга **After** покаже, що він стане розділом `endeavouros` з `ext4`, а розділи Windows (`sda1`, `sda2`, `sda3`, `sda4`) лишаються як були. Рядок **EFI system partition: /dev/sda1** означає, що GRUB ляже в той самий EFI-розділ, що й завантажувач Windows: його не форматують, лише додають файли.

![Replace a partition: вільне місце](img/21-replace-free-space.png)

> **Уважно:** клацати треба саме **Free Space**. Якщо клацнути розділ Windows (червоний NTFS), інсталятор замінить його і Windows зникне. Перевірте смугу After перед Next.

Файлова система **ext4** (за замовчуванням) — найпростіша й найнадійніша для першого разу. Розділ підкачки не потрібен.

### Users

- ім'я (латиницею), з нього автоматично заповниться логін;
- ім'я комп'ютера, наприклад `pentad-pc`;
- пароль двічі;
- галочку «використати пароль користувача як пароль адміністратора» лишайте.

![Користувач](img/22-users.png)

> У нас ця сторінка лишилася німецькою, хоча інсталятор уже був англійською: вона завантажилася до зміни мови. Поля ті самі, по порядку: повне ім'я, логін, ім'я комп'ютера, пароль і повтор пароля. Якщо у вас інша мова, орієнтуйтеся на порядок полів.

### Summary і Install

Ще раз прочитайте підсумок. У Partitions мають бути лише три рядки: «Create new 51200MiB partition», «Set up fat32 partition /dev/sda1 with mount point /boot/efi» і «Install EndeavourOS on new ext4 system partition». У Bootloader — **grub**. Жодного «Format» чи «Delete» для розділів Windows.

![Summary](img/23-summary.png)

**Install** → **Install Now**. Встановлення займає 5–15 хвилин, залежно від швидкості інтернету (у нас вистачило чотирьох).

---

## 6. Перезавантаження

На екрані **All done.** поставте галочку **Restart now** (за замовчуванням вона знята) і натисніть **Done**. Коли екран згасне, **витягніть флешку**.

![All done](img/25-all-done.png)

> Якщо забули витягти флешку, ПК знову завантажиться з неї. Нічого страшного: витягніть її і перезавантажтеся.

---

## 7. Перший запуск: GRUB, Windows і Hyprland

### Меню GRUB

![Меню GRUB](img/26-grub-menu.png)

- **EndeavourOS Linux** завантажується за замовчуванням через 5 секунд;
- **Windows Boot Manager (on /dev/sda1)** і **Windows Boot Manager (EFI BootNext)** — обидва запускають Windows;
- **UEFI Firmware Settings** відкриває BIOS;
- решта рядків **(EFI BootNext)** — інші пункти меню UEFI, їх можна ігнорувати.

Нічого налаштовувати не довелося: інсталятор сам знайшов Windows і додав його в меню.

Одразу перевірте, що Windows живий: стрілками оберіть **Windows Boot Manager (on /dev/sda1)** і натисніть Enter.

![Пункт Windows у GRUB](img/27-grub-windows.png)

![Windows завантажується з GRUB](img/28-windows-boots.png)

> **Годинник у Windows відстає або поспішає на кілька годин?** Linux зберігає апаратний час у UTC, Windows у місцевому. Найпростіше виправлення у Windows: адмінський cmd → `reg add "HKLM\SYSTEM\CurrentControlSet\Control\TimeZoneInformation" /v RealTimeIsUniversal /t REG_DWORD /d 1 /f`, потім перезавантаження.

Перезавантажтеся й залиште **EndeavourOS Linux**.

### Текстовий вхід

Оскільки робочого столу ще немає, система зустріне вас чорним екраном із рядком `pentad-pc login:`. Введіть логін, Enter, потім пароль (він не відображається, навіть зірочками), Enter.

![Текстовий вхід](img/29-tty-login.png)

### Hyprland однією командою

```
sudo pacman -S --needed hyprland kitty sddm
```

Що ставимо і навіщо:

- **hyprland** — сам віконний менеджер, на якому працює Pentad;
- **kitty** — термінал. Початковий конфіг Hyprland відкриває саме його клавішею Super+Q;
- **sddm** — графічний екран входу, щоб після кожного ввімкнення не вводити логін у текстовому режимі.

sudo спитає пароль, далі **Proceed with installation? [Y/n]** → Enter. Це 26 пакетів, близько 77 МБ.

![Встановлення Hyprland](img/30-pacman-hyprland.png)

Тепер увімкніть екран входу:

```
sudo systemctl enable --now sddm
```

`enable` вмикає його назавжди, `--now` запускає просто зараз: екран одразу зміниться на графічний.

> **Без екрана входу теж можна.** Pentad офіційно підтримує й такий шлях: замість `sddm` і другої команди після кожного текстового входу набирати `start-hyprland`. Для першого Linux екран входу зручніший.

### Вхід

SDDM покаже вашого користувача, сесія вгорі ліворуч: **Hyprland**. Введіть пароль.

![SDDM](img/31-sddm.png)

### Hyprland

![Перший запуск Hyprland](img/32-hyprland-first-start.png)

- Вітальне вікно закрийте кнопкою **Thanks, but I don't need help**.
- Жовта плашка вгорі («autogenerated config») поки що лишається, її прибере Pentad.
- Термінал відкриває **Super+Q** (Super — клавіша з логотипом Windows).

---

## 8. Встановлення Pentad

У терміналі:

```
git clone https://github.com/maxxxbond/pentad.git
cd pentad/packaging/arch
makepkg -si
```

`makepkg` збирає пакет і ставить його. По дорозі він кілька разів дещо запитає:

1. **[sudo] password for …**: ваш пароль.
2. **Proceed with installation? [Y/n]**: Enter. Це Quickshell та ще 6 пакетів, на яких працює Pentad.

   ![Залежності Pentad](img/34-makepkg-deps.png)

3. Знову **[sudo] password**, потім **There are 2 providers available for cargo: 1) rust 2) rustup**: Enter (тобто `rust`).

   ![Вибір провайдера cargo](img/35-makepkg-cargo-provider.png)

4. **Proceed with installation? [Y/n]**: Enter. Інструменти збирання (Node.js і Rust) важать близько 144 МБ.
5. Збирання триває хвилину-дві, після нього ще раз **[sudo] password** і останнє **Proceed with installation? [Y/n]** → Enter.

> **Не відходьте від ПК:** якщо sudo 5 хвилин не отримує пароль, він здається, і ви побачите `Failed to install built package(s)`. Нічого страшного: ще раз запустіть `makepkg -si`, і він поставить уже зібраний пакет.

Наприкінці makepkg перелічить додаткові програми Pentad (позначка `[installed]` — уже є). Їх поставимо одним махом трохи згодом.

![Пакет встановлено](img/36-makepkg-done.png)

### pentad setup

```
cd
pentad setup
```

Pentad покаже, що саме змінить:

- у `~/.config/hypr/hyprland.lua` закоментує рядок, через який з'являлася жовта плашка, і додасть рядок, що підключає Pentad;
- створить `~/.config/hypr/pentad.lua`: запуск Pentad разом із Hyprland і клавіші Pentad.

![pentad setup показує зміни](img/37-pentad-setup-diff.png)

**Apply these changes? [y/N]** → `y`. Жовта плашка зникне одразу, а резервні копії збережуться (скасувати все можна командою `pentad setup --undo`).

**Switch to Pentad now instead of at the next login? [y/N]** → `y`. Pentad відповість «Pentad now holds: notifications, panels and overlays», і вгорі з'явиться панель Pentad.

![Переключення на Pentad](img/38-switch-now.png)

На чистій EndeavourOS нічого більше робити не треба: інших панелей чи сповіщень тут немає, а клавіші Pentad підключаються самі. Ми перевірили: одразу після цього кроку Super відкриває пошук.

### Перше налаштування

Pentad відкриє коротке знайомство з шести кроків:

1. **Interface language** → **Українська**, потім **Почати**.

   ![Інтерфейс українською](img/40-welcome-ukrainian.png)

2. **Оберіть вигляд**: темний, світлий чи автоматично, і акцентний колір.
3. **Choose your widgets**: що показувати в п'яти частинах панелі. Можна нічого не міняти, усе це є потім у Налаштуваннях → Віджети.

   ![Вибір віджетів](img/42-widgets.png)

4. **Клавіатура й годинник** → «Додати розкладку» → натисніть `u`, щоб перейти до літери U → **Ukrainian**.

   ![Українська розкладка додана](img/43-layout-ukrainian.png)

   «Перемикати розкладки» → **Alt+Shift** (або Ctrl+Shift чи Caps Lock, як вам зручніше). Без цього розкладка перемикатиметься лише кліком по панелі.

   ![Клавіші перемикання](img/44-layout-switch.png)

5. **Кілька клавіш, які варто знати**: Super (пошук), Super+Tab (огляд просторів), Alt+Tab (вікна), Super+/ (усі клавіші).
6. **Почати роботу з Pentad**.

   ![Pentad готовий](img/46-pentad-ready.png)

### Додаткові функції: pentad doctor --install

Скриншоти, запис екрана, буфер обміну, розпізнавання тексту, PDF-інструменти тощо потребують невеликих програм. Pentad сам покаже, чого бракує, і поставить це однією командою:

```
pentad doctor --install
```

![pentad doctor --install](img/48-doctor-install.png)

**Install them now…? [y/N]** → `y` → пароль.

Далі pacman спитає **There are 2 providers available for qt6-multimedia-backend: 1) qt6-multimedia-ffmpeg 2) qt6-multimedia-gstreamer** → Enter (тобто перший). Це потрібно для KDE Connect, зв'язку з телефоном.

![Вибір провайдера qt6-multimedia-backend](img/49-doctor-qt6-provider.png)

Потім **Proceed with installation? [Y/n]** → Enter (близько 100 МБ). Пакет англійської мови для розпізнавання тексту (`tesseract-data-eng`) уже є в списку, тож питання про мовні пакети не буде.

Перевірка:

```
pentad doctor
```

Усе має бути `ok`. Виняток — **LocalSend**: його немає в офіційних репозиторіях, і він потрібен лише для передавання файлів на телефон.

![pentad doctor](img/50-doctor-ok.png)

> Внизу doctor показує Heads-up: «~/.config/hypr/hypridle.conf has no lock_cmd, so Super+L, idle and sleep do not lock the screen». На чистій системі цього файла просто немає, тож на момент запису **Super+L** екран не блокує, і після простою екран теж не блокується.

---

## 9. Перевірка й поради

Перезавантажтеся (`reboot`), на екрані входу введіть пароль, і Pentad запуститься сам.

> Hyprland може один раз показати вікно «Hyprland updated to …». Натисніть **Thanks**.

![Після перезавантаження](img/55-after-reboot.png)

Що спробувати насамперед:

- **Super** (натиснути й відпустити) — Spotlight: програми, файли, емодзі й пошук в інтернеті.

  ![Spotlight](img/51-spotlight.png)

  > На момент запису на EndeavourOS список програм у Spotlight не звужувався, коли ми друкували назву (ні до, ні після перезавантаження). Ми повідомили про це розробникам Pentad; якщо бачите те саме, оновіть Pentad (нижче). Поки що програму можна знайти стрілками в списку.

- **Super+Tab** — огляд робочих просторів; вікна можна перетягувати між просторами.

  ![Огляд просторів](img/52-overview.png)

- **Super+/** — шпаргалка клавіш.

  ![Шпаргалка клавіш](img/53-cheatsheet.png)

- Праворуч на панелі — центр керування: звук, мережа, Bluetooth, налаштування.

### Оновлення системи

Раз на тиждень-два:

```
sudo pacman -Syu
```

Оновити Pentad:

```
cd ~/pentad/packaging/arch
git pull
makepkg -si
```

### Якщо щось пішло не так

| Проблема | Що робити |
| --- | --- |
| Немає пункту Windows у GRUB | `sudo grub-mkconfig -o /boot/grub/grub.cfg` |
| ПК одразу вантажить Windows, без GRUB | У BIOS → Boot order поставте **endeavouros** першим. Деякі ноутбуки після оновлення Windows повертають її нагору |
| Windows просить ключ BitLocker | Введіть ключ відновлення з розділу 1.3 |
| Не завантажується з флешки | Secure Boot вимкнено? Флешку обрано з позначкою UEFI? |
| Після ввімкнення лише текстовий `login:` | Ви пропустили `sudo systemctl enable --now sddm` з розділу 7. Увійдіть і виконайте її |
| Super, Super+Tab, Super+/ нічого не роблять | Перевірте, що є файл `~/.config/hypr/pentad.lua` (`cat ~/.config/hypr/pentad.lua`). Якщо ні, ще раз `pentad setup` |
| Немає Wi-Fi після встановлення | `nmcli device wifi connect НазваМережі --ask` або меню мережі на панелі Pentad |

