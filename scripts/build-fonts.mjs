// Makes the site's WOFF2 fonts: npm run fonts. The results are checked in, so a normal build does not need this.
// Montserrat and Barlow Condensed come from the app (mobile/assets/fonts), Noto Sans Bengali from its npm package.
// All three have the SIL Open Font License without a reserved name; the licences are beside the fonts.
import { readFile, writeFile } from 'node:fs/promises';
import subsetFont from 'subset-font';

const app = new URL('../../mobile/assets/fonts/', import.meta.url);
const noto = new URL('../node_modules/@fontsource-variable/noto-sans-bengali/files/noto-sans-bengali-bengali-wdth-normal.woff2', import.meta.url);
const out = new URL('../public/fonts/', import.meta.url);

const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => String.fromCodePoint(from + i)).join('');
const latin = range(0x20, 0x7e) + range(0xa0, 0xff) + '–—‘’“”…•';
const bangla = range(0x980, 0x9fe) + '।॥\u200c\u200d ';

const jobs = [
  ['montserrat-500', new URL('Montserrat_500Medium.ttf', app), latin],
  ['montserrat-700', new URL('Montserrat_700Bold.ttf', app), latin],
  ['barlow-condensed-700', new URL('BarlowCondensed_700Bold.ttf', app), latin],
  ['noto-bengali-500', noto, bangla, { wght: 500, wdth: 100 }],
  ['noto-bengali-700', noto, bangla, { wght: 700, wdth: 100 }],
  // Headlines: narrower, to stand beside Barlow Condensed.
  ['noto-bengali-narrow-700', noto, bangla, { wght: 700, wdth: 80 }],
  // Only the word in the language switch, so English pages do not load a whole Bangla font for it.
  ['noto-bengali-label', noto, 'বাংলা', { wght: 700, wdth: 100 }],
];

await Promise.all(jobs.map(async ([name, source, text, variationAxes]) => {
  const font = await subsetFont(await readFile(source), text, { targetFormat: 'woff2', ...(variationAxes && { variationAxes }) });
  await writeFile(new URL(`${name}.woff2`, out), font);
  console.log(`${name}.woff2`, `${(font.length / 1024).toFixed(1)} KB`);
}));
