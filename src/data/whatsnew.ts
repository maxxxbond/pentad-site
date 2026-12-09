// The "What's new" block on the home page. The highlights are written by hand (src/i18n/ui.ts, keys new.*),
// so the version is pinned here too: bump both together after a release.
export const WHATS_NEW = {
  version: "0.3",
  notes: "https://github.com/maxxxbond/pentad/releases/tag/v0.3.0",
  items: [
    { n: 1, icon: "game-controller", href: undefined },
    { n: 2, icon: "joystick", href: undefined },
    { n: 3, icon: "film-strip", href: undefined },
    { n: 4, icon: "sliders-horizontal", href: undefined },
    { n: 5, icon: "waveform", href: undefined },
    { n: 6, icon: "usb", href: "/try/" },
  ],
} as const;
