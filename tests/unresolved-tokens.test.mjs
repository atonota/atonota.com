// Names are written as {{token}} in the sources. A reader must never see a raw token.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';

const files = existsSync('dist') ? readdirSync('dist', { recursive: true }).map(String).filter((f) => /\.(html|md|txt|xml)$/.test(f)) : [];

test('no built page shows a raw {{token}} (when a build exists)', { skip: !files.length }, () => {
  assert.deepEqual(files.filter((file) => /\{\{[a-z_]+\}\}/.test(readFileSync(`dist/${file}`, 'utf8'))), []);
});
