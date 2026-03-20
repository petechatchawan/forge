import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

function resolveVitestMjs() {
  const pnpmPnpmDir = path.resolve(process.cwd(), '../../../node_modules/.pnpm');
  if (!fs.existsSync(pnpmPnpmDir)) {
    throw new Error(`Cannot find pnpm directory: ${pnpmPnpmDir}`);
  }

  const entries = fs.readdirSync(pnpmPnpmDir, { withFileTypes: true });
  const vitestDirs = entries
    .filter((e) => e.isDirectory() && e.name.startsWith('vitest@'))
    .map((e) => e.name);

  // Prefer Vite 8 builds if present, otherwise fall back to the first available.
  const preferred = vitestDirs
    .filter((n) => n.includes('vite@8.0.0'))
    .concat(vitestDirs.filter((n) => !n.includes('vite@8.0.0')));

  for (const dir of preferred) {
    const candidate = path.join(
      pnpmPnpmDir,
      dir,
      'node_modules',
      'vitest',
      'vitest.mjs'
    );
    if (fs.existsSync(candidate)) return candidate;
  }

  throw new Error('Could not resolve a working vitest.mjs in pnpm store');
}

const vitestMjs = resolveVitestMjs();

const extraArgs = process.argv.slice(2);
const args = [
  'run',
  '--config',
  path.join(process.cwd(), 'vitest.config.ts'),
  '--root',
  process.cwd(),
  ...extraArgs,
];

const result = spawnSync(process.execPath, [vitestMjs, ...args], {
  stdio: 'inherit',
});

process.exit(result.status ?? 1);

