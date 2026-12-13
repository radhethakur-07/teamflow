---
name: TeamFlow Brutalist Workspace
description: Raw drafting paper and signal vermilion Neo-Brutalist Utilitarian design system for real-time engineering workspaces.
colors:
  paper-50: "#F4F1EA"
  paper-100: "#E8E3D8"
  paper-200: "#D8D1C2"
  surface: "#FFFFFF"
  ink: "#111111"
  ink-600: "#494640"
  ink-500: "#5E5A52"
  signal: "#FF4D00"
  signal-600: "#E04300"
  forest-500: "#147D52"
  forest-50: "#E7F5EE"
  ochre-400: "#FFD029"
  ochre-500: "#F5B700"
  cobalt-500: "#0047AB"
  crimson-500: "#D92D20"
typography:
  display:
    fontFamily: "Archivo Black, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 400
    lineHeight: 0.98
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
  none: "0px"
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
    rounded: "{rounded.none}"
    padding: "10px 16px"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "10px 16px"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "20px"
---

# Design System: TeamFlow Brutalist Workspace

## Overview

**Creative North Star: "The Structural Drafting Ledger"**

TeamFlow rejects decorative corporate softness, dark neon chrome, frosted glass overlays, and rounded pill clutter in favor of honest Neo-Brutalist mechanical clarity. Unbleached drafting paper (`#F4F1EA`) anchors the workspace, crisp white ledger cards (`#FFFFFF`) hold high-density operational views, and unbroken `2px` jet-black ink strokes (`#111111`) separate every panel, form, table cell, and Kanban lane.

**Key Characteristics:**
- Zero corner rounding (`0px` globally across all Tailwind radius tokens, buttons, cards, badges, avatars, inputs, scrollbars, and progress meters).
- Mechanical depth conveyed exclusively through solid `0px`-blur offset shadows (`box-shadow: 2px..8px #111111`) that physically depress when pressed.
- Deliberate color restraint: Signal Vermilion (`#FF4D00` paired with high-contrast black ink `5.67:1`) directs primary action, backed strictly by Forest (`#147D52`), Ochre (`#FFD029`), Cobalt (`#0047AB`), and Crimson (`#D92D20`) — zero purples or gradients.

## Colors

High-contrast daytime drafting paper paired with jet ink and strict industrial signal accents.

### Primary
- **Signal Vermilion** (`#FF4D00` / hover `#E04300`): Primary action buttons, active sidebar tab highlights, active step indicators, urgent warning beacons, and focus outlines. Text over `#FF4D00` is `#111111` ink for `>= 4.5:1` contrast compliance.

### Secondary & Semantic Signals
- **Forest Signal** (`#147D52` / tint `#E7F5EE`): Completed project/task states, live Socket.IO connected markers, and progress fill bars.
- **Drafting Ochre** (`#FFD029` / `#F5B700`): Calendar milestone stamps, in-progress states, fallback avatar initials tiles, and high-priority badges.
- **Blueprint Cobalt** (`#0047AB`): In-review Kanban stage header and infrastructure telemetry accents.
- **Crimson Alert** (`#D92D20` / tint `#FEECEB`): Destructive confirmations, overdue indicators, and validation errors.

### Neutral
- **Drafting Paper Canvas** (`#F4F1EA`): Primary viewport and authenticated workspace canvas.
- **Concrete Well** (`#E8E3D8`): Sidebar surface, table headers, modal title bars, and inactive Kanban lanes.
- **Pressed Cardstock** (`#D8D1C2`): Loading skeletons and subtle structural dividers.
- **Ledger Surface** (`#FFFFFF`): Elevated cards, inputs, modals, drawers, and active rows.
- **Jet Ink** (`#111111`): All primary headings, body ink, borders (`2px`), and hard offset shadows.

### Named Rules
**The Zero-Purple & Zero-Gradient Rule.** Never introduce purple, violet, neon glow, radial gradients, or linear-gradient surface washes anywhere in TeamFlow. Color enters strictly as flat ink planes bounded by `#111111` strokes.

## Typography

**Display Font:** `Archivo Black` (fallback `sans-serif`)
**Body & UI Font:** `Archivo` (weights `400..800`, fallback `system-ui, sans-serif`)
**Data & Mono Font:** `Martian Mono` (weights `400..700`, fallback `monospace`)

**Character:** Monumental flat-terminal Swiss neo-grotesque headlines anchored against `Martian Mono` tabular telemetry for counts, dates, IDs, OTP codes, and status logs.

### Hierarchy
- **Display** (`400`, `2.25rem–3.75rem`, `line-height: 0.98`): Hero headlines, KPI values, and primary welcome banners.
- **Headline** (`800`, `1.25rem–1.875rem`, `line-height: 1.15`): Page headings and section headers (`letter-spacing: -0.025em`, uppercase).
- **Title** (`700–800`, `0.875rem–1rem`): Card titles, modal titles, and column headings.
- **Body** (`500`, `0.875rem`, `line-height: 1.5`): Descriptions, comments, and chat messages.
- **Label / Telemetry** (`700`, `0.625rem–0.75rem`, uppercase, `Martian Mono`): Form field labels, table column headers, status stamps (`micro` `10px`), timestamps, and numeric counts (`tabular-nums`).

## Layout

Sticky collapsed-capable left sidebar (`w-64` expanded / `w-16` collapsed) framed by `border-r-2 border-ink`, sticky top header (`border-b-2 border-ink`), and `max-w-7xl` responsive workspace container (`p-4 md:p-8`). Dense ledger tables and two-column panels divide rows cleanly with `divide-y-2 divide-ink` rather than nested floating cards.

## Elevation & Depth

Brutalist surfaces sit flat on `#F4F1EA` when passive (table rows, well blocks) and lift via solid zero-blur offset block shadows when interactive or portaled above the page.

### Shadow Vocabulary
- **`brutal-xs`** (`box-shadow: 2px 2px 0px 0px #111111`): Buttons, focused inputs, search bar, task cards, message bubbles.
- **`brutal-sm`** (`box-shadow: 3px 3px 0px 0px #111111`): Stat widgets, project cards, confirm banners.
- **`brutal-md`** (`box-shadow: 4px 4px 0px 0px #111111`): Kanban columns, ledger tables, dropdown panels, toasts.
- **`brutal-lg`** (`box-shadow: 6px 6px 0px 0px #111111`): Modals, popovers, team chat shell.
- **`brutal-xl`** (`box-shadow: 8px 8px 0px 0px #111111`): Hero showcase specimen, auth containers, command search modal.

## Shapes

Every `rounded-*` scale token in `tailwind.config.js` resolves to `0px`. Containers, avatars, checkboxes, toggle switches, progress bars, scrollbars, and rectangular status tags maintain sharp `90deg` corners bordered in `2px solid #111111`.

## Components

### Buttons
- **Shape:** Sharp rectangle (`0px`), uppercase `Archivo` `700` typography, `2px solid #111111`.
- **Primary:** `#FF4D00` background, `#111111` ink text, `2px 2px 0 #111111` shadow, lifts `1px` on hover and depresses flush on click.
- **Secondary / Ink / Danger:** `#FFFFFF` / `#111111` / `#D92D20` solid fills preserving identical stroke and tactile displacement physics.

### Stamped Tags (`Badge`)
- **Style:** Sharp rectangular `0px` frame (`border-2 border-ink`), `Martian Mono` uppercase text. Strictly reserved for real status, priority, role tier, or unread counters—never empty decoration.

### Cards & Overlays
- **Cards:** Solid `#FFFFFF`, `border-2 border-ink`, header strips (`#E8E3D8`) separated by `border-b-2 border-ink`.
- **Modals, Drawers & Search:** Portaled directly to `document.body` (`z-[9998]`–`z-[9999]`) over an opaque `#111111/75` scrim (zero backdrop blur).

### Inputs & Controls
- **Style:** `border-2 border-ink` on crisp `#FFFFFF` with `focus-visible:outline` in `#FF4D00`; error state shifts border to `#D92D20` with inline `ERR:` diagnostic text.

## Do's and Don'ts

### Do:
- **Do** separate adjacent rows and grid cells with shared `2px solid #111111` structural rules instead of nesting shadowed cards inside cards.
- **Do** use `tabular-nums` in `Martian Mono` on all percentages, counters, latencies, and dates.
- **Do** portal all floating modals, drawers, and command palettes directly to `document.body` over opaque scrims.

### Don't:
- **Don't** add `rounded-full` pill clutter, gradient backgrounds, frosted-glass `backdrop-blur`, neon glows, or purple accents.
- **Don't** place small tracked uppercase eyebrow labels above `<h1>`/`<h2>` page headings.
- **Don't** replace project fonts with generic defaults (`Inter`, `Plus Jakarta Sans`, `DM Sans`, `Space Grotesk`).
