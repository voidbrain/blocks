// Project tool (not from the harness): each package's npm tarball holds its built dist/ (JavaScript and .d.ts for every
// source module), package.json, README.md and CHANGELOG.md; no TypeScript sources, tests or maps.
// Run after `npm run build`. Exit 1 with the reason on the first package that breaks it.
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const failures = [];
for (const dir of readdirSync(join(root, 'packages'))) {
  const pkgDir = join(root, 'packages', dir);
  if (!existsSync(join(pkgDir, 'package.json'))) continue;
  const pkg = JSON.parse(readFileSync(join(pkgDir, 'package.json'), 'utf8'));
  const [packed] = JSON.parse(
    execFileSync('npm', ['pack', '--dry-run', '--json', '--ignore-scripts'], { cwd: pkgDir, encoding: 'utf8' }),
  );
  const files = packed.files.map((f) => f.path).sort();
  const fail = (why) => failures.push(`${pkg.name}: ${why}`);
  if (pkg.name !== `@voidbrain/${dir}`) fail(`name must be @voidbrain/${dir}`);
  if (pkg.private) fail('must not be private');
  if (pkg.repository?.url !== 'https://github.com/voidbrain/blocks')
    fail('repository.url must be https://github.com/voidbrain/blocks');
  const sources = readdirSync(join(pkgDir, 'src')).filter((f) => f.endsWith('.ts'));
  for (const src of sources)
    for (const out of [src.replace(/\.ts$/, '.js'), src.replace(/\.ts$/, '.d.ts')])
      if (!files.includes(`dist/${out}`)) fail(`dist/${out} missing from the tarball (run npm run build)`);
  for (const f of files)
    if (!(f.startsWith('dist/') || ['package.json', 'README.md', 'CHANGELOG.md', 'LICENSE'].includes(f)))
      fail(`unexpected file in the tarball: ${f}`);
    else if (f.startsWith('dist/') && !/\.(js|d\.ts)$/.test(f)) fail(`unexpected file in dist: ${f}`);
  for (const target of [pkg.exports?.['.']?.default, pkg.exports?.['.']?.types])
    if (!target || !files.includes(target.replace(/^\.\//, ''))) fail(`exports target ${target} is not in the tarball`);
  if (!failures.length) console.log(`${pkg.name}@${pkg.version}: ${files.length} files, dist/ only`);
}
if (failures.length) {
  for (const f of failures) console.error(f);
  process.exit(1);
}
