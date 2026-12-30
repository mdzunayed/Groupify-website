// Stops a release build (RELEASE=true) while a page still has a [PLACEHOLDER].
import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const placeholder = /\[[A-Z][A-Z '’-]{2,}\]|domain-not-set\.invalid/g;

export function releaseCheck() {
  return {
    name: 'groupify-release-check',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const files = (await readdir(root, { recursive: true })).filter((name) => /\.(html|xml|txt|webmanifest)$/.test(name) && !name.startsWith('fonts'));
        const left = [];
        for (const name of files) {
          const found = new Set((await readFile(join(root, name), 'utf8')).match(placeholder));
          if (found.size) left.push(`${relative('.', name)}: ${[...found].join(', ')}`);
        }
        if (!left.length) return logger.info('No placeholders left.');
        if (process.env.RELEASE === 'true') throw new Error(`Placeholders are left, so this is not a release:\n  ${left.join('\n  ')}`);
        logger.warn(`Draft build. ${left.length} files still have placeholders, and every page says noindex.`);
      },
    },
  };
}
