// Facts for the live USB page (/try/). Copy lives in src/i18n/live.ts; this file holds only what is true for every language.
// Source of truth: packaging/live/README.md in maxxxbond/pentad and the assets of its GitHub releases.

/**
 * While false the page carries noindex (for a redesign in progress you would rather keep out of search).
 * It is linked from the nav, the home hero, the install page and the footer.
 */
export const LIVE_PUBLIC = true;

const REPO_API = "https://api.github.com/repos/maxxxbond/pentad/releases?per_page=10";

export type LiveRelease = {
  version: string;
  /** Direct download of the .iso from the GitHub release. */
  iso: string;
  /** The .sha256 file next to it. */
  sha256Url: string;
  /** The hash itself, when it could be read at build time. */
  sha256?: string;
  bytes: number;
  /** Release page with the notes. */
  notes: string;
  date: string;
};

/** Used when the build cannot reach GitHub. Update it on a release if builds run offline. */
const PINNED: Readonly<LiveRelease> = {
  version: "0.3.1",
  iso: "https://github.com/maxxxbond/pentad/releases/download/v0.3.1/pentad-live-0.3.1.iso",
  sha256Url: "https://github.com/maxxxbond/pentad/releases/download/v0.3.1/pentad-live-0.3.1.iso.sha256",
  bytes: 2_087_747_584,
  notes: "https://github.com/maxxxbond/pentad/releases/tag/v0.3.1",
  date: "2026-12-10",
};

type GhAsset = { name: string; size: number; browser_download_url: string };
type GhRelease = { tag_name: string; html_url: string; published_at: string; assets: GhAsset[] };

/**
 * The newest release that carries a live ISO, or PINNED when GitHub's API is slow, rate-limited or unreachable.
 * The pentad repo's Live ISO workflow calls this site's Workers Builds deploy hook after attaching an ISO,
 * so the page moves to a new release by itself.
 */
async function latest(): Promise<LiveRelease> {
  try {
    const res = await fetch(REPO_API, { headers: { accept: "application/vnd.github+json" }, signal: AbortSignal.timeout(5000) });
    if (!res.ok) return { ...PINNED };
    // The newest release that already has its ISO: the ISO is attached about half an hour after the release
    // itself, so for a while the newest release may have none yet.
    const list = (await res.json()) as (GhRelease & { draft: boolean; prerelease: boolean })[];
    const isoOf = (r: GhRelease) => r.assets.find((a) => /^pentad-live-.+\.iso$/.test(a.name));
    const rel = list.find((r) => !r.draft && !r.prerelease && isoOf(r) && r.assets.some((a) => a.name === `${isoOf(r)!.name}.sha256`));
    if (!rel) return { ...PINNED };
    const iso = isoOf(rel)!;
    const sum = rel.assets.find((a) => a.name === `${iso.name}.sha256`)!;
    return {
      version: rel.tag_name.replace(/^v/, ""),
      iso: iso.browser_download_url,
      sha256Url: sum.browser_download_url,
      bytes: iso.size,
      notes: rel.html_url,
      date: rel.published_at.slice(0, 10),
    };
  } catch {
    return { ...PINNED };
  }
}

/** Read once per build. The hash is optional: without it the page links the .sha256 file only. */
async function load(): Promise<LiveRelease> {
  const rel = await latest();
  try {
    const res = await fetch(rel.sha256Url, { signal: AbortSignal.timeout(5000) });
    const hash = res.ok ? (await res.text()).trim().split(/\s+/)[0] : "";
    if (/^[0-9a-f]{64}$/.test(hash)) rel.sha256 = hash;
  } catch {}
  return rel;
}

export const LIVE: LiveRelease = await load();

/** "2.1 GB" style size for the download button, with the language's number format and unit. */
const GB_UNIT: Record<string, string> = { en: "GB", uk: "ГБ", de: "GB" };
export const gb = (bytes: number, lang = "en") =>
  `${new Intl.NumberFormat(lang, { maximumFractionDigits: 1, minimumFractionDigits: 1 }).format(bytes / 1e9)} ${GB_UNIT[lang] ?? "GB"}`;

/** The ISO's file name, for commands such as dd and sha256sum. */
export const isoName = (r: LiveRelease = LIVE) => r.iso.split("/").pop()!;

/** Image writers people can use. Order is the order on the page. */
export const WRITERS = [
  { id: "ventoy", name: "Ventoy", url: "https://www.ventoy.net/", os: ["windows", "linux"] },
  { id: "etcher", name: "balenaEtcher", url: "https://etcher.balena.io/", os: ["windows", "macos", "linux"] },
  { id: "impression", name: "Impression", url: "https://flathub.org/apps/io.gitlab.adhami3310.Impression", os: ["linux"] },
  { id: "dd", name: "dd", url: undefined, os: ["linux", "macos"] },
] as const;

/** Shell commands shown on the page. */
export const COMMANDS = {
  verify: () => `sha256sum -c ${isoName()}.sha256`,
  dd: () => `sudo dd if=${isoName()} of=/dev/sdX bs=4M status=progress oflag=sync`,
  /** Starts the session again on tty1 when Hyprland could not start. */
  restart: "pentad-live-session",
  log: "/tmp/pentad-live-session.log",
};

/** Links the page points to. */
export const LINKS = {
  build: "https://github.com/maxxxbond/pentad/tree/main/packaging/live",
  packages: "https://github.com/maxxxbond/pentad/blob/main/packaging/live/packages.x86_64",
  issues: "https://github.com/maxxxbond/pentad/issues",
};
