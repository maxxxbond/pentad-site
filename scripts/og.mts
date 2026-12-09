// Renders the social preview cards (1200x630) in public/og/ for pages that have no hand-made one.
// Run after changing a title: `node scripts/og.mts` (needs Chrome or Chromium; set CHROME to its path if it is not found)
// The home page keeps public/og.png.
import { readFileSync, mkdirSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
import { chromium } from "playwright-core";
const { LANGS, useT, DISTROS } = await import("../src/i18n/ui.ts");
const { useLiveT } = await import("../src/i18n/live.ts");

const b64 = (p: string) => readFileSync(resolve(root, p)).toString("base64");
const font = (p: string) => `url(data:font/woff2;base64,${b64(p)}) format("woff2")`;
const mark = readFileSync(resolve(root, "src/assets/brand/mark.svg"), "utf8");
const shot = (p: string) => `data:image/png;base64,${b64(p)}`;

const SHOTS: Record<string, string> = {
  try: "src/assets/shots/welcome.png",
  install: "src/assets/shots/control-center.png",
  arch: "src/content/guides/arch/img/43-spotlight.png",
  cachyos: "src/content/guides/cachyos/img/51-spotlight.png",
  endeavouros: "src/content/guides/endeavouros/img/52-overview.png",
};

const frontmatterTitle = (distro: string, lang: string) => {
  const p = resolve(root, `src/content/guides/${distro}/${lang}.md`);
  const md = readFileSync(existsSync(p) ? p : resolve(root, `src/content/guides/${distro}/en.md`), "utf8");
  return md.match(/^title:\s*"?(.+?)"?\s*$/m)![1];
};

type Card = { file: string; kicker: string; title: string; img: string };
const cards: Card[] = [];
for (const lang of LANGS) {
  const t = useT(lang);
  const lt = useLiveT(lang);
  cards.push({ file: `try-${lang}`, kicker: lt("hero.kicker"), title: lt("hero.title"), img: SHOTS.try });
  cards.push({ file: `install-${lang}`, kicker: t("install.kicker"), title: t("install.title"), img: SHOTS.install });
  for (const d of DISTROS) cards.push({ file: `${d}-${lang}`, kicker: t(`d.${d}.name` as any), title: frontmatterTitle(d, lang).split(/[:—]/)[0].trim(), img: SHOTS[d] });
}

const fontCss = `@font-face{font-family:Geist;font-weight:100 900;src:${font("node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2")}}
@font-face{font-family:Geist;font-weight:100 900;src:${font("node_modules/@fontsource-variable/geist/files/geist-cyrillic-wght-normal.woff2")};unicode-range:U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}`;

const html = (c: Card) => `<!doctype html><html><head><style>${fontCss}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#0a0d0b;color:#f2f4f1;font-family:Geist,sans-serif;position:relative;overflow:hidden}
.glow{position:absolute;right:-120px;top:40px;width:760px;height:560px;background:radial-gradient(closest-side,rgba(88,201,139,.22),transparent);filter:blur(30px)}
.l{position:absolute;left:72px;top:88px;width:520px}
.brand{display:flex;align-items:center;gap:18px;font-size:44px;font-weight:620;letter-spacing:-.03em}
.brand svg{width:72px;height:72px}
.k{margin-top:56px;font-size:20px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#58c98b}
.t{margin-top:16px;font-weight:660;letter-spacing:-.035em;line-height:1.05}
.u{position:absolute;left:72px;bottom:66px;font-size:22px;color:#86928b}
.s{position:absolute;left:640px;top:120px;width:720px;height:480px;border-radius:18px;border:1px solid rgba(255,255,255,.12);background:#0f1411 center/cover no-repeat;box-shadow:0 30px 80px -20px rgba(0,0,0,.7)}
</style></head><body><div class="glow"></div>
<div class="l"><div class="brand">${mark}Pentad</div><p class="k">${c.kicker}</p>
<p class="t" style="font-size:${c.title.length > 48 ? 44 : c.title.length > 32 ? 52 : 60}px">${c.title}</p></div>
<p class="u">pentad.mbxnd.com</p><div class="s" style="background-image:url(${shot(c.img)});background-position:left top"></div></body></html>`;

mkdirSync(resolve(root, "public/og"), { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME ?? undefined, channel: process.env.CHROME ? undefined : "chrome", args: ["--no-sandbox"] });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const c of cards) {
  await page.setContent(html(c), { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: resolve(root, `public/og/${c.file}.png`) });
  console.log("og/" + c.file + ".png");
}
await browser.close();
