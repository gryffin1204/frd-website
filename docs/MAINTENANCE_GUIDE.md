# Post-Launch Maintenance & Monthly Review Guide

## 1. Automated Monitoring (Set Up After Launch)
- **Uptime & HTTPS monitoring:** Configure a 5-minute HTTP check (e.g., Cloudflare Health Checks or UptimeRobot free tier) against `/` and `/diagnostics/`, alerting on non-200 responses or TLS expiry within 14 days.
- **Broken link & build check:** Run `npm run build` and `node scripts/qa-audit.mjs` after every content update or monthly dependency refresh.
- **Core Web Vitals / Speed:** Run PageSpeed Insights (mobile) on `/`, `/dentistry/`, `/diagnostics/`, and `/contact/` monthly to confirm 90+ scores across Performance, Accessibility, Best Practices, and SEO.

## 2. Monthly Clinic Sync Checklist
Each month, review and report any discrepancies before applying edits (wait for owner approval):
1. Compare **Google Business Profile** against `src/data/clinic.ts`:
   - Opening hours (including any seasonal or holiday changes)
   - Primary phone number and WhatsApp availability
   - Clinic address wording and Google Maps pin URL
2. Confirm active **dental treatments** (`src/content/treatments/`) and **OPG/CBCT scan services** (`src/content/scans/`).
3. Verify dentist roster and registration numbers (`src/data/dentists.ts`).
4. Check `tel:+917061343758`, WhatsApp `wa.me`, and Google Maps links on mobile devices.
5. Review Cloudflare Analytics / Search Console for crawl errors or 404s.
