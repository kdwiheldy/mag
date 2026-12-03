---
name: landing-page-generator
description: >-
  Generate responsive product websites and landing pages in HTML + CSS matching
  the Portfolio Design System (Web/). Supports Light/Dark theming, editorial
  heroes, interactive showcases, and optional device-mockups and
  architecture-diagrams composition.
---

# Landing Page & Website Generator (`Web/`)

Use this skill whenever the user asks to create a **website, product landing page, or multi-page company/product hub** matching the Portfolio Design System.

Reference example: `Web/examples/studio-landing.html`  
Component & rules catalog: `Web/examples/00-web-component-catalog.html`

---

## 1. Hero Variants & Restraint Rules

1. **Choose the Right Hero Variant:**
   - **Variant A — Open Centered Editorial Hero (Preferred for B2B / SaaS / Industrial Products):** Centered typographic headline + subtitle directly on `--bg-page` with primary/secondary CTAs and the primary product showcase immediately below. **No enclosing card, no eyebrow pills, no vanity KPI counters.**
   - **Variant B — Split Card Hero:** 2-column grid (`.hero-copy` + `.hero-stage`) for developer tools or visual studio showcases.
2. **Copy, Pill & Jargon Restraint (MANDATORY):**
   - **Restrict `.pill` Badges:** Use pills ONLY for genuine semantic status/relationship indicators inside system topology (e.g., *Core*, *Standalone*, *Optional*). Never use decorative eyebrow pills, section header pills, or mockup status pills.
   - **No Hype or Jargon:** Avoid empty marketing slogans and low-level engineering jargon (`Argon2`, `Signed Tarball`, raw register types) in primary narrative cards; defer technical specs to a collapsible specs table or downloadable datasheet.
   - **Orphan & Single-Line Rules:** Card titles and subtitles stay single-line. Multi-line hero headlines MUST have **at least 3 words** on their trailing line. Main KPI numerals use `--font-display` (never `Geist Mono`).

---

## 2. Header, Navigation, Footer & Multi-Page Topology

1. **Unboxed Brand Mark:** When a custom SVG brand logo is provided, render it directly at `40×40px` desktop (`34×34px` mobile) without an encapsulating colored box.
2. **True Centered Desktop Nav (`grid-template-columns: 1fr auto 1fr`):** Use a 3-column CSS Grid on desktop so `.nav-links` is mathematically centered regardless of left/right column widths, collapsing to flex below `1024px`.
3. **Scroll-Revealed Header CTA (`0px` Shift):** Hide the header's primary CTA (`#nav-pilot-cta`) on initial load while `.hero-actions` is visible; reveal it via `IntersectionObserver` + passive scroll fallback once `.hero-actions` leaves the top viewport (and hide again when the bottom `#contact` CTA enters view). Anchor `.theme-toggle` on the far right so toggling the CTA causes `0px` horizontal shift.
4. **Mobile `390px` Overflow Budget:** Hide secondary header buttons below `520px` (`.btn--nav-secondary { display: none; }`), set `min-width: 0` on grid cards, and `overflow-wrap: anywhere` on file paths / CLI snippets so `390×844` has `0px` horizontal overflow.
5. **Full-Viewport Footer:** Place `<footer class="footer">` **outside `<main>`** with an inner `.container.footer-inner` so its `1px` top border spans `100vw`. Never leave design-system placeholder metadata (font names, hex codes) in footers—use real links, contact info, and copyright.
6. **Multi-Page Company Hub (`/`) + Product Subpage (`/uics/`):** Keep company positioning + product cards on `/`, linking cleanly to dedicated product pages without forcing `"Home"` into a product page's centered nav.

---

## 3. Interactive Showcase Patterns

1. **Hero Capability Switcher:** Centered pill tabs directly beneath the main hero stage that swap preloaded captures cleanly. Lock the stage container to a single shared `aspect-ratio` matching all tab assets (`0px` vertical layout shift).
2. **Unified Split-Card Multi-Surface Showcase:** Combine segmented surface switcher + single description + callout + full-bleed edge-to-edge media pane in one horizontal split card. All media tabs MUST share identical pixel dimensions (e.g., `2000×1438`) without duplicate titles inside the media pane.

---

## 4. Dark Mode, Accessibility & Icons

1. **First-Class Dark Mode (`[data-theme="dark"]`):**
   - Define semantic dark tokens (`--bg-page: #111010`, `--bg-card: #1B1A1A`, `--bg-surface: #272626`, `--text-primary: #F4F4F5`, `--border-subtle: #2E2D2D`).
   - Add a blocking `<head>` script reading `localStorage` + `prefers-color-scheme` for zero-FOUC load, a `storage` listener for cross-tab sync, an accessible `.theme-toggle` button, and `[data-light]` / `[data-dark]` image swapping.
2. **Accessibility & Interactive States (MANDATORY):**
   - Buttons MUST be semantic `<button type="button">` or `<a href="...">` elements (never static `<span>`s), with shadow-only `:hover`, tactile `:active` press (`translateY(1px) scale(0.98)`), and high-contrast `:focus-visible` outlines.
   - Use `<nav aria-label="...">` landmarks, `aria-hidden="true"` on decorative icons/dots, `aria-live="polite"` for interactive status updates, and `@media (prefers-reduced-motion: reduce)`.
3. **Lightweight Icon Subsetting (Never Ship `2.08 MB` `phosphor-icons.js`):**
   - Author icons with Phosphor **`bold`** via `data-ph="<name>"`, then run the subsetter before shipping:
     ```bash
     node /Users/kdwiheldy/Documents/Marketing/Posters/scripts/subset-icons.mjs website/*.html --out website/scripts/icons-subset.js
     ```

---

## 5. Optional Peer Skills (Only If Content Needs Them)

- **App Screenshots:** If the landing page showcases app UI, invoke `device-mockups` (`DeviceMockups/compose-device.mjs` with `--format webp --quality 88`, `"background": { "type": "transparent" }`, and identical `canvas` aspect ratios across tabs).
- **System Topology:** If the landing page explains a pipeline or architecture, invoke `architecture-diagrams` (pre-rendered `2x` WebP in **both Light and Dark themes** paired with a click-to-expand lightbox).

---

## 6. Pre-Launch Production Checklist & Verification

- **SEO & Assets:** Include `rel="canonical"`, Open Graph (`og:title`, `og:description`, `1200×630` PNG `og:image`), Twitter `summary_large_image`, WebP images (`q=88–90`), and explicit `width` / `height` attributes on every `<img>`.
- **Playwright Verification Gate:** Test at desktop (`1440×900`) and mobile (`390×844`) in **both Light and Dark themes**, verifying `0` console/page/request errors, `0px` horizontal overflow, uniform interactive stage heights, and `0` broken images/icons.

---

## 7. Running from an External Product Repo

When working inside an external repo (e.g., `gidence-uics/website/`), invoke the Marketing studio tools by their absolute paths:
- Icon Subsetter: `node /Users/kdwiheldy/Documents/Marketing/Posters/scripts/subset-icons.mjs`
- Device Composer: `node /Users/kdwiheldy/Documents/Marketing/DeviceMockups/compose-device.mjs`
- Architecture Wires: `/Users/kdwiheldy/Documents/Marketing/ArchitectureDiagrams/arch-wires.js`
