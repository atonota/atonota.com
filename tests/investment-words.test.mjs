// The owner's decision of 2 January 2027: corecore and idpass are AtonotA investments, not developments of the group.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';

const OWN = /grup geliştirme|grup içi(?:nde)? geliştir|group is developing|group developments|Gruppe entwickelt|Entwicklungen der Gruppe|Softwarearchitekturen der Gruppe/i;
const pages = existsSync('dist') ? readdirSync('dist', { recursive: true }).map(String).filter((f) => f.endsWith('.md')) : [];

test('no page calls corecore or idpass a development of the group (when a build exists)', { skip: !pages.length }, () => {
  assert.deepEqual(pages.filter((file) => OWN.test(readFileSync(`dist/${file}`, 'utf8'))), []);
});
