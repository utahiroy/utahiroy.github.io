import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://utahiroy.github.io",
  // Astro 7 の既定 ("jsx") は改行をまたぐ要素間の空白を消し、インライン要素の間の空白が詰まる。Astro 6 と同じ無損失の圧縮に固定する
  compressHTML: true,
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
