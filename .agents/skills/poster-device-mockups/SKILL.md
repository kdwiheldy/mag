---
name: poster-device-mockups
description: >-
  Optional companion skill for Poster Deck Generator. Use ONLY when a poster or
  carousel slide needs to showcase app screenshots or hardware-framed device
  mockups using official Apple Product Bezels.
---

# Poster Device Mockups & Image Composer (Optional)

Use this skill **only when the content genuinely needs** to showcase app screenshots or hardware-framed product UI. Do not add device mockups to slides that don't have app screens to show.

---

## 1. Mandatory Rule When Showcasing App Screenshots

Whenever you **do** insert an app screenshot or UI mockup into any poster or carousel slide, you **MUST** render it through `Posters/scripts/compose-device.mjs` (or the `portfolio-framer` MCP `compose` tool) using a layout from `Posters/framer/layouts.json` and official Apple Product Bezels in `Posters/framer/devices.json`.

- **Never** embed raw unframed app screenshots or hand-code fake CSS/SVG iPhone, iPad, or Mac bezels.

---

## 2. Tools & Commands

- **Visual Layout Editor:** Start `node Posters/scripts/serve.mjs` and open `http://127.0.0.1:4173/layout-editor.html` to visually create, drag, resize, zoom, copy/paste, or delete layouts with live **Screen Size** vs. **Overall Size** readouts, **⌥ Option** distance guides, and locked bezel states.
- **First-Time Runtime Install** (if `Posters/framer/node_modules` is missing):
  ```bash
  cd Posters/framer && npm install --omit=dev
  ```
- **List Available Layouts:**
  ```bash
  node Posters/scripts/compose-device.mjs --list
  ```
- **Compose Spec to PNG:**
  ```bash
  node Posters/scripts/compose-device.mjs --spec spec.json --out Posters/assets/framed.png
  ```
- **MCP Server Mode:** `Posters/framer/mcp.mjs` with `FRAMER_DIST=Posters/framer/dist` (`list_layouts`, `compose`).
- **Supported Official Apple Bezels (`Posters/framer/devices.json`):** `iPhone 18/17/16`, `iPad Pro M5 / Air M4 / mini`, `MacBook Pro/Air M5`, `iMac M4`, `Studio Display`, `Apple Watch Ultra 4 / S11`, `Apple TV 4K` (plus `browser` and `app-icon`).
