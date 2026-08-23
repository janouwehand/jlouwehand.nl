import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const articles = defineCollection({
  loader: glob({
    pattern: "*/index.md",
    base: "./src/content/articles",
  }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    publishedAt: z.coerce.date(),
  }),
});

const articleSteps = defineCollection({
  loader: glob({
    pattern: "*/[0-9][0-9]-*.md",
    base: "./src/content/articles",
  }),
  schema: z.object({
    title: z.string(),
  }),
});

export const collections = { articles, articleSteps };
