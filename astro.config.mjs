// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://alldz-systems.site",
  integrations: [sitemap()],
  // Rutas viejas: los proyectos de clientes ya no se publican y el ERP vive bajo /productos.
  redirects: {
    "/proyectos": "/servicios",
    "/erp": "/productos/erp",
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
