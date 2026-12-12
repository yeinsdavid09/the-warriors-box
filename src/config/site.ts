// Per-client choices made by the developer, not editable in the CMS.
// The production domain goes in `site` in astro.config.mjs.
export const siteConfig = {
  /** schema.org type for the JSON-LD, e.g. 'ExerciseGym', 'Restaurant', 'Dentist'. */
  schemaType: 'ExerciseGym',
  /** ISO 4217 currency for prices. */
  currency: 'COP',
  /** BCP 47 region used to format numbers and prices together with the page language. */
  region: 'CO',
  /** schema.org PostalAddress parts added to the CMS street address in the JSON-LD (local SEO). */
  address: { addressLocality: 'Cali', addressRegion: 'Valle del Cauca', addressCountry: 'CO' },
  /** Developer credit shown in every site's footer (D-018). Same for all clients. */
  credit: {
    handle: 'yeinsdavidllano',
    url: 'https://instagram.com/yeinsdavidllano',
  },
} as const;
