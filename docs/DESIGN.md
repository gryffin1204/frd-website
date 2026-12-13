# Design Specification — Future Rays Diagnostics and Dentistry

*Prepared by: Designer Agent | Date: 13 December 2026*

## 1. Colour System & Contrast Rules

Defined as CSS custom properties in `src/styles/tokens.css` and mapped to Tailwind utility tokens:

| Token | CSS Variable | Hex | Role & Accessible Pairing |
| --- | --- | --- | --- |
| Tooth blue | `--color-tooth-blue` | `#589BBF` | Illustrations, icons, subtle borders, soft badges. **Never** used with white text |
| Clinic blue | `--color-clinic-blue` | `#2D6A8A` | Primary action buttons (Call, Dental care, Navigation) & links, paired with `#FFFFFF` text (contrast ~5.7:1, AA compliant) |
| Ray indigo | `--color-ray-indigo` | `#4438A9` | Signature ray arc motif, `:focus-visible` outlines (3px solid), active nav/step highlights |
| Ray orange | `--color-ray-orange` | `#E89B45` | **Appointment CTA only**, strictly paired with Deep ink `#1F2F5C` text (contrast ~6.6:1, AA compliant). **Never** white text |
| Deep ink | `--color-deep-ink` | `#1F2F5C` | Headings, body copy, footer background (with `#FFFFFF`/`#F4F9FC` text) |
| Mist | `--color-mist` | `#F4F9FC` | Alternating section backgrounds against `#FFFFFF` |
| Slate ink | `--color-slate-ink` | `#3B4C73` | Secondary supporting text on white/mist (AA compliant) |

## 2. Typography

- **Primary UI & Body:** `Plus Jakarta Sans` / system sans fallback (`Inter`, `Segoe UI`, system-ui) for crisp legibility on mobile screens and clinical precision.
- **Display Headings:** `Plus Jakarta Sans` (700/600 weight, tight `-0.02em` tracking) in `#1F2F5C` Deep ink — calm, modern, authoritative without looking like a generic corporate SaaS template.
- **Scale:** Fluid clamp headings (`h1`: `2.125rem`–`3.25rem`), generous `1.65` body line height, `68ch` max measure for readable clinical explanations.
- **Performance:** Self-hosted or zero-layout-shift font stack (`system-ui` fallback metrics) — we will bundle lightweight WOFF2 or clean system font stack with zero render-blocking external font requests so Lighthouse performance stays 95+.

## 3. Signature Brand Motif: The Ray Sweep & Tooth Reveal

- **Home Hero:** A delicate dual-arc SVG ray in **Ray orange (`#E89B45`)** and **Ray indigo (`#4438A9`)** sweeps gently across the hero header from left to right, echoing the logo's tooth + implant + swoosh geometry.
- **Diagnostics Page (`RayRevealTooth.astro`):** An interactive/scroll-linked SVG diagnostic illustration where the orange & indigo scan beam sweeps across a clean tooth & jaw outline, revealing the root, bone structure, and nerve canal beneath — illustrating what **OPG** (2D panoramic) and **CBCT** (3D cross-section) show without scary medical imagery.
- **Reduced Motion:** Under `@media (prefers-reduced-motion: reduce)`, the sweep transitions are disabled and the beam + revealed tooth anatomy render immediately in their crisp resting state. A manual toggle button ("Replay scan beam" / "Toggle X-ray view") also allows keyboard & screen-reader users to inspect both states.

## 4. Layout & Navigation Architecture

- **Header:** Clean sticky bar with custom placeholder logo SVG (marked as derived from the brief until owner supplies original SVG/PNG), 5 top-level links (`Home`, `Dentistry`, `Diagnostics`, `About`, `Contact`), and one primary **Book Appointment** button (`#E89B45` bg + `#1F2F5C` text). Mobile uses an accessible slide-down drawer.
- **Sticky Mobile Bottom Bar (`< 768px`):** Fixed bottom utility bar with 3 equal-width one-tap actions:
  1. **Call** (`tel:+917061343758`, Clinic blue `#2D6A8A` + white)
  2. **WhatsApp** (`https://wa.me/917061343758`, Deep ink `#1F2F5C` + white)
  3. **Directions** (Google Maps link, Mist `#F4F9FC` + Deep ink `#1F2F5C` border)
  Desktop hides the bottom bar and surfaces these in the header, hero, and footer.
- **Two-Path Hero on Home:** Instead of a generic full-bleed stock banner, the Home hero splits cleanly into clinic clarity on the left (Gole Market location badge, headline, Call + WhatsApp Book CTA) and **Two Clear Paths** cards on the right:
  - **Dental Care (`/dentistry`)** — Check-ups, root canals, implants, braces & family care.
  - **OPG & CBCT Scans (`/diagnostics`)** — Same-visit dental imaging & dentist referrals.
- **Alternating Calm Rhythm:** White (`#FFFFFF`) ↔ Mist (`#F4F9FC`) bands with generous `4rem`–`5.5rem` vertical breathing room, clear border hairlines (`#DCEAF2`), and Deep ink (`#1F2F5C`) grounded footer.

## 5. Accessibility Checklist (WCAG 2.2 AA)

- Visible `3px solid #4438A9` (`--color-ray-indigo`) focus ring with `2px` offset on all interactive elements.
- "Skip to main content" link as first focusable element.
- Semantic `<header>`, `<nav>`, `<main>`, `<section aria-labelledby>`, and `<footer>`.
- Minimum `44×44px` touch targets on all mobile buttons, bottom-bar actions, and nav links.
- No white text on `#589BBF` or `#E89B45` anywhere in the codebase.
