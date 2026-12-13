# Project Status — Future Rays Diagnostics and Dentistry Website

*Last Updated: 13 December 2026*  
*Manager: Website Manager Agent*

## 1. Consolidated Questions for the Owner (Launch Blockers & Confirmations)

1. **Address, Phone, Hours & WhatsApp:**
   - Is `Shop No. 154, Shaheed Bhagat Singh Marg, Gole Market, New Delhi 110001` correct, and should it say **Bhagat Singh Market** or **New Khanna Market**?
   - Is `+91 70613 43758` the right primary phone number, and is it active on **WhatsApp**?
   - Are hours still **Mon–Sat 9:00 AM – 7:00 PM** and **Sun 10:00 AM – 6:00 PM**?
   - What is your exact **Google Maps / Google Business Profile URL** (for Directions and "View on Google" link) and clinic **email address** (for Privacy/Grievance contact and dentist referrals)?
2. **Confirmed Treatments & Scans:**
   - Which dental treatments should remain listed on `/dentistry`? Currently drafted in `src/content/treatments/`: Check-up and Cleaning, Fillings, Root Canal Treatment, Crowns and Bridges, Dental Implants, Braces and Aligners, Extractions, Children's Dentistry, Cosmetic Dentistry.
   - For `/diagnostics` (`src/content/scans/`), please confirm scan timing and exact report delivery channels/turnaround for **OPG** and **CBCT** (e.g., WhatsApp PDF, email DICOM + viewer, CD/USB, printed film).
3. **Dentists, Qualifications & Registration Numbers:**
   - Please share each doctor's full name, degrees (e.g., BDS, MDS + speciality), State Dental Council registration number, and role/bio for `src/data/dentists.ts`.
4. **Logo, Clinic Photos & Domain Name:**
   - Please provide the original **logo file** (SVG or high-res PNG) so we can replace `public/images/logo-placeholder.svg` and refine exact hex values if needed.
   - Please share verified **clinic photos** (reception, dental chair, OPG/CBCT room, exterior signboard) with permission to publish.
   - What **domain name** will be used (currently placeholder `https://futureraysdental.example` in `src/data/clinic.ts` and `public/robots.txt`)?
5. **CGHS Empanelment:**
   - Is Future Rays Diagnostics and Dentistry officially **CGHS empanelled**? If yes, please share the official document/empanelment code before we publish any CGHS mention. (Currently excluded from the live site.)

---

## 2. Phase Tracker

| Phase | Owner | Status | Notes / "Done When" |
| --- | --- | --- | --- |
| 1. Research | Researcher | Done | `docs/RESEARCH.md` completed with sources, NDC/DCI & DPDP guardrails, and `[NEEDS OWNER INPUT]` flags |
| 2. Setup & Agent Definitions | Manager | Done | `.claude/agents/*.md` (6 specialist agents) and `PROJECT_STATUS.md` created |
| 3. Design | Designer | Done | `docs/DESIGN.md`, CSS tokens (`src/styles/tokens.css`), hero & Diagnostics ray-tooth motif, mobile sticky action bar |
| 4. Content | Content writer | Done | Centralised data (`src/data/`) and Markdown collections (`src/content/treatments/`, `src/content/scans/`) for all 6 pages |
| 5. Build | Developer | Done | `astro check` (0 errors/warnings across 22 files) and `astro build` (6 static pages + `sitemap-index.xml` + `og-preview.png`) passed |
| 6. QA & Accessibility | QA & accessibility | Done | `scripts/qa-audit.mjs` passed and local `astro preview` returned HTTP 200 on all 6 pages and static assets |
| 7. Deployment & Upkeep | Deployment & upkeep | Done | `docs/DEPLOYMENT.md`, `README.md`, `docs/STAFF_GUIDE.md`, and `docs/MAINTENANCE_GUIDE.md` ready for owner review |
| 8. Subtle 3D & Animation (`feat/subtle-3d-animation`) | Designer + Developer + QA | Done | Procedural Three.js hero tooth+implant & orbiting rays, Diagnostics scroll X-ray beam, GSAP entrance & arc divider, fallback still images, `docs/LICENCES.md`, Before/After Lighthouse 99–100 |

## 3. Decisions Log

- **Static Architecture:** Astro v5 + Tailwind CSS v4 (`output: 'static'`) with all clinic facts, treatments, scans, doctors, and navigation strings in `src/data/` and `src/content/` so one edit updates every page.
- **No Patient Data Storage:** Appointment requests build a prefilled `wa.me` WhatsApp message client-side (`WhatsAppBookingBuilder.astro`) with zero backend storage and zero medical history fields.
- **Ethics & Schema:** No invented doctor profiles, equipment models, pricing, or review quotes. `Dentist` JSON-LD omits `AggregateRating` per brief.
- **CGHS Exclusion:** Omitted completely from public pages until owner provides official documentation.
- **Pre-Launch Guard:** No domain purchased, no accounts created, no Google Business Profile modified, and nothing published live without explicit owner approval.

## 4. Remaining Launch Blockers (`[NEEDS OWNER INPUT]`)

- [ ] Confirm exact market name (`Bhagat Singh Market` vs `New Khanna Market`), phone/WhatsApp `+91 70613 43758`, hours, email, and Google Maps link.
- [ ] Confirm final list of dental treatments and OPG/CBCT scan timing & report delivery methods.
- [ ] Supply dentist names, qualifications, and State Dental Council registration numbers in `src/data/dentists.ts`.
- [ ] Supply original logo SVG/PNG, verified clinic photos, and production domain name.
- [ ] Confirm CGHS empanelment status (if applicable).
- [ ] Run post-deploy mobile Lighthouse audit against live HTTPS Cloudflare Pages preview URL before DNS cutover.
