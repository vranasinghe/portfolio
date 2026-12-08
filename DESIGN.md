---
name: VKR Portfolio and Admin
description: Existing mixed-theme portfolio system, with the private correspondence admin documented from the shipped build.
colors:
  public-background: "#fbfcfe"
  public-secondary: "#f3f7ff"
  public-tertiary: "#e6eeff"
  public-card: "#ffffff"
  public-border: "#dde3ee"
  public-ink: "#0b1222"
  public-secondary-text: "#4a5568"
  public-muted: "#5f6b7e"
  public-accent: "#1f56f0"
  public-accent-deep: "#1640c4"
  admin-background: "#04060b"
  admin-secondary: "#020409"
  admin-tertiary: "#0a1a3f"
  admin-card: "#0b1222"
  admin-border: "rgba(255, 255, 255, 0.14)"
  admin-ink: "#ffffff"
  admin-secondary-text: "rgba(255, 255, 255, 0.82)"
  admin-muted: "rgba(255, 255, 255, 0.62)"
  admin-accent: "#6b93ff"
  admin-accent-deep: "#3b6dff"
  admin-button-hover: "#90afff"
typography:
  headline:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "30px"
    fontWeight: 600
    lineHeight: "36px"
    letterSpacing: "-0.025em"
  headline-wide:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "36px"
    fontWeight: 600
    lineHeight: "40px"
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1.4
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "16px"
    lineHeight: 1.5
  input:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 500
  action:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.5
  help:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "12px"
    lineHeight: 1.7
rounded:
  square: "0"
  control: "4px"
  preview: "12px"
spacing:
  field-gap: "8px"
  action-gap: "10px"
  input-padding: "12px"
  compact: "16px"
  section-heading-gap: "20px"
  section: "24px"
  section-large: "32px"
  workspace: "40px"
components:
  button-primary:
    backgroundColor: "{colors.admin-accent}"
    textColor: "{colors.admin-background}"
    typography: "{typography.action}"
    rounded: "{rounded.control}"
    padding: "10px 14px"
  button-primary-hover:
    backgroundColor: "{colors.admin-button-hover}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.admin-ink}"
    typography: "{typography.action}"
    rounded: "{rounded.control}"
    padding: "10px 14px"
  button-text:
    textColor: "{colors.admin-secondary-text}"
    typography: "{typography.action}"
    rounded: "{rounded.control}"
    padding: "10px 6px"
  input:
    backgroundColor: "{colors.admin-card}"
    textColor: "{colors.admin-ink}"
    typography: "{typography.input}"
    rounded: "{rounded.control}"
    padding: "12px"
  preview-container:
    backgroundColor: "{colors.admin-card}"
    rounded: "{rounded.preview}"
    padding: "24px"
---

# Design System: VKR Portfolio and Admin

## Overview

**Creative North Star: "Existing VKR admin workspace"**

The private admin inherits the portfolio's blue accent and Inter typography in a dark, compact working environment. Borders and restrained controls organize editing, review, and delivery. This is a descriptive record of the incumbent world, not a new identity or a public portfolio redesign.

The public root remains light paper, while dark bands locally scope their own palette. The supplied VKR Word template separately controls letter identity: its graphics, footer, contact details, and formatting remain document assets rather than interface decoration.

**Key Characteristics:**
- Locally scoped light and dark color roles.
- Inter interface typography and small, nearly square controls.
- Borders and tonal surfaces rather than admin card shadows.
- White document pages inside a navy preview container.

Evidence: `app/globals.css`, `tailwind.config.ts`, `components/AdminNav.tsx`, `components/LetterComposer.module.css`, `components/LetterComposer.tsx`, `app/admin/letters/page.tsx`, and `app/admin/reviews/page.tsx`. Product authority: `PRODUCT.md`; surface direction: `.impeccable/surfaces/app-admin-letters-page-tsx.md`. This record samples the admin and global primitives; it does not exhaustively prescribe public component layouts.

## Colors

Blue supplies the shared accent; neutral roles change with the containing surface.

### Primary
- **Public Accent / Public Accent Deep:** links and emphasis on light surfaces.
- **Admin Accent / Admin Accent Deep:** active navigation, primary actions, caret, and focus treatment within dark scopes.
- **Admin Button Hover:** the letter primary action's brighter hover state.

### Neutral
- **Public Background, Secondary, Tertiary, Card:** root paper and light surface layers; Public Ink, Secondary Text, Muted, and Border complete that scope.
- **Admin Background, Secondary, Tertiary, Card:** dark scope layers. Admin Ink, Secondary Text, and Muted supply a descending text hierarchy; Admin Border divides fields and sections.
- The PDF preview uses white document canvases against a local gray surround. Its one-off preview/status colors are implementation details, not a new global neutral ramp.

**The Scoped Palette Rule.** Resolve semantic CSS variables in their containing light or dark scope; a root light value is not the admin value.

## Typography

**Display and Body Font:** Inter, with system-ui and sans-serif fallbacks. There is no separate admin display face. UI label utilities enable tabular figures; the character counter explicitly uses tabular numerals.

### Hierarchy
- **Headline:** the letters heading uses the narrow headline role, changing to headline-wide at the small Tailwind breakpoint. The incumbent reviews heading uses the same narrow size with bold weight (700).
- **Title:** semibold section titles identify editor, preview, and delivery.
- **Body:** regular page introductions use the body role.
- **Input:** editable text uses the input role; the large letter body increases line-height (1.8).
- **Label and Action:** compact mixed-case labels and semibold actions remain distinct by weight.
- **Help:** muted guidance uses the help role, with line length capped at 72ch in the composer.

**The Document Identity Rule.** Keep the interface in Inter. Word retains the supplied Arial template; generated PDF uses bundled Arial-compatible Arimo with the template's header and footer media.

## Layout

The general public wrapper is centered with width `min(1200px, 92%)`. Admin review management uses a narrower centered container (768px maximum). Letters uses a centered workspace (1440px maximum), with page padding of 16px horizontally and 24px vertically, increasing to 32px at the small breakpoint (640px).

The letter workspace has desktop columns in a 1:1.16 ratio with a 40px gap. Editing occupies the left top, delivery the left bottom, and preview spans both rows on the right. At 1100px and below, columns become equal with a 24px gap. At 800px and below, the DOM and visual order are editing, preview, then delivery; the preview stops being sticky and the gap becomes 32px.

Detail fields use two columns, one column between 801px and 1100px, two columns again when the workspace stacks, and one column at 420px and below. Actions wrap rather than overflow. Preview padding steps from 24px to 18px to 16px; its scrollable PDF viewport limits tall documents without shrinking the entire editor.

## Elevation & Depth

The documented admin surfaces use tonal layering and borders, with no box shadows. The preview is a navy container around a lighter document surround and white PDF canvases. Its desktop position is sticky (24px from the top), not a floating overlay. The public stylesheet separately contains native glow, lift, and spotlight effects; this record does not ban those effects across the portfolio.

## Shapes

Admin controls and letter fields have subtly softened corners using the control radius. The preview's larger radius is local to that container. Login panels and section rules retain simple bordered geometry. Global keyboard focus outlines are square, two pixels wide, and offset by two pixels; the outline is not a new control shape.

## Components

### Buttons

Compact, explicit actions. Primary actions use blue with dark ink; secondary actions use transparent fill, light text, and a one-pixel semantic border. Text actions use secondary text with smaller horizontal padding. Controls have a minimum height of 44px. Primary hover brightens; secondary hover adds the card background and accent border; text hover adopts the accent. Color transitions take 150ms. Disabled actions reduce opacity to 0.45 and use a not-allowed cursor. Global focus-visible treatment applies. Reduced motion removes these transitions.

### Cards / Containers

Login panels are bordered dark-card surfaces with 24px padding, increasing to 32px on the letters login at the small breakpoint. The letter preview uses its documented container variant. Editor and delivery sections use separators rather than wrapping every section in another card.

### Inputs / Fields

Visible labels sit 8px above full-width fields. Fields use dark card fill, semantic borders, the control radius, 12px padding, and a minimum height of 46px. Textareas resize vertically; the main letter body starts at 290px minimum height. Placeholder text uses muted color; keyboard focus uses the global outline. Fields use the dark native color scheme.

### Navigation

The admin navigation is a wrapping row with 24px horizontal gaps and 8px vertical gaps, a bottom divider, 20px bottom padding, and 32px bottom margin. Links have a 44px minimum height. Active links are semibold blue and underlined; inactive links use secondary text and gain an underline on hover. The public portfolio link moves to the right from the small breakpoint.

### Letter Preview and Delivery

The preview displays the actual generated PDF, with empty, generating, stale, failure, and ready states. Download actions remain above its document viewport. Long documents retain multiple pages. Delivery shows the recipient before a separate send action; errors are alerts, and progress/results are status messages. WhatsApp explains file-sharing support and offers a download-and-attach fallback. These behaviors belong to the letters surface, not every admin form.

## Do's and Don'ts

### Do:
- **Do** use the containing scope's semantic color variables.
- **Do** preserve visible field labels, keyboard focus, and the existing minimum action heights.
- **Do** retain the supplied document identity in exported letters.
- **Do** preserve editing, preview, then delivery order when the letter workspace stacks.

### Don't:
- **Don't** apply the admin dark palette to the public root as part of an admin extension.
- **Don't** treat the preview container radius as a universal card radius.
- **Don't** replace template graphics or document typography with interface styling.

Not canonized or repaired: the pre-existing `app/globals.css` banner calls the system a blue dark theme and lists obsolete background/surface values; the actual root and dark-scope declarations govern this record. This documentation-only pass leaves that comment untouched.
