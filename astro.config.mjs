import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://gobetween.au',
  output: 'static',
  trailingSlash: 'never',
  compressHTML: true,
  redirects: {
    '/snapshot': '/searchlight',
    '/just-show-up': '/searchlight',
    '/how-we-work': '/get-found',
  },
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/404') &&
        !page.includes('/snapshot') &&
        !page.includes('/just-show-up') &&
        !page.includes('/how-we-work'),
    }),
  ],
});
