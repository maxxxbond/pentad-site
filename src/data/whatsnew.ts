// The "What's new" block on the home page. The highlights are written by hand (src/i18n/ui.ts, keys new.*),
// so the version is pinned here too: bump both together after a release.
export const WHATS_NEW = {
  version: "0.3.2",
  notes: "https://github.com/maxxxbond/pentad/releases/tag/v0.3.2",
  items: [
    { n: 1, icon: "cards", href: undefined },
    { n: 2, icon: "microphone-stage", href: undefined },
    { n: 3, icon: "star", href: undefined },
    { n: 4, icon: "video-camera", href: undefined },
    { n: 5, icon: "tray", href: undefined },
    { n: 6, icon: "terminal-window", href: undefined },
  ],
} as const;
