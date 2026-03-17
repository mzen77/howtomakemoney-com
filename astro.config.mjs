// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://howtomakemoney.com',
  integrations: [
    react(),
    tailwind(),
    sitemap(),
  ],
});
