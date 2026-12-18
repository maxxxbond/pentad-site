// Docs sidebar: groups and page order. Each slug is a file in src/content/docs ("" is index.md).
export const DOCS_NAV = [
  { label: "Start here", items: ["", "install", "first-steps"] },
  { label: "Using Pentad", items: ["features", "shortcuts", "games"] },
  {
    label: "Capture and search",
    items: ["capture", "screenshot-editor", "screen-recording", "spotlight", "clipboard-and-emoji", "stash", "instant-replay"],
  },
  {
    label: "Tool guides",
    items: [
      "tools", "pdf-tools", "image-converter", "video-and-audio", "archives", "checksum", "text-recognition", "qr-code",
      "translate", "instant-text-actions", "text-case", "encode-decode", "text-cleaner", "json-and-yaml", "color-converter",
      "timestamp-converter", "unit-converter",
    ],
  },
  {
    label: "Integrations",
    items: ["ai-assistant", "ring", "tailscale-vpn", "music-sources", "steam-games", "game-crashes", "other-compositors"],
  },
  { label: "Make it yours", items: ["configuration", "widgets", "languages"] },
  { label: "Reference", items: ["cli", "faq"] },
] as const;

export const DOCS_ORDER: string[] = DOCS_NAV.flatMap((g) => [...g.items]);
export const docsHref = (slug: string) => (slug ? `/docs/${slug}/` : "/docs/");
export const EDIT_BASE = "https://github.com/maxxxbond/pentad-site/edit/master/src/content/docs/";
