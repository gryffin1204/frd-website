import type { APIRoute } from 'astro';
import { getClinic, withBase } from '../data/clinic';

export const GET: APIRoute = ({ site }) => {
  const origin = site ? site.origin : new URL(getClinic('en').siteUrl).origin;
  const sitemapUrl = new URL(withBase('/sitemap-index.xml'), origin).toString();
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
