// Fails the build when the address of a demo record reaches a built page, the sitemap or an llms
// file (scripts/check-demo.mjs). Demo records stay in the content files as the owner's checklist.
import { fileURLToPath } from 'node:url';
import { scanDemo } from '../../scripts/check-demo.mjs';
import { demoAddresses } from '../lib/demo.mjs';
import { readRawRecords } from '../lib/raw-records.mjs';

export default function demoGuard() {
  return {
    name: 'demo-guard',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const addresses = demoAddresses(readRawRecords());
        const problems = scanDemo(fileURLToPath(dir), addresses);
        if (problems.length) {
          throw new Error(`Demo guard: ${problems.length} demo address(es) in the build:\n${problems.slice(0, 50).join('\n')}`);
        }
        logger.info(`built site carries none of the ${addresses.length} demo addresses`);
      },
    },
  };
}
