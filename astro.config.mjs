import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "tailwindcss";

export default defineConfig({
  site: "https://m-lm.github.io/",
  base: "/",
  integrations: [mdx(), sitemap()],
  vite: {
    css: {
      postcss: {
        plugins: [tailwindcss()],
      },
    },
  },
});