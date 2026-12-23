import { defineConfig } from 'astro/config';

// Aperçu séparé GitHub Pages. Le site actuel reste dans
// championmarieemilie/portfolio-ennaamex et n'est pas touché.
export default defineConfig({
  site: process.env.ASTRO_SITE || 'https://championmarieemilie.github.io',
  base: process.env.ASTRO_BASE || '/portfolio-ennaamex-astro-preview',
  output: 'static',
  trailingSlash: 'ignore',
  image: {
    responsiveStyles: true,
  },
});
