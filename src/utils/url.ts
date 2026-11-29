/*
 * The site lives under a sub-path on GitHub Pages (`base` in astro.config.mjs: /The-frame-work).
 * withBase('/privacy') → '/The-frame-work/privacy'. Use it for every root-relative link or file
 * from public/. Anchors (#…), tel:, mailto: and full URLs stay as they are.
 * Images imported through astro:assets get the base on their own.
 */
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const withBase = (path: string) => (path.startsWith('/') ? base + path : path);
