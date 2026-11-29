---
name: landing-page-generator
description: >-
  Generate responsive product websites and landing pages in HTML + CSS matching
  the Portfolio Design System (Web/). Can optionally compose device-mockups
  and architecture-diagrams when the page showcases app UI or system flows.
---

# Landing Page & Website Generator (`Web/`)

Use this skill whenever the user asks to create a **website, product landing page, or web showcase** matching the Portfolio Design System.

Reference example: `Web/examples/studio-landing.html`  
Component &amp; rules catalog: `Web/examples/00-web-component-catalog.html`

---

## 1. Core Design System Rules (Web Adaptation)

1. **Surface & Color Hierarchy:**
   - Page canvas: `#FFFFFF` (`--bg-page`), outer section cards: `#F7F7F7` (`--bg-card`, `border: 1.5px solid #E8E8E8`, `border-radius: 28px`–`32px`).
   - Inner items/tiles inside any `#F7F7F7` or `#F36E25` card MUST use a crisp `#FFFFFF` surface (`border: 1px solid #ECECEC`, `border-radius: 18px`–`20px`) so items never blend into the card behind them.
   - Brand accent (`--primary`, default `#F36E25`) and fonts (`--font-sans`, `--font-display`, `--font-mono`) can be customized per product.
2. **Typography & Conciseness:**
   - Card titles, subtitles, and pill badges stay single-line whenever possible.
   - Multi-line hero headlines must have **at least 3 words** on their trailing line (no 1–2 word orphans).
   - Main KPI numerals use `--font-display` (never `Geist Mono`), reserving `--font-mono` for pills, tags, paths, and CLI snippets.
3. **Icons (Phosphor Bold):**
   - Include `Posters/scripts/phosphor-icons.js` and `Posters/scripts/poster-icons.js`, and use `[data-ph="<name>"]` (always `bold` variant, `#242529`, `#FFFFFF`, or `--primary`).
4. **Accessibility & Interactive States (MANDATORY):**
   - Buttons MUST be semantic `<button type="button">` or `<a href="...">` elements (never static `<span>`s), with crisp `:hover`, `:active` press (`translateY(1px) scale(0.98)`), and high-contrast `:focus-visible` outlines.
   - Use `<nav aria-label="...">` landmarks, `aria-hidden="true"` on decorative icons/dots, `aria-live="polite"` for interactive status updates, and `@media (prefers-reduced-motion: reduce)`.
5. **Responsive Layout:**
   - Desktop container `max-width: 1280px` (`padding: 0 28px`), collapsing cleanly to single-column stacks below `1024px`.
5. **Optional Peer Skills (Only If Content Needs Them):**
   - **App Screenshots:** If the landing page showcases app UI, invoke `device-mockups` (`DeviceMockups/compose-device.mjs` or official Apple bezels in `DeviceMockups/framer/dist/bezels/`).
   - **System Topology:** If the landing page explains a pipeline or architecture, invoke `architecture-diagrams` (Slide 63 style: `#FFFFFF` tiles over `#F7F7F7` cards, dashed connectors, protocol chips, filled triangle arrowheads).
6. **Verification:**
   - Render in headless Chrome/Playwright at desktop (`1440×900`) and mobile (`390×844`) viewports to confirm `0` JS errors, `0` broken images/icons, and clean responsive stacking.
