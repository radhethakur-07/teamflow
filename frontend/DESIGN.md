---
name: TeamFlow
description: Studio-grade collaborative workspace built on Warm Bone mineral surfaces, Crimson Vermilion actions, Petrol Teal signals, and Syne display typography.
colors:
  vermilion-primary: "#93000B"
  vermilion-deep: "#720008"
  vermilion-tint: "#F6E1DF"
  petrol-secondary: "#0F4C5C"
  petrol-deep: "#0A3844"
  petrol-tint: "#E1ECEF"
  petrol-light: "#B7D5DD"
  moss-success: "#1F4430"
  moss-tint: "#E4ECE5"
  ochre-warning: "#6D4607"
  ochre-tint: "#F5E7C8"
  warm-bone: "#F7F2EB"
  stone-paper: "#FAF7F2"
  stone-100: "#F1EAE0"
  stone-200: "#EAE1D5"
  stone-300: "#DED2C2"
  stone-border: "#D5CBB8"
  stone-400: "#C5B8A5"
  obsidian-ink: "#141210"
  ink-body: "#312C26"
  ink-muted: "#635B52"
typography:
  display:
    fontFamily: '"Syne", system-ui, sans-serif'
    fontSize: "clamp(2.35rem, 4.4vw, 3.9rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  headline:
    fontFamily: '"Syne", system-ui, sans-serif'
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  title:
    fontFamily: '"Instrument Sans", system-ui, sans-serif'
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "-0.01em"
  body:
    fontFamily: '"Instrument Sans", system-ui, sans-serif'
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  mono:
    fontFamily: '"Spline Sans Mono", monospace'
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.06em"
  telemetry:
    fontFamily: '"Spline Sans Mono", monospace'
    fontSize: "11px"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.06em"
  telemetry-sm:
    fontFamily: '"Spline Sans Mono", monospace'
    fontSize: "10.5px"
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: "0.06em"
  telemetry-xs:
    fontFamily: '"Spline Sans Mono", monospace'
    fontSize: "10px"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "0.08em"
  wordmark-sm:
    fontFamily: '"Syne", system-ui, sans-serif'
    fontSize: "17px"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.03em"
rounded:
  bar: "4px"
  arch: "6px"
  control: "8px"
  panel: "10px"
  card: "12px"
spacing:
  xs: "6px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  section: "64px"
components:
  button-primary:
    backgroundColor: "{colors.vermilion-primary}"
    textColor: "{colors.warm-bone}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "10px 20px"
  button-primary-hover:
    backgroundColor: "{colors.vermilion-deep}"
  button-petrol:
    backgroundColor: "{colors.petrol-secondary}"
    textColor: "{colors.warm-bone}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "10px 20px"
  button-secondary:
    backgroundColor: "{colors.stone-100}"
    textColor: "{colors.obsidian-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "10px 20px"
  tag-petrol:
    backgroundColor: "{colors.petrol-tint}"
    textColor: "{colors.petrol-deep}"
    typography: "{typography.mono}"
    rounded: "{rounded.arch}"
    padding: "4px 10px"
  card-stone:
    backgroundColor: "{colors.stone-100}"
    textColor: "{colors.obsidian-ink}"
    rounded: "{rounded.card}"
    padding: "20px"
  input-field:
    backgroundColor: "{colors.stone-paper}"
    textColor: "{colors.obsidian-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "10px 14px"
---

# Design System: TeamFlow

## Overview

**Creative North Star: "The Architectural Studio Ledger"**

TeamFlow rejects clinical pure-white dashboards, dark-mode neon gradients, and decorative pill clutter in favor of a warm architectural ledger built for software and product delivery teams. Every view sits on Warm Bone paper (`#F7F2EB`) partitioned by stepped mineral stone surfaces (`#F1EAE0` and `#EAE1D5`), hairline stone rules, and deliberate high-contrast Deep Ink (`#141210`) bands where comparison clarity or urgency demands authority.

Actions carry unmistakable typographic and chromatic weight: Crimson Vermilion (`#93000B`) stamps primary commits and overdue deadlines, while Petrol Teal (`#0F4C5C`) anchors secondary navigation, focus indicators, and technical telemetry. Headings lock in self-hosted geometric `Syne`, working controls read smoothly in `Instrument Sans`, and tabular counts, sprint telemetry, and command hints render crisply in `Spline Sans Mono`.

**Key Characteristics:**
- Tactile Warm Bone (`#F7F2EB`) ground with stepped `#F1EAE0` / `#EAE1D5` mineral stone depth layers instead of `#FFFFFF` cards or blurry glass backdrops.
- Oversized modular geometric `BrandEmblem` (`40px` mobile / `44px` desktop) paired with a bold `Syne` wordmark in a sticky masthead and collapsible sidebar rail.
- Architectural `6px`–`12px` corner discipline across buttons (`8px`), micro-labels (`6px`), segmented tracks (`10px`), and cards (`12px`), banning ornamental `rounded-full` pills.
- Orchestrated studio transitions (`cubic-bezier(0.16, 1, 0.3, 1)`) keeping elements visible from rest and honoring `prefers-reduced-motion: reduce`.

## Colors

The palette balances sunlit mineral paper warmth against high-contrast editorial ink and disciplined vermilion/petrol signal accents.

### Primary
- **Crimson Vermilion** (`#93000B`): Primary actions (`Create Workspace`, `New Task`), active overdue badges, native text `::selection`, and input carets. Deepens to `#720008` on hover and pairs with `#F6E1DF` tint for soft active counters.

### Secondary
- **Petrol Teal** (`#0F4C5C`): Secondary action buttons (`Open Live Demo`), `2px` `:focus-visible` outlines, anchor underline accents, and live chat/milestone indicators. Pairs with `#0A3844` deep ink and `#E1ECEF` tint (and `#B7D5DD` light petrol on `#141210` dark comparison bands).

### Tertiary
- **Moss Green** (`#1F4430`) & **Moss Tint** (`#E4ECE5`): Completed milestone states and positive completion indicators inside cards and Kanban columns.
- **Ochre Amber** (`#6D4607`) & **Ochre Tint** (`#F5E7C8`): Non-urgent review warnings, approaching due dates, and workspace storage thresholds.

### Neutral
- **Warm Bone** (`#F7F2EB`): Primary application canvas across public landing views, authenticated workspaces, and sticky mastheads (`95%` opacity with light backdrop filter).
- **Light Paper** (`#FAF7F2`): Elevated card wells, form inputs, and dropdown menus rising slightly off Warm Bone or Stone surfaces.
- **Stepped Stone 100 / 200 / 300** (`#F1EAE0` / `#EAE1D5` / `#DED2C2`): Workspace sidebar rail, tour containers, table headers, and segmented control tracks.
- **Stone Hairlines** (`#D5CBB8` / `#C5B8A5`): Default `1px` partition borders (`* { border-color: #D5CBB8 }`) and crisp structural dividers.
- **Obsidian Ink** (`#141210`): High-contrast dark comparison band, active navigation item fills, urgent workspace headers, and primary headlines (`>14:1` contrast against Warm Bone).
- **Warm Ink 700 / 500** (`#312C26` / `#635B52`): Body copy and secondary metadata tinted in warm charcoal rather than cool neutral gray.

### Named Rules
**The Warm Ground Rule.** Pure `#FFFFFF` surfaces and cool blue-gray (`slate` / `indigo`) neutrals never appear anywhere in the interface; light elevation steps from `#F7F2EB` to `#FAF7F2` (`50`), while recessed compartments step down to `#F1EAE0` (`100`) and `#EAE1D5` (`200`).

**The High-Contrast Band Rule.** Obsidian Ink (`#141210`) with Warm Bone text is reserved strictly for purposeful architectural contrast (dark comparison tables, active sidebar links, primary dark `BrandEmblem`, and urgent priority queues) so it anchors hierarchy without turning TeamFlow into a dark-mode template.

## Typography

**Display Font:** `"Syne"` (self-hosted WOFF2, weights `600–800`) with `system-ui, sans-serif` fallback.
**Body Font:** `"Instrument Sans"` (self-hosted WOFF2, weights `400–700`) with `system-ui, sans-serif` fallback.
**Label/Mono Font:** `"Spline Sans Mono"` (self-hosted WOFF2, weights `400–700`) with `monospace` fallback.

**Character:** Wide geometric tension in `Syne` establishes unmistakable editorial authority on display headlines and modal titles, while `Instrument Sans` keeps dense Kanban cards, forms, and chat threads calm and scannable, and `Spline Sans Mono` aligns dates, counts, and keyboard shortcuts.

### Hierarchy
- **Display** (`800`, `clamp(2.35rem, 4.4vw, 3.9rem)`, `1.02` line-height, `-0.035em` tracking): Landing hero `<h1>` with `text-wrap: balance`.
- **Headline** (`700`, `1.875rem–2.25rem`, `1.1` line-height, `-0.03em` tracking): Section `<h2>` headings (`Syne`) and brand wordmark.
- **Title** (`600–700`, `1.125rem–1.5rem`, `1.25–1.35` line-height): Card `<h3>` headers (`Instrument Sans` or `Syne` on featured bento tiles) and modal titles.
- **Body** (`400–500`, `0.875rem–1.0625rem`, `1.5–1.6` line-height, `54ch–72ch` max measure): Paragraph copy, descriptions, and chat bubbles with `text-wrap: pretty`.
- **Label / Telemetry** (`500`, `10px–12px` across `.tabular-nums` roles `telemetry-xs`, `telemetry-sm`, `telemetry`, `mono`, `0.06em–0.14em` tracking, uppercase mono): Stage counts (`03`, `15`), `Due Today` status badges, shortcut chips (`Ctrl K`), and attachment byte readouts (`2.4 MB`).

### Named Rules
**The Direct Heading Rule.** Headings speak directly without pre-heading kickers, decorative section numbers (`01 /`), or uppercase eyebrow labels placed above titles; contextual cues (`Sample sprint pulse`) sit directly underneath the heading as calm metadata.

## Layout

Landing views anchor to a centered `1280px` (`max-w-7xl`) grid with horizontal gutters of `20px` mobile, `32px` tablet (`sm: 640px`), and `48px` desktop (`lg: 1024px`). Section bands alternate between Warm Bone (`#F7F2EB`), Stepped Stone (`#F1EAE0`), and Obsidian Ink (`#141210`) using generous vertical padding (`56px–64px` standard bands, `64px–96px` comparison and closing bands).

Authenticated application views pair a persistent Stepped Stone (`#F1EAE0`) left navigation rail on `md` (`768px+`, collapsible between full sidebar width and compact icon rail, shifting into an overlay drawer on `<768px`) with a scrollable Warm Bone main canvas (`max-w-7xl mx-auto`, `16px` mobile padding expanding to `32px` on `md+`) and sticky top utility bar. Asymmetric grids (`12`-column bento `7/5` + `5/7` on landing; responsive Kanban lanes and split chat directory/thread panes in app) prevent uniform repetitive boxes.

## Elevation & Depth

Depth is expressed primarily through tonal stone stepping (`#F7F2EB` canvas -> `#F1EAE0` well -> `#EAE1D5` track, separated by `1px` `#D5CBB8` / `#C5B8A5` hairlines). Ambient shadows use warm ink opacity (`rgba(20, 18, 16, ...)`) rather than cool black halos and engage subtly on containers, dropdowns, and overlays.

### Shadow Vocabulary
- **Micro Control (`xs`)** (`box-shadow: 0 1px 2px 0 rgba(20, 18, 16, 0.06)`): Primary buttons, active navigation items, active segmented tabs, and light cards.
- **Stepped Panel (`soft`)** (`box-shadow: 0 8px 24px -8px rgba(20, 18, 16, 0.10)`): Landing pulse card, tour frame, drawers, and elevated summary blocks.
- **Floating Popover (`elevated`)** (`box-shadow: 0 18px 42px -12px rgba(20, 18, 16, 0.18)`): Workspace switcher dropdown, header popovers, and skip links.
- **Dialog Overlay (`modal`)** (`box-shadow: 0 24px 56px -14px rgba(20, 18, 16, 0.28)`): Confirmation dialogs, `Ctrl K` global search palette, and task creation modals.

### Named Rules
**The Tonal Stepping First Rule.** Containers separate from the page through background tone shifts (`#F7F2EB` vs `#F1EAE0` / `#EAE1D5`) and `1px` warm borders at rest; nested sub-cards inside already bordered cards are flattened into direct hairline-divided rows.

## Shapes

Corner geometry follows a strict tight architectural progression (`6px–12px` everywhere) so controls feel engineered rather than soft or pill-shaped:
- **4px–6px (`bar` / `rounded-arch`)**: Internal progress bars (`4px`) and micro status tags (`Badge` at `6px`), counter chips, sidebar project markers, and active segmented tab buttons.
- **8px (`rounded-[8px]`)**: All `Button` variants, `Input` / `Select` / `Textarea` controls, navigation links, and attachment list rows.
- **10px (`rounded-panel`)**: Segmented control tracks (`tablist`), nested preview panes (`Chat` directory frame, `Calendar` grid wrapper), and menu panels.
- **12px (`rounded-card`)**: Outer `Card` containers, `#pulse-card`, Kanban columns/tour frames, and dialog shells.

## Components

### Buttons
Decisive, medium-density triggers (`rounded-[8px]`) with `font-semibold` tracking (`-0.01em`), crisp `1px` borders, `1px` press feedback (`active:translate-y-[1px]`), and `150ms` `cubic-bezier(0.16, 1, 0.3, 1)` transitions.
- **Shape:** Tight architectural corner (`8px` radius).
- **Primary (`variant="primary"`):** Crimson Vermilion (`#93000B`) fill, `#F7F2EB` Warm Bone text, `10px 20px` padding (`md`, `min-h-[42px]`; `sm` `8px 14px`; `lg` `12px 24px`), subtle `shadow-xs`.
- **Hover / Focus:** Shifts to deep `#720008` on hover; shows `2px` `#0F4C5C` Petrol ring offset by `2px` of `#F7F2EB` on keyboard focus.
- **Petrol / Secondary / Outline / Ghost:** Petrol (`#0F4C5C` with `#F7F2EB` text), Stone (`#F1EAE0` fill, `#C5B8A5` border), Outline (`#F7F2EB` fill, `#141210` border), and transparent Ghost (`hover:bg-stone-200/80`).

### Architectural Tags (`Badge`)
- **Style:** `Spline Sans Mono` uppercase (`10.5px–12px`), `0.06em` tracking, crisp `6px` corners (`rounded-[6px]`), `1px` tinted border (`4px 10px` padding), optional `6px` square status indicator (`rounded-[2px]`).
- **State:** Variants span `vermilion`, `petrol`, `stone`, `dark`, `moss`, and `ochre` (plus legacy semantic aliases mapped onto this palette without pill rounding).

### Cards / Containers
- **Corner Style:** `12px` (`rounded-card`).
- **Background:** Tone-mapped across `bone` (`#FAF7F2`), `stone1` (`#F1EAE0`), `stone2` (`#EAE1D5`), `petrol` (`#E1ECEF`), `vermilion` (`#FCF1F0`), and `dark` (`#141210`).
- **Shadow Strategy:** Flat `1px` border by default (`elevation="flat"`), scaling to `shadow-xs` / `shadow-soft` / `shadow-elevated` where hierarchy demands; interactive cards lift `-2px` (`hover:-translate-y-0.5`).
- **Border:** `1px` `#DED2C2` (`stone-300`), `#C5B8A5` (`stone-400`), or translucent accent borders (`border-petrol/30`, `border-vermilion/30`).
- **Internal Padding:** `16px` (`sm`), `20px` (`md`), `24px` (`lg`), or `0` (`none`).

### Inputs / Fields
- **Style:** `#FAF7F2` background, `1px` `#C5B8A5` border, `8px` radius, `10px 14px` padding (`14px` text size), `#857B70` placeholder text, and Crimson `#93000B` native caret.
- **Focus:** Background lightens cleanly to `#F7F2EB` while border shifts to `#0F4C5C` with a soft `2px` Petrol focus ring (`rgba(15, 76, 92, 0.15)`).
- **Error / Disabled:** Error states shift border and feedback text to `#93000B` (`rgba(147, 0, 11, 0.20)` focus ring); disabled fields step down to `#EAE1D5` with muted `#635B52` text.

### Navigation
- **Landing Masthead:** Sticky `72px` Warm Bone bar (`border-b border-stone-400`) pairing the `40px`/`44px` `BrandEmblem` and `Syne` wordmark with inline text anchors (`Workspace Tour`, `Capabilities`, `Architecture` hidden below `md`), single-row `Sign In`, and concise mobile primary button (`Start Free` below `sm`, `Create Workspace` on `sm+`).
- **Workspace Sidebar & Header:** Persistent `#F1EAE0` vertical rail (`Header` sticky at `#F7F2EB/95` with `Ctrl K` search bar, notification square counter badge, and profile menu) using `#141210` active link plates, `#F7F2EB` active icons, and subtle `#EAE1D5` hover rows.

### Signature Component: `BrandEmblem` & `HorizontalRule`
- **BrandEmblem:** Modular `44x44` geometric monogram tile (`40px` mobile/compact contexts, `8px` corner radius) composed of interlocking Deep Ink (`#141210`), Warm Bone (`#F7F2EB`), Crimson Vermilion (`#93000B`), and Petrol Teal (`#1F7A91` on dark tile / `#0F4C5C` on `light` Bone tile) structural blocks framing a T-and-F grid.
- **HorizontalRule:** Full-bleed hairline divider (`1px` `bg-stone-400/70`) separating major landing bands without numbered kickers above headings.

## Do's and Don'ts

### Do:
- **Do** use Warm Bone (`#F7F2EB`) as the base page ground and step containers cleanly through `#FAF7F2`, `#F1EAE0`, and `#EAE1D5`.
- **Do** reserve Crimson Vermilion (`#93000B`) strictly for primary actions, urgent indicators, active notifications, and text selection highlights (`<=10%` of viewport surface).
- **Do** enforce `6px`–`12px` architectural corners across all buttons, badges, tabs, inputs, and cards.
- **Do** render tabular metrics, timestamps, and counters with `Spline Sans Mono` and `.tabular-nums` so numbers never jitter or misalign.
- **Do** keep `40px–44px` `BrandEmblem` prominence and high contrast (`>=4.5:1` body, `>=3:1` large text) across light Stone, Petrol Tint, and Deep Ink bands.

### Don't:
- **Don't** apply `rounded-full` pill radii to buttons, status badges, or eyebrow chips anywhere in the UI (only user avatar photos may remain circular where appropriate, or architectural rounded).
- **Don't** place uppercase kickers, section numbers (`01 /`), or eyebrow labels above headings; place concise context beneath headings or let headlines stand alone.
- **Don't** nest multi-level bordered boxes or hero-metric mini-tile grids inside already framed cards; flatten metrics into direct hairline-separated rows.
- **Don't** introduce `#FFFFFF` backgrounds, purple/indigo neon gradients, glowing blurs, gradient text, or generic SaaS filler copy ("Seamlessly", "Elevate", "Reimagine").
- **Don't** add `motion`, `breakpoints`, or `shadows` keys outside the permitted YAML frontmatter schema; keep extended metadata cleanly inside `.impeccable/design.json`.
