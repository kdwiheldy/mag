---
name: device-mockups
description: >-
  Create standalone hardware-framed app screenshots and multi-device mockups
  using official Apple Product Bezels, or compose framed assets to embed into
  posters, social carousels, and websites (DeviceMockups/).
---

# Device Mockups & Framer Composer (`DeviceMockups/`)

Use this skill whenever the user wants a **standalone device mockup** OR when a poster, carousel, or website needs to **showcase app screenshots or UI screens**.

---

## 1. Mandatory Rules When Showcasing App Screenshots

1. **Official Apple Bezels Only:** Whenever inserting an Apple device mockup (iPhone, iPad, MacBook, iMac, Studio Display, Apple Watch, Apple TV), you **MUST** render it through `DeviceMockups/compose-device.mjs` (or the `portfolio-framer` MCP `compose` tool) using `DeviceMockups/framer/layouts.json` and `DeviceMockups/framer/devices.json`. **Never** embed raw unframed Apple screenshots or hand-code fake CSS/SVG Apple bezels. *(Playwright-rendered browser windows or custom non-Apple industrial enclosures like `touch-hmi` are permitted when the product is web/embedded.)*
2. **Capture the Real Platform:** Never capture a responsive web view and place it inside an iOS/iPadOS/macOS Apple bezel. Use genuine Simulator/native builds and seed view state so each device displays its actual target screen.
3. **`frames[].width` Is Inner Screen Width (Not Outer Bezel Width):**
   - `width` in `layouts.json` specifies the **screen width**. Outer bezel dimensions scale by `frameNativeW / screenRect.w` and `frameNativeH / screenRect.h`.
   - `compose-device.mjs` / `mcp.mjs` automatically validates that every bezel stays inside `0..canvas.width × 0..canvas.height` (pass `"allowOverflow": true` in `spec.json` only if intentional edge cropping is desired).
4. **macOS Desktop Scene Framing:** Before placing a bare macOS app window into `macbook-pro-m5-14` / `16`, wrap it in a `3024×1964` desktop scene with the macOS menu bar, notch clearance, wallpaper, and `24pt` window spacing.
5. **Aspect-Ratio Parity Across Showcase Tabs:** If multiple composed mockups are toggled inside one web container, generate all `N` assets at identical `canvas` dimensions (e.g., `2000×1438`) so switching tabs causes `0px` layout shift.

---

## 2. Tools, Presets & Commands

- **Visual Layout Editor:** Start `node Posters/scripts/serve.mjs` and open `http://127.0.0.1:4173/DeviceMockups/layout-editor.html` to visually create, drag, resize, zoom, copy/paste, or delete layouts with live **Screen Size** vs. **Overall Size** readouts, **⌥ Option** distance guides, and locked bezel states.
- **First-Time Runtime Install** (if `DeviceMockups/framer/node_modules` is missing):
  ```bash
  cd DeviceMockups/framer && npm install --omit=dev
  ```
- **List Available Layouts:**
  ```bash
  node DeviceMockups/compose-device.mjs --list
  ```
- **Compose Spec to PNG or WebP:**
  ```bash
  node DeviceMockups/compose-device.mjs --spec spec.json --out website/assets/hero.webp --format webp --quality 88
  ```
- **Example `spec.json` (Transparent / Image / Color + `edgeBleed`):**
  ```json
  {
    "layoutId": "apple-trio",
    "canvas": { "width": 2000, "height": 1360 },
    "background": { "type": "transparent" },
    "slots": [
      { "screenshot": "captures/mac-desktop.png" },
      { "screenshot": "captures/ipad-app.png", "edgeBleed": { "x": 24, "y": 18 } },
      { "screenshot": "captures/iphone-app.png" }
    ],
    "exportScale": 1,
    "format": "webp",
    "quality": 88
  }
  ```
  - `background.type`: `"transparent"` | `"white"` | `"color"` (`color: "#..."`) | `"image"` (`image: "path/to/bg.jpg"`).
  - `edgeBleed` / `safeInset`: Optional per-slot padding (in px or `{ x, y }`) replicating outermost edge pixels so iOS/iPadOS status bars and 24pt chrome never crowd the bezel rim.
- **Built-In Devices & Presets:**
  - **Apple Devices (`devices.json`):** `iPhone 18/17/16`, `iPad Pro M5 (11" & 13")` / `Air M4` / `mini`, `MacBook Pro/Air M5`, `iMac M4`, `Studio Display`, `Apple Watch Ultra 4 / S11`, `Apple TV 4K`.
  - **Web & Industrial:** `browser` (Light macOS), `browser-dark` (Dark macOS), `touch-hmi` (16:9 Industrial Touch Panel).
  - **Multi-Device Hero Preset:** `apple-trio` (`macbook-pro-m5-14` + `ipad-pro-m5-13-landscape` + `iphone-17-pro` on `2000×1360`).
- **Running from an External Product Repo:** Invoke directly via `/Users/kdwiheldy/Documents/Marketing/DeviceMockups/compose-device.mjs` (or configure `DeviceMockups/framer/mcp.mjs` with `FRAMER_DIST=/Users/kdwiheldy/Documents/Marketing/DeviceMockups/framer/dist`).
