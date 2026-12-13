# Research Fact Sheet — Future Rays Diagnostics and Dentistry

*Prepared by: Researcher Agent | Date: 13 December 2026*

## 1. Clinic Facts & Verification Status

| Fact | Current Value | Source | Verification Status |
| --- | --- | --- | --- |
| Clinic Name | Future Rays Diagnostics and Dentistry | Project brief, Justdial, Magicpin public listings | Confirm exact legal / signboard spelling with owner |
| Type | Dental clinic + dental diagnostic imaging (OPG and CBCT scans) | Project brief, Justdial, Magicpin | Confirm full list of dental treatments & scan modes (`[NEEDS OWNER INPUT]`) |
| Address | Shop No. 154, Shaheed Bhagat Singh Marg, Bhagat Singh Market / New Khanna Market, Gole Market, New Delhi 110001 | Project brief; Justdial ("Bhagat Singh Market, Shaheed Bhagat Singh Marg, Gole Market, New Delhi – 110001") | Public listings differ between "Bhagat Singh Market" and "New Khanna Market" — confirm preferred wording (`[NEEDS OWNER INPUT]`) |
| Phone | +91 70613 43758 | Project brief | Confirm active status and whether this number is on WhatsApp (`[NEEDS OWNER INPUT]`) |
| Hours | Mon–Sat 9:00 AM – 7:00 PM; Sun 10:00 AM – 6:00 PM | Project brief | Confirm against current Google Business Profile (`[NEEDS OWNER INPUT]`) |
| Google Rating | 5.0 from 276 reviews (as of 13 Dec 2026) | Project brief | Do **not** copy review text or emit self-serving `AggregateRating` schema; link directly to Google listing (`[NEEDS OWNER INPUT]` for exact Google Maps short URL / Place ID) |
| CGHS Empanelment | Listed in one third-party directory | Project brief | **Blocked from publication** until owner provides official CGHS empanelment confirmation (`[NEEDS OWNER INPUT]`) |
| Dentists, Qualifications & Reg. Numbers | Not yet supplied | — | `[NEEDS OWNER INPUT]` (launch blocker) |
| Brand Logo (SVG/PNG), Clinic Photos & Domain | Not yet supplied | — | `[NEEDS OWNER INPUT]` (using derived colour-matched placeholder SVG logo & zero unverified clinic photos until supplied) |

## 2. Local Market & Search Context (Gole Market / Connaught Place)

- **Catchment & Landmarks:** Gole Market sits adjacent to Connaught Place (CP), Shaheed Bhagat Singh Marg, Gole Dakkhana, R.K. Ashram Marg Metro, and Shivaji Stadium / Patel Chowk.
- **Dental Imaging Positioning:** While general dental practices in CP/Gole Market commonly handle intraoral periapical (IOPA) X-rays, many standalone practices refer patients out to large multi-city diagnostic chains (e.g., Mahajan Imaging, Ganesh Diagnostic) for **OPG** (full-jaw panoramic X-ray) and **CBCT** (3D Cone Beam CT) scans. Combining **both dentistry and dedicated OPG/CBCT imaging under one roof** at Gole Market is a clear, factual differentiator for both walk-in patients and **referring dentists** looking for a fast, local scan centre near CP.
- **High-Intent Local Queries:**
  - `dental clinic gole market new delhi` / `dentist near connaught place`
  - `OPG scan gole market` / `CBCT scan connaught place` / `dental x-ray new delhi 110001`
  - `dental implant scan delhi` / `3D CBCT referral centre central delhi`

## 3. Regulatory & Compliance Guardrails (India)

### A. National Dental Commission (NDC) / DCI Revised Dentists (Code of Ethics) Regulations, 2014
- **Permitted:** A factual clinic website detailing facilities, infrastructure, qualifications, registration numbers, timings, and genuine patient education.
- **Prohibited / High Risk:**
  - Superlatives or unverified superiority claims ("best dentist", "top clinic", "#1").
  - Guarantees or pain-free promises ("painless root canal", "100% guaranteed results").
  - Patient testimonials, star-rating widgets scraped from reviews, or before-and-after photos without explicit written consent.
  - Recording/publishing live clinical procedures or commercial product endorsements.
- **Site Policy:** All copy uses calm, plain, factual language. External link to Google Maps / Google Business Profile replaces embedded review quotes.

### B. Digital Personal Data Protection (DPDP) Act, 2023
- **Minimal Data Architecture:** The website itself does **not** store patient records, run a backend database, or collect medical history in web forms.
- **WhatsApp Appointment Flow:** Users tap a Call link or build a prefilled WhatsApp message (`https://wa.me/917061343758?text=...`) client-side, choosing their preferred service/scan and time slot, and explicitly acknowledging that they are leaving the static site to message via WhatsApp. No form data is persisted on the site server.
- **Privacy Notice Requirements:** The Privacy Policy identifies the clinic as Data Fiduciary, states clearly what is (and is not) collected on the static site, covers third-party platforms (WhatsApp, Google Maps, Cloudflare Pages), lists Data Principal rights (access, correction, erasure, grievance redressal, nomination), and flags Grievance Officer / clinic contact placeholders (`[NEEDS OWNER INPUT]` for email/grievance contact).

## 4. Confirmed Technical Baseline
- **Framework:** Astro (`output: 'static'`) + Tailwind CSS
- **Hosting target:** Cloudflare Pages (static `dist/` bundle, HTTPS, Git-connected)
- **Localisation readiness:** English at `/` with centralised typed data (`src/data/clinic.ts`, `src/content/`) structured cleanly for future `/hi/` routes.
