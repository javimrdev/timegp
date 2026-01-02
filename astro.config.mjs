import { defineConfig } from 'astro/config';

import react from '@astrojs/react';

import vercel from "@astrojs/vercel";

// Configuración mínima de Astro
export default defineConfig({
  output: 'server',
  integrations: [react()],

  i18n: {
    defaultLocale: "es",
    locales: ["es", "en"],
    routing: {
      prefixDefaultLocale: true
    }
  },

  adapter: vercel()
});