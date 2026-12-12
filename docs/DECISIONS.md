# Decisiones

Registro de decisiones técnicas. La más reciente va al final.

## D-001 · Astro 7 en lugar de Astro 6 (2026-12-09)
- **Contexto:** el PRD pide Astro 6, pero `create-astro` instala hoy Astro 7.4 como versión estable.
- **Decisión:** usar Astro 7. Content Layer, los loaders `glob`/`file`, Zod 4 y `astro:assets` funcionan igual para este caso.
- **Consecuencia:** consultar la documentación de Astro 7. Si un cliente exige Astro 6, fijar `astro@6` en `package.json`.

## D-002 · Imágenes en `src/` con `image()` (2026-12-09)
- **Contexto:** sección 6 del PRD. Se buscaba que las imágenes del cliente pasaran por `astro:assets`.
- **Decisión:** cada colección de `config.yml` define `media_folder: ../../assets/uploads`. En una colección de archivos, Sveltia toma esa ruta como relativa al archivo de contenido y guarda en el YAML `../../assets/uploads/<archivo>`. Desde `src/content/<colección>/`, esa ruta apunta a `src/assets/uploads/`, y `image()` la resuelve.
- **Verificado:** `npm run build` resuelve `hero.fondo` y genera tres variantes WebP.
- **Actualización (D-008):** con una carpeta por idioma el contenido baja un nivel, así que la ruta pasa a `../../../assets/uploads`.
- **Pendiente:** confirmar en el panel, ya en producción, que una imagen subida guarda exactamente esa ruta.
- **Respaldo:** `public/uploads` con `z.string()`, sin optimización.

## D-003 · Objetos estrictos en Zod (2026-12-09)
- **Contexto:** `config.yml` y `content.config.ts` se mantienen a mano. `z.object()` descarta en silencio los campos que no conoce.
- **Decisión:** usar `z.strictObject()` en todos los objetos. Si se agrega un campo en el panel y falta en el esquema, el build falla.
- **Verificado:** un campo extra en `hero` y un título de más de 60 caracteres hacen fallar el build con `InvalidContentEntryDataError`.

## D-004 · Validar también en el panel (2026-12-09)
- **Contexto:** si el build falla, Cloudflare mantiene publicada la versión anterior. El cliente guarda en el panel y no ve el cambio.
- **Decisión:** replicar las reglas de Zod en `config.yml` (`maxlength`, `pattern`, `min`, `required`) para que el error aparezca en el formulario antes de llegar al build.
- **Pendiente F1:** activar en Cloudflare la notificación de deploy fallido hacia el desarrollador.

## D-005 · Sveltia CMS con versión fija (2026-12-09)
- **Decisión:** `public/admin/index.html` carga `@sveltia/cms@5.6.8` desde unpkg, nunca `latest`. Las actualizaciones se hacen a propósito y se prueban.

## D-006 · Solo `motion` para animación en la v1 (2026-12-09)
- **Decisión:** usar `motion` y dejar fuera GSAP y Lenis hasta que una sección los necesite de verdad. Objetivo: Lighthouse móvil ≥ 95.

## D-007 · Login del panel: Sveltia CMS Additions (2026-12-09)
- **Contexto:** se buscaba que el cliente edite sin cuenta de GitHub. Additions (MIT, plan gratuito de Workers) es un Worker de Cloudflare registrado como GitHub App. Gestiona usuarios y roles (`admin`, `editor`, `viewer`) y le da al navegador un token temporal de GitHub limitado al repo y al rol.
- **Decisión:** usar `auth_type: additions` en todos los clientes, con un solo Worker propio y un *tenant* por cliente (`base_url: https://<worker>/t/<id>`). El cliente entra con usuario y contraseña.
- **Dónde vive el repo:** es independiente del login. Un cliente sin GitHub queda en una organización del desarrollador, y se le puede transferir el repo. Un cliente con GitHub lo tiene en su cuenta y debe instalar la GitHub App del tenant en ese repo.
- **Contras aceptadas:** con clientes sin GitHub, el desarrollador hospeda el repo y el login. Additions salió el 2026-11-23, así que es reciente. La versión 5.6.8 de Sveltia cumple el mínimo (v0.271.0).
- **Descartado por ahora:** login por correo, porque necesita Resend o Postmark o el plan pago de Cloudflare Email. El OAuth worker solo sirve con cuenta de GitHub.
- **Verificado:** con esta configuración, el panel muestra el formulario de usuario y contraseña y conserva el modo local.
- **Pasos:** `docs/DESPLIEGUE.md`.

## D-008 · Multi-idioma desde la v1: español principal e inglés secundario (2026-12-09)
- **Contexto:** casi todos los sitios van a necesitar un idioma principal y uno secundario, normalmente español e inglés. Antes estaba en el backlog.
- **Decisión:**
  - **Contenido:** un archivo por idioma, `src/content/<colección>/<idioma>/<archivo>.yaml`. En `config.yml` cada archivo usa `{{locale}}` en `file`. El esquema de Zod es el mismo para todos los idiomas y valida cada archivo por separado.
  - **Panel:** cada campo declara `i18n` de forma explícita. `true` se traduce (textos, `alt`). `duplicate` se edita solo en español y se copia al resto (precio, WhatsApp, imágenes, destacados).
  - **Rutas:** `src/pages/[...locale]/index.astro` genera `/` en español, sin prefijo, y `/en/` en inglés.
  - **Fuente única de idiomas en Astro:** `src/i18n/config.ts`. Se repite en `i18n.locales` de `config.yml`.
- **Cliente con un solo idioma:** quitar el idioma de `src/i18n/config.ts` y de `config.yml`, y borrar su carpeta de contenido.
- **Agregar un idioma:** sumarlo en esos dos lugares y crear su carpeta, copiando la del idioma principal.
- **`hreflang`:** se emite solo si `site` está definido en `astro.config.mjs`, para no publicar URLs de `localhost`.
- **Ojo:** en una colección de archivos, `i18n: true` va en la colección **y** en cada archivo. Si falta en el archivo, Sveltia no carga y muestra un error de configuración.
- **Pendiente:** confirmar en el panel que `duplicate` dentro de listas (`planes[].precio`) se copie bien entre idiomas.

## D-009 · Motion: `motion/mini` en scripts de Astro (2026-12-09)
- **Contexto:** `animate` de `motion` agrega unos 80 KB al script de la portada.
- **Decisión:** en `<script>` de Astro usar `animate` de `motion/mini`, que se apoya en las animaciones nativas del navegador (12 KB, unos 4 KB comprimido). Usar propiedades CSS estándar (`transform`, `opacity`), no atajos como `y`. El `animate` completo de `motion` queda para cuando se necesiten springs o animar valores que no son CSS.

## D-010 · shadcn con el preset Nova y Geist (2026-12-09)
- **Decisión:** `shadcn init -t astro -b radix -p nova`. Instala Geist vía `@fontsource-variable` y `cn` (paquete oficial de shadcn que reemplaza `clsx` + `tailwind-merge`).
- **Uso:** los componentes de shadcn se renderizan sin directiva `client:*` cuando no necesitan interacción, así no envían JS. Ejemplo: el botón de WhatsApp de la portada.
- **Ojo con `asChild`:** no funciona cuando el hijo viene de un `.astro`, porque React recibe HTML ya renderizado y no puede fusionar clases. Para enlaces con estilo de botón, usar `buttonVariants()` sobre el `<a>`.
- **Pendiente F2:** la tipografía y los tokens del cliente reemplazan a Geist y a la paleta neutral (skills `frontend-design` y `design-system`).

## D-011 · Lo compartido vive en el starter; las secciones son por cliente (2026-12-09)
- **Contexto:** el repo es una plantilla para cualquier negocio, no para un gimnasio.
- **Decisión:** el starter trae listo todo lo que se repite en cualquier sitio:
  - `layouts/Base.astro`: SEO (title, description, canonical, `hreflang`, Open Graph), JSON-LD, enlace para saltar al contenido.
  - `components/layout/Header.astro`: barra horizontal en desktop (`md` en adelante) y menú lateral en mobile.
  - `components/layout/Footer.astro`: descripción, contacto, horarios, redes y derechos.
  - `components/layout/WhatsAppFloat.astro` y `LanguageSwitcher.astro`.
  - Página `404.astro`, sitemap (`@astrojs/sitemap`) y textos fijos de interfaz en `src/i18n/ui.ts`.
  - El menú y los datos del negocio se editan en el panel: Información general → Datos del negocio y Menú.
- **Por cliente:** hero, secciones de `components/sections/`, páginas, tokens del tema, `site` y `siteConfig` (`schemaType`, moneda, región).
- **Contenido de relleno:** el starter usa lorem ipsum y "Marca Ejemplo". `Planes.astro` queda como sección de ejemplo del patrón.

## D-012 · Menú lateral con `<dialog>` nativo, no con el Sheet de shadcn (2026-12-09)
- **Contexto:** el Sheet de shadcn es una isla de React. Hidratarla carga el runtime de React en todas las páginas solo para abrir un menú.
- **Decisión:** usar `<dialog>` con `showModal()`. El navegador ya da foco atrapado, cierre con Escape y la capa superior. Unas líneas de JS agregan el cierre al tocar un enlace o el fondo y el estado de `aria-expanded`. La animación usa `@starting-style` y se desactiva con `prefers-reduced-motion`.
- **Verificado:** abre y cierra con el botón, Escape y los enlaces; devuelve el foco al botón; bloquea el scroll; al tocar un enlace baja a la sección respetando la altura del header.

## D-013 · Tema con tokens de shadcn, claro por defecto (2026-12-09)
- **Decisión:** los componentes compartidos solo usan tokens (`bg-background`, `text-foreground`, `text-muted-foreground`, `border-border`, `bg-primary`), nunca colores fijos. Para cambiar la identidad del cliente se cambian las variables en `src/styles/global.css`. El hero es la única excepción: su texto es blanco sobre una capa oscura, porque va encima de una foto.
- **Excepción documentada:** el botón flotante usa el verde de WhatsApp (`#25d366`) con un ícono verde oscuro para cumplir el contraste.

## D-014 · YAML: entrecomillar valores con ` #` (2026-12-09)
- **Contexto:** en YAML, ` #` empieza un comentario. `direccion: Calle 10 # 20-30` se leía como "Calle 10".
- **Decisión:** el contenido escrito a mano entrecomilla esos valores. Sveltia ya los entrecomilla al guardar desde el panel.

## D-015 · The Warriors Box: solo español (2026-12-09)
- **Contexto:** el público es local de Cali. Mantener el inglés duplica el contenido que el cliente edita.
- **Decisión:** `locales = ['es']` en `src/i18n/config.ts` y `i18n.locales: [es]` en `config.yml`. Se borra el contenido `en/` (queda en el historial de git). El selector de idioma se oculta solo cuando hay un único idioma. El diccionario `en` de `src/i18n/ui.ts` se conserva.
- **Para volver al inglés:** agregar `en` en los dos lugares y crear `src/content/*/en/*.yaml` con el contenido traducido. La infraestructura de idiomas (D-008) no cambia.

## D-016 · The Warriors Box: dos páginas, inicio y Nosotros (2026-12-09)
- **Contexto:** el PRD pedía una sola landing. El cliente quiere además una página de confianza (valores, equipo y comunidad) que no compita con el embudo.
- **Decisión:** el inicio es el embudo de venta hacia WhatsApp; `/nosotros/` es una página aparte y el embudo enlaza a ella.

## D-017 · `buttonVariants` resuelve conflictos de clases (2026-12-10)
- **Contexto:** `buttonVariants` era el `cva` de shadcn, que solo concatena clases. Fuera de `<Button>` (enlaces con estilo de botón, D-012) el `className` perdía contra la variante: `h-12` contra el `h-9` de `size: 'lg'` en el menú móvil y en el 404.
- **Decisión:** el `cva` pasa a llamarse `buttonVariantsBase` y `buttonVariants(props)` devuelve `cn(buttonVariantsBase(props))`, así las clases del que llama ganan. `<Button>` tipa sus props con `VariantProps<typeof buttonVariantsBase>`.
- **Al actualizar shadcn:** si se regenera `button.tsx`, volver a aplicar este cambio.

## D-018 · Convenciones fijas de todos los sitios del desarrollador (2026-12-10)
- **Contexto:** son pedidos que se repiten en cada proyecto nuevo. Quedan en el template para no tener que volver a pedirlos.
- **Decisión:**
  - **Derechos reservados centrados en mobile:** la barra inferior del footer va centrada (`text-center`) en mobile y dividida izquierda/derecha desde `sm`. En mobile lleva espacio inferior extra para que el botón flotante de WhatsApp no la tape.
  - **Crédito del desarrollador** en el footer de todos los sitios: "Desarrollado por @yeinsdavidllano" / "Developed by @yeinsdavidllano", con enlace a `https://instagram.com/yeinsdavidllano` (sin la @). Está en `siteConfig.credit` (`src/config/site.ts`) y en `developedBy` (`src/i18n/ui.ts`). No se edita desde el panel.
  - **Banderas en el selector de idioma:** España para `es` y Estados Unidos para `en`, junto al código. Son SVG en línea (`components/layout/Flag.astro`), no emojis, porque Windows no muestra las banderas emoji. Cada idioma se asocia a su bandera en `localeFlags` de `src/i18n/config.ts`. Para agregar un idioma, primero hay que dibujar su bandera en `Flag.astro`.
- **Verificado:** en mobile (375 px) el texto queda centrado con márgenes iguales y el botón flotante no tapa el selector; en desktop las banderas aparecen en el header y en el footer.
  - **Iconos en "Síguenos":** cada red social lleva un icono de línea al lado del nombre (`components/layout/SocialIcon.astro`), con el mismo estilo de los demás iconos del sitio (Lucide: trazo de 2 px, color del texto). No se usan los logos oficiales rellenos ni sus colores de marca, porque desentonan con el resto. Lucide ya no trae iconos de marcas, así que los trazos están copiados en el componente: Instagram, Facebook, YouTube y LinkedIn de versiones anteriores de Lucide (licencia ISC), X de Tabler Icons (MIT) y TikTok dibujado en el mismo estilo. Para sumar una red, hay que agregarla en `socialNetworks` (`content.config.ts`), en el `select` de `config.yml` y en `SocialIcon.astro`.
- **En este sitio** (en el template es D-015):
  - El sitio es solo en español (D-015 de este repo), así que no se traen `Flag.astro` ni `localeFlags`. Si vuelve el inglés, hay que traerlos del template.
  - Desde `sm`, los derechos van a la izquierda y el crédito a la derecha.

## D-019 · Movimiento, iconos, accesibilidad y SEO estándar en todos los sitios (2026-12-11)
- **Contexto:** muchos visitantes no reconocen que algo es clicable si no se mueve, y se pierden al explorar. En celular no existe el hover, así que los efectos al pasar el mouse no alcanzan.
- **Decisión sobre movimiento:**
  - Las secciones aparecen al hacer scroll: se agrega `data-reveal` a cada bloque o tarjeta, y los hermanos entran escalonados. Lo que está arriba de todo usa la clase `motion-enter`.
  - Los botones de WhatsApp usan `CtaLink.astro`: icono, texto y flecha. Con `data-attention` un brillo recorre el botón y la flecha se mueve cada vez que entra en pantalla. Se usa en un solo botón destacado por grupo, para que no compitan.
  - La portada termina con un enlace "Ver más" animado hacia la sección siguiente (`nextHref`).
  - Las pistas se repiten 3 veces y paran antes de 5 segundos. WCAG 2.2.2 (nivel A) exige un control de pausa para lo que se mueve más tiempo, así que no deben ser infinitas.
  - Son animaciones CSS (`styles/motion.css`) activadas por `scripts/motion.ts`. `motion/mini` queda para animaciones a medida de cada cliente (complementa D-009).
  - El contenido nunca se oculta en el HTML, solo desde el script. Sin JavaScript, para los bots y con movimiento reducido, se ve todo.
- **Decisión sobre iconos:** títulos de sección con `SectionHeading.astro` y su icono, e iconos de Lucide en listas, enlaces y botones. Son decorativos (`aria-hidden`) y acompañan al texto, no lo reemplazan.
- **Decisión sobre SEO e IA:**
  - `robots.txt` abierto a buscadores y bots de IA. No bloquea `/admin/`: esa página ya tiene `noindex`, y un bot necesita poder leerla para verlo.
  - JSON-LD con el negocio, el sitio y las ofertas. Cada sección nueva agrega sus datos con `structuredData` de `Base.astro` (por ejemplo, `FAQPage`).
  - `hreflang` incluye `x-default`. Las páginas `noindex` no llevan canonical ni hreflang.
  - `llms.txt` generado desde el CMS. Es una propuesta sin adopción confirmada por los grandes buscadores: cuesta poco, pero lo que más pesa es el HTML estático y los datos estructurados.
  - El build avisa si falta `site`, porque sin ese dato no hay canonical, hreflang, imagen para compartir ni sitemap.
- **En este sitio** (en el template es D-016):
  - Las secciones ya tenían animaciones propias (`lib/reveal.ts`): tachado, heats, fotos y cinta. Se conservan, y `data-reveal` va solo en los elementos que no tenían animación. Nunca las dos en el mismo elemento.
  - El estado previo de `data-reveal` es opacidad 0.75 y no 0, porque aquí todo arranca visible (`DESIGN.md`). Con menos el texto atenuado no cumple el contraste AA; vale también para las animaciones propias. La portada conserva su animación propia y no usa `motion-enter`.
  - `SectionHeading` mantiene el título grande del sitio. El icono va en el carril izquierdo en escritorio y arriba del título en pantallas pequeñas.
  - `CtaLink` también es el talón del dorsal y el botón de la clase de cortesía, con su diseño propio.
  - Datos estructurados: `OfferCatalog` y `FAQPage` en el inicio; `AboutPage` y `Person` (coaches) en Nosotros. `llms.txt` suma planes, preguntas y mapa.
  - Los horarios no van como `openingHoursSpecification`, porque en el CMS son texto libre y convertirlos podría publicar horas equivocadas.

## D-020 · `wrangler.jsonc` propio para el despliegue (2026-12-11)
- **Contexto:** sin un archivo de configuración, `wrangler deploy` detecta Astro y en cada build agrega `@astrojs/cloudflare` y genera su propio `wrangler.jsonc`. El 2026-12-11 una versión nueva del adaptador dejó de aceptar ese archivo y el despliegue falló sin que el código del sitio tuviera errores.
- **Decisión:** el repo trae `wrangler.jsonc` con solo archivos estáticos (`assets.directory: ./dist`) y la página 404. El sitio no usa el adaptador, porque no tiene código de servidor.
- **`name` tiene que ser igual al nombre del Worker** en Cloudflare. Si no, se despliega en otro Worker.

## D-021 · Ajustes pedidos por el box (2026-12-11)
- **Palabras:** "recluta" no se usa, porque en Colombia suena a soldado de bajo rango. El dorsal dice "Warrior" y la sección dice "Todo guerrero empezó desde cero". "Heat" pasa a ser "Team" en todo lo visible. En el código, la clave `recluta` del CMS se conserva para no migrar contenido.
- **Horarios:** cada clase abre WhatsApp con el día y la hora ya escritos. El mensaje está en `bookMessage` (`src/i18n/ui.ts`). `avanzados` marca las clases que no son para principiantes.
- **Coaches en el inicio:** el enlace junto a las fotos de la comunidad pasaba desapercibido. Ahora hay una sección propia que se desliza y lleva a `/nosotros/#equipo`. Las personas se editan una sola vez, en Nosotros.
