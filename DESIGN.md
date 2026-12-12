---
name: The Warriors Box
description: CrossFit and functional training box in Cali. The site is a competition heat sheet you enlist on.
colors:
  carbon: "oklch(0.165 0.004 85)"
  carbon-raised: "oklch(0.205 0.005 85)"
  carbon-muted: "oklch(0.215 0.005 85)"
  bone-ink: "oklch(0.95 0.012 85)"
  ash: "oklch(0.76 0.014 85)"
  bib-gold: "oklch(0.8 0.165 82)"
  lane-red: "oklch(0.52 0.2 24)"
  tyvek: "oklch(0.94 0.014 88)"
  tyvek-ink: "oklch(0.18 0.005 85)"
  rule: "oklch(0.95 0.012 85 / 14%)"
typography:
  display:
    fontFamily: "Big Shoulders, Arial Narrow, sans-serif"
    fontSize: "clamp(3rem, 9vw, 6rem)"
    fontWeight: 900
    lineHeight: 0.9
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Big Shoulders, Arial Narrow, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 900
    lineHeight: 0.95
  title:
    fontFamily: "Big Shoulders, Arial Narrow, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 800
    lineHeight: 1.1
  label:
    fontFamily: "Big Shoulders, Arial Narrow, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    letterSpacing: "0.025em"
  numeral:
    fontFamily: "Big Shoulders, Arial Narrow, sans-serif"
    fontSize: "6rem"
    fontWeight: 900
    lineHeight: 0.85
    fontFeature: "\"tnum\", \"lnum\""
  monogram:
    fontFamily: "Big Shoulders, Arial Narrow, sans-serif"
    fontSize: "12rem"
    fontWeight: 900
    lineHeight: 1
  body:
    fontFamily: "Archivo, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  sm: "3.6px"
  md: "6px"
  round: "9999px"
spacing:
  section: "8rem"
  section-mobile: "6rem"
  gutter: "1.5rem"
  rail: "5rem"
components:
  button-stub:
    backgroundColor: "{colors.bib-gold}"
    textColor: "{colors.carbon}"
    typography: "{typography.title}"
    rounded: "{rounded.md}"
    padding: "16px 24px"
    height: "64px"
  bib:
    backgroundColor: "{colors.tyvek}"
    textColor: "{colors.tyvek-ink}"
    rounded: "{rounded.md}"
    width: "24rem"
  bib-header:
    backgroundColor: "{colors.lane-red}"
    textColor: "{colors.bone-ink}"
    typography: "{typography.label}"
    padding: "8px 32px"
  heat-chip:
    backgroundColor: "{colors.carbon-raised}"
    textColor: "{colors.bone-ink}"
    rounded: "{rounded.md}"
    padding: "10px 12px"
    height: "80px"
  heat-chip-last:
    backgroundColor: "oklch(0.8 0.165 82 / 10%)"
    textColor: "{colors.bone-ink}"
    rounded: "{rounded.md}"
  lane-tag:
    backgroundColor: "{colors.carbon}"
    textColor: "{colors.bib-gold}"
    typography: "{typography.label}"
    padding: "8px 16px"
---

# Design System: The Warriors Box

## Overview

**Creative North Star: "The Heat Sheet"**

Visiting the site is enlisting in the legion. The page reads as the program of a CrossFit competition: the visitor receives a recruit bib, the schedule is a list of heats, the plans are entry categories, and every section is ruled like a results table. It refuses the default dark-gym page of a hero, icon cards and a price grid.

The ground is carbon, the voice is heavy condensed capitals, and color is spent sparingly: gold marks what you can act on or must notice, red is lane tape and strike-through, bone is paper you hold (the bib, the entry ticket). Photography is always real people from the box; the type and rules carry the rest.

**Key Characteristics:**
- Real photos of the community, never stock or generated people.
- Condensed uppercase display at large sizes, tabular numerals for times and prices.
- Thin horizontal rules instead of cards; content lives in ruled rows.
- One signature object, the bib, whose tear-off stub is the call to action.
- Motion starts from a visible state and settles with an exponential ease-out.

## Colors

All values are OKLCH and live as CSS custom properties in `src/styles/global.css` (`:root`), exposed to Tailwind through `@theme inline`.

### Primary
- **Bib Gold** (`--primary`, `--tape`, `oklch(0.8 0.165 82)`): actions (stub, header button, entry ticket CTA), plan names, step numbers, lane labels, the focus ring and text selection.

### Secondary
- **Lane Red** (`--blood`, `oklch(0.52 0.2 24)`): the bib header strip, the strike-through over beginner doubts, the "Cerrado" tag and the lower half of lane tape. Never a button.

### Tertiary
- **Tyvek** (`--bib`, `oklch(0.94 0.014 88)`) with **Tyvek Ink** (`--bib-foreground`): paper objects only, the bib and the free-class entry ticket.

### Neutral
- **Carbon** (`--background`), **Carbon Raised** (`--card`), **Carbon Muted** (`--muted`, alternating section band).
- **Bone Ink** (`--foreground`) for text, **Ash** (`--muted-foreground`) for secondary text, **Rule** (`--border`, 14% bone) for every hairline.

### Named Rules
**The Gold Means Act Rule.** Gold marks what can be acted on or the one thing to notice in a row (plan name, last heat). A gold block that is not interactive must be a label, never a decorative fill.

**The Paper Rule.** Tyvek appears only on objects you would hold in your hand at an event: bibs and tickets. Sections and cards never use it as a background.

## Typography

**Display:** Big Shoulders (Google Fonts, self-hosted by the Astro Fonts API), weights 600–900, always uppercase.
**Body:** Archivo, weights 400–700.

### Hierarchy
- **Display** (900, clamp 3–6rem, line-height 0.9): page H1 only.
- **Headline** (900, 3rem mobile / 4.5rem desktop, 0.95): section H2.
- **Title** (800, 1.875–2.25rem): row heads such as doubts, day names, plan names, FAQ questions.
- **Numeral** (900, up to 6rem, tabular): the bib number and prices.
- **Monogram** (900, 12rem): the initial shown in place of a missing coach photo. Decorative and `aria-hidden`; it exists only until the real photo arrives.
- **Label** (700, 0.75–0.875rem, wide tracking, uppercase): heat numbers, lane tags, the bib header.
- **Body** (400, 1.125rem, max 52–60ch).

### Named Rules
**The Tabular Rule.** Every time, price, heat or lane number uses `.tabular` (tabular and lining numerals) so columns align like a results board.

**The Six-Rem Ceiling.** Readable text never exceeds 6rem (the decorative monogram is the only exception) and tracking never goes below -0.01em; the condensed face already reads loud.

## Layout

A single 72rem (`max-w-6xl`) column with a 1.5rem gutter. On desktop the content shifts right by a 5rem rail (`lg:pl-20`) that holds the hero's lane numbers 1–8. Sections are separated by 6rem (mobile) to 8rem (desktop) of padding and alternate between carbon and carbon muted.

Two-column rows use a 5:7 split (statement left, explanation right) and collapse to one column under `md`. Photo walls use a 12-column grid on desktop and two columns on mobile, with a fixed formation that keeps any count of photos uneven.

## Elevation & Depth

Flat by default: depth comes from rules and color bands, not shadows. The only shadows belong to the bib, a soft dropped shadow (`0 24px 60px -12px rgb(0 0 0 / 0.6)`) that makes it read as a held object, and the inset shadow of its safety-pin holes.

### Named Rules
**The One Object Rule.** Only physical objects (the bib) cast shadows. Rows, chips, panels and photos stay flat.

## Shapes

Small radii: `--radius` 0.375rem (6px) for photos, chips, panels and the bib; 3.6px for tags. Full rounding (`round`) only for true circles: the bib's safety-pin holes and the shared floating WhatsApp button; no pill-shaped controls. The bib's perforation is a 2px dashed rule with a scissors icon.

## Components

### Buttons
- **Stub** (signature CTA): the bib's tear-off strip. Gold, carbon text, Big Shoulders 800 uppercase, 64px tall, a message icon before the text and an arrow at the end. Built with the shared `CtaLink`. On hover it tilts 1.2° and drops 3px like a ticket being torn.
- **Header button**: shadcn `buttonVariants({ size: 'lg' })` in gold.
- **Text link**: gold, uppercase Big Shoulders, 2px underline offset 0.25em, arrow icon.

### Cards / Containers
There are no cards. Content sits in ruled rows (`border-b border-border`). The two exceptions: featured plans are bordered panels (gold border at 50%) and heats are chips.

### Navigation
Shared starter header: fixed, carbon at 80% with backdrop blur, logo left, links center, gold button right; a native `<dialog>` drawer on mobile.

### Bib (signature component)
Tyvek panel, max 24rem wide, with a red header strip (brand name and the tagline "Go to the next level"), the label "WARRIOR", an oversized tabular carbon number, a note, the perforation and the stub. It is tilted -2° in the hero and +2° in the closing section. It appears exactly twice per page: at the first viewport and at the close.

### Heat chip
A Carbon Raised chip with a 1px rule: "TEAM n" label on top and the time as a title below. The whole chip is a link that opens WhatsApp with that day and time written, so it carries a small gold message icon. Classes for advanced athletes add a Lane Red tag. The last class of a block gets a gold 10% tint, a gold border and a gold note.

### Section heading
`SectionHeading`: the Headline plus one Lucide icon in a 44px outlined square (gold at 50%). From `lg` the icon sits in the left rail, so titles keep their alignment; below that it sits above the title. One per section, never inside rows or chips.

### Coaches row
A side-scrolling row of portraits on the home page (one and a peek on phones, all three on desktop). Each card and the gold outlined button open the roster on the about page. Arrows only show when the cards overflow.

### Lane tape
A 6px band, 3px gold over 3px red (`.lane-tape`), used as the start line above the heat sheet and the competition photos.

## Do's and Don'ts

### Do:
- **Do** use real photos of the box and its people, with descriptive alt text.
- **Do** write UI copy in Spanish with *tú*, and keep "Familia Warriors" and "Go to the next level" as written.
- **Do** start every reveal from a visible state (opacity 0.75 or more so text keeps AA contrast, offset, or partly clipped) and finish with `easeOutExpo` (`[0.16, 1, 0.3, 1]`); respect `prefers-reduced-motion`.
- **Do** keep the headline (the LCP element) at full opacity from the first paint; animate it with transform only.
- **Do** use theme tokens (`bg-primary`, `text-tape`, `bg-bib`, `bg-blood`), never literal colors, in components.

### Don't:
- **Don't** use stock or AI-generated photos that pass as the box.
- **Don't** use the lambda (Λ) shield motif; identitarian groups have appropriated it.
- **Don't** use icon-plus-heading card grids, kickers or eyebrows above headings, gradient text, or hard offset shadows.
- **Don't** use gold for decoration or red for actions.
- **Don't** add a third bib to a page; it stops being the ticket and becomes wallpaper.
