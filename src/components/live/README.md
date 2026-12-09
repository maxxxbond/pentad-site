# Live USB page: template

The page for Pentad's live ISO, at `/try/` (English), `/uk/try/` and `/de/try/`. Structure, facts and copy in three languages are in place, and a plain version is live; the design is open. Make it look the way you want.

## Run it

```sh
pnpm install
pnpm dev            # http://localhost:4321/try/
```

## Where things are

| File | What it holds |
| --- | --- |
| `src/components/live/LivePage.astro` | The page: section order, `<head>` data, a few default styles |
| `src/components/live/sections/*.astro` | One file per section: Hero, Requirements, Steps, Inside, Notes, Next |
| `src/components/live/Command.astro` | A shell command block (plain `<pre><code>`) |
| `src/data/live.ts` | Facts: release version, ISO and checksum links, size, image writers, commands, `LIVE_PUBLIC` |
| `src/i18n/live.ts` | All the page's text in en, uk, de |
| `src/pages/try/index.astro`, `src/pages/[lang]/try/index.astro` | Routes (no need to touch) |

The version, ISO link, size and SHA-256 are read from the newest GitHub release of `maxxxbond/pentad` at build time, so the page updates itself on each release. If GitHub can't be reached, `PINNED` in `live.ts` is used.

## Freedom and limits

You can change: layout, order of sections, styles, animation, illustrations, adding sections, rewording the copy.

Please keep:

- **The facts.** Everything the page states comes from [`packaging/live/README.md`](https://github.com/maxxxbond/pentad/blob/main/packaging/live/README.md) in the pentad repo. If you add a claim (RAM needed, supported hardware), check it there or ask first.
- **The download block:** the ISO link, version, size and checksum link stay visible together.
- **The honest notes:** no installer yet, NVIDIA on open drivers, nothing on disk changes.
- **All three languages.** Every key exists in `en`, `uk` and `de` (TypeScript complains otherwise). Missing a translation? Copy the English and say so in the PR.
- **The site's own design system** where it fits: tokens in `src/styles/global.css` (`--bg`, `--accent`, `--radius`...), `.wrap`, `.kicker`, `.h-display`, `.h-section`, `.lead`, `.btn`. Light and dark themes both have to work (it follows the system).
- **Speed.** Static HTML, no UI framework. Images through `astro:assets` (`<Picture>`), videos behind the existing rich/lite tier (see the root README). Icons: `<Icon name="..." />` with [Phosphor](https://phosphoricons.com) names.
- **Spacing follows meaning.** A heading and its line under it sit close; the gap to the next group is clearly bigger.
- **No progress bars or reading-progress strips.**

Screenshots of the real shell are in `src/assets/shots/`. A shot of the live session's welcome tour would fit the hero or step 4 (look for `SLOT` comments).

## State

The page is public: it is in the sitemap and linked from the nav, the home hero, the install page, the FAQ and the footer. Your redesign replaces it in place, so the URLs stay. `LIVE_PUBLIC = false` in `src/data/live.ts` hides it from search again if ever needed.

Before a PR: `pnpm build`, then look at `/try/`, `/uk/try/`, `/de/try/` in light and dark, on a phone and a desktop.
