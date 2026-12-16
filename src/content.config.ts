import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// src/content/guides/<distro>/<lang>.md, images next to them in img/.
const guides = defineCollection({
  loader: glob({ pattern: "*/*.md", base: "./src/content/guides" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
  }),
});

// Pentad docs, English only: src/content/docs/<slug>.md -> /docs/<slug>/ (index.md is /docs/).
// Sidebar order: src/data/docs.ts. Moved from mbxnd.com/pentad/docs, which redirects here.
const docs = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/docs" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    // Short name for the sidebar and prev/next links when the title is a long search phrase.
    nav: z.string().optional(),
  }),
});

export const collections = { guides, docs };
