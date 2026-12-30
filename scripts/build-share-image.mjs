// Draws public/share.png (1200 × 630), the picture shown when somebody shares a link: npm run share-image.
// Needs Google Chrome. The result is checked in.
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright-core';

const file = async (path, type) => `data:${type};base64,${(await readFile(new URL(`../${path}`, import.meta.url))).toString('base64')}`;
const [road, logo, screen, font] = await Promise.all([
  file('src/assets/art/hero-night.svg', 'image/svg+xml'), file('src/assets/brand/logo-horizontal-on-dark.svg', 'image/svg+xml'),
  file('src/assets/screens/06-live-ride-day.png', 'image/png'), file('public/fonts/barlow-condensed-700.woff2', 'font/woff2')]);
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(`<style>
  @font-face { font-family: B; src: url(${font}); }
  body { margin: 0; width: 1200px; height: 630px; overflow: hidden; background: #0b0e14; position: relative; color: #fff; }
  .road { position: absolute; right: 0; top: 0; width: 820px; height: 630px; object-fit: cover; object-position: 50% 62%; }
  .fade { position: absolute; inset: 0; background: linear-gradient(90deg, #0b0e14 34%, rgb(11 14 20 / .6) 52%, transparent 75%); }
  .logo { position: absolute; left: 72px; top: 72px; width: 270px; }
  h1 { position: absolute; left: 72px; bottom: 64px; margin: 0; font: 700 124px/1 B; }
  .phone { position: absolute; right: 92px; top: 56px; padding: 9px; border-radius: 34px; background: #0b0e14; box-shadow: 0 0 0 1px #384256; }
  .phone img { display: block; width: 290px; }
</style><img class="road" src="${road}"><div class="fade"></div><img class="logo" src="${logo}"><h1>Ride as<br>one group.</h1><div class="phone"><img src="${screen}"></div>`);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: 'public/share.png' });
await browser.close();
