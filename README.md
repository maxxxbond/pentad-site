# pentad-site

The website for [Pentad](https://github.com/maxxxbond/pentad): pentad.mbxnd.com.

Astro 7 + Tailwind 4, fully static, deployed to Cloudflare Workers static assets. English at `/`, Ukrainian at `/uk/`, German at `/de/`.

## Develop

```
pnpm install
pnpm dev          # http://localhost:4321
pnpm build && pnpm preview
```

## Deploy

Automatic (recommended, set up once in Cloudflare): every push to `master` deploys, every other branch and pull request gets a preview URL.

1. Cloudflare dashboard → Workers & Pages → `pentad-site` → Settings → Builds → Connect.
2. Pick GitHub, then `maxxxbond/pentad-site`, production branch `master`.
3. Build command `pnpm build`, deploy command `npx wrangler deploy`, keep preview builds for non-production branches on.
4. Node: `.node-version` pins 22.23.5 (Astro 7 needs 22.23.4+). Leave `NODE_VERSION` unset, or set it to the same version.

By hand, from any machine with access:

```
pnpm wrangler login   # once
pnpm run deploy       # builds and uploads; the first deploy also attaches pentad.mbxnd.com
```

## How it stays fast

- No framework runtime: every page is static HTML with a few lines of inline script.
- Geist is self-hosted, images go out as AVIF/WebP sized to the screen, CSS is inlined.
- A tiny script in `<head>` picks a tier before first paint. **lite** (data saver, 2G/3G, < 2 Mbit/s, < 4 GB memory or reduced motion) gets stills only. **rich** additionally loads the hero tour video and the footer's slow drift, after `load`, when the browser is idle. Mark extras with `.rich-only` / `.lite-only`, or `<video data-rich>` with `<source data-src>`.
- Guide videos never load until someone presses play.

## Content

- Strings: `src/i18n/ui.ts` (en, uk, de).
- Social preview cards: `public/og/<page>-<lang>.png`, rendered by `CHROME=/usr/bin/google-chrome node scripts/og.mts` (Playwright). Re-run after changing a guide title or the install/try headline. The home page uses `public/og.png`.
- Live USB page (`/try/`): template and contributor notes in `src/components/live/README.md`.
- Docs (English, `/docs/`): `src/content/docs/<slug>.md`, sidebar order in `src/data/docs.ts`, images in `src/assets/docs/`. `/uk/docs/` and `/de/docs/` show the English text with the canonical on `/docs/`. Moved from mbxnd.com/pentad/docs (301 there).
- Install guides: `src/content/guides/<distro>/<lang>.md`, images in `img/` next to them.
- Chapters: `src/data/chapters/<distro>-<lang>.txt` (from the video studio, `scripts/chapters.mts`).
- Guide videos: `public/media/guides/<distro>-<lang>.{webm,mp4,webp}` (AV1 1080p, H.264 720p fallback, poster). Set YouTube ids in `src/data/guides.ts` to switch a guide to a YouTube embed.
- Moving to Pentad's own domain later: change `site` in `astro.config.mjs` and the route in `wrangler.jsonc`, then redirect `pentad.mbxnd.com/*` to the same paths.
