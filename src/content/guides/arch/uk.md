---
title: "Arch Linux поруч із Windows: перше встановлення через archinstall + Pentad"
description: "Покроково, без пропусків: підготовка Windows, флешка, BIOS, archinstall для dual boot, GRUB з Windows у меню, Hyprland і робочий стіл Pentad."
date: 2026-12-03
tags: [linux, arch, archinstall, dual-boot, hyprland, pentad]
---


Цей гайд для тих, хто ставить Linux уперше і не хоче втратити Windows. Наприкінці у вас буде:

- Windows лишається на місці й завантажується як раніше;
- поруч Arch Linux, при ввімкненні ПК меню GRUB пропонує обрати систему;
- Arch з Hyprland і робочим столом [Pentad](https://github.com/maxxxbond/pentad), українська розкладка, усі функції Pentad готові.

Скриншоти зроблено у віртуальній машині: Windows 11, диск на 100 ГБ, 50 ГБ віддано під Linux. На реальному ПК екрани ті самі, відрізняються лише BIOS і назви дисків.

> **Скільки часу:** 1–1,5 години, з них приблизно 20 хвилин просто чекаєте завантажень.
> **Що потрібно:** флешка від 4 ГБ (її буде стерто), інтернет (краще кабель), щонайменше 50 ГБ вільного місця на диску з Windows.

> **Не хочете зайвих кроків?** Є два легші шляхи: [CachyOS](/uk/install/cachyos/) (графічний інсталятор, Hyprland у комплекті) і [EndeavourOS](/uk/install/endeavouros/). Для кожного є окреме відео й стаття. Arch через archinstall дає найчистішу систему, де стоїть лише те, що ви обрали.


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

1. Завантажте ISO з [archlinux.org/download](https://archlinux.org/download/) з дзеркала поруч (наприклад, українського). Файл називається `archlinux-2026.12.01-x86_64.iso` або новіше, близько 1,4 ГБ.
2. Запишіть його на флешку:
   - **[Rufus](https://rufus.ie)**: оберіть флешку й ISO, схема розділів **GPT**, цільова система **UEFI**, режим запису **DD**, якщо Rufus спитає.
   - **[Ventoy](https://ventoy.net)**: один раз встановіть Ventoy на флешку, далі просто копіюйте туди ISO-файли. Зручно, якщо захочете спробувати кілька дистрибутивів.

> Усе з флешки буде стерто.

---

## 3. BIOS: Secure Boot і завантаження з флешки

1. Перезавантажте ПК і зайдіть у BIOS/UEFI. Зазвичай це **Del** або **F2** одразу після ввімкнення, на ноутбуках буває **F1**, **F10** чи **Esc**.
2. Знайдіть **Secure Boot** (вкладка Boot або Security) і переведіть у **Disabled**. Офіційний образ Arch не підписаний для Secure Boot, тож із ним просто не завантажиться. Windows без Secure Boot працює нормально.
3. Збережіть (F10) і перезавантажтеся.
4. Відкрийте **Boot Menu**: **F12** (Dell, Lenovo, Gigabyte), **F8** (ASUS), **F11** (MSI, ASRock), **Esc** (HP). Оберіть флешку з позначкою **UEFI**.

> На деяких ноутбуках з Intel диск працює в режимі **RST/RAID** і Linux його не бачить. Тоді в BIOS треба перемкнути SATA Mode на **AHCI**. Перед цим загугліть «AHCI switch Windows safe mode» для вашої моделі, бо інакше Windows не завантажиться.

---

## 4. Live-система: інтернет і диски

У меню завантаження оберіть перший пункт, **Arch Linux install medium**. За хвилину з'явиться запрошення `root@archiso ~ #`.

Якщо текст надто дрібний (екран 2K або 4K), збільште шрифт:

```
setfont ter-132b
```

### Інтернет

- **Кабель**: працює сам.
- **Wi-Fi**:
  ```
  iwctl
  station wlan0 scan
  station wlan0 get-networks
  station wlan0 connect НазваМережі
  exit
  ```
  (Якщо `wlan0` не знайдено, назву адаптера покаже `device list`.)

Перевірте з'єднання і подивіться на диски:

```
ping -c 3 archlinux.org
lsblk -o NAME,SIZE,FSTYPE,LABEL,PARTLABEL
```

![ping і lsblk у live-системі](img/10-live-ping-lsblk.png)

Знайдіть диск із Windows: на ньому розділ `ntfs` розміром із ваш C: і маленький `vfat` на 100–300 МБ. Це EFI-розділ, через який завантажуються обидві системи. Тут це `sda`, на NVMe-дисках назва буде на кшталт `nvme0n1`.

---

## 5. archinstall крок за кроком

```
archinstall
```

![Головне меню archinstall](img/11-archinstall-menu.png)

**Як керувати:**

- стрілки рухають курсор, **Enter** відкриває пункт або підтверджує вибір;
- у списках із кількома варіантами вибір ставить **пробіл** (з'являється `[X]`), а **Enter** зберігає;
- **/** вмикає пошук у довгому списку;
- **Esc** повертає назад, нічого не змінюючи;
- **Ctrl+C** всередині пункту скидає його до значення за замовчуванням.

> **Пастка:** якщо в списку з кількома варіантами нічого не позначено й ви натиснули Enter, archinstall вибере рядок під курсором. Так легко випадково додати, скажімо, непотрібну прошивку. Виправлення: зайдіть у пункт, натисніть Ctrl+C і підтвердіть **Yes**.

Пункти йдуть зверху вниз.

### Archinstall language, Locales

Залишайте як є (English, розкладка `us`, `en_US.UTF-8`). Українську мову й розкладку ввімкнете вже в робочому столі; для системних повідомлень англійська навіть зручніша, бо по ній легше гуглити помилки.

### Mirrors and repositories

**Select regions** → `/` → `Ukraine` → пробіл → Enter. Дзеркала поблизу пришвидшують завантаження.

![Обрано регіон дзеркал Ukraine](img/12-mirrors-ukraine.png)

### Disk configuration: найважливіший пункт

**Partitioning** → **Manual Partitioning**.

![Manual Partitioning](img/13-disk-manual.png)

> **Ніколи не обирайте «Use a best-effort default partition layout»**, якщо на диску є Windows: цей варіант стирає весь диск.

Оберіть диск із Windows (пробіл, потім Enter). У рядку **Free space** має бути ваш нерозподілений простір, тут 50 ГіБ.

![Вибір диска](img/14-select-disk.png)

Відкриється таблиця розділів. Від вас потрібні дві дії.

**1) EFI-розділ Windows використовуємо, але НЕ форматуємо.** Наведіть курсор на маленький розділ `fat32` (позначка `esp`, 100 МіБ) → Enter → **Assign mountpoint** → `/efi` → Enter. Пункт **Mark to be formatted** не чіпайте: форматування видалить завантажувач Windows.

![EFI-розділ змонтовано в /efi без форматування](img/15-efi-mountpoint.png)

**2) Створюємо розділ для Linux на вільному місці.** Курсор на рядок **free** → Enter → розмір лишайте за замовчуванням (усе вільне місце) → файлова система **ext4** → точка монтування `/`.

![Новий розділ ext4 на /](img/16-root-ext4.png)

Перевірте таблицю. Розділи Windows (`ntfs`, MSR, recovery) мають лишитися без змін, тобто без `create` і без «formatted». Далі **Confirm and exit**.

![Підтвердження розмітки](img/17-confirm-layout.png)

Наступне питання про шифрування диска. Для першого разу пропустіть його.

> **Чому ext4, а не btrfs?** ext4 простіша, і її найлегше рятувати. Btrfs дає знімки системи (snapshots), але це вже тема для другого кроку.

### Swap

Лишайте **zram**, це стиснений своп у пам'яті, окремий розділ не потрібен.

### Bootloader

**Bootloader** → **Grub**. Саме GRUB уміє сам знаходити Windows і додавати її в меню.

![Bootloader: Grub](img/18-bootloader-grub.png)

Під пунктом Grub є ще два, і їх треба перевірити:

- **Unified kernel images** → **No**.
- **Install to removable location** → **No** (у підсумку має бути «Will install to custom location with NVRAM entry»). Варіант Yes ставить GRUB на «запасне» місце завантажувача, яке Windows при оновленнях переписує. Нам потрібен нормальний запис у меню UEFI.

![Install to custom location with NVRAM entry](img/19-not-removable.png)

### Kernels

Лишайте `linux`.

### Additional firmware

Лишайте **порожнім**. Ці пакети потрібні лише для рідкісних мережевих карт. Звичайні драйвери (`linux-firmware`) archinstall ставить сам.

### Hostname

Ім'я комп'ютера в мережі латиницею, наприклад `pentad-pc`.

### Authentication

- **Root password**: можна лишити порожнім, адміністративні дії робитимуться через `sudo` від вашого користувача.
- **User account** → **Add a user** → ім'я латиницею з малої літери → пароль (двічі) → «Should … be a superuser (sudo)?» → **Yes**. Без цього ви не зможете встановлювати програми.

![Користувач із правами sudo](img/20-user-sudo.png)

> Пароль під час введення не відображається, навіть зірочками. Це нормально.

### Profile

**Type** → **Desktop** → `/` → `Hyprland` → пробіл → Enter.

![Профіль Hyprland](img/21-profile-hyprland.png)

Далі:

- **seat access** → **systemd-logind**;
- **Graphics driver**: **All open-source** для AMD/Intel/VM. Для NVIDIA RTX 20xx і новіших обирайте **Nvidia (open kernel module…)**, для старіших NVIDIA варто прочитати Arch Wiki;

  ![Графічний драйвер](img/22-graphics-driver.png)

- **Greeter** → **sddm** (графічне вікно входу).

  ![Greeter: sddm](img/23-greeter-sddm.png)

### Applications

- **Bluetooth** → **Yes** (якщо є);
- **Audio** → **pipewire**.

### Network configuration

**Use NetworkManager (default backend)**: саме з ним працює меню мережі в Pentad.

![NetworkManager](img/24-networkmanager.png)

### Additional packages

Через `/` знайдіть і позначте пробілом:

| Пакет | Навіщо |
| --- | --- |
| `git` | завантажити Pentad |
| `base-devel` | зібрати пакет Pentad |
| `noto-fonts` | шрифти для програм |
| `noto-fonts-emoji` | емодзі |

> `os-prober`, який радять у старих гайдах, не потрібен: GRUB сам додасть Windows у меню (див. розділ 6).

### Timezone, NTP

**Timezone** → `/` → `Kyiv` → **Europe/Kyiv**. **Automatic time sync (NTP)** → **Yes**.

### Install

Встаньте на **Install** і праворуч ще раз перегляньте підсумок: Grub, Manual layout, Hyprland, sddm, NetworkManager, ваші пакети.

![Ready to install](img/26-ready-to-install.png)

Enter → archinstall покаже конфіг у JSON (перевірте `"removable": false`, `"uki": false`) → **Yes**. Встановлення займає 3–15 хвилин, залежно від швидкості інтернету.

![Installation completed](img/27-installation-completed.png)

---

## 6. Перезавантаження

На екрані «What would you like to do next?» оберіть **Reboot system**. Коли екран згасне, **витягніть флешку**.

Нічого більше налаштовувати не треба. GRUB 2.16 сам бере пункти з меню UEFI, тож Windows уже є в його меню.

---

## 7. Перший запуск

### Меню GRUB

![Меню GRUB](img/29-grub-menu.png)

- **Arch Linux** завантажується за замовчуванням через 5 секунд;
- **Windows Boot Manager (EFI BootNext)** запускає Windows;
- **UEFI Firmware Settings** відкриває BIOS;
- решта рядків **(EFI BootNext)** — інші пункти меню UEFI (диск, сам GRUB), їх можна ігнорувати.

Одразу перевірте, що Windows живий: стрілками оберіть **Windows Boot Manager (EFI BootNext)** і натисніть Enter. ПК на мить перезавантажиться й запустить Windows.

![Пункт Windows у GRUB](img/29b-grub-windows-bootnext.png)

![Windows завантажується з GRUB](img/30-windows-boots.png)

> **Годинник у Windows відстає або поспішає на кілька годин?** Linux зберігає апаратний час у UTC, Windows у місцевому. Найпростіше виправлення у Windows: адмінський cmd → `reg add "HKLM\SYSTEM\CurrentControlSet\Control\TimeZoneInformation" /v RealTimeIsUniversal /t REG_DWORD /d 1 /f`, потім перезавантаження.

Перезавантажтеся й оберіть **Arch Linux**.

### Вхід

SDDM покаже вашого користувача. Сесія вгорі ліворуч: **Hyprland (uwsm-managed)**. Введіть пароль.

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

1. **[sudo] password**: ваш пароль (для Quickshell та інших залежностей).
2. **Proceed with installation? [Y/n]**: Enter.
3. **There are 2 providers available for cargo: 1) rust 2) rustup**: Enter (тобто `rust`).

   ![Вибір провайдера cargo](img/33-makepkg-cargo-provider.png)

4. Знову **Proceed with installation? [Y/n]**: Enter. Інструменти збирання (Node.js і Rust) важать близько 144 МБ.
5. Збирання триває кілька хвилин, після нього останній **[sudo] password**.

> **Не відходьте від ПК:** якщо sudo 5 хвилин не отримує пароль, він здається, і ви побачите `Failed to install built package(s)`. Нічого страшного: ще раз запустіть `makepkg -si`, і він поставить уже зібраний пакет без повторного збирання.
>
> Рядки `gdb-add-index: No index was created…` під час збирання — це не помилка.

![Пакет встановлено](img/34-makepkg-done.png)

### pentad setup

```
cd
pentad setup
```

Pentad покаже, що саме змінить:

- знайде, що сповіщення зараз показує **dunst** (його поставив профіль Hyprland), і запропонує вимкнути його сервіс (`systemctl --user mask dunst.service`), бо сповіщеннями відтепер займається Pentad;
- додасть у `~/.config/hypr/hyprland.lua` рядок, що підключає Pentad, і закоментує рядок, через який з'являлася жовта плашка.

![pentad setup показує зміни](img/35-pentad-setup-diff.png)

**Apply these changes? [y/N]** → `y`. Жовта плашка зникне одразу, а резервні копії файлів збережуться (скасувати все можна командою `pentad setup --undo`).

**Switch to Pentad now instead of at the next login? [y/N]** → `y`.

![Переключення на Pentad](img/36-switch-now.png)

### Перше налаштування

Pentad запуститься і відкриє коротке знайомство з п'яти кроків:

1. **Мова інтерфейсу** → **Українська**.

   ![Вітання Pentad](img/37-welcome-ukrainian.png)

2. **Вигляд**: темний, світлий чи автоматично, і акцентний колір.
3. **Клавіатура й годинник** → «Додати розкладку» → натисніть `u`, щоб перейти до літери U → **Ukrainian**.

   ![Українська розкладка додана](img/38-layout-ukrainian.png)

   «Перемикати розкладки» → **Alt+Shift** (або Caps Lock, як вам зручніше). Без цього розкладка перемикатиметься лише кліком по панелі.

   ![Клавіші перемикання](img/39-layout-switch.png)

4. **Кілька клавіш, які варто знати**: Super (пошук), Super+Tab (огляд просторів), Alt+Tab (вікна), Super+/ (усі клавіші).
5. **Почати роботу з Pentad**.

   ![Pentad готовий](img/40-pentad-ready.png)

### Додаткові функції: pentad doctor --install

Скриншоти, запис екрана, буфер обміну, розпізнавання тексту, PDF-інструменти тощо потребують невеликих програм. Pentad сам покаже, чого бракує, і поставить це однією командою:

```
pentad doctor --install
```

![pentad doctor --install](img/41-doctor-install.png)

**Install them now…? [y/N]** → `y` → пароль → Enter на «Proceed with installation».

> **Якщо pacman запитає «There are 128 providers available for tessdata»**, введіть **30** (`tesseract-data-eng`, англійська) і натисніть Enter. Варіант за замовчуванням (1) — африкаанс. Українську можна доставити окремо: `sudo pacman -S tesseract-data-ukr`. *(У свіжих версіях Pentad це питання вже не виникає.)*

![Вибір мовного пакета tesseract](img/42-tessdata-provider.png)

Перевірка:

```
pentad doctor
```

Усе має бути `ok`. Можливий виняток — **LocalSend**: його немає в офіційних репозиторіях, і він потрібен лише для передавання файлів на телефон (ставиться з AUR).

---

## 9. Перевірка й поради

Перезавантажтеся (`reboot`), увійдіть, і Pentad запуститься сам.

![Після перезавантаження](img/46-after-reboot.png)

> Hyprland може один раз показати вікно «Hyprland updated to …». Натисніть **Thanks**.

Що спробувати насамперед:

- **Super** — Spotlight: програми, файли, емодзі й пошук в інтернеті. Почніть друкувати назву.

  ![Spotlight](img/43-spotlight.png)

- **Super+Tab** — огляд робочих просторів; вікна можна перетягувати між просторами.

  ![Огляд просторів](img/44-overview.png)

- **Super+/** — шпаргалка всіх клавіш.

  ![Шпаргалка клавіш](img/45-cheatsheet.png)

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
| Немає пункту Windows у GRUB | Виконайте `sudo grub-mkconfig -o /efi/grub/grub.cfg` (саме `/efi`, а не `/boot`, як у вікі: ми змонтували EFI-розділ у `/efi`). Якщо не допомогло, поставте `os-prober`, розкоментуйте `GRUB_DISABLE_OS_PROBER=false` у `/etc/default/grub` і повторіть команду |
| ПК одразу вантажить Windows, без GRUB | У BIOS → Boot order поставте **GRUB** (або «arch») першим. Деякі ноутбуки після оновлення Windows повертають її нагору |
| Windows просить ключ BitLocker | Введіть ключ відновлення з розділу 1.3 |
| Не завантажується з флешки | Secure Boot вимкнено? Флешку обрано з позначкою UEFI? |
| Немає Wi-Fi після встановлення | `nmcli device wifi connect НазваМережі --ask` або меню мережі на панелі Pentad |

