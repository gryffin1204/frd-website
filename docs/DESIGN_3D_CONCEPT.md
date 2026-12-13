# Subtle 3D & Animation Concept — Future Rays Diagnostics and Dentistry

*Prepared by: Designer Agent | Date: 13 December 2026 | Status: Awaiting Owner Approval before Branching & Implementation*

## 1. Visual Concept Summary

We preserve the exact existing colour palette (`#589BBF` Tooth blue, `#2D6A8A` Clinic blue, `#4438A9` Ray indigo, `#E89B45` Ray orange, `#1F2F5C` Deep ink, `#F4F9FC` Mist) and all verified page content.

### A. Hero 3D Tooth & Implant (`HeroTooth3D`)
- **Model & Geometry:** A smooth, glossy, sculpted 3D molar crown (`#589BBF` physical/clearcoat material with subtle specular sheen) seamlessly joined to a tapered, helically threaded titanium implant screw (`#DCEAF2` / `#2D6A8A` brushed metallic finish), authored procedurally in Three.js (`LatheGeometry` + `ExtrudeGeometry`/custom sculpted cusp geometry + helical screw thread) — **zero external proprietary 3D assets**, total geometry + runtime payload well below the **500 KB** limit.
- **Motion:** Gentle slow vertical float and slow continuous rotation, with two thin tilted orbital ray rings (**Ray indigo `#4438A9`** and **Ray orange `#E89B45`**) circling the tooth.
- **Interaction:** Subtle mouse-follow tilt (`±6°` damped) on desktop pointer devices; `touch-action: pan-y` and `pointer-events: none` on the canvas on mobile phones so page scrolling is never blocked.
- **Placement:** Contained inside its own clean Mist (`#F4F9FC`) visual frame beside the hero copy — **never** behind text, keeping headings crisp and distraction-free.

### B. Diagnostics Scroll-Triggered X-Ray Beam (`DiagnosticsXray3D`)
- **Concept:** As the visitor scrolls through the Diagnostics visual section, GSAP `ScrollTrigger` (scrubbed cleanly with zero scroll hijacking) moves a thin glowing **Ray orange + Ray indigo** diagnostic scan plane across the 3D tooth & implant.
- **Reveal Effect:** A custom shader / clipping-plane reveal transitions the left/unscanned side from glossy Tooth blue enamel (`#589BBF`) to an X-ray wireframe/translucent cross-section showing the internal root canal, bone boundary, and implant threads.
- **Mandatory Label:** Prominently labelled right below and inside the frame: **"Illustration — not a real patient scan."**

### C. Micro-Animations (GSAP + CSS)
- **Hero entrance:** Headline, eyebrow, and primary Call / WhatsApp / Directions actions animate in cleanly within `0.65s` (under 1 second) — buttons remain immediately clickable from first paint.
- **Section divider arc:** The signature orange (`#E89B45`) and indigo (`#4438A9`) dual-arc divider draws itself via `stroke-dashoffset` when scrolled into view.
- **Hover & tap feedback:** Subtle CSS elevation (`-2px` lift, soft border tint) on desktop hover and gentle scale (`0.985`) on active tap for buttons and service cards.

## 2. Performance, Fallback & Accessibility Guarantees

| Requirement | Implementation Plan |
| --- | --- |
| **Immediate Call / WhatsApp / Directions** | Pure HTML/CSS links render at first paint; 3D bundle (`three` + scene) is dynamically imported via `requestIdleCallback` / post-hydration only after the page is interactive. |
| **Model < 500 KB** | Procedural Three.js geometry (~15–25 KB serialized logic; no large external `.glb`/textures). |
| **Fallback Still Image** | High-resolution static concept PNG/SVG renders immediately as `<img>` placeholder and stays static whenever: WebGL2/WebGL is unavailable, `navigator.connection.saveData === true`, low-end device heuristic (`hardwareConcurrency <= 2` or `deviceMemory <= 2`), or `prefers-reduced-motion: reduce`. |
| **Reduced Motion** | `@media (prefers-reduced-motion: reduce)` skips all GSAP/CSS motion and renders the still concept image cleanly with zero continuous movement. |
| **Pause Off-Screen** | `IntersectionObserver` pauses the `requestAnimationFrame` render loop whenever the canvas leaves the viewport (`threshold: 0.05`) and on `document.visibilitychange`. |
| **Lighthouse Mobile >= 90** | Lazy code-split Three.js, bounded pixel ratio (`Math.min(window.devicePixelRatio, 1.5)`), low-poly smooth normals, and pre-measured Before/After Lighthouse mobile audits. |
| **Commercial Licence Record** | Procedural 3D tooth & implant geometry is 100% original work created for Future Rays Diagnostics and Dentistry (owned by the project; `three` and `gsap` libraries are MIT / Standard GSAP no-charge licence — documented in `docs/LICENCES.md`). |
