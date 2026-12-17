---
name: Simulateur Assurance Vie et CEA
description: Relevé de banque privée pour l'économie d'impôt en Tunisie (assurance vie et CEA)
colors:
  ink-navy: "#15335c"
  ink-navy-deep: "#0f284a"
  savings-green: "#0a7a52"
  cea-ochre: "#a0670f"
  loss-red: "#b42318"
  desk-grey: "#eef1f4"
  sheet-white: "#ffffff"
  sheet-tint: "#f5f7f9"
  rule-light: "#dce2e8"
  rule-strong: "#c3ccd6"
  text-ink: "#0e1b2c"
  text-secondary: "#344255"
  text-muted: "#5b6878"
  night-desk: "#0b1320"
  night-sheet: "#111c2b"
  night-ink-light: "#9dbbe6"
  night-fill: "#2f5c99"
typography:
  display:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "clamp(24px, 2.6vw, 32px)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  figure:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "clamp(28px, 2.8vw, 38px)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "16.5px"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 700
    letterSpacing: "0.05em"
rounded:
  sm: "4px"
  md: "8px"
  lg: "10px"
  xl: "12px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "18px"
  lg: "22px"
components:
  button-primary:
    backgroundColor: "{colors.ink-navy}"
    textColor: "{colors.sheet-white}"
    rounded: "{rounded.md}"
    height: "44px"
    padding: "0 16px"
  button-primary-hover:
    backgroundColor: "{colors.ink-navy-deep}"
  button-secondary:
    backgroundColor: "{colors.sheet-white}"
    textColor: "{colors.text-ink}"
    rounded: "{rounded.md}"
    height: "44px"
  input-field:
    backgroundColor: "{colors.sheet-white}"
    textColor: "{colors.text-ink}"
    rounded: "{rounded.md}"
    height: "48px"
  card-sheet:
    backgroundColor: "{colors.sheet-white}"
    rounded: "{rounded.lg}"
    padding: "22px"
  letterhead:
    backgroundColor: "{colors.ink-navy}"
    textColor: "{colors.sheet-white}"
    rounded: "{rounded.lg}"
    padding: "26px 30px"
---

# Design System: Simulateur Assurance Vie et CEA

## Overview

**Creative North Star: "Le relevé de banque privée"**

The simulator reads like a private-bank statement handed across an agency desk: white sheets on a cool grey desk, hairline rules, and figures set in tabular numerals that are read before anything else. One ink, bleu nuit, signs the brand and every action. Vert sapin is reserved for money the client keeps. Nothing glows, floats or moves unless it explains a change of state.

The system serves two audiences at once, advisers presenting to a client and taxpayers alone on a phone, so it favours calm, precise, institutional surfaces over expression. The incumbent look it replaced (gradients, glass, aurora, glowing tiles) is deliberately absent.

**Key Characteristics:**
- Flat white sheets, 1px rules, 8-10px corners, almost no shadow.
- A single navy ink for brand, primary actions and selection.
- Green only for savings and gains, ochre for the CEA and cautions, red for losses.
- Public Sans everywhere, tabular figures, uppercase 12px labels on statement figures.
- A navy letterhead band opens the page; the saving is the first line of the results.

## Colors

### Primary
- **Bleu nuit** (`ink-navy`, #15335c): letterhead band, primary buttons, selected segments, slider fill, median curve, focus ring. Hover deepens to `ink-navy-deep`. The agency colour setting replaces this ink at run time (contrast checked to 4.5:1 against white).

### Secondary
- **Vert sapin** (`savings-green`, #0a7a52): the tax saving, gains, the optimal amount, best values in comparisons, the dynamic scenario.
- **Ocre** (`cea-ochre`, #a0670f): the CEA product, the prudent scenario, warnings and stress tests.
- **Rouge** (`loss-red`, #b42318): losses, deductions removed, errors.

### Neutral
- **Bureau** (`desk-grey`, #eef1f4) page ground; **Feuille** (`sheet-white`) surfaces; `sheet-tint` (#f5f7f9) for nested panels; rules `rule-light` / `rule-strong`; text `text-ink`, `text-secondary`, `text-muted`.
- Dark theme "Encre": `night-desk` ground, `night-sheet` surfaces, `night-ink-light` for ink used as text, `night-fill` for filled actions.

### Named Rules
**The Green Is Money Rule.** Green appears only on amounts the client saves or gains; it is never decorative.
**The One Ink Rule.** Navy is the only brand colour in the interface; there are no gradients between colours anywhere in the app.

## Typography

**Display and body font:** Public Sans (variable, self-hosted, SIL OFL), system-ui fallback; Arabic falls back to Segoe UI / Tahoma / Noto Sans Arabic.

### Hierarchy
- **Display** (700, clamp 24-32px, 1.15): page title in the letterhead.
- **Figure** (700, clamp 28-38px, tabular): statement figures (saving, reduction rate); units at 0.42em in muted text.
- **Title** (700, 16.5px): card titles.
- **Body** (400, 15px, 1.5): text and rows; tabular figures enabled globally.
- **Label** (700, 12px, uppercase, 0.05em): statement labels, sidebar groups, table headers (11px).

### Named Rules
**The Tabular Figures Rule.** Every amount is set in tabular numerals and right-aligned in tables so columns read like a ledger.

## Layout

Letterhead band, then a two-column desk on wide screens: entry sheet (330-420px) on the left, results statement on the right; one column below 1080px. A fixed sidebar of sections from 1280px, a bottom sheet with a "Rubriques" button below. Cards stack with an 18-20px gap; card heads are separated from content by a hairline. Mobile keeps a 16px gutter and works down to 320px.

## Elevation & Depth

Depth comes from rules and tints, not shadows. Sheets carry `0 1px 2px rgba(14,27,44,.06)`; floating layers (menus, tooltips, toasts, palette) carry a short pop shadow `0 6px 14px -6px rgba(14,27,44,.3)`; dialogs `0 10px 20px -10px`. No glows, no blur, no glass.

## Shapes

Corners 4px (badges, keys, small icon tiles), 8px (buttons, inputs, panels), 10px (cards, letterhead), 12px (dialogs). Bars and gauges are square-ended (2px radius). Pills are not used except for the shared Orbite blocks.

## Components

### Buttons
Primary: navy fill, white text, 8px corners, 44px (36px small); hover deepens, press moves down 1px. Secondary: white with a strong rule. Toolbar tools are text buttons (no border) under a hairline, quieter than the three primary report actions.

### Cards / Containers
White sheet, 1px rule, 10px corners, 22px padding (16px on mobile); head with a 34px tinted icon tile and a hairline below. The results statement joins two figures in one sheet split by a vertical rule.

### Inputs / Fields
White field with a strong rule, 48px, 8px corners; focus switches to a navy border plus a 3px ring. Segmented controls are a tinted track with a navy-filled selected segment.

### Navigation
Topbar: white with a bottom rule. Sidebar: white sheet, current section marked by a navy tint and bold label, live values under labels.

### Letterhead (signature)
Navy band with the title, lead, barème badge (outlined) and the guided-simulation (white) and install (outlined) actions.

## Do's and Don'ts

### Do:
- Do lead every result with the figure, in tabular numerals.
- Do use navy for actions and selection, green only for money saved.
- Do separate with 1px rules and tints before reaching for a shadow.

### Don't:
- Don't use gradients, glass, blur, glows or animated backgrounds.
- Don't put a coloured stripe on the side of a card, list item or callout.
- Don't add a kicker or eyebrow label above a heading.
- Don't animate anything that does not explain a change of state.
