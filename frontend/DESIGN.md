# TeamFlow Design System — Lush Forest & Cherry Blossom Editorial Maximalism

## 1. Visual Direction
TeamFlow merges an enchanted **Lush Forest** botanical structure (`#163D32`, `#236B50`, `#748C65`, `#A8BFA5`) with expressive **Cherry Blossom** artistry (`#F2B8C6`, `#D98FA5`, `#F9E5E9`), **Warm Cream Washi Paper** (`#FAF3E7`), and **Sunset Peach** highlights (`#EFC3A4`) inside a colorful, tactile, asymmetric bento SaaS workspace.
- **No Plain White Monotony:** All resting cards, modals, inputs, and panels replace sterile flat white with warm cream parchment (`#FDF9F2` / `#FAF3E7`), layered woodblock grain textures (`bg-washi-grain`), Japanese garden *seigaiha* / lattice weaves (`pattern-seigaiha-dark`, `pattern-lattice-sage`), architectural offset borders (`shadow-postal`, `shadow-postal-sm`, `shadow-postal-sakura`), and multi-hue bento surfaces.

## 2. Color Palette (`tailwind.config.js` & `src/index.css`)

| Role | Token | Hex | Contrast & Usage |
| --- | --- | --- | --- |
| Deepest Canopy | `forest-950` | `#0B221B` | Dark canopy bands, deep footers, accessible ink on Moss & Dusty Rose |
| Deep Forest Green | `forest-900` | `#163D32` | Structural canopy anchors, architectural postal borders, H1/H2 ink (`10.89:1` on Cream) |
| Emerald Green | `forest-700` | `#236B50` | Enchanted gradients (`bg-forest-emerald-grad`), interactive controls |
| Moss Green | `forest-400` / `forest-500` | `#748C65` / `#526745` | Moss garden cards, secondary organic depth |
| Sage Green | `forest-300` | `#A8BFA5` | Sage bento cards (`bg-sage-moss-grad`, `#163D32` text `6.10:1`), scrollbars |
| Botanical Mint | `forest-100` | `#DCEAD9` | Review stages, light botanical pills |
| Sakura Pink | `sakura-200` | `#F2B8C6` | Active canopy sidebar gradient, vibrant badges, stat highlights (`7.12:1` on `#163D32`) |
| Dusty Rose | `sakura-400` | `#D98FA5` | Blossom borders, rose highlights |
| Blush | `sakura-100` | `#F9E5E9` | Todo column tint, unread highlights, text selection |
| Deep Mulberry Ink | `sakura-700` / `sakura-800` | `#6B213B` / `#5A1E32` | Ultra-high contrast editorial accents (`9.99:1` on Cream) |
| Warm Cream | `cream` / `cream-50` | `#FAF3E7` / `#FDF9F2` | Textured paper ground & warm elevated card surfaces |
| Warm Peach | `peach-200` | `#EFC3A4` | Warm sunset gradients (`bg-sakura-peach-grad`, `bg-peach-cream-grad`), active pills |
| Dark Charcoal | `charcoal` | `#252B29` | Body copy & readable UI text (`13.07:1` on Cream) |

## 3. Typography (`src/index.css` & `public/assets/fonts/`)
- **Display Serif (`font-display`):** `Playfair Display` (Bold/ExtraBold + Italic) for commanding hero headlines, section titles, card titles, and oversized stat figures.
- **Editorial Italic Accent (`font-editorial`):** `Instrument Serif` (400 & Italic) for expressive signature words nestled inside headlines and studio sublabels.
- **UI & Body Sans (`font-sans`):** `Plus Jakarta Sans` (400–800) for clear body copy, buttons, tables, forms, and chat messages.
- **Monospace Telemetry (`font-mono`):** `JetBrains Mono` (`tabular-nums`) for sprint dates, IDs, shortcuts, and health readouts.

## 4. Bespoke Artwork & Motifs
- Custom illustrations stored locally in `public/assets/art/`:
  - `hero-botanical-sanctuary.jpg` (Japanese woodblock-inspired emerald pine hills, morning sunbeams, and sakura boughs)
  - `auth-sakura-forest.jpg` (Vertical forest grove framing a weeping cherry blossom tree over stone garden steps)
- Inline SVG motif library in `src/components/common/BotanicalMotifs.jsx`: `BrandMark`, `SakuraCrest`, `BotanicalDivider`, `CherryBranchCorner`, `CanopySealStamp`, `KaresansuiWaveStrip`.
