import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://auditel.com.pe",
  output: "static",
  build: { assets: "assets" },
  vite: { plugins: [tailwindcss()] },
});
