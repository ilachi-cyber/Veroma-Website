// Astro config. A fully static site: every page is plain HTML in dist/.
// Works on Netlify (netlify.toml, public/_redirects) and on Vercel (vercel.json).
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL ?? 'https://veromamedia.com',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap()],
  image: { domains: ['cdn.sanity.io'] },
});
