// Plain-text summary of the business for AI assistants (https://llmstxt.org), built
// from the CMS so it never goes stale. It complements the HTML and JSON-LD.
import type { APIRoute } from 'astro';
import { getEntry } from 'astro:content';
import { siteConfig } from '@/config/site';
import { defaultLocale, homePath, localizePath } from '@/i18n/config';
import { useTranslations } from '@/i18n/ui';

export const GET: APIRoute = async ({ site }) => {
  const entry = await getEntry('settings', `${defaultLocale}/general`);
  const home = await getEntry('pages', `${defaultLocale}/home`);
  const about = await getEntry('about', `${defaultLocale}/nosotros`);
  if (!entry || !home || !about) throw new Error(`Missing content for locale "${defaultLocale}": settings general, pages home or nosotros`);

  const { data } = entry;
  const ui = useTranslations(defaultLocale);
  const absolute = (path: string) => (site ? new URL(path, site).href : path);

  const contact = [
    `- WhatsApp: ${data.whatsapp}`,
    data.email && `- Email: ${data.email}`,
    data.direccion && `- ${ui.address}: ${[data.direccion, data.direccion_referencia].filter(Boolean).join('. ')}`,
    data.mapa_url && `- Google Maps: ${data.mapa_url}`,
    ...(data.redes ?? []).map((red) => `- ${red.red}: ${red.url}`),
  ].filter(Boolean);
  const hours = (data.horarios ?? []).map((horario) => `- ${horario.dias}: ${horario.horas}`);
  const { planes, preguntas } = home.data;
  const price = new Intl.NumberFormat(`${defaultLocale}-${siteConfig.region}`, {
    style: 'currency',
    currency: siteConfig.currency,
    maximumFractionDigits: 0,
  });
  const plans = [
    `- ${planes.cortesia.titulo}. ${planes.cortesia.texto}`,
    ...planes.items.map((plan) => {
      const amount = [price.format(plan.precio), plan.unidad].filter(Boolean).join(' ');
      return `- ${plan.nombre}: ${amount}${plan.condicion ? `. ${plan.condicion}` : ''}`;
    }),
  ];
  const questions = (preguntas?.items ?? []).map((item) => `- ${item.pregunta} ${item.respuesta}`);
  const pages = [
    `- [${data.nombre}](${absolute(homePath(defaultLocale))})`,
    `- [${about.data.seo?.titulo ?? about.data.cabecera.titulo}](${absolute(localizePath('/nosotros/', defaultLocale))})`,
  ];

  const text = [
    `# ${data.nombre}`,
    `> ${data.descripcion}`,
    `## ${ui.contact}\n\n${contact.join('\n')}`,
    hours.length > 0 && `## ${ui.hours}\n\n${hours.join('\n')}`,
    `## ${ui.plansTitle}\n\n${plans.join('\n')}`,
    preguntas && `## ${preguntas.titulo}\n\n${questions.join('\n')}`,
    `## ${ui.pages}\n\n${pages.join('\n')}`,
  ]
    .filter(Boolean)
    .join('\n\n');

  return new Response(`${text}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
