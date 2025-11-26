import { defineConfig } from 'astro/config';

import react from '@astrojs/react';

// Configuración mínima de Astro
export default defineConfig({
  output: 'server',
  integrations: [react()]
});