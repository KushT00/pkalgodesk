import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://pkalgodesk.com',
  output: 'static',
  trailingSlash: 'never',
  integrations: [
    react(),
    mdx(),
    sitemap({
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date('2026-12-31'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    server: {
      fs: {
        strict: true,
      },
      watch: {
        ignored: ['**/PK AlgoDesk Options Terminal/**', '**/legacy-static/**'],
      },
    },
    build: {
      chunkSizeWarningLimit: 900,
    },
  },
  markdown: {
    shikiConfig: {
      theme: 'github-dark-default',
      wrap: true,
    },
  },
});
