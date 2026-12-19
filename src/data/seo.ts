import { LANGS, type Lang } from "../i18n/ui";

export const OG_LOCALES: Record<Lang, string> = {
  en: "en_US",
  uk: "uk_UA",
  de: "de_DE",
};

// Describe the screenshot in each real card, not the title of the page it is shared from.
const alt = {
  desktop: {
    en: "The Pentad logo beside a green Hyprland desktop with Pentad's quick settings on the right.",
    uk: "Логотип Pentad поруч із зеленим робочим столом Hyprland і швидкими налаштуваннями Pentad праворуч.",
    de: "Das Pentad-Logo neben einem grünen Hyprland-Desktop mit den Pentad-Schnelleinstellungen rechts.",
  },
  welcome: {
    en: "The Pentad welcome screen at the widget selection step.",
    uk: "Вітальний екран Pentad на кроці вибору віджетів.",
    de: "Der Pentad-Begrüßungsbildschirm bei der Widget-Auswahl.",
  },
  spotlight: {
    en: "The Pentad Spotlight launcher open in front of a terminal.",
    uk: "Пошук Spotlight у Pentad відкрито поверх термінала.",
    de: "Die Pentad-Spotlight-Suche ist vor einem Terminal geöffnet.",
  },
  overview: {
    en: "Pentad's workspace overview with an open terminal.",
    uk: "Огляд робочих просторів Pentad із відкритим терміналом.",
    de: "Die Arbeitsflächenübersicht von Pentad mit einem geöffneten Terminal.",
  },
} satisfies Record<string, Record<Lang, string>>;

// Keep these in sync with the screenshots in scripts/og.mts.
const sceneByFamily = { try: "welcome", install: "desktop", arch: "spotlight", cachyos: "spotlight", endeavouros: "overview" } as const;
const sceneByPath = new Map<string, keyof typeof alt>([
  ["/og.png", "desktop"],
  ...Object.entries(sceneByFamily).flatMap(([family, scene]) => LANGS.map((lang) => [`/og/${family}-${lang}.png`, scene] as const)),
]);

export function socialImageMetadata(path: string, lang: Lang) {
  const scene = sceneByPath.get(path);
  return scene ? { alt: alt[scene][lang], type: "image/png", width: "1200", height: "630" } : undefined;
}
