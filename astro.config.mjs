// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://tantricmassage.pro',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  // keep the original punctuation from the WordPress posts (no automatic curly quotes / dashes)
  markdown: { smartypants: false },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
});
