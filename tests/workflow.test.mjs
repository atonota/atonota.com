// Node tests for the deploy workflow (run: npm run test:scripts).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';

const workflow = parse(readFileSync('.github/workflows/deploy.yml', 'utf8'));
const steps = Object.values(workflow.jobs).flatMap((job) => job.steps ?? []);

test('the Pages upload keeps hidden files, so .well-known/security.txt is published', () => {
  const upload = steps.filter((s) => String(s.uses ?? '').startsWith('actions/upload-pages-artifact@'));
  assert.equal(upload.length, 1, 'exactly one Pages upload step');
  assert.equal(String(upload[0].with?.['include-hidden-files']), 'true');
});

test('the dist artifact between jobs keeps hidden files too', () => {
  const dist = steps.filter((s) => String(s.uses ?? '').startsWith('actions/upload-artifact@') && s.with?.name === 'dist');
  assert.equal(dist.length, 1);
  assert.equal(String(dist[0].with['include-hidden-files']), 'true');
});

test('the deploy job publishes the build to Pages at once, with no publish lock (owner, 1 Dec 2026: tests report but do not block)', () => {
  const deploy = workflow.jobs.deploy.steps;
  // The Pages artifact is uploaded in the build job, after the build; deploy-pages in the deploy
  // job then finds it at once (uploading it right before deploy-pages failed in CI).
  const build = workflow.jobs.build.steps;
  const built = build.findIndex((s) => String(s.run ?? '').includes('npm run build'));
  const upload = build.findIndex((s) => String(s.uses ?? '').startsWith('actions/upload-pages-artifact@'));
  const pages = deploy.findIndex((s) => String(s.uses ?? '').startsWith('actions/deploy-pages@'));
  assert.ok(built >= 0 && upload > built && pages >= 0);
  assert.ok(!deploy.some((s) => String(s.uses ?? '').startsWith('actions/upload-pages-artifact@')));
  assert.deepEqual(workflow.jobs.deploy.needs, ['build']);
  assert.ok(!steps.some((s) => String(s.run ?? '').includes('check:publish')));
  for (const s of steps.filter((x) => x.uses)) assert.match(s.uses, /@[0-9a-f]{40}$/, `${s.uses} is pinned to a commit`);
  // IndexNow runs after the deploy and reads the live sitemap, so the deploy job needs no dist folder.
  // The package sends nothing while indexing is off.
  const ping = deploy.findIndex((s) => String(s.run ?? '').includes('bulunabilirlik indexnow'));
  assert.ok(ping > pages);
  assert.ok(deploy.some((s, i) => i < ping && String(s.run ?? '') === 'npm ci'), 'the package is installed before IndexNow');
  assert.ok(!deploy.some((s) => /\bdist\b/.test(String(s.run ?? ''))), 'no deploy step reads a dist folder it does not have');
  // The findability check runs right after the build and before the Pages artifact is uploaded.
  const check = build.findIndex((s) => String(s.run ?? '').includes('bulunabilirlik check'));
  assert.ok(check > built && check < upload);
  // The sitemap's lastmod needs the full history in the build job.
  assert.equal(workflow.jobs.build.steps[0].with?.['fetch-depth'], 0);
});

test('the build targets the AtonotA domain at its root', () => {
  assert.equal(workflow.env?.SITE_URL, 'https://atonota.com');
  assert.equal(workflow.env?.SITE_BASE, '/');
  assert.equal(workflow.on.push.branches[0], 'main');
  assert.doesNotMatch(readFileSync('.github/workflows/deploy.yml', 'utf8'), /corecore\.dev|idpass\.dev/, 'no sister-site address in the workflow');
});

test('the deploy job needs only the build job; the tests run in their own job after the build', () => {
  assert.deepEqual([workflow.jobs.deploy.needs].flat(), ['build']);
  const testJobs = Object.entries(workflow.jobs).filter(([, job]) => (job.steps ?? []).some((s) => /playwright test/.test(String(s.run ?? ''))));
  assert.ok(testJobs.length >= 1, 'a Playwright job exists');
  for (const [name, job] of testJobs) {
    assert.notEqual(name, 'deploy');
    assert.notEqual(name, 'build');
    assert.ok(!(job.steps ?? []).some((s) => String(s.uses ?? '').startsWith('actions/deploy-pages@')), `${name} does not deploy`);
  }
  assert.ok(!(workflow.jobs.build.steps ?? []).some((s) => /playwright test/.test(String(s.run ?? ''))), 'the build job runs no browser tests');
  assert.deepEqual([workflow.jobs.test.needs].flat(), ['build']);
});

test('every action is pinned to a full commit SHA with a version comment', () => {
  const text = readFileSync('.github/workflows/deploy.yml', 'utf8');
  const uses = [...text.matchAll(/uses:\s*(\S+)(.*)$/gm)];
  assert.ok(uses.length > 5);
  for (const [, ref, rest] of uses) {
    assert.match(ref, /@[0-9a-f]{40}$/, `${ref} is pinned to a commit`);
    assert.match(rest, /#\s*v\d+/, `${ref} has a version comment`);
  }
});

test('no Firefox anywhere: the workflow and the Playwright projects use Chromium and WebKit only', () => {
  assert.doesNotMatch(readFileSync('.github/workflows/deploy.yml', 'utf8'), /firefox/i);
  const config = readFileSync('playwright.config.ts', 'utf8');
  assert.doesNotMatch(config.replace(/\/\/.*$/gm, ''), /firefox/i);
  assert.deepEqual(workflow.jobs.test.strategy.matrix.project, ['chromium', 'webkit', 'iphone-13']);
});

test('no built file name contains ".." (some proxies and CDNs reject such URLs)', async () => {
  const { readdirSync, statSync, existsSync } = await import('node:fs');
  const { join } = await import('node:path');
  if (!existsSync('dist')) return;
  const bad = [];
  const walk = (dir) => {
    for (const name of readdirSync(dir)) {
      const full = join(dir, name);
      if (name.includes('..')) bad.push(full);
      if (statSync(full).isDirectory()) walk(full);
    }
  };
  walk('dist');
  assert.deepEqual(bad, []);
});

test('asset names from routes such as [...path] never contain ".."', async () => {
  const { assetFileNames } = await import('../src/lib/asset-names.mjs');
  for (const name of ['[...path].css', '_..5aP-tOmt.css', '..evil..name.woff2', 'outfit-latin-wght-normal.woff2']) {
    const pattern = assetFileNames({ names: [name], name });
    assert.ok(!pattern.includes('..'), `${name} -> ${pattern}`);
    assert.match(pattern, /^_astro\/[A-Za-z0-9][\w.-]*\.\[hash\]\[extname\]$/);
  }
  assert.match(readFileSync('astro.config.mjs', 'utf8'), /assetFileNames/);
});
