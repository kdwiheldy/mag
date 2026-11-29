---
name: marketing-studio
description: >-
  Main router skill for visual content in this workspace. Decides which peer
  skills to invoke—poster-deck-generator (Posters/), device-mockups
  (DeviceMockups/), and/or architecture-diagrams (ArchitectureDiagrams/)—based
  on what the user wants to create.
---

# Marketing Visual Studio (Main Router Skill)

Use this skill as the **entry point** whenever the user asks to create visual assets in this workspace. Inspect what the deliverable actually needs and **compose ONLY the relevant peer skill(s)**:

| Peer Skill | Folder | When to Load |
|---|---|---|
| `poster-deck-generator` | `Posters/` | Creating 4K `16:9` posters, engineering/ML summary decks, or `4:5` / `1:1` social media carousels. |
| `landing-page-generator` | `Web/` | Creating responsive product websites or landing pages in the Portfolio Design System. |
| `device-mockups` | `DeviceMockups/` | Creating standalone hardware-framed app mockups **or** inserting app screenshots into a poster/carousel/website. |
| `architecture-diagrams` | `ArchitectureDiagrams/` | Creating standalone system architecture diagrams **or** embedding an architecture/pipeline diagram inside a poster/carousel/website. |

## Routing Examples

- **"Make me an iPhone mockup of this app"** → Load **only** `.agents/skills/device-mockups/SKILL.md`.
- **"Draw a system architecture diagram"** → Load **only** `.agents/skills/architecture-diagrams/SKILL.md`.
- **"Create a 4K poster or Instagram post (text + metrics only)"** → Load **only** `.agents/skills/poster-deck-generator/SKILL.md`.
- **"Build a product landing page with app mockups and an architecture diagram"** → Load `landing-page-generator`, `device-mockups`, and `architecture-diagrams`.
- **"Create an Instagram carousel with app screenshots and an architecture diagram"** → Load `poster-deck-generator`, `device-mockups`, and `architecture-diagrams`.

## Unified Preview Server

Start the single workspace server from the repo root to preview any folder (`Posters/`, `DeviceMockups/`, `ArchitectureDiagrams/`) and enable browser PNG export:

```bash
node Posters/scripts/serve.mjs
```
