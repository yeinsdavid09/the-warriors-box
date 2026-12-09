# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: adults in Cali, Colombia, who have never done CrossFit or who come from a traditional gym and are intimidated to start ("I'm not in shape", "I'll get hurt", "it's only for athletes"). They find the box on Instagram or through a friend, browse on their phone, and need enough confidence to send a WhatsApp message asking for the free trial class.

Secondary: people who already train and are curious about the coaching level and the competition team. They need proof of level, but the copy speaks to beginners first.

## Product Purpose

The Warriors Box is a CrossFit and functional training box in Cali. The website replaces "ask by DM" with a clear path to a free trial class (*clase de cortesía*) booked via WhatsApp.

The site has two pages:
- **Home:** a sales funnel. It explains the services and prices clearly, handles the beginner's objections, and ends in the WhatsApp CTA.
- **Nosotros:** values, the coaching team ("este es el profe, esta es la profe"), and the community. It gives closeness and a sense of safety to visitors who browse before deciding.

Success means more WhatsApp conversations that ask for the trial class.

## Positioning

These are confirmed by the user, and all four are true for this box:
- **Community.** The "Familia Warriors": a close environment with celebrations and people who know each other by name.
- **Coaches who accompany.** Close technical correction, and every WOD scaled to each person's level.
- **Competition.** The box has a team that competes ("COMPE"), for people who want to take it further.
- **Track record.** The box turned 5 years old in October 2026 and trains in a large covered open-air space.

## Operating Context

- Visitors arrive mostly on mobile, from Instagram (@thewarriorsboxx, about 3.1k followers).
- The conversion channel is WhatsApp: 304 684 6659 (from the plans flyer). The Instagram bio links to `https://wa.me/message/LGFHGN2P4HU7O1`.
- Services: CrossFit and Functional Training. The flyer also lists "Levantamiento de pesas, gimnasia, running y más". A January 2025 post mentions classes led by a coach, group training, and a physiotherapy and rehabilitation service (confirm that it still exists).
- Visitors who have never trained do not know what CrossFit or functional training is, and the site must explain both (user requirement).
- **Real beginner story (the user is a member of the box; told in their own words, 2026-12-09):** they trained alone at a regular gym, found it hard to go, felt lazy, had no discipline, and "a veces entrenaba cualquier cosa". They chose a challenging modality that would condition them and help their long-term health, and expected that a coach and a group would make them stick with it. At the box "fueron muy amables, han sido muy amables, nunca había hecho crossfit", and "se entrena muy bien y muy chévere". This is the primary persona's journey. Use it as a testimonial only with the user's explicit permission.
- The client edits the content through the Sveltia CMS panel (`/admin`), as set by the project's PRD.

## Capabilities and Constraints

- Static Astro site with a client-editable CMS. There is no backend, no booking system and no online payments. The only conversion is WhatsApp.
- All visitor-facing text is in Spanish.
- **Address (confirmed by the user):** Carrera 1 # 62-00, Cali, next to the Dollarcity on La Primera. The Instagram profile still shows an older address, Cra 1 # 61A-30.
- **Plans (from the client's flyer, COP, monthly unless stated):**
  - Clase: $15.000
  - Functional: $130.000
  - CrossFit: $150.000
  - Pareja: $280.000
  - Estudiante: $125.000 (hasta 22 años)
  - Valera: $120.000 (12 entrenos en 1 mes)
  - Reactívate: $115.000 (inactivo +3 meses)
  - Brunch Time: $110.000 (solo clase de 6, 8 y 9am)
- **Schedule (the detailed client flyer):**
  - Lunes a viernes, mañana: 5:00, 6:00, 7:00, 8:00 and 9:00 AM (last class).
  - Lunes a viernes, tarde: 4:00, 5:00, 6:00, 7:00 and 8:00 PM (last class).
  - "La primera clase de funcional en la tarde inicia a las 5pm".
  - Sábados: 7:00, 8:00, 9:00 and 10:00 AM, and 11:00 AM–12:30 PM (last class).
  - Festivos: 9:00 and 10:00 AM, and 11:00 AM–12:30 PM (last class).
  - Domingos: closed.
  - An older flyer shows shorter hours (CrossFit 4–8 PM, Funcional 5–8 PM, Sábado 7–11 AM, Festivos 9–11 AM). The detailed flyer is assumed current; confirm with the client.
- **Free trial class:** "Programa tu clase de cortesía" via WhatsApp.
- **Coaches:** Angie (photo: `src/assets/uploads/coach-angie.jpg`) and Victor (no usable photo yet, so he gets a placeholder). There may be more coaches; that is unknown.
- Competition categories: Scaled, Intermedio and Funcional.
- **Undecided (do not invent):** coach bios, any other coaches, and testimonials from members other than the user.

## Brand Commitments

- **Name:** The Warriors Box (also "TWB").
- **Tagline:** "Go to the next level" (bio: "¡GO TO THE NEXT LEVEL!").
- **Community term:** "Familia Warriors".
- **Logo:** an illustrated Spartan-style warrior with dumbbells and a red cape, the wordmark "THE WARRIORS BOX", and a circular badge. The interim file is `src/assets/brand/logo-warriors-box.png`, cut from a screenshot; the client will provide the original.
- **Brand colors (binding, user-provided):** black, a yellow leaning to gold, and red. The user described them as Spartan "warrior colors". They may be refined, but not replaced.
- **Voice:** motivating, tribal and close; addresses the visitor as *tú*; warrior and arena imagery.
- **Core concept (binding, user-provided):** the visitor should feel they are joining a legion of Spartan warriors, not reading a typical flat gym page.
- **Photography:** real photos of the box, its coaches and its community (the client has many). Instagram copies are used for now and replaced later by the originals. Never use stock or AI photos that pass as the real box.

## Evidence on Hand

- The Instagram profile, its posts and its highlights (group photos, competitions, the box space, the 5th anniversary).
- The logo, as an interim PNG.
- **Photos:** 40 Instagram photos in `src/assets/uploads/`, named by use: `entreno-*` (training in action), `legion-*` (community and group photos), `competencia-*`, `coach-*`, `miembro-*` and `familia-warriors-*`. These are temporary until the originals arrive.
- **Client flyers:** the plans flyer and the schedule flyer (data captured above).
- **Absent:** Victor's photo, coach bios, and member testimonials (only the user's own story exists). Member portraits are named `miembro-*`. The site must use clearly marked placeholders until the client provides them, and never fabricate them.

## Product Principles

1. Every section on the home page moves the beginner one step closer to messaging on WhatsApp.
2. Lower the fear before asking for the commitment: show that anyone can start at their own level.
3. Show the people, not just the workouts: community and coaches are the proof.
4. Warrior energy with clear information: the drama never hides prices, services or how to book.

## Accessibility & Inclusion

WCAG 2.1 AA. Respect `prefers-reduced-motion` in every animation. Lighthouse mobile score of 95 or higher in Accessibility, Performance and SEO (from the project PRD).
