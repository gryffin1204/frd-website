# One-Page Clinic Staff Guide: Updating Hours, Services & Photos

This website reads its clinic details and service descriptions from plain text files so a single update applies across every page automatically.

## 1. Change Opening Hours, Phone, Address, or Email
- Open `src/data/clinic.ts`.
- Edit `hours` (for display) and `openingHoursSpecification` (for Google search data).
- Edit `phoneDisplay` / `phoneTel` / `whatsappDigits` if the clinic phone changes.
- Save the file — the Header, Footer, Contact page, Mobile bar, and structured data all update together.

## 2. Add, Edit, or Remove a Dental Treatment
- Go to `src/content/treatments/`.
- Each treatment has its own `.md` file (for example, `root-canal.md`).
- Edit the fields at the top (`title`, `shortSummary`, `whenRecommended`, `whatToExpect`) or the paragraph below `---`.
- To remove an unconfirmed treatment, delete its `.md` file. To add a new one, copy an existing `.md` file, change `order:` and the text, and save.

## 3. Update OPG or CBCT Scan Details
- Go to `src/content/scans/` (`opg-scan.md` and `cbct-scan.md`).
- Update `whatItShows`, `preparation`, `scanTime`, `reportDelivery`, or `referralNotes`.

## 4. Add Dentist Profiles & Clinic Photos
- Open `src/data/dentists.ts` to fill in each doctor's name, degrees, and registration number.
- Place clinic photos (compressed JPG or WebP, under 250 KB each) inside `public/images/clinic/`.
- Replace the temporary logo `public/images/logo-placeholder.svg` with the clinic's original SVG or PNG logo.

## 5. Publish Changes
- Commit the updated files to Git and push to the main branch. Cloudflare Pages will rebuild and publish automatically in ~1–2 minutes.
