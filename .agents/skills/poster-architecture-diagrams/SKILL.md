---
name: poster-architecture-diagrams
description: >-
  Optional companion skill for Poster Deck Generator. Use ONLY when a poster or
  slide genuinely needs a system architecture, data-flow, or hardware-to-cloud
  pipeline diagram (modeled on Slide 63).
---

# Poster Architecture Diagrams (Optional)

Use this skill **only when the content genuinely needs** a system architecture, pipeline, or topology diagram. Do not add an architecture diagram to slides that are better served by prose, metrics, or device screenshots.

Reference study: `Posters/examples/arch-slide63-study.html`  
Shared CSS primitives: `Posters/styles/poster-system.css`

---

## 1. Visual Rules (Slide 63 Standard)

1. **Distinct Card & Tile Surfaces:**
   - Outer zone cards (`.arch-box`, `.arch-box--glow`) use `#F7F7F7` (`border: 1.5px solid #E6E6E6`, `border-radius: 28px`, `padding: 24px 26px`).
   - Every item inside a zone card (`.arch-tile` — including a single centered item like `Object Detection` inside `AI Processor`) MUST use a distinct `#FFFFFF` surface (`border: 1px solid #ECECEC`, `border-radius: 18px`) so it never blends into the card background.
   - Optional badges (`.arch-opt-pill`) use `#EAEAEA` with `#4A4C52` `Geist Mono`.
2. **Equal-Height, Full-Width Tiles:**
   - Use `.arch-tile-grid` (`grid-template-columns: 1fr 1fr; grid-auto-rows: 1fr; align-content: stretch;`).
   - Full-row tiles (`.arch-tile--span2`) MUST span `100%` width (`grid-column: 1 / -1; width: 100%;`), and every tile in the grid shares the exact same height.
3. **Phosphor Bold Icons:**
   - Always render node/tile icons with Phosphor **`bold`** via `data-ph="<name>"` (`data-color="#242529"` or `data-color="#F36E25"`), hydrated by `Posters/scripts/poster-icons.js` + `Posters/scripts/phosphor-icons.js`.
4. **Dashed Connectors with Filled Triangle Arrowheads:**
   - Every connection between zones/stages MUST use dashed lines (`stroke="#B0B3B8" stroke-width="2" stroke-dasharray="5 5" vector-effect="non-scaling-stroke"`), a centered `.arch-proto-chip` (`RTSP`, `HTTPS`, `MODBUS`, `gRPC`, etc.), and a **filled triangle arrowhead** (`<polygon points="..." fill="#888C94"/>`) — never open chevrons or disconnected floating boxes.
   - For multi-source merges (e.g. `Camera ×3 → RTSP`) or sub-bus branches (e.g. `Controller Layer ↕ MODBUS → [Relay | Actuator | Sensor]`), use `.arch-merge-bus` and `.arch-v-branch` with orthogonal dashed SVG lines.
