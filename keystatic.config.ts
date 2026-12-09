import { config, fields, collection } from "@keystatic/core";

export default config({
  storage: import.meta.env.PROD ? { kind: "cloud" } : { kind: "local" },
  cloud: {
    project: "ppdi-pekalongan/berita-ppdi",
  },
  ui: { brand: { name: "PPDI Kabupaten Pekalongan" } },
  collections: {
    berita: collection({
      label: "Berita",
      slugField: "title",
      path: "src/content/berita/*",
      format: { contentField: "content" },
      schema: {
        title: fields.slug({ name: { label: "Judul" } }),
        description: fields.text({
          label: "Deskripsi singkat",
          description:
            "Satu atau dua kalimat, tampil di kartu berita dan pratinjau WhatsApp.",
          multiline: true,
          validation: { isRequired: true, length: { max: 200 } },
        }),
        date: fields.date({
          label: "Tanggal",
          validation: { isRequired: true },
          defaultValue: { kind: "today" },
        }),
        content: fields.document({
          label: "Isi berita",
          formatting: true,
          dividers: true,
          links: true,
          images: {
            directory: "src/assets/berita",
            publicPath: "../../assets/berita/",
          },
        }),
      },
    }),
  },
});
