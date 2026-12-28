// Node tests for the deploy workflow (run: npm run test:scripts).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { chmodSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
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

// Runs a workflow step's shell the way the runner does (bash -e), with a stand-in `gh` that
// answers with the given head of main. A null head makes the stand-in fail like a broken API call.
function runStep(step, sha, head) {
  const dir = mkdtempSync(join(tmpdir(), 'deploy-order-'));
  try {
    const out = join(dir, 'out');
    writeFileSync(out, '');
    writeFileSync(join(dir, 'gh'), head === null ? '#!/bin/sh\nexit 1\n' : `#!/bin/sh\n[ "$*" = "api repos/o/r/commits/main --jq .sha" ] || exit 2\necho ${head}\n`);
    chmodSync(join(dir, 'gh'), 0o755);
    const { status, stdout } = spawnSync('bash', ['-e', '-c', step.run], {
      encoding: 'utf8',
      env: { PATH: `${dir}:${process.env.PATH}`, GITHUB_OUTPUT: out, GITHUB_SHA: sha, GITHUB_REPOSITORY: 'o/r' },
    });
    return { status, stdout, output: readFileSync(out, 'utf8').trim() };
  } finally {
    rmSync(dir, { recursive: true });
  }
}

test('an older run that finishes late never enters the deploy lock, so it cannot cancel a newer deploy', () => {
  const { build, deploy } = workflow.jobs;
  // The check must sit before the lock: a job that enters the lock cancels the running deploy
  // before its first step starts.
  const check = build.steps.at(-1);
  assert.equal(check.id, 'newest', 'the check is the last build step, right before the deploy');
  assert.equal(check.env.GH_TOKEN, '${{ github.token }}');
  assert.match(check.if, /refs\/heads\/main/);
  assert.equal(build.outputs.newest, '${{ steps.newest.outputs.newest }}');
  assert.match(deploy.if, /needs\.build\.outputs\.newest == 'true'/);
  assert.equal(deploy.concurrency.group, "pages-deploy-${{ needs.build.outputs.newest == 'true' && github.ref || github.run_id }}");
  assert.equal(
    deploy.concurrency['cancel-in-progress'],
    '${{ github.run_attempt == 1 }}',
    'a new push replaces a running deploy; a re-run waits behind it, because its build answer may be old',
  );

  assert.deepEqual(runStep(check, 'aaa', 'aaa'), { status: 0, stdout: '', output: 'newest=true' });
  const late = runStep(check, 'aaa', 'bbb');
  assert.equal(late.status, 0, 'an older run is skipped, not failed');
  assert.equal(late.output, 'newest=false');
  assert.match(late.stdout, /::notice::/);
  const broken = runStep(check, 'aaa', null);
  assert.notEqual(broken.status, 0, 'an unknown head of main stops the run instead of guessing');
  assert.equal(broken.output, '');
});

test('re-running an old deploy by hand does not put an older version online', () => {
  // "Re-run failed jobs" keeps the build job's old answer, so the deploy job asks again.
  const guard = workflow.jobs.deploy.steps[0];
  assert.equal(guard.env.GH_TOKEN, '${{ github.token }}');
  assert.match(guard.if, /github\.run_attempt > 1/);
  assert.equal(runStep(guard, 'aaa', 'aaa').status, 0);
  const old = runStep(guard, 'aaa', 'bbb');
  assert.notEqual(old.status, 0);
  assert.match(old.stdout, /::error::/);
  assert.notEqual(runStep(guard, 'aaa', null).status, 0);
});

test('the build targets the AtonotA domain at its root', () => {
  assert.equal(workflow.env?.SITE_URL, 'https://atonota.com');
  assert.equal(workflow.env?.SITE_BASE, '/');
  assert.equal(workflow.on.push.branches[0], 'main');
  assert.doesNotMatch(readFileSync('.github/workflows/deploy.yml', 'utf8'), /corecore\.dev|idpass\.dev/, 'no sister-site address in the workflow');
});

test('the deploy job needs only the build job; the main branch tests require successful publication', () => {
  assert.deepEqual([workflow.jobs.deploy.needs].flat(), ['build']);
  const testJobs = Object.entries(workflow.jobs).filter(([, job]) => (job.steps ?? []).some((s) => /playwright test/.test(String(s.run ?? ''))));
  assert.ok(testJobs.length >= 1, 'a Playwright job exists');
  for (const [name, job] of testJobs) {
    assert.notEqual(name, 'deploy');
    assert.notEqual(name, 'build');
    assert.ok(!(job.steps ?? []).some((s) => String(s.uses ?? '').startsWith('actions/deploy-pages@')), `${name} does not deploy`);
  }
  assert.ok(!(workflow.jobs.build.steps ?? []).some((s) => /playwright test/.test(String(s.run ?? ''))), 'the build job runs no browser tests');
  for (const name of ['test', 'scripts', 'pseudo']) {
    assert.deepEqual(workflow.jobs[name].needs, ['build', 'deploy']);
    assert.match(workflow.jobs[name].if, /needs\.deploy\.result == 'success'/);
  }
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
