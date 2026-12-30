import { site } from '../config/site';

// Draft pages say noindex themselves. A crawler has to be able to read that, so nothing is blocked here.
export const GET = () => new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', site.url).href}\n`);
