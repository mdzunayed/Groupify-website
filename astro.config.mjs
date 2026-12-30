import { defineConfig } from 'astro/config';
import { site } from './src/config/site.ts';
import { releaseCheck } from './scripts/release-check.mjs';

export default defineConfig({
  output: 'static',
  site: site.url,
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
  // A content security policy in every page: only this site's own files may load.
  security: { csp: { directives: ["default-src 'self'", "img-src 'self' data:", "font-src 'self'", "connect-src 'self'", "object-src 'none'", "base-uri 'self'", "form-action 'none'"] } },
  integrations: [releaseCheck()],
});
