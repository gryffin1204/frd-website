# Repository Guidelines

## Project Structure & Module Organization

This repository is a static Astro site. Page routes live in `src/pages/`, shared Astro UI in `src/components/`, and the base shell in `src/layouts/`. Clinic facts and shared copy belong in `src/data/`; treatment and scan entries are Markdown collections under `src/content/treatments/` and `src/content/scans/`. Browser behavior is in `src/scripts/`, with global styles in `src/styles/`. Put public assets in `public/`; build output goes to `dist/` and should not be edited by hand. Supporting design, deployment, and maintenance notes are in `docs/`.

## Build, Test, and Development Commands

Run `npm ci` to install the lockfile-pinned dependencies. Use `npm run dev` for the local Astro server, `npm run check` for Astro and TypeScript diagnostics, and `npm run build` to generate the static site in `dist/`. Run `npm run preview` to inspect that build locally. `node scripts/qa-audit.mjs` checks generated routes and page metadata; run it after building.

## Coding Style & Naming Conventions

Follow the existing Astro, TypeScript, and CSS patterns; use two spaces for indentation and keep components focused and reusable. Name Astro components and page files in PascalCase and route-appropriate lowercase, respectively; use descriptive camelCase for TypeScript scripts and kebab-case for Markdown content files (for example, `root-canal.md`). Keep reusable clinic details in `src/data/` instead of duplicating values across pages. No separate formatter or linter is configured, so keep changes consistent with nearby files and run `npm run check`.

## Testing Guidelines

There is no unit-test framework or `npm test` script configured. For site changes, run `npm run check`, `npm run build`, and `node scripts/qa-audit.mjs`; use `npm run preview` for a visual review, especially at mobile widths. The GitHub Pages workflow builds with Node.js 22 after `npm ci`.

## Commit & Pull Request Guidelines

Recent commits use short, imperative descriptions (for example, “Add subtle Three.js…”). Follow that pattern and keep each commit focused. A pull request should explain the user-visible change, list validation commands and outcomes, link any related issue, and include screenshots for visual changes. Call out changes to clinic facts or launch-sensitive content for review.

## Content and Configuration

Do not invent clinic details, clinician credentials, prices, or endorsements. Check `PROJECT_STATUS.md` for owner confirmations still needed before changing public claims. Keep secrets and local environment files out of commits; update the relevant documentation when build or deployment behavior changes.
