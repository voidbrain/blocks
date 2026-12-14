import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// F-001-T04: invariants of .github/workflows/release.yml, read as text (no YAML dependency).
const text = readFileSync(new URL('../.github/workflows/release.yml', import.meta.url), 'utf8');
const jobs = Object.fromEntries(
  text
    .slice(text.indexOf('\njobs:\n'))
    .split(/\n(?= {2}[a-z]+:\n)/)
    .slice(1)
    .map((block) => [/^ {2}([a-z]+):/.exec(block)![1]!, block]),
);

test('release runs only on a pushed <name>@x.y.z tag, with no default permissions', () => {
  assert.match(text, /\non:\n {2}push:\n {4}tags: \['\*@\*'\]\n\npermissions: \{\}\n/);
  assert.doesNotMatch(text, /pull_request|workflow_dispatch|branches:/);
  assert.deepEqual(Object.keys(jobs), ['verify', 'check', 'build', 'publish']);
});

test('verify checks the tag shape, main, the package version and the changelog', () => {
  const v = jobs.verify!;
  assert.match(v, /merge-base --is-ancestor "\$GITHUB_SHA" origin\/main/);
  assert.match(v, /"@voidbrain\/\$name@\$version"/);
  assert.match(v, /grep -Fxq "## \$version" "packages\/\$name\/CHANGELOG.md"/);
  const shape = /grep -Eq '([^']+)'/.exec(v)![1]!;
  const re = new RegExp(shape);
  for (const ok of ['web-push@0.1.0', 'web-push@10.2.33']) assert.ok(re.test(ok), ok);
  for (const bad of ['v0.1.0', 'web-push@0.1', 'web-push@01.0.0', 'web-push@0.1.0-rc.1', '../x@0.1.0', 'Web@1.0.0'])
    assert.ok(!re.test(bad), bad);
});

test('publish needs every other job, and only publish holds the token and id-token: write', () => {
  assert.match(jobs.publish!, /needs: \[verify, check, build\]/);
  assert.match(jobs.check!, /uses: \.\/\.github\/workflows\/ci\.yml/);
  for (const [name, block] of Object.entries(jobs)) {
    const holds = /secrets\.NPM_TOKEN|id-token: write/.test(block);
    assert.equal(holds, name === 'publish', name);
  }
  assert.match(jobs.publish!, /environment: npm/);
});

test('publish checks out no code and runs no package script', () => {
  const p = jobs.publish!;
  assert.doesNotMatch(p, /actions\/checkout|npm ci|npm install(?! --global --ignore-scripts npm@\d+\.\d+\.\d+)/);
  assert.match(p, /npm publish "\$1" --provenance --access public --ignore-scripts/);
});
