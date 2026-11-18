---
name: device-mockups
description: >-
  Create standalone hardware-framed app screenshots and multi-device mockups
  using official Apple Product Bezels, or compose framed assets to embed into
  posters and social carousels (DeviceMockups/).
---

# Device Mockups & Framer Composer (`DeviceMockups/`)

Use this skill whenever the user wants a **standalone device mockup** OR when a poster/carousel needs to **showcase app screenshots or UI screens**.

---

## 1. Mandatory Rule When Showcasing App Screenshots

Whenever inserting an app screenshot or UI mockup (standalone or inside a poster/carousel), you **MUST** render it through `DeviceMockups/compose-device.mjs` (or the `portfolio-framer` MCP `compose` tool) using a layout from `DeviceMockups/framer/layouts.json` and official Apple Product Bezels in `DeviceMockups/framer/devices.json`.

- **Never** embed raw unframed app screenshots or hand-code fake CSS/SVG iPhone, iPad, or Mac bezels.

---

## 2. Tools & Commands

- **Visual Layout Editor:** Start `node Posters/scripts/serve.mjs` and open `http://127.0.0.1:4173/DeviceMockups/layout-editor.html` to visually create, drag, resize, zoom, copy/paste, or delete layouts with live **Screen Size** vs. **Overall Size** readouts, **⌥ Option** distance guides, and locked bezel states.
- **First-Time Runtime Install** (if `DeviceMockups/framer/node_modules` is missing):
  ```bash
  cd DeviceMockups/framer && npm install --omit=dev
  ```
- **List Available Layouts:**
  ```bash
  node DeviceMockups/compose-device.mjs --list
  ```
- **Compose Spec to PNG:**
  ```bash
  node DeviceMockups/compose-device.mjs --spec spec.json --out Posters/assets/framed.png
  ```
- **MCP Server Mode:** `DeviceMockups/framer/mcp.mjs` with `FRAMER_DIST=DeviceMockups/framer/dist` (`list_layouts`, `compose`).
- **Supported Official Apple Bezels (`DeviceMockups/framer/devices.json`):** `iPhone 18/17/16`, `iPad Pro M5 / Air M4 / mini`, `MacBook Pro/Air M5`, `iMac M4`, `Studio Display`, `Apple Watch Ultra 4 / S11`, `Apple TV 4K` (plus `browser` and `app-icon`).
