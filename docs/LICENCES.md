# Asset & Software Licences — Future Rays Website

*Recorded: 13 December 2026 (Branch: `feat/subtle-3d-animation`)*

## 1. Custom 3D Models & Visual Assets

| Asset | Author / Origin | Licence / Rights | Notes |
| --- | --- | --- | --- |
| Procedural 3D Tooth Crown, Titanium Implant Screw & Orbital Rays (`src/scripts/toothGeometry.ts`, `heroTooth3D.ts`, `diagnosticsXray3D.ts`) | Created programmatically for Future Rays Diagnostics and Dentistry | Original project work (full commercial rights owned by Future Rays Diagnostics and Dentistry) | Procedural geometry (< 25 KB source, no external proprietary `.glb` dependencies) |
| Fallback Concept Still Images (`public/images/hero-tooth-fallback.*`, `public/images/diagnostics-xray-fallback.*`) | Generated via Antigravity `image-generator` specifically for this project | Project-generated commercial fallback assets | Shown immediately at first paint and whenever WebGL, Save-Data, low-end device, or reduced-motion fallback triggers |
| Placeholder Brand Logo & OG Preview (`public/images/logo-placeholder.svg`, `public/images/og-preview.png`) | Created for Future Rays Diagnostics and Dentistry | Original project work | Temporary colour-matched brand mark until owner supplies official logo SVG/PNG |

## 2. Runtime & Build Libraries

| Package | Version / Role | Licence | Commercial Use |
| --- | --- | --- | --- |
| `three` | WebGL 3D rendering engine | MIT License | Permitted |
| `gsap` | Entrance & `ScrollTrigger` animations | Standard GSAP "No Charge" License (free for commercial websites without paywall/resale of GSAP-dependent templates) | Permitted |
| `astro`, `@astrojs/sitemap` | Static site generator | MIT License | Permitted |
| `tailwindcss`, `@tailwindcss/vite` | CSS framework | MIT License | Permitted |
