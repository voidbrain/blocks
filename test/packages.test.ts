import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// F-007-T03: the rules for every package in AGENTS.md ("Adding things") and docs/agents/areas.md ("Packages"), checked here.
const ROOT = fileURLToPath(new URL('..', import.meta.url));

/** What a package breaks: its name, files, changelog entry, tests, and Node's built-in modules only. */
function problems(root: string, dir: string): string[] {
  const at = (...p: string[]) => join(root, 'packages', dir, ...p);
  const read = (p: string) => (existsSync(at(p)) ? readFileSync(at(p), 'utf8') : '');
  const pkg = JSON.parse(read('package.json') || '{}') as Record<string, unknown>;
  const out: string[] = [];
  if (pkg.name !== `@voidbrain/${dir}`) out.push('name');
  if (!read('CHANGELOG.md').includes(`\n## ${String(pkg.version)}`)) out.push('changelog');
  for (const f of ['README.md', 'src/index.ts']) if (!existsSync(at(f))) out.push(f);
  if (!existsSync(at('test')) || !readdirSync(at('test')).some((f) => f.endsWith('.test.ts'))) out.push('test');
  for (const k of ['dependencies', 'peerDependencies', 'optionalDependencies'])
    if (Object.keys(pkg[k] ?? {}).length) out.push(k);
  const sources = existsSync(at('src')) ? readdirSync(at('src')) : [];
  for (const f of sources)
    for (const [, from] of read(`src/${f}`).matchAll(
      /(?:^(?:import|export)\b[^'"=;]*\bfrom\s*|^import\s*|\bimport\s*\(\s*)['"]([^'"]+)['"]/gm,
    ))
      if (!/^(node:|\.{1,2}\/)/.test(from!)) out.push(`${f} imports ${from}`);
  return out;
}

const scratch = (t: { after(fn: () => void): void }, files: Record<string, string>) => {
  const root = mkdtempSync(join(tmpdir(), 'blocks-packages-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  for (const [f, text] of Object.entries(files)) {
    mkdirSync(join(root, f, '..'), { recursive: true });
    writeFileSync(join(root, f), text);
  }
  return root;
};

test('every package follows the rules for packages', () => {
  const dirs = readdirSync(join(ROOT, 'packages')).filter((d) => existsSync(join(ROOT, 'packages', d, 'package.json')));
  assert.ok(dirs.length);
  for (const dir of dirs) assert.deepEqual(problems(ROOT, dir), [], dir);
});

test('a package that breaks each rule is named', (t) => {
  const root = scratch(t, {
    'packages/bad/package.json': JSON.stringify({ name: 'bad', version: '0.2.0', dependencies: { lodash: '4.0.0' } }),
    'packages/bad/CHANGELOG.md': '# Changelog\n\n## 0.1.0\n',
    'packages/bad/src/a.ts':
      "import x from 'lodash';\nimport { y } from './b.ts';\nimport 'node:fs';\nawait import('left-pad');\nBuffer.from('text');\n",
  });
  assert.deepEqual(problems(root, 'bad'), [
    'name',
    'changelog',
    'README.md',
    'src/index.ts',
    'test',
    'dependencies',
    'a.ts imports lodash',
    'a.ts imports left-pad',
  ]);
});

test('check:pack refuses a package whose tarball has no built files, or has its sources', (t) => {
  const root = scratch(t, {
    'packages/raw/package.json': JSON.stringify({ name: '@voidbrain/raw', version: '0.1.0', files: ['src'] }),
    'packages/raw/src/index.ts': 'export const a = 1;\n',
    'tools/keep.txt': '',
  });
  copyFileSync(join(ROOT, 'tools/check-pack.mjs'), join(root, 'tools/check-pack.mjs'));
  const run = spawnSync(process.execPath, [join(root, 'tools/check-pack.mjs')], { encoding: 'utf8' });
  assert.equal(run.status, 1);
  assert.match(run.stderr, /dist\/index\.js missing/);
  assert.match(run.stderr, /unexpected file in the tarball: src\/index\.ts/);
});
