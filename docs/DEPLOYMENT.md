# Deployment & Rollback Plan (Cloudflare Pages)

*Owner approval is required before purchasing a domain, creating Cloudflare/Git accounts, or publishing live.*

## 1. Cloudflare Pages Build Settings
- **Framework preset:** Astro
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Node.js version:** `22` or `26` (LTS)
- **Preview deployments:** Enabled automatically for non-production branches/PRs so the owner can review a preview link before merging to `main`.

## 2. Custom Domain & HTTPS Checklist
1. Point the clinic domain DNS to Cloudflare (or add CNAME record in Cloudflare DNS for `www` and apex).
2. Set SSL/TLS encryption mode to **Full (strict)** and enable **Always Use HTTPS**.
3. Update `siteUrl` in `src/data/clinic.ts` and the `Sitemap:` URL in `public/robots.txt` to the confirmed `https://` domain before the final build.
4. Submit `https://<domain>/sitemap-index.xml` in Google Search Console once live.

## 3. Rollback Plan
Cloudflare Pages retains every immutable deployment build:
1. Open **Cloudflare Dashboard → Workers & Pages → future-rays-website → Deployments**.
2. Locate the last verified good deployment.
3. Click **⋯ → Rollback to this deployment** (takes effect globally within seconds, with zero rebuild wait).
4. In Git, revert the offending commit (`git revert <sha>`) so the repository stays aligned with production.
