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

/**
 * Video languages with their own video. The others play the English one. The self-hosted files in
 * public/media/guides are not in git, so a build from GitHub can only play YouTube videos: add "uk"/"de" here
 * together with their YOUTUBE ids below.
 */
export const VIDEO_LANGS: Lang[] = ["en"];
export const videoLang = (lang: Lang): Lang => (VIDEO_LANGS.includes(lang) ? lang : "en");

/**
 * Optional YouTube videos per guide and language, with their length. When one is set, the page shows a click-to-load YouTube
 * facade instead of the self-hosted file.
 */
export const YOUTUBE: Partial<Record<`${Distro}-${Lang}`, { id: string; minutes: string; seconds: number }>> = {
  "arch-en": { id: "2jT5EWfsgKo", minutes: "5:27", seconds: 327 },
  "cachyos-en": { id: "NEpkprJBHDc", minutes: "4:23", seconds: 263 },
  "endeavouros-en": { id: "wQq2hhNYdG4", minutes: "3:54", seconds: 234 },
};

/** Length of the video a guide page plays: the YouTube cut when there is one, else the self-hosted file. */
export function videoLength(distro: Distro, lang: Lang): { minutes: string; seconds: number } {
  return YOUTUBE[`${distro}-${videoLang(lang)}`] ?? GUIDE_META[distro];
}

const raw = import.meta.glob("./chapters/*.txt", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

export type Chapter = { at: number; stamp: string; label: string };

/** Chapters were cut for the self-hosted files, so a guide that plays a YouTube video has none. */
export function chapters(distro: Distro, lang: Lang): Chapter[] {
  if (YOUTUBE[`${distro}-${videoLang(lang)}`]) return [];
  const text = raw[`./chapters/${distro}-${videoLang(lang)}.txt`] ?? "";
  return text
    .split("\n")
    .map((line) => line.match(/^(\d+):(\d{2}) (.+)$/))
    .filter((m): m is RegExpMatchArray => !!m)
    .map((m) => ({ at: Number(m[1]) * 60 + Number(m[2]), stamp: `${m[1]}:${m[2]}`, label: m[3] }));
}
