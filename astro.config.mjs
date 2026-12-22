// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://ucdavis-agtech-lab.github.io',
  base: '/IoT4Ag',
  trailingSlash: 'ignore',
  integrations: [mdx({ gfm: true }), sitemap()],
  server: { port: 4000 },
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
    },
  },
});
