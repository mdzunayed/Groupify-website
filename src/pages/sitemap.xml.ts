import { site } from '../config/site';
import { pages } from '../content/pages';

export const GET = () => {
  const urls = pages.flatMap(({ path, bangla }) => (bangla && site.banglaReviewed ? [path, `/bn${path}`] : [path]));
  const body = urls.map((path) => `  <url><loc>${new URL(path, site.url).href}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } });
};
