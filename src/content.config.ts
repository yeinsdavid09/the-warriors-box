// Must mirror public/admin/config.yml. Change both in the same commit.
// Objects are strict so a field added in the CMS but missing here fails the build
// instead of being silently dropped.
// Content is one file per locale: src/content/<collection>/<locale>/<file>.yaml,
// so entry ids look like "es/general" or "en/home".
import { defineCollection, type SchemaContext } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const socialNetworks = ['instagram', 'facebook', 'tiktok', 'youtube', 'x', 'linkedin'] as const;

const settings = defineCollection({
  loader: glob({ pattern: '*/general.yaml', base: './src/content/settings' }),
  schema: ({ image }) =>
    z.strictObject({
      nombre: z.string().min(1),
      descripcion: z.string().min(1).max(160),
      logo: image().optional(),
      whatsapp: z.string().regex(/^\+\d{8,15}$/),
      whatsapp_mensaje: z.string().optional(),
      email: z.email().optional(),
      direccion: z.string().optional(),
      direccion_referencia: z.string().max(80).optional(),
      mapa_url: z.url({ protocol: /^https$/ }).optional(),
      horarios: z
        .array(
          z.strictObject({
            dias: z.string(),
            horas: z.string(),
          }),
        )
        .optional(),
      redes: z
        .array(
          z.strictObject({
            red: z.enum(socialNetworks),
            url: z.url(),
          }),
        )
        .optional(),
      seo_imagen: image().optional(),
    }),
});

const navigation = defineCollection({
  loader: glob({ pattern: '*/navegacion.yaml', base: './src/content/settings' }),
  schema: z.strictObject({
    enlaces: z.array(
      z.strictObject({
        texto: z.string().min(1),
        // A section anchor (#planes), a site path (/servicios) or a full URL.
        destino: z.string().regex(/^(#|\/|https?:\/\/)/),
      }),
    ),
    boton: z.string().max(30).optional(),
  }),
});

// The home page is a sales funnel: each block moves a beginner one step closer to
// asking for the free trial class on WhatsApp (PRODUCT.md, D-016).
const photo = (image: SchemaContext['image']) =>
  z.strictObject({
    foto: image(),
    foto_alt: z.string().min(1),
  });

const pages = defineCollection({
  loader: glob({ pattern: '*/home.yaml', base: './src/content/pages' }),
  schema: ({ image }) =>
    z.strictObject({
      seo: z
        .strictObject({
          titulo: z.string().max(60).optional(),
          descripcion: z.string().max(160).optional(),
          imagen: image().optional(),
        })
        .optional(),
      hero: z.strictObject({
        titulo: z.string().max(60),
        subtitulo: z.string().max(200).optional(),
        cta: z.string().min(1).max(30),
        fondo: image(),
        fondo_alt: z.string().min(1),
        dorsal_etiqueta: z.string().min(1).max(16),
        dorsal_numero: z.string().min(1).max(6),
        dorsal_nota: z.string().max(60).optional(),
      }),
      recluta: z.strictObject({
        titulo: z.string().max(70),
        texto: z.string().max(300).optional(),
        cambios: z
          .array(
            z.strictObject({
              antes: z.string().min(1).max(80),
              despues: z.string().min(1).max(200),
            }),
          )
          .min(1),
      }),
      modalidades: z.strictObject({
        titulo: z.string().max(70),
        texto: z.string().max(300).optional(),
        items: z
          .array(
            z.strictObject({
              nombre: z.string().min(1).max(30),
              resumen: z.string().min(1).max(220),
              pasos: z.array(z.string().min(1).max(120)).min(1).max(5),
              para_quien: z.string().max(160).optional(),
              ...photo(image).shape,
            }),
          )
          .min(1),
      }),
      legion: z.strictObject({
        titulo: z.string().max(70),
        texto: z.string().max(400).optional(),
        fotos: z.array(photo(image)).min(1).max(8),
        datos: z
          .array(
            z.strictObject({
              valor: z.string().min(1).max(12),
              texto: z.string().min(1).max(60),
            }),
          )
          .max(4)
          .optional(),
        enlace: z.string().max(40).optional(),
      }),
      // Only the section's text: the coaches come from nosotros.yaml (D-021).
      coaches: z.strictObject({
        titulo: z.string().min(1).max(70),
        texto: z.string().max(200).optional(),
        enlace: z.string().min(1).max(40),
      }),
      horarios: z.strictObject({
        titulo: z.string().max(70),
        texto: z.string().max(200).optional(),
        bloques: z
          .array(
            z.strictObject({
              dias: z.string().min(1).max(30),
              clases: z
                .array(
                  z.strictObject({
                    hora: z.string().min(1).max(30),
                    nota: z.string().max(40).optional(),
                    avanzados: z.boolean().default(false),
                  }),
                )
                .min(1),
              nota: z.string().max(140).optional(),
            }),
          )
          .min(1),
        cerrado: z.string().max(60).optional(),
      }),
      planes: z.strictObject({
        titulo: z.string().max(70),
        texto: z.string().max(200).optional(),
        cortesia: z.strictObject({
          titulo: z.string().min(1).max(40),
          texto: z.string().min(1).max(160),
        }),
        items: z
          .array(
            z.strictObject({
              nombre: z.string().min(1).max(30),
              precio: z.number().int().min(0),
              unidad: z.string().max(20).optional(),
              condicion: z.string().max(60).optional(),
              destacado: z.boolean().default(false),
            }),
          )
          .min(1),
      }),
      preguntas: z
        .strictObject({
          titulo: z.string().max(70),
          items: z
            .array(
              z.strictObject({
                pregunta: z.string().min(1).max(100),
                respuesta: z.string().min(1).max(400),
              }),
            )
            .min(1),
        })
        .optional(),
      cierre: z.strictObject({
        titulo: z.string().max(70),
        texto: z.string().max(200).optional(),
        cta: z.string().min(1).max(30),
      }),
    }),
});

// About page: trust for visitors who check who is behind the box before writing (D-016).
const about = defineCollection({
  loader: glob({ pattern: '*/nosotros.yaml', base: './src/content/pages' }),
  schema: ({ image }) =>
    z.strictObject({
      seo: z
        .strictObject({
          titulo: z.string().max(60).optional(),
          descripcion: z.string().max(160).optional(),
          imagen: image().optional(),
        })
        .optional(),
      cabecera: z.strictObject({
        titulo: z.string().min(1).max(60),
        texto: z.string().max(300).optional(),
        ...photo(image).shape,
      }),
      valores: z.strictObject({
        titulo: z.string().min(1).max(70),
        texto: z.string().max(300).optional(),
        items: z
          .array(
            z.strictObject({
              nombre: z.string().min(1).max(30),
              texto: z.string().min(1).max(240),
            }),
          )
          .min(1)
          .max(6),
      }),
      equipo: z.strictObject({
        titulo: z.string().min(1).max(70),
        texto: z.string().max(300).optional(),
        coaches: z
          .array(
            z
              .strictObject({
                nombre: z.string().min(1).max(40),
                rol: z.string().min(1).max(60),
                bio: z.string().max(300).optional(),
                foto: image().optional(),
                foto_alt: z.string().max(160).optional(),
              })
              .refine((coach) => !coach.foto || coach.foto_alt, {
                message: 'Describe la foto del coach (foto_alt).',
                path: ['foto_alt'],
              }),
          )
          .min(1),
      }),
      competencia: z
        .strictObject({
          titulo: z.string().min(1).max(70),
          texto: z.string().max(300).optional(),
          fotos: z.array(photo(image)).min(1).max(6),
        })
        .optional(),
      cierre: z.strictObject({
        titulo: z.string().min(1).max(70),
        texto: z.string().max(200).optional(),
        cta: z.string().min(1).max(30),
      }),
    }),
});

export const collections = { settings, navigation, pages, about };
