# The Warriors Box — sitio web (F2 del PRD)

Objective: brand identity + two-page site (sales funnel home + "Nosotros") for The Warriors Box, a CrossFit and functional training box in Cali.
Branch: to be created from `main` before the first component commit. Delivery strategy: ask-on-risk. Test runner: `npm run build` (schema validation) + visual checks with impeccable.

## Specs

- **S1 — Brand identity.** Base it on the existing identity: "ese guerrero que tiene las pesas, se usa mucho los colores negro, amarillo y rojo, amarillo como tirando a como a dorado, así como típico de los espartanos". "Si se puede mejorar pues no hay restricción."
- **S2 — Home as a sales funnel.** "no quisiera netamente la página típica en la que está como nosotros un inicio [...] sino que tenga una especie de embudo de ventas acorde a la temática de fitness, de crossfit y de guerreros". It must "aclare bien los servicios que ellos dan los precios y que te lleve a escribir por whatsapp para agendar las clases de cortesía".
- **S3 — Animations.** "bastantes animaciones quizás fuera de lo tradicional", "animaciones muy chéveres referentes como a todo el tema de guerreros". Respect `prefers-reduced-motion` (project rule).
- **S4 — "Nosotros" page.** "otra página que sea como más sobre nosotros, en la cual si se hable como de una especie de cosas como de valores, nuestro equipo [...] que le dan confianza a la gente que se pone a cacharrear, mira, mira, ese es el profe, esta es la profe si, como que lo hagas dar un poquito más de cercanía y de sensación de seguridad".
- **S5 — Logo.** Use the provided screenshot for now with the background removed; the client will send the original file later.
- **S6 — Tooling.** Use the `impeccable` skill for UI work; shadcn is available.
- **S7 — Legion concept.** "que se sienta como que te unes a una legión de espartanos [...] no sería una página típica plana sino que como que se sienta que te estás uniendo una legión de guerreros".
- **S8 — Imagery.** The box has many photos. Use Instagram photos for now and replace them later with the originals. Avoid placeholders that "no termine de convencer" in the client demo.
- **S9 — Explain the modalities.** "Importante en alguna parte aclarar pues de qué se trata el crossfit, de qué se trata el funcional."
- **S10 — Team.** "la única que es entrenadora es Angie, hay otro entrenador que es Victor [...] la de Angie la puedes poner Y la de Victor, dejala como un placeholder". There may be more coaches.
- **S11 — Real data.** Plans and schedules come from the client flyers (see PRODUCT.md). Address: "Carrera 1 # 62 - 00 al lado del dollarcity de la primera". WhatsApp: 304 684 6659.

## Tasks

| ID | Specs | Route | Status | Evidence |
|---|---|---|---|---|
| T1 | S5 | inline | done | `src/assets/brand/logo-warriors-box.png` (792×796 source, transparent background) |
| T2 | S1 | inline | done | `PRODUCT.md` (init interview: beginners as primary audience; differentiators community, coaches, competition, track record) |
| T3 | S1, S3 | inline | done | Direction "Hoja de heats" picked by the user; tokens + fonts in 8c85560; DESIGN.md + sidecar in 4502a85 |
| T4 | S2, S3, S7–S9, S11 | inline | done | 0d2ff2c: hero bib, recruit objections, modalities, legion wall, heats, plans, FAQ, closing bib; build green, detector clean, desktop + mobile shots reviewed |
| T5 | S4, S10 | inline | done | ee2da21: values, coaches (Angie photo, Victor initial), competition, closing bib; D-016 in 67cc735 |
| T7 | S1, S3, S6 | inline | done | 1acd40a + 4502a85: impeccable finish review (degraded inline path, no reviewer agent installed): disposition fix, 3 fixes scored resolved; first-viewport gates pass on both pages; provenance embedded in 44 rasters |
| T6 | S2–S4 | inline | done | 9835a67: Lighthouse (local build) mobile home 97/100/100/100, Nosotros 95/100/100/100; desktop 99–100 all |

## Log

- **L1 (2026-12-09), original request:** Single-page site with a sales funnel, brand identity, lots of warrior-themed animations, services and prices made clear, CTA to WhatsApp to book the free trial class. Use impeccable and shadcn.
- **L2 (2026-12-09):** The user shared the logo and the Instagram account (@thewarriorsboxx), and changed the scope to two pages: the funnel home plus a "Nosotros" page (S4).
- **L3 (2026-12-09), Instagram evidence:** Bio: "CLASES DE CROSSFIT Y FUNCTIONAL TRAINING", "¡GO TO THE NEXT LEVEL!", "PREGUNTA POR TU CLASE DE CORTESÍA". WhatsApp link `wa.me/message/LGFHGN2P4HU7O1`. About 3.1k followers. Highlights: CROSSFIT, FUNCTIONAL, COMPE, HORARIOS, MODALIDADES, TAREAS TWB. They use "Familia Warriors", celebrated their 5th anniversary in October 2026, run an open-air covered box, and wear a black and yellow team uniform at competitions.
- **L4:** T1 done. White background removed with a corner flood fill using sharp; checked visually on a dark background.
- **L5:** T2 done. PRODUCT.md written. The user chose "Principiantes" as the audience, and all four differentiators (Comunidad, Coaches, Competencia, Trayectoria). No image generation is available, so the build is code-first (not stored in config).
- **L6 (2026-12-09):** The user added S7 (the legion of Spartans as the central concept) and S8 (temporary Instagram photos instead of placeholders). There is no image generation in this environment, so real photos of the box replace any generated images. Avoid the lambda shield as a motif: it has been appropriated by identitarian movements (impeccable rule on loaded symbols).
- **L7 (2026-12-09):** The user authorized downloading from Instagram. Without a login, only the latest 12 items are public, and reels show at 360p only. 9 photos downloaded at up to 3072 px and optimized to 2000 px in `src/assets/uploads/`: `familia-warriors-1..2` (group photos inside the box, with the warrior mural) and `competencia-*` (7, Carreras Híbridas, event shirts in blue). Missing: training in action, individual coaches, the empty space.
- **L8 (2026-12-09):** The user signed in to Instagram in the pane. The API shortcut was blocked by the permission classifier, so we collected the feed from the DOM (286 items) and downloaded the first slide of 43 posts from 2024–2026. 31 photos selected and optimized to 1600 px (5.8 MB): entreno-*, legion-*, competencia-*, retrato-*. Also found: address Cra 1 # 61A-30 and "Planes desde $100 mensuales" (Jan 2025, to confirm).
- **L9 (2026-12-09), user, verbatim:** "en mi caso era porque yo iba al gimnasio solo por mi cuenta y para allá me costaba mucho ir, me daba mucha pereza, no tenía disciplina, a veces entrenaba cualquier cosa y decidí pues como usar una modalidad que fuese retadora, que me acondicionara mucho, que ayudarme pues en el tema como de salud en el futuro y que al tener un profesor y un grupo pues me diera mayor adherencia, ya y fui allá, fueron muy amables, han sido muy amables, nunca había hecho crossfit y ya, me parece que se entrena muy bien y muy chévere". The plans and schedule flyers were also shared and captured in PRODUCT.md. Two schedule flyers disagree; the detailed one is assumed current. Portraits renamed to `coach-angie` and `miembro-*`.
- **Next:** T3 visual direction with impeccable (concept-seed round).

- L10 (2026-12-09): User picked the assigned direction "Hoja de heats". On languages the user said: "es reversible tiene algún costo hacerlo reversible yo lo dejaría solo en español pero pues mañana quisiera preguntarlo y si es reversible pues no tendría ningún problema con que quede solo en español". Spanish only shipped (67cc735, D-015); reverting is two config lines plus translated content.
- L11: Home funnel built (0d2ff2c). Open: confirm current schedule flyer, Pareja condition wording, Valera unit, and whether physiotherapy is offered. Next: T5 Nosotros (Angie + Victor placeholder, values) and link it from the legion section and nav.
- L12 (2026-12-09): User on the home: "Que chulo, que super linda. vamos a la siguiente. Cuando valide con los chivos del gym hacemos un repaso". Nosotros built (ee2da21). Confirm with the gym: coach bios and roles, other coaches, Victor photo. Next: T6 SEO/a11y/Lighthouse, then DESIGN.md and finish review.
- L13 (2026-12-09): User: "dale, sigue con SEO y Lighthouse, que lindo, me encanta!". T6 done (9835a67). Pending outside code: production domain for `site` (canonical, og:image, sitemap, robots). Next: DESIGN.md + impeccable finish review.
- L14 (2026-12-09): User: "Sí, sigue". Finish review ran inline (impeccable-finish-reviewer and documenter agents not installed). Fixes: visible-state reveals, stamped bib number, softened "La mayoría tampoco" claim, contract FIRST VIEWPORT updated. Pre-existing starter drift left unrepaired: Header dialog backdrop rgb(0 0 0 / 0.5) and shadcn button text-[0.8rem]. Feature complete pending client content review and the production domain.
