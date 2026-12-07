//import { strapiLoader } from "@sensinum/astro-strapi-loader";
import { glob } from "astro/loaders";
import {z} from "astro/zod";
import { defineCollection } from "astro:content";
import { optional } from "astro:schema";

const story = defineCollection({
  loader: glob({pattern: "**/*.md", base: "./src/data/story"}),
  schema: z.object({
    volume: z.number(),
    slug: z.string(),
    title: z.string(),
    author: z.string(),
    spotifyEmbedURL: optional(z.string()),
    excerpt: optional(z.string()),
    quote: optional(z.string())
  })
})

export const collections = {
  story,
};
