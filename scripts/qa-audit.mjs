import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';

const distDir = resolve('dist');

function walk(dir) {
  const results = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      results.push(...walk(full));
    } else {
      results.push(full);
    }
  }
  return results;
}

const files = walk(distDir);
const htmlFiles = files.filter((f) => f.endsWith('.html'));

const errors = [];
const titles = new Map();
const descriptions = new Map();

const expectedRoutes = [
  'index.html',
  join('dentistry', 'index.html'),
  join('diagnostics', 'index.html'),
  join('about', 'index.html'),
  join('contact', 'index.html'),
  join('privacy-policy', 'index.html'),
];

for (const route of expectedRoutes) {
  if (!files.some((f) => f.endsWith(route))) {
    errors.push(`Missing built page: ${route}`);
  }
}

for (const requiredAsset of [
  'robots.txt',
  'sitemap-index.xml',
  'favicon.svg',
  join('images', 'og-preview.png'),
  join('images', 'hero-tooth-fallback.webp'),
  join('images', 'diagnostics-xray-fallback.webp'),
]) {
  if (!files.some((f) => f.endsWith(requiredAsset))) {
    errors.push(`Missing static asset: ${requiredAsset}`);
  }
}

for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const rel = file.replace(distDir, '');

  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  if (!titleMatch) {
    errors.push(`${rel}: missing <title>`);
  } else {
    const t = titleMatch[1].trim();
    if (titles.has(t)) {
      errors.push(`${rel}: duplicate <title> with ${titles.get(t)}`);
    }
    titles.set(t, rel);
  }

  const descMatch = html.match(/<meta name="description" content="([^"]+)"/i);
  if (!descMatch) {
    errors.push(`${rel}: missing meta description`);
  } else {
    const d = descMatch[1].trim();
    if (descriptions.has(d)) {
      errors.push(`${rel}: duplicate meta description with ${descriptions.get(d)}`);
    }
    descriptions.set(d, rel);
  }

  if (!html.includes('"@type":"Dentist"')) {
    errors.push(`${rel}: missing Dentist JSON-LD structured data`);
  }

  if (/AggregateRating|Review/i.test(html) && html.includes('application/ld+json')) {
    const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/i);
    if (ldMatch && /AggregateRating|"review"/i.test(ldMatch[1])) {
      errors.push(`${rel}: self-serving review/rating markup found in JSON-LD`);
    }
  }

  if (/CGHS/i.test(html)) {
    errors.push(`${rel}: unconfirmed CGHS mention found in HTML output`);
  }

  if (!html.includes('href="#main-content"')) {
    errors.push(`${rel}: missing skip-to-content link`);
  }

  if (!html.includes('tel:+917061343758')) {
    errors.push(`${rel}: missing clinic phone link`);
  }

  if (rel.includes('diagnostics') && !html.includes('Illustration — not a real')) {
    errors.push(`${rel}: missing mandatory illustration disclaimer label`);
  }

  if ((rel === '\\index.html' || rel === '/index.html' || rel.includes('diagnostics')) && !html.includes('touch-action: pan-y')) {
    errors.push(`${rel}: missing touch-action: pan-y on 3D container`);
  }

  // Check for white text paired with tooth-blue (#589BBF) or ray-orange (#E89B45)
  if (/text-white[^"]*bg-\[var\(--color-(tooth-blue|ray-orange)\)\]|bg-\[var\(--color-(tooth-blue|ray-orange)\)\][^"]*text-white/i.test(html)) {
    errors.push(`${rel}: forbidden white text on tooth-blue or ray-orange detected`);
  }
}

if (errors.length > 0) {
  console.error('QA AUDIT FAILED:\n' + errors.map((e) => ` - ${e}`).join('\n'));
  process.exit(1);
}

console.log(`QA AUDIT PASSED: Verified ${htmlFiles.length} HTML pages, unique SEO metadata, Dentist schema, accessibility hooks, contrast rules, sitemap, robots.txt, and og-preview.png.`);
