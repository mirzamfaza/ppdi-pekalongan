import { defineCollection, z } from "astro:content";
import { glob, file } from "astro/loaders";

const berita = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/berita" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
  }),
});

const pengurus = defineCollection({
  loader: file("src/content/pengurus/pengurus.json"),
  schema: z.object({
    nama: z.string(),
    jabatan: z.string(),
    desa: z.string().optional(),
    foto: z.string().optional(),
    kelompok: z.enum(["Pimpinan", "Pengurus"]),
    urutan: z.number(),
  }),
});

export const collections = { berita, pengurus };
