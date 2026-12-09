// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://pentad.mbxnd.com",
  trailingSlash: "always",
  build: { inlineStylesheets: "always" },
  // English at the root, Ukrainian and German under their prefix. The paths stay the same when the
  // site moves to its own domain, so one host-level redirect keeps every link working.
  i18n: {
    locales: ["en", "uk", "de"],
    defaultLocale: "en",
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      // The live USB page (/try/) is a draft until LIVE_PUBLIC in src/data/live.ts is true; drop this filter then.
      filter: (page) => !/\/try\/$/.test(page),
      i18n: { defaultLocale: "en", locales: { en: "en", uk: "uk", de: "de" } },
    }),
  ],
  // Smartypants would turn "--install" in headings into an en dash; the texts already use real quotes.
  markdown: { smartypants: false },
  image: { responsiveStyles: true },
  prefetch: { prefetchAll: false, defaultStrategy: "hover" },
  vite: { plugins: [tailwindcss()] },
});
