---
name: TeamFlow Clay-Brutalist Maximalist Workspace
description: Tactile matte ceramic claymorphism fused with color-blocked maximalism and espresso-ink brutalist framing for real-time engineering workspaces.
colors:
  paper-50: "#F4EFE6"
  paper-100: "#E7DFD1"
  paper-200: "#D6CCB9"
  surface: "#FFFFFF"
  ink: "#141210"
  ink-600: "#4E4940"
  ink-500: "#625C51"
  signal: "#FF521B"
  signal-600: "#E23E0A"
  forest-500: "#16855A"
  forest-100: "#C4ECD9"
  ochre-400: "#FFD23F"
  ochre-100: "#FFF1B8"
  cobalt-500: "#1D5FD6"
  cobalt-100: "#CFE2FF"
  peach-100: "#FFE0D6"
  crimson-500: "#D92D20"
typography:
  display:
    fontFamily: "Archivo Black, sans-serif"
    fontSize: "3.4rem"
    fontWeight: 400
    lineHeight: 1.03
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Archivo, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.5
  label:
    fontFamily: "Martian Mono, monospace"
    fontSize: "0.6875rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.05em"
  micro:
    fontFamily: "Martian Mono, monospace"
    fontSize: "0.625rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.05em"
rounded:
  md: "8px"
  lg: "12px"
  xl: "16px"
  "2xl": "24px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "10px 18px"
  button-ochre:
    backgroundColor: "{colors.ochre-400}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "10px 18px"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.2xl}"
    padding: "20px"
---

# Design System: TeamFlow Clay-Brutalist Maximalism

## Overview

**Creative North Star: "Sculpted Matte Ceramic & Ink"**

TeamFlow blends Brutalist clarity (`2px` `#141210` ink framing, solid offset drop shadows, crisp `Archivo Black` + `Martian Mono` type) with **Claymorphism** (sculpted `rounded-xl`/`2xl`/`3xl` squircle corners, top specular highlights, bottom tactile bevel lips, sunken ceramic input wells) and **Maximalism** (rich color-blocked matte fills in Ochre `#FFD23F`, Mint `#C4ECD9`, Sky `#CFE2FF`, and Peach `#FFE0D6`, overlapping rotated stamps, and interactive showcase modules).

**Key Characteristics:**
- Tactile squircle geometry (`rounded-lg` tags, `rounded-xl` buttons/inputs/avatars, `rounded-2xl` cards/chat bubbles, `rounded-3xl` hero panels/modals/drawers) replacing flat rigid `0px` boxiness while avoiding unfocused `rounded-full` pill clutter.
- Layered Clay-Brutalist shadows (`shadow-clay-xs` through `shadow-clay-xl`, plus recessed `shadow-clay-well` and depressed `shadow-clay-pressed`): each surface combines a solid `#141210` outer offset drop shadow with inner top white specular rim and bottom shaded clay bevel.
- Color-blocked maximalist hierarchy paired strictly with `#141210` high-contrast ink typography — zero neon glows, zero purple/violet gradients, and zero backdrop blur chrome.

## Colors

Warm putty paper (`#F4EFE6`) and sunken ceramic trays (`#E7DFD1`) anchor colorful matte clay modules framed in espresso ink (`#141210`).

### Primary & Action
- **Signal Vermilion** (`#FF521B` / hover `#E23E0A`): Primary action CTAs, active sidebar destinations, focus highlights, urgent stage accents. Paired with `#141210` ink for sharp legibility.
- **Butter-Amber Ochre** (`#FFD23F` / tint `#FFF1B8`): Hero display highlights, active tab clay buttons, outgoing chat bubbles, showcase stamps, calendar milestones, and secondary highlights.

### Ceramic Tints & Semantic Fills
- **Matte Peach** (`#FFE0D6`): Stat cards, landing showcase tiles, notification unread highlights.
- **Botanical Mint** (`#C4ECD9` / `#16855A`): Completed states, Socket.IO online status, progress fills, healthy infrastructure telemetry.
- **Editorial Sky Cobalt** (`#CFE2FF` / `#1D5FD6`): In-review workflow column headers, workload/roster ledgers, database telemetry cards.
- **Crimson Alert** (`#FEECEB` / `#D92D20`): Destructive confirmation icons, overdue warnings, validation errors.

### Neutral
- **Putty Paper Canvas** (`#F4EFE6`): Primary viewport ground.
- **Sunken Ceramic Tray** (`#E7DFD1`): Sidebar body, Kanban lanes, input wells, chat directory.
- **Matte White Ceramic** (`#FFFFFF`): Primary form cards, stat windows, incoming chat bubbles, elevated tables.
- **Espresso Ink** (`#141210` / `#4E4940` / `#625C51`): All headings, borders (`2px`), solid offset shadows, and accessible secondary/muted labels.

## Typography

**Display Font:** `Archivo Black` (fallback `sans-serif`)
**Body & UI Font:** `Archivo` (weights `400..800`, fallback `system-ui, sans-serif`)
**Data & Mono Font:** `Martian Mono` (weights `400..700`, fallback `monospace`)

### Hierarchy
- **Display** (`400`, `2.25rem–3.4rem`, `line-height: 1.03`): Hero headlines and KPI values.
- **Headline** (`800`, `1.25rem–1.875rem`, `line-height: 1.15`): Page headings and card titles.
- **Body** (`500`, `0.875rem`, `line-height: 1.5`): Descriptions, comments, and chat bubbles.
- **Label / Telemetry** (`700`, `0.625rem–0.75rem`, uppercase, `Martian Mono`): Form field labels, stamps (`micro` `10px`), timestamps, and `tabular-nums` counters.

## Elevation & Clay Depth

- **`clay-xs`** (`2px 2px #141210` + inner bevel): Compact controls, avatar frames, badges, task cards, corner stamps.
- **`clay-sm`** (`4px 4px #141210` + inner bevel): Primary buttons, stat widgets, project cards, chat bubbles.
- **`clay-md`** (`5px 5px #141210` + inner bevel): Kanban columns, ledger cards, dropdowns, floating toasts.
- **`clay-lg`** (`7px 7px #141210` + inner bevel): Full dashboards tables, team comms container, error screens.
- **`clay-xl`** (`9px 9px #141210` + inner bevel): Modals, drawers, split auth poster cards, landing showcase.
- **`clay-well`** (`inset 3px 3px rgba(20,18,16,0.12)` + inner highlight): Text inputs, search wells, progress tracks, tab trays.
- **`clay-pressed`**: Active depressed state on click.

## Do's and Don'ts

### Do:
- **Do** use colorful matte ceramic tints (`bg-ochre-100`, `bg-forest-100`, `bg-cobalt-100`, `bg-peach-100`) contrasted with white inset windows and `#141210` borders.
- **Do** preserve `shadow-clay-well` sunken wells inside inputs, progress bars, and switcher trays so elevated clay cards pop against recessed controls.
- **Do** portal all overlays (`Modal`, `Drawer`, `SearchModal`) directly to `document.body` (`z-[9998]`–`z-[10000]`).

### Don't:
- **Don't** introduce neon purple/violet gradients, radial/linear CSS background washes, `backdrop-blur` glassmorphism, or `rounded-full` button bloat.
- **Don't** add small uppercase eyebrow labels above `<h1>`/`<h2>` headings.
- **Don't** swap fonts away from `Archivo Black`, `Archivo`, and `Martian Mono`.
