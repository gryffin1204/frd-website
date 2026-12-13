# Future Rays Diagnostics and Dentistry — Website

Static Astro + Tailwind CSS website for **Future Rays Diagnostics and Dentistry** (Gole Market, New Delhi 110001), built for patients and referring dentists.

## Stack

- **Framework:** Astro (`output: 'static'`)
- **Styling:** Tailwind CSS v4 + CSS custom properties (`src/styles/tokens.css`)
- **Integrations:** `@astrojs/sitemap`
- **Hosting Target:** Cloudflare Pages (`dist/` output)

## Project Structure

- `src/data/clinic.ts` — Single source of truth for clinic name, address, phone, WhatsApp number, opening hours, Google Maps URL, and schema data.
- `src/data/navigation.ts` — Navigation items and shared UI strings (structured by locale for future Hindi `/hi/` support).
- `src/data/dentists.ts` — Dentist profiles, qualifications, and State Dental Council registration numbers (`[NEEDS OWNER INPUT]`).
- `src/data/pages/en.ts` — Page copy and SEO titles/descriptions.
- `src/content/treatments/*.md` — Editable Markdown files for each dental treatment.
- `src/content/scans/*.md` — Editable Markdown files for OPG and CBCT diagnostic scans.
- `src/pages/` — Routes (`/`, `/dentistry/`, `/diagnostics/`, `/about/`, `/contact/`, `/privacy-policy/`).
- `.claude/agents/` — Specialist agent definitions used to manage the project.
- `PROJECT_STATUS.md` — Project phase status, decisions, launch blockers, and consolidated owner questions.

## Commands

```powershell
npm install
npm run dev       # Local development server
npm run build     # Build static site into dist/
npm run preview   # Preview built dist/ locally
npm run check     # Type-check Astro & TypeScript
```

## Pre-Launch Checklist (`[NEEDS OWNER INPUT]`)

See [PROJECT_STATUS.md](./PROJECT_STATUS.md) for the consolidated list of items to confirm before publishing live:
1. Exact market wording (`Bhagat Singh Market` vs `New Khanna Market`), WhatsApp verification on `+91 70613 43758`, clinic email, and Google Maps link.
2. Final confirmed dental treatments and OPG/CBCT scan turnaround & report delivery methods.
3. Dentist names, degrees, and State Dental Council registration numbers.
4. Original SVG/PNG logo, verified clinic photos, and custom domain name.
5. Official CGHS empanelment documentation (if applicable).
