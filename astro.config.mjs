// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

import { locales, defaultLocale } from './src/i18n/config.ts';

// https://astro.build/config
export default defineConfig({
  // Set per client to the production domain, e.g. 'https://marcaejemplo.com'.
  // Required for canonical URLs, hreflang links, og:image and the sitemap.
  site: 'https://the-warriors-box.yeinsdavid09.workers.dev',
  output: 'static',

  // Self-hosted at build time. Display: condensed bib numerals; body: Archivo (DESIGN.md).
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Big Shoulders',
      cssVariable: '--font-display',
      weights: ['600 900'],
      subsets: ['latin'],
      fallbacks: ['Arial Narrow', 'sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Archivo',
      cssVariable: '--font-body',
      weights: ['400 700'],
      subsets: ['latin'],
      fallbacks: ['sans-serif'],
    },
  ],
  integrations: [
    react(),
    {
      name: 'warn-missing-site',
      hooks: {
        'astro:config:done': ({ config, logger }) => {
          if (!config.site) logger.warn('`site` is not set: no canonical, hreflang, og:image or sitemap. Set it before delivery.');
        },
      },
    },
    sitemap({
      i18n: {
        defaultLocale,
        locales: Object.fromEntries(locales.map((locale) => [locale, locale])),
      },
    }),
  ],

  i18n: {
    locales: [...locales],
    defaultLocale,
    routing: { prefixDefaultLocale: false },
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
