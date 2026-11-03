import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

// Development only: deployment always installs the public registry dependency.
const app = fileURLToPath(new URL('..', import.meta.url));
const core = resolve(app, '../arcade-core');
const target = resolve(app, '.local-package');
const meta = JSON.parse(readFileSync(resolve(core, 'package.json'), 'utf8'));
mkdirSync(target, { recursive: true });
execFileSync('npm', ['pack', '--pack-destination', target], { cwd: core, stdio: 'inherit' });
const filename = `${meta.name.replace(/^@/, '').replace('/', '-')}-${meta.version}.tgz`;
execFileSync('npm', ['install', '--no-save', '--package-lock=false', resolve(target, filename)], {
  cwd: app,
  stdio: 'inherit'
});
