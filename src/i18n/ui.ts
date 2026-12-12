// Fixed interface text that the client does not edit (accessibility labels, headings
// of shared components). Content the client edits lives in src/content/.
import type { Locale } from './config';

const es = {
  skipToContent: 'Saltar al contenido',
  mainNav: 'Navegación principal',
  openMenu: 'Abrir menú',
  closeMenu: 'Cerrar menú',
  language: 'Idioma',
  contact: 'Contacto',
  address: 'Dirección',
  pages: 'Páginas',
  scrollHint: 'Ver más',
  hours: 'Horarios',
  followUs: 'Síguenos',
  whatsappLabel: 'Escríbenos por WhatsApp',
  opensInNewTab: '(se abre en una pestaña nueva)',
  rights: 'Todos los derechos reservados.',
  developedBy: 'Desarrollado por',
  plansTitle: 'Planes',
  featured: 'Recomendado',
  notFoundTitle: 'Página no encontrada',
  notFoundBody: 'La página que buscas no existe o cambió de dirección.',
  backHome: 'Volver al inicio',
  bibNumber: 'Dorsal número',
  lane: 'Carril',
  team: 'Team',
  advancedOnly: 'Solo avanzados',
  bookClass: 'Agendar por WhatsApp',
  // Prefilled WhatsApp message; {marca}, {dia} and {hora} are replaced per class.
  bookMessage: 'Hola, quiero agendar una clase en {marca}. Horario: {dia}, {hora}',
  previousCoaches: 'Ver coaches anteriores',
  nextCoaches: 'Ver más coaches',
  tagline: 'Go to the next level',
  closedLabel: 'Cerrado',
  plansFeatured: 'Planes principales',
  plansOther: 'Otros planes',
};

type Dictionary = Record<keyof typeof es, string>;

const en: Dictionary = {
  skipToContent: 'Skip to content',
  mainNav: 'Main navigation',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  language: 'Language',
  contact: 'Contact',
  address: 'Address',
  pages: 'Pages',
  scrollHint: 'See more',
  hours: 'Opening hours',
  followUs: 'Follow us',
  whatsappLabel: 'Message us on WhatsApp',
  opensInNewTab: '(opens in a new tab)',
  rights: 'All rights reserved.',
  developedBy: 'Developed by',
  plansTitle: 'Plans',
  featured: 'Recommended',
  notFoundTitle: 'Page not found',
  notFoundBody: 'The page you are looking for does not exist or has moved.',
  backHome: 'Back to home',
  bibNumber: 'Bib number',
  lane: 'Lane',
  team: 'Team',
  advancedOnly: 'Advanced only',
  bookClass: 'Book on WhatsApp',
  bookMessage: 'Hi, I want to book a class at {marca}. Time: {dia}, {hora}',
  previousCoaches: 'See previous coaches',
  nextCoaches: 'See more coaches',
  tagline: 'Go to the next level',
  closedLabel: 'Closed',
  plansFeatured: 'Main plans',
  plansOther: 'Other plans',
};

// `en` stays available so English can come back by re-adding the locale (D-015).
const dictionaries: Record<Locale, Dictionary> & Partial<Record<string, Dictionary>> = { es, en };

export function useTranslations(locale: Locale): Dictionary {
  return dictionaries[locale];
}
