import { defineCollection, defineContentConfig } from "@nuxt/content";
import { defineSitemapSchema } from "@nuxtjs/sitemap/content";
import * as z from "zod";

export default defineContentConfig({
  collections: {
    works: defineCollection({
      source: "works/**",
      type: "page",
      schema: z.object({
        tech: z.array(z.string()),
        period: z.string(),
        github: z.string().optional(),
        url: z.url().optional(),
        order: z.number().optional(),
        ogImage: z.string(),
        images: z.array(
          z.object({
            src: z.string(),
            alt: z.string(),
          })
        ).min(1),
        sitemap: defineSitemapSchema({ z }),
      }),
    }),
  },
});
