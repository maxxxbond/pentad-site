import type { ImageMetadata } from "astro";
import type { Distro, Lang } from "../i18n/ui";
import archThumb from "../content/guides/arch/img/11-archinstall-menu.png";
import cachyThumb from "../content/guides/cachyos/img/17-partitions-options.png";
import eosThumb from "../content/guides/endeavouros/img/16-no-desktop.png";

export const GUIDE_META: Record<Distro, { thumb: ImageMetadata; minutes: string; seconds: number }> = {
  arch: { thumb: archThumb, minutes: "9:25", seconds: 566 },
  cachyos: { thumb: cachyThumb, minutes: "6:39", seconds: 399 },
  endeavouros: { thumb: eosThumb, minutes: "6:17", seconds: 377 },
};

/** Video languages that exist; others fall back to English until their render lands. */
export const VIDEO_LANGS: Lang[] = ["en", "uk", "de"];
export const videoLang = (lang: Lang): Lang => (VIDEO_LANGS.includes(lang) ? lang : "en");

/**
 * Optional YouTube ids per guide and language. When one is set, the page shows a click-to-load YouTube
 * facade instead of the self-hosted file.
 */
export const YOUTUBE: Partial<Record<`${Distro}-${Lang}`, string>> = {};

const raw = import.meta.glob("./chapters/*.txt", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

export type Chapter = { at: number; stamp: string; label: string };

export function chapters(distro: Distro, lang: Lang): Chapter[] {
  const text = raw[`./chapters/${distro}-${videoLang(lang)}.txt`] ?? "";
  return text
    .split("\n")
    .map((line) => line.match(/^(\d+):(\d{2}) (.+)$/))
    .filter((m): m is RegExpMatchArray => !!m)
    .map((m) => ({ at: Number(m[1]) * 60 + Number(m[2]), stamp: `${m[1]}:${m[2]}`, label: m[3] }));
}
