import type { APIRoute } from 'astro';
import { site } from '../config/site';

/**
 * Hand-rolled sitemap (no extra dependency). Lists every static page, so add
 * new top-level pages to `site.nav` and they appear here automatically.
 */
export const GET: APIRoute = () => {
  const paths = [...new Set(['/', ...site.nav.map((item) => item.href)])];
  const urls = paths
    .map((path) => `  <url><loc>${new URL(path, site.url).href}</loc></url>`)
    .join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
