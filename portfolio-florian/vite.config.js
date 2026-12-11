import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Le site est servi par GitHub Pages sous https://fpinheiro05.github.io/Portfolio/
// d'où le sous-chemin "base" : sans lui, les fichiers JS/CSS sont introuvables.
export default defineConfig({
  base: "/Portfolio/",
  plugins: [react(), tailwindcss()],
});
