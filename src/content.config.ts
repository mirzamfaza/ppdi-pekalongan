import { defineCollection, z } from "astro:content";
import { glob, file } from "astro/loaders";

const berita = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdoc}", base: "./src/content/berita" }),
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
    asal: z.string().optional(),
    keterangan: z.string().optional(),
    foto: z.string().optional(),
    kelompok: z.enum([
      "Pengurus Harian",
      "Koordinator Bidang",
      "Anggota Bidang",
    ]),
    bidang: z.string().optional(),
    urutan: z.number(),
  }),
});

export const collections = { berita, pengurus };
