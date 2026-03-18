// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import netlify from '@astrojs/netlify';
import keystatic from '@keystatic/astro';

export default defineConfig({
  site: 'https://howtomakemoney.com',
  adapter: netlify(),
  integrations: [
    react(),
    tailwind(),
    sitemap(),
    keystatic(),
  ],
});
