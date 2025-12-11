// src/content/config.ts
import { z, defineCollection } from 'astro:content';

// 1. Define the Blog Collection Schema
const blogCollection = defineCollection({
  type: 'content', // Use 'content' for .md/.mdx files
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.date(),
    // ... add all other fields you need ...
    author: z.string(),
    tags: z.array(z.string()),
    category: z.string(), 
  }),
});

// 2. Define the Authors Collection Schema
const authorsCollection = defineCollection({
  type: 'data', // Use 'data' if authors are stored as .json/.yml, or 'content' if .md
  schema: z.object({
    name: z.string(),
    bio: z.string(),
    avatar: z.string(),
  }),
});

// 3. EXPORT the collections object (This resolves the "collections: Required" error)
export const collections = {
  'blog': blogCollection,
  'authors': authorsCollection,
};