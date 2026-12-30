// Checks the built site in Google Chrome: npm run build && npm run check-site
// Links and #anchors, titles, requests to other sites, cookies, accessibility in light and dark, widths from 320 to 1440 px,
// 200% text and the keyboard. It serves dist/ itself.
import { createServer } from 'node:http';
import { readdir, readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import AxeBuilder from '@axe-core/playwright';
import { chromium } from 'playwright-core';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.avif': 'image/avif', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain' };
const server = createServer(async (request, response) => {
  const path = decodeURIComponent(new URL(request.url, 'http://x').pathname);
  try {
    const file = join(dist, path.endsWith('/') ? `${path}index.html` : path);
    const body = await readFile(file);
    response.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' }).end(body);
  } catch { response.writeHead(404, { 'Content-Type': 'text/html' }).end(await readFile(join(dist, '404.html'))); }
}).listen(0);
await new Promise((resolve) => server.once('listening', resolve));
const origin = `http://localhost:${server.address().port}`;

const problems = [];
const bad = (page, text) => problems.push(`${page}: ${text}`);
const pages = (await readdir(dist, { recursive: true })).map((f) => f.replaceAll('\\', '/')).filter((f) => f.endsWith('.html')).map((f) => `/${f.replace(/index\.html$/, '')}`);
const html = Object.fromEntries(await Promise.all(pages.map(async (p) => [p, await readFile(join(dist, p.endsWith('/') ? `${p}index.html` : p), 'utf8')])));

// Links, ids, titles and descriptions, from the files.
const files = new Set((await readdir(dist, { recursive: true })).map((f) => `/${f.replaceAll('\\', '/')}`));
const seen = { title: new Map(), description: new Map() };
for (const [page, text] of Object.entries(html)) {
  for (const [, link] of text.matchAll(/<(?:a|link|img|source|script)\b[^>]*?\s(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|data:)/.test(link)) continue;
    const { pathname, hash } = new URL(link.replaceAll('&amp;', '&'), `http://x${page}`);
    if (!(pathname in html) && !files.has(pathname)) bad(page, `link to nothing: ${link}`);
    else if (hash && pathname in html && !html[pathname].includes(`id="${decodeURIComponent(hash.slice(1))}"`)) bad(page, `no such place: ${link}`);
  }
  const ids = [...text.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  if (new Set(ids).size !== ids.length) bad(page, 'an id is used twice');
  for (const [kind, pattern] of [['title', /<title>([^<]+)/], ['description', /name="description" content="([^"]+)/]]) {
    const value = text.match(pattern)?.[1];
    if (!value) bad(page, `no ${kind}`);
    else if (seen[kind].has(value)) bad(page, `same ${kind} as ${seen[kind].get(value)}`);
    seen[kind].set(value, page);
  }
}
for (const file of ['/sitemap.xml', '/robots.txt', '/favicon.png', '/share.png', '/404.html']) if (!files.has(file)) bad(file, 'missing');
if ([...files].some((f) => f.includes('play-console'))) bad('/', 'the Play Console files are in the public site');

const browser = await chromium.launch({ channel: 'chrome' });
const others = new Set(), cookies = [];
const visit = async (page, options, check) => {
  const context = await browser.newContext({ reducedMotion: 'reduce', ...options });
  const tab = await context.newPage();
  tab.on('request', (r) => { if (!r.url().startsWith(origin) && !r.url().startsWith('data:')) others.add(`${page} -> ${r.url()}`); });
  tab.on('console', (m) => { if (m.type() === 'error') bad(page, `console: ${m.text()}`); });
  tab.on('pageerror', (e) => bad(page, `script: ${e.message}`));
  await tab.goto(origin + page, { waitUntil: 'networkidle' });
  await check(tab);
  cookies.push(...(await context.cookies()));
  if (await tab.evaluate(() => localStorage.length + sessionStorage.length)) bad(page, 'something is kept in the browser');
  await context.close();
};
const tooWide = (tab) => tab.evaluate(() => {
  const width = document.documentElement.clientWidth;
  if (document.documentElement.scrollWidth <= width) return null;
  return [...document.querySelectorAll('body *')].filter((e) => e.getBoundingClientRect().right > width + 1).slice(0, 3).map((e) => `${e.tagName}.${e.className}`).join(', ') || 'page';
});

const jobs = pages.flatMap((page) => [
  ...['light', 'dark'].map((colorScheme) => () => visit(page, { colorScheme, viewport: { width: 1280, height: 900 } }, async (tab) => {
    await tab.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)));
    const { violations } = await new AxeBuilder({ page: tab }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
    for (const v of violations) bad(page, `${colorScheme} ${v.id}: ${v.nodes.slice(0, 2).map((n) => n.target.join(' ')).join(' | ')}`);
  })),
  () => visit(page, { viewport: { width: 320, height: 700 } }, async (tab) => {
    for (const width of [320, 360, 390, 600, 768, 896, 1024, 1280, 1440]) {
      await tab.setViewportSize({ width, height: 800 });
      const found = await tooWide(tab);
      if (found) bad(page, `too wide at ${width} px: ${found}`);
      if ((await tab.evaluate(() => document.querySelector('.bar').offsetHeight)) > 80) bad(page, `the header takes two lines at ${width} px`);
    }
    // Twice the text on a small laptop window and on a phone.
    await tab.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    for (const width of [390, 768, 1280]) {
      await tab.setViewportSize({ width, height: 800 });
      const found = await tooWide(tab);
      if (found) bad(page, `too wide at ${width} px with 200% text: ${found}`);
    }
  }),
]);
// The folded menu, with the keyboard only.
jobs.push(() => visit('/', { viewport: { width: 390, height: 800 } }, async (tab) => {
  await tab.keyboard.press('Tab');
  if ((await tab.evaluate(() => document.activeElement.className)) !== 'skip') bad('/', 'the first Tab is not the skip link');
  for (let i = 0; i < 3; i++) await tab.keyboard.press('Tab');
  await tab.keyboard.press('Enter');
  if (!(await tab.evaluate(() => document.querySelector('.fold').open))) bad('/', 'the menu does not open with Enter');
  await tab.keyboard.press('Escape');
  if (await tab.evaluate(() => document.querySelector('.fold').open || document.activeElement.tagName !== 'SUMMARY')) bad('/', 'Escape does not close the menu');
}));
await Promise.all(Array.from({ length: 5 }, async () => { for (let job; (job = jobs.shift()); ) await job(); }));
await browser.close();
server.close();

for (const other of others) bad('request to another site', other);
if (cookies.length) bad('cookies', cookies.map((c) => c.name).join(', '));
console.log(problems.length ? problems.join('\n') : `${pages.length} pages: no problems.`);
process.exitCode = problems.length ? 1 : 0;
