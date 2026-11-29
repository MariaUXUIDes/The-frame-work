// @ts-check
import { defineConfig } from 'astro/config';
import { buildHeroFocus } from './tools/hero-focus.mjs';

// https://astro.build/config
export default defineConfig({
  // GitHub Pages: https://MariaUXUIDes.github.io/The-frame-work
  // Canonical links, og:url/og:image, sitemap and robots.txt are built from `site`.
  site: 'https://MariaUXUIDes.github.io',
  // the repository name: every page and file is served under this path.
  // Root-relative links go through withBase() (src/utils/url.ts).
  base: '/The-frame-work',
  integrations: [
    {
      // The Hero focus images (blur + sharp crop) are built from the photo chosen in the admin
      // (content/hero.json) before every dev / build
      name: 'hero-focus',
      hooks: { 'astro:config:setup': () => buildHeroFocus() },
    },
  ],
});
