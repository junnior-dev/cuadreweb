// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";

// https://astro.build/config
export default defineConfig({
  // Preserva los espacios entre texto y etiquetas inline (<strong>, <a>…).
  // Con compressHTML activo, Astro recortaba "automática y\n<strong>" dejando
  // "y<strong>" sin espacio (visible en Hero y otros textos).
  compressHTML: false,
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [icon()],
});
