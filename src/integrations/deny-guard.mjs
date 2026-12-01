// Fails the build when a banned stack or vendor name reaches the built site: page text,
// attributes, URLs, file names, JS and CSS (white label guard, scripts/check-deny.mjs).
import { fileURLToPath } from 'node:url';
import { scan } from '../../scripts/check-deny.mjs';

export default function denyGuard() {
  return {
    name: 'deny-guard',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const out = fileURLToPath(dir);
        const problems = scan(out, { root: out });
        if (problems.length) {
          throw new Error(`White label guard: ${problems.length} banned name(s) in the build:\n${problems.slice(0, 50).join('\n')}`);
        }
        logger.info('built site is free of banned stack and vendor names');
      },
    },
  };
}
