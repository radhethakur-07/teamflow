# TeamFlow Design System — Botanical Brutalism × Maximalism

## 1. Visual Direction
TeamFlow merges architectural Brutalist clarity (flush grid hairlines, zero-pill sharp controls, colliding solid material planes, expressive oversized serif scale) with lush Forest canopy depths (`#163D32`, `#236B50`, `#748C65`, `#A8BFA5`), Cherry Blossom warmth (`#F2B8C6`, `#D98FA5`, `#F9E5E9`), Sunset Peach (`#EFC3A4`), and matte Washi Cream paper (`#FAF3E7`).

- **No Comic-Box Rectangles or Heavy Bloat:** Every multi-MB raster background image was removed in favor of featherlight CSS matte color materials (`mat-washi`, `mat-forest-lacquer`, `mat-sakura-petal`, `mat-peach-plaster`, `mat-moss-stone`, `mat-deep-moss`, `mat-rose-quartz`, `mat-blush-vellum`) paired with varied sculptural silhouettes (`rounded-none`, `shape-arch`, `shape-leaf`, `shape-leaf-flip`, `shape-chamfer`).
- **De-Pilled Typography & Studio Copy:** Ornamental rounded pill wrappers and engineering jargon are omitted across all user-facing views in favor of flat ruled labels, crisp square counters, and plain studio workflow language.

## 2. Color & Material Tokens (`tailwind.config.js` & `src/index.css`)

| Role | Token / Material | Hex | Usage |
| --- | --- | --- | --- |
| Deepest Canopy | `forest-950` | `#0B221B` | Deep architectural seams, high-contrast ink on Moss & Peach |
| Deep Forest Green | `forest-900` / `.mat-forest-lacquer` | `#163D32` | Structural primary surfaces, left canopy rail, display anchors (`10.89:1` Cream on Forest) |
| Emerald Green | `forest-700` | `#236B50` | Secondary canopy depth and interactive focus contrast |
| Moss & Sage | `forest-400` / `.mat-moss-stone` | `#748C65` / `#A8BFA5` | Organic botanical workload & storage cards with dark ink (`#0A1E18`) |
| Sakura Pink | `sakura-200` / `.mat-sakura-petal` | `#F2B8C6` | Primary blossom accents, milestone surfaces (`7.12:1` Forest on Sakura) |
| Warm Cream Ground | `cream` / `.mat-washi` | `#FAF3E7` | Primary paper workspace ground with fine surface warmth |
| Warm Peach | `peach-200` / `.mat-peach-plaster` | `#EFC3A4` | Secondary warm highlight blocks, calendar & drawer headers |
| Deep Mulberry | `sakura-700` | `#6B213B` | Expressive italic emphasis (`> 9.1:1` on Cream) |

## 3. Typography (`src/index.css` & `/assets/fonts/`)
- **Display Serif (`font-display`):** `Playfair Display` (Bold/ExtraBold) for monumental headlines and stat figures.
- **Editorial Italic (`font-editorial`):** `Instrument Serif` (400 Italic) for signature expressive emphasis inside headlines.
- **UI Sans (`font-sans` / `font-heading`):** `Plus Jakarta Sans` (400–800) for clean forms, sharp uppercase buttons, navigation, and body copy.
- **Monospace (`font-mono`):** `JetBrains Mono` (`tabular-nums`) for step codes, dates, and live readouts.

## 4. Sculptural Geometry & Lightweight Vector Motifs
- Shapes defined in `src/index.css`: `shape-arch`, `shape-leaf`, `shape-leaf-flip`, `shape-chamfer`, `shape-wedge`, `shape-scallop`, alongside sharp `rounded-none` / `rounded-[2px]` architectural monoliths.
- Inline lightweight SVG library in `src/components/common/BotanicalMotifs.jsx`: `BrandMark`, `SakuraCrest`, `BotanicalDivider`, `BotanicalCanopyScene`, `CherryBranchCorner`, `CanopySealStamp`, `KaresansuiWaveStrip`.
