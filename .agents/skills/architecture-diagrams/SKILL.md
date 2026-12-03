---
name: architecture-diagrams
description: >-
  Create standalone Slide 63-style system architecture and data-flow diagrams,
  or pre-rendered high-DPI light/dark diagrams with lightbox for responsive
  websites (ArchitectureDiagrams/).
---

# Architecture & Pipeline Diagrams (`ArchitectureDiagrams/`)

Use this skill whenever the user asks for a **standalone architecture/pipeline diagram** OR when a poster, carousel, or website genuinely needs a **system architecture or data-flow diagram**.

Reference study: `ArchitectureDiagrams/slide63-study.html`  
Dynamic wire helper: `ArchitectureDiagrams/arch-wires.js`  
Shared CSS primitives: `Posters/styles/poster-system.css`

---

## 1. Two Delivery Modes

1. **Standalone Slide Mode (Inline HTML):**
   - Used inside fixed-resolution `3840×2160` posters or `ArchitectureDiagrams/slide63-study.html`.
   - Uses `.arch-canvas` dashed border, optional column captions, and fixed grid coordinates.
2. **Web-Embedded Mode (Pre-Rendered High-DPI Image + Lightbox):**
   - **Never** embed raw CSS-grid architecture diagrams inline inside fluid responsive websites—column compression breaks protocol chips and orthogonal wires.
   - Instead, render the diagram offscreen in headless Chromium at `2x` (`2200×960` → WebP) in **both Light and Dark themes** (`[data-theme="dark"]`), embed `<img data-light="..." data-dark="...">` inside a clean card, and pair with an accessible click-to-expand lightbox.
   - **Web-Embedded Clean Canvas Rule:** Omit the outermost dashed `.arch-canvas` border (`.arch-canvas--clean`) and redundant top column captions when exporting for a web section that already has HTML headings/borders.

---

## 2. Visual & Topology Rules (Slide 63 Standard)

1. **Distinct Card & Tile Surfaces:**
   - Light: `#F7F7F7` zone cards (`.arch-box`, `.arch-box--glow`) with `#FFFFFF` inner tiles (`.arch-tile`).
   - Dark (`[data-theme="dark"]`): `#1B1A1A` zone cards with `#272626` inner tiles and `#4A4C52` / `#888C94` strokes.
   - Single centered items (like `Object Detection` inside `AI Processor`) MUST still sit inside `#FFFFFF` (or `#272626` dark) `.arch-tile` so they never blend into the card.
2. **Semantic 10%-Tint Pills:**
   - `.arch-pill--primary` (`10%` `--primary` tint + solid `--primary` text for *Core*), `.arch-pill--warning` (amber for *Standalone*), `.arch-pill--neutral` (`#EAEAEA` / `#2E2D2D` for *Optional* / *Extension*).
3. **Equal-Height, Full-Width Tiles & Centered Extension Topology:**
   - `.arch-tile-grid` (`grid-template-columns: 1fr 1fr; grid-auto-rows: 1fr;`) ensures all tiles match height, and `.arch-tile--span2` spans `100%` width.
   - When an optional extension module (e.g., `AI Processor`) sits below two side-by-side primary modules (`Controller` + `Logger`), keep it at **single-column width centered underneath** (never stretched 100% across both columns) with orthogonal arrows linking up to both parent modules.
4. **Phosphor Bold Icons:**
   - Always render icons with Phosphor **`bold`** (`data-ph="<name>"`, `Posters/scripts/poster-icons.js`).
5. **Dynamic DOM-Measured SVG Wires (`ArchitectureDiagrams/arch-wires.js`):**
   - For multi-parent or non-trivial topologies, include `arch-wires.js` and call `drawArchitectureWires({ container, svg, wires })` after `document.fonts.ready`. It measures actual `getBoundingClientRect()` edges and draws dashed orthogonal paths, centered `.arch-proto-chip` pills, and **filled triangle arrowheads** (`<polygon>`).

---

## 3. Running from an External Product Repo

Reference `/Users/kdwiheldy/Documents/Marketing/ArchitectureDiagrams/arch-wires.js` and `/Users/kdwiheldy/Documents/Marketing/Posters/styles/poster-system.css` when rendering offscreen in headless Chromium to export light/dark WebP diagrams for your site's `assets/`.
