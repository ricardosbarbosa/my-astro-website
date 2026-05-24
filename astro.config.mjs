// @ts-check
import { defineConfig } from 'astro/config';
import sitemap, { ChangeFreqEnum } from '@astrojs/sitemap';

import react from '@astrojs/react';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.ricardobarbosa.me',
  integrations: [
    react(),
    sitemap({
      namespaces: {
        news: false,
        video: false,
      },
      serialize(item) {
        item.changefreq = ChangeFreqEnum.MONTHLY;
        item.priority = item.url === 'https://www.ricardobarbosa.me/' ? 1 : 0.8;
        return item;
      },
    }),
  ],

  vite: {
    plugins: [/** @type {any} */ (tailwindcss())],
  },
});