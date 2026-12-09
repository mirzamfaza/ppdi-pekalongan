// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

import sitemap from "@astrojs/sitemap";

import react from "@astrojs/react";
import markdoc from "@astrojs/markdoc";
import netlify from "@astrojs/netlify";
import keystatic from "@keystatic/astro";

const isDev = process.argv.includes("dev");

export default defineConfig({
  site: "https://ppdi-pekalongan.netlify.app",

  vite: {
    plugins: [tailwindcss()],
    server: {
      watch: {
        usePolling: true,
        interval: 300,
      },
    },
  },

  redirects: {
    "/tentang": "/tentang/sejarah",
  },

  integrations: [react(), markdoc(), ...(isDev ? [keystatic()] : [])],
  adapter: netlify({
    devFeatures: {
      images: true,
      environmentVariables: false,
      edgeFunctions: false,
    },
  }),
});
