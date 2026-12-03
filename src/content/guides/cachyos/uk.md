---
title: "CachyOS поруч із Windows: перше встановлення з Hyprland + Pentad"
description: "Покроково, без пропусків: підготовка Windows, флешка, BIOS, графічний інсталятор CachyOS для dual boot, GRUB з Windows у меню, Hyprland і перехід із Noctalia на робочий стіл Pentad."
date: 2026-12-03
tags: [linux, cachyos, calamares, dual-boot, hyprland, pentad]
---


Цей гайд для тих, хто ставить Linux уперше і не хоче втратити Windows. Наприкінці у вас буде:

- Windows лишається на місці й завантажується як раніше;
- поруч CachyOS, при ввімкненні ПК меню GRUB пропонує обрати систему;
- CachyOS з Hyprland і робочим столом [Pentad](https://github.com/maxxxbond/pentad), українська розкладка, усі функції Pentad готові.

Скриншоти зроблено у віртуальній машині: Windows 11, диск на 100 ГБ, 50 ГБ віддано під Linux. На реальному ПК екрани ті самі, відрізняються лише BIOS і назви дисків.

> **Скільки часу:** близько години, з них 10–15 хвилин просто чекаєте завантажень.
> **Що потрібно:** флешка від 8 ГБ (її буде стерто), інтернет (краще кабель: інсталятор CachyOS завантажує пакети з мережі), щонайменше 50 ГБ вільного місця на диску з Windows.

> **Чому CachyOS?** Це Arch Linux із графічним інсталятором: усе клацається мишкою, а Hyprland є готовим варіантом робочого столу. Система та сама, що в нашому гайді по Arch, лише швидша в установці. Інші шляхи: [Arch через archinstall](/uk/install/arch/) і [EndeavourOS](/uk/install/endeavouros/).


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

1. Завантажте ISO з [cachyos.org/download](https://cachyos.org/download/), варіант **Desktop**. Файл називається `cachyos-desktop-linux-261123.iso` або новіше, близько 3,2 ГБ.
2. Запишіть його на флешку:
   - **[Rufus](https://rufus.ie)**: оберіть флешку й ISO, схема розділів **GPT**, цільова система **UEFI**, режим запису **DD**, якщо Rufus спитає.
   - **[Ventoy](https://ventoy.net)**: один раз встановіть Ventoy на флешку, далі просто копіюйте туди ISO-файли. Зручно, якщо захочете спробувати кілька дистрибутивів.

> Усе з флешки буде стерто.

---

## 3. BIOS: Secure Boot і завантаження з флешки

1. Перезавантажте ПК і зайдіть у BIOS/UEFI. Зазвичай це **Del** або **F2** одразу після ввімкнення, на ноутбуках буває **F1**, **F10** чи **Esc**.
2. Знайдіть **Secure Boot** (вкладка Boot або Security) і переведіть у **Disabled**. Не розраховуйте, що образ CachyOS завантажиться з увімкненим Secure Boot: найпростіше вимкнути його на час встановлення. Windows без Secure Boot працює нормально.
3. Збережіть (F10) і перезавантажтеся.
4. Відкрийте **Boot Menu**: **F12** (Dell, Lenovo, Gigabyte), **F8** (ASUS), **F11** (MSI, ASRock), **Esc** (HP). Оберіть флешку з позначкою **UEFI**.

> На деяких ноутбуках з Intel диск працює в режимі **RST/RAID** і Linux його не бачить. Тоді в BIOS треба перемкнути SATA Mode на **AHCI**. Перед цим загугліть «AHCI switch Windows safe mode» для вашої моделі, бо інакше Windows не завантажиться.

---

## 4. Live-система CachyOS

У меню завантаження лишайте перший пункт, **CachyOS**: він стартує сам за кілька секунд.

![Меню завантаження флешки](img/10-live-grub.png)

Завантажиться живий робочий стіл KDE і вікно **CachyOS Hello**. Інтернет по кабелю працює одразу. Для Wi-Fi клацніть значок мережі праворуч унизу й оберіть свою мережу.

Натисніть **Launch installer**.

![CachyOS Hello](img/11-cachyos-hello.png)

---

## 5. Інсталятор крок за кроком

Інсталятор (Calamares) — це вікно з кроками внизу: **Welcome → Location → Keyboard → Bootloader → Partitions → Desktop → Packages → Users → Summary → Install**. Кнопка **Next** праворуч унизу. Можна розгорнути вікно на весь екран кнопкою в заголовку.

### Welcome

Інсталятор може відкритися іншою мовою (він вгадує її за IP; у нас була німецька). У списку внизу оберіть **American English**. Українська там теж є, але англійські назви легше гуглити, а мову робочого столу ми ввімкнемо в Pentad.

![Welcome: American English](img/12-installer-welcome.png)

### Location

Клацніть на карті біля Києва, щоб у полі **Zone** було **Kyiv**. Формат дат і чисел інсталятор сам переключить на українську.

![Location: Europe/Kyiv](img/13-location-kyiv.png)

### Keyboard

Лишайте **English (US)**. Українську розкладку й клавіші перемикання налаштуємо в Pentad одним кліком.

![Keyboard: English (US)](img/14-keyboard-us.png)

### Bootloader: оберіть GRUB

За замовчуванням стоїть **Limine**.

![Bootloader за замовчуванням: Limine](img/15-bootloader-default-limine.png)

Оберіть **GRUB**.

![Bootloader: GRUB](img/16-bootloader-grub.png)

Чому так: Limine і systemd-boot кладуть ядро Linux прямо на EFI-розділ, а EFI-розділ, який створює Windows, часто лише 100 МБ, ядро туди може не влізти. GRUB тримає ядра в розділі Linux, на EFI-розділ кладе лише один маленький файл. До того ж GRUB у CachyOS сам знаходить Windows і додає її в меню (перевірено, див. розділ 7).

### Partitions: найважливіший крок

Інсталятор пропонує чотири варіанти.

![Варіанти розмітки](img/17-partitions-options.png)

- **Install alongside** зменшує розділ Windows. Нам не треба: місце ми вже звільнили.
- **Erase disk** стирає весь диск разом із Windows. **Ніколи не обирайте його.**
- **Replace a partition** на вільному місці виглядає найпростіше, але з маленьким EFI-розділом Windows інсталятор його не пускає далі: «The EFI system partition is too small (recommended 512 MiB), please use manual partition».

  ![Replace a partition: EFI-розділ замалий](img/18-replace-esp-too-small.png)

Тому обираємо **Manual partitioning** → **Next**.

![Manual partitioning](img/19-manual-partitioning.png)

Відкриється таблиця розділів. Розділи Windows (`FAT32 SYSTEM`, `unknown 16 MiB`, `NTFS Windows`, ще один `NTFS`) **не чіпаємо взагалі**. Працюємо лише з рядком **Free Space** на 50 GiB.

![Таблиця розділів](img/20-manual-table.png)

Ми створимо для Linux власний EFI-розділ і основний розділ. Так EFI-розділ Windows навіть не монтується, і інсталятор нічого туди не пише.

**1) Новий EFI-розділ.** Клацніть **Free Space** (50 GiB) → **Create**:

- **Size**: `1024` MiB;
- **File System**: **fat32**;
- **Mount Point**: **/boot/efi**;
- **Flags**: поставте галочку **boot** (саме boot; список легко зсувається під курсором, перевірте, що інші галочки порожні).

**OK**.

![Новий EFI-розділ 1 ГБ](img/21-new-esp.png)

**2) Основний розділ.** Клацніть рядок **Free Space**, що лишився (49 GiB) → **Create**. Розмір лишайте весь, **File System** лишайте **btrfs** (як радить CachyOS: з нею працюють знімки системи), **Mount Point**: **/**. **OK**.

![Основний розділ btrfs на /](img/22-root-btrfs.png)

Перевірте таблицю: два нові розділи (**New Partition**, `FAT32 /boot/efi` і `Btrfs /`), розділи Windows без змін. Розділ підкачки не потрібен: CachyOS сама вмикає zram, стиснений своп у пам'яті.

![Готова розмітка](img/23-partitions-final.png)

**Next**.

### Desktop

Оберіть **Hyprland**.

![Desktop: Hyprland](img/24-desktop-hyprland.png)

### Packages

Тут нічого не міняйте. **Base-devel + Common packages** уже позначено, а в ньому є `git` і інструменти збирання, потрібні для Pentad.

![Packages](img/25-packages.png)

Якщо розгорнути **Hyprland**, видно, що CachyOS ставить разом із ним власну оболонку **Noctalia** (`cachyos-hypr-noctalia`) і екран входу **noctalia-greeter**. Лишайте як є: Pentad потім сам вимкне оболонку Noctalia, а екран входу залишиться.

![Склад групи Hyprland](img/26-packages-hyprland-noctalia.png)

### Users

- **What is your name?**: ім'я латиницею, з нього автоматично заповниться логін;
- **What is the name of this computer?**: наприклад `pentad-pc`;
- пароль двічі;
- галочку **Use the same password for the administrator account** лишайте.

![Користувач](img/27-users.png)

### Summary і Install

Ще раз прочитайте підсумок. У розділі Partitions мають бути лише рядки «Create new … partition», «Set up new fat32 partition with mount point /boot/efi» і «Install CachyOS on new btrfs system partition». Жодного рядка про NTFS чи форматування `/dev/sda1`.

![Summary](img/28-summary.png)

**Install** → **Install Now**. Встановлення займає 5–15 хвилин, залежно від швидкості інтернету.

![Встановлення](img/29-installing.png)

---

## 6. Перезавантаження

На екрані **All done.** поставте галочку **Restart now** і натисніть **Done**. Коли екран згасне, **витягніть флешку**.

![All done](img/30-all-done.png)

> Живий робочий стіл може довго вимикатися («A stop job is running…»). Якщо за дві-три хвилини нічого не змінилося, сміливо натисніть кнопку Reset на корпусі: система вже встановлена й записана на диск.

---

## 7. Перший запуск

### Меню GRUB

![Меню GRUB](img/31-grub-menu.png)

- **CachyOS Linux** завантажується за замовчуванням через 5 секунд;
- **Windows Boot Manager (on /dev/sda1)** запускає Windows;
- **UEFI Firmware Settings** відкриває BIOS;
- **CachyOS Linux snapshots** — знімки системи btrfs, знадобляться, якщо оновлення щось зламає.

Нічого налаштовувати не довелося: CachyOS сама знайшла Windows під час встановлення.

Одразу перевірте, що Windows живий: стрілками оберіть **Windows Boot Manager** і натисніть Enter.

![Пункт Windows у GRUB](img/32-grub-windows.png)

![Windows завантажується з GRUB](img/33-windows-boots.png)

> **Годинник у Windows відстає або поспішає на кілька годин?** Linux зберігає апаратний час у UTC, Windows у місцевому. Найпростіше виправлення у Windows: адмінський cmd → `reg add "HKLM\SYSTEM\CurrentControlSet\Control\TimeZoneInformation" /v RealTimeIsUniversal /t REG_DWORD /d 1 /f`, потім перезавантаження.

Перезавантажтеся й залиште **CachyOS Linux**.

### Вхід

Екран входу Noctalia покаже вашого користувача, сесія **Hyprland (uwsm-managed)**. Введіть пароль.

![Екран входу](img/34-noctalia-greeter.png)

### Hyprland з Noctalia

Відкриються вітання Noctalia і вікно CachyOS Hello. Noctalia натисніть **Get Started** (ці налаштування все одно знадобляться лише до переходу на Pentad), Hello закрийте хрестиком.

![Перший запуск: Noctalia і CachyOS Hello](img/35-noctalia-first-start.png)

![Робочий стіл Noctalia](img/36-noctalia-desktop.png)

Термінал відкриває **Super+Enter** (Super — клавіша з логотипом Windows). Це kitty з оболонкою fish.

![Термінал](img/37-terminal-fish.png)

---

## 8. Встановлення Pentad

У терміналі:

```
git clone https://github.com/maxxxbond/pentad.git
cd pentad/packaging/arch
makepkg -si
```

`makepkg` збирає пакет і ставить його. По дорозі він кілька разів дещо запитає:

1. **[sudo] password for …**: ваш пароль. Він не відображається, навіть зірочками.
2. **Proceed with installation? [Y/n]**: Enter. Це Quickshell та ще кілька пакетів, CachyOS бере їх готовими зі своїх репозиторіїв.

   ![Залежності Pentad](img/38-makepkg-deps.png)

3. Знову **[sudo] password**, потім **There are 2 providers available for cargo: 1) rust 2) rustup**: Enter (тобто `rust`).

   ![Вибір провайдера cargo](img/39-makepkg-cargo-provider.png)

4. **Proceed with installation? [Y/n]**: Enter. Інструменти збирання (Node.js і Rust) важать близько 120 МБ.
5. Збирання триває хвилину-дві, після нього ще раз **[sudo] password** і останнє **Proceed with installation? [Y/n]** → Enter.

> **Не відходьте від ПК:** якщо sudo 5 хвилин не отримує пароль, він здається, і ви побачите `Failed to install built package(s)`. Нічого страшного: ще раз запустіть `makepkg -si`, і він поставить уже зібраний пакет.

![Пакет встановлено](img/40-makepkg-done.png)

### pentad setup

```
cd
pentad setup
```

Pentad покаже, що саме змінить:

- **Found: noctalia (pid …) holds: notifications, wallpaper, panels and overlays** — він знайшов оболонку Noctalia;
- у `~/.config/hypr/config/autostart.lua` закоментує рядок `hl.exec_cmd("noctalia")`, щоб Noctalia більше не запускалась;
- створить `~/.config/hypr/pentad.lua` і додасть у `~/.config/hypr/hyprland.lua` рядок, що його підключає.

![pentad setup знаходить Noctalia](img/41-pentad-setup-noctalia.png)

У блоці **Heads-up** є рядок про клавіші: «Pentad's key bindings unbind the keys it uses first: add dofile(…) at the end of your key bindings». До нього повернемося за хвилину.

**Apply these changes? [y/N]** → `y`. Резервні копії збережуться (скасувати все можна командою `pentad setup --undo`).

**Switch to Pentad now instead of at the next login? [y/N]** → `y`. Pentad відповість «Pentad now holds: notifications, wallpaper, panels and overlays»: панель Noctalia зникне, лишиться одна панель Pentad.

![Переключення на Pentad](img/42-switch-now.png)

### Перше налаштування

Pentad відкриє коротке знайомство з п'яти кроків:

1. **Interface language** → **Українська**.

   ![Вітання Pentad](img/43-pentad-welcome.png)

   ![Інтерфейс українською](img/44-welcome-ukrainian.png)

2. **Вигляд**: темний, світлий чи автоматично, і акцентний колір.
3. **Клавіатура й годинник** → «Додати розкладку» → натисніть `u`, щоб перейти до літери U → **Ukrainian**.

   ![Українська розкладка додана](img/45-layout-ukrainian.png)

   «Перемикати розкладки» → **Alt+Shift** (або Caps Lock, як вам зручніше). Без цього розкладка перемикатиметься лише кліком по панелі.

   ![Клавіші перемикання](img/46-layout-switch.png)

4. **Кілька клавіш, які варто знати**: Super (пошук), Super+Tab (огляд просторів), Alt+Tab (вікна), Super+/ (усі клавіші).
5. **Почати роботу з Pentad**.

### Клавіші Pentad: один рядок у конфіг

У CachyOS клавіші Super+Tab, Super+Space, Super+V та інші вже зайняті командами Noctalia, і після переходу вони нічого не роблять. Самі клавіші Pentad не підключаються, поки ви не додасте їх у файл клавіш CachyOS (про це й був Heads-up). Одна команда:

```
echo 'dofile("/usr/share/pentad/quickshell/defaults/hyprland-quickshell.lua")' >> ~/.config/hypr/config/binds.lua
```

![Рядок додано в binds.lua](img/46b-binds-dofile.png)

Hyprland сам перечитає конфіг за секунду. Перевірте: натисніть і відпустіть **Super**, має відкритися пошук Pentad.

### Додаткові функції: pentad doctor --install

Запис екрана, буфер обміну, розпізнавання тексту, PDF-інструменти тощо потребують невеликих програм. Pentad сам покаже, чого бракує, і поставить це однією командою:

```
pentad doctor --install
```

![pentad doctor --install](img/47-doctor-install.png)

**Install them now…? [y/N]** → `y` → пароль (якщо спитає) → Enter на «Proceed with installation». Пакет англійської мови для розпізнавання тексту (`tesseract-data-eng`) уже є в списку, тож жодних додаткових питань не буде.

Перевірка:

```
pentad doctor
```

Усе має бути `ok`. Виняток — **LocalSend**: його немає в офіційних репозиторіях, і він потрібен лише для передавання файлів на телефон.

![pentad doctor](img/48-doctor-ok.png)

> Внизу doctor показує Heads-up: «~/.config/hypr/hypridle.conf has no lock_cmd, so Super+L, idle and sleep do not lock the screen». У CachyOS з Noctalia цього файла взагалі немає, а клавіша **Super+L** вела на блокування екрана Noctalia. Тож на момент запису після переходу Super+L екран не блокує.

---

## 9. Перевірка й поради

Перезавантажтеся (`reboot`), увійдіть, і Pentad запуститься сам: одна панель, сповіщення теж обслуговує Pentad.

![Після перезавантаження](img/54-after-reboot.png)

> Якщо після входу знову відкривається CachyOS Hello, вимкніть у ньому перемикач **Launch at start** праворуч унизу.
>
> ![CachyOS Hello: Launch at start](img/50-after-reboot-hello.png)

Що спробувати насамперед:

- **Super** — Spotlight: програми, файли, емодзі й пошук в інтернеті. Почніть друкувати назву.

  ![Spotlight](img/51-spotlight.png)

- **Super+Tab** — огляд робочих просторів; вікна можна перетягувати між просторами.

  ![Огляд просторів](img/52-overview.png)

- **Super+/** — шпаргалка всіх клавіш.

  ![Шпаргалка клавіш](img/53-cheatsheet.png)

- Праворуч на панелі — центр керування: звук, мережа, Bluetooth, налаштування.

### Оновлення системи

Раз на тиждень-два:

```
sudo pacman -Syu
```

Перед кожним оновленням CachyOS сама робить знімок btrfs (snapper). Якщо після оновлення щось зламалося, у меню GRUB є пункт **CachyOS Linux snapshots**.

Оновити Pentad:

```
cd ~/pentad/packaging/arch
git pull
makepkg -si
```

### Якщо щось пішло не так

| Проблема | Що робити |
| --- | --- |
| Немає пункту Windows у GRUB | `sudo grub-mkconfig -o /boot/grub/grub.cfg` (CachyOS запускає os-prober сам) |
| ПК одразу вантажить Windows, без GRUB | У BIOS → Boot order поставте **cachyos** першим. Деякі ноутбуки після оновлення Windows повертають її нагору |
| Windows просить ключ BitLocker | Введіть ключ відновлення з розділу 1.3 |
| Не завантажується з флешки | Secure Boot вимкнено? Флешку обрано з позначкою UEFI? |
| Super, Super+Tab, Super+/ нічого не роблять | Перевірте, що рядок `dofile(…)` з розділу 8 є в кінці `~/.config/hypr/config/binds.lua`: `tail -2 ~/.config/hypr/config/binds.lua` |
| Хочу назад Noctalia | `pentad setup --undo` і вийдіть із сеансу |
| Немає Wi-Fi після встановлення | `nmcli device wifi connect НазваМережі --ask` або меню мережі на панелі Pentad |

