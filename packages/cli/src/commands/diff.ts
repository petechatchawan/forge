import { Command } from 'commander';
import { readFileSync, existsSync } from 'fs';
import { resolve } from 'path';
import { createTwoFilesPatch } from 'diff';
import { computeNormalizedHash } from '../utils/hash.js';
import { readManifest } from '../utils/manifest.js';
import { renderTemplate } from '../utils/template.js';

export const diffCommand = new Command('diff')
  .argument('<component>', 'Component name (e.g. button)')
  .option('--no-color', 'Disable colored output')
  .description('Show upstream changes since last sync (read-only, no files changed)')
  .action(async (component: string, _options: { noColor?: boolean }) => {
    const projectRoot = process.cwd();

    const manifest = readManifest(projectRoot);
    if (!manifest?.components[component]) {
      console.error(`✗ "${component}" not found in manifest`);
      console.error(`  Run: forge add ${component}`);
      process.exit(1);
    }

    const entry = manifest.components[component];

    const blueprintPath = resolve(
      projectRoot,
      entry['output-dir'],
      component,
      `${component}.blueprint.ts`
    );

    if (!existsSync(blueprintPath)) {
      console.error(`✗ Blueprint file not found: ${blueprintPath}`);
      console.error(`  Run: forge add ${component}`);
      process.exit(1);
    }

    const currentContent = readFileSync(blueprintPath, 'utf-8');
    const currentHash = computeNormalizedHash(currentContent);
    const manifestHash = entry['blueprint-hash'];
    const isLocalModified = currentHash !== manifestHash;

    const upstreamContent = renderTemplate(`${component}.blueprint.ts.hbs`, {
      engineVersion: entry['engine-version'],
      blueprintSchemaVersion: entry['blueprint-schema-version'],
    });
    const upstreamHash = computeNormalizedHash(upstreamContent);
    const hasUpstream = upstreamHash !== manifestHash;

    const safeToSync = !isLocalModified && hasUpstream;

    console.log('');
    console.log(`${component} blueprint:`);
    console.log(
      `  local status:    ${
        isLocalModified
          ? '⚠ modified (local changes detected)'
          : '✓ clean (unmodified)'
      }`
    );
    console.log(
      `  upstream status: ${
        hasUpstream
          ? `updates available (engine: ${entry['engine-version']} → check changelog)`
          : '✓ up to date'
      }`
    );
    console.log(
      `  safe to sync:    ${
        safeToSync
          ? 'yes — run: forge sync ' + component
          : isLocalModified
            ? 'no — run: forge sync ' + component + ' --interactive'
            : 'nothing to sync'
      }`
    );

    if (hasUpstream) {
      console.log('');
      console.log('--- upstream changes ---');

      const patch = createTwoFilesPatch(
        `${component}.blueprint.ts (current)`,
        `${component}.blueprint.ts (upstream)`,
        currentContent,
        upstreamContent,
        '',
        '',
        { context: 3 }
      );

      const lines = patch.split('\n').slice(0, 50);
      console.log(lines.join('\n'));

      if (patch.split('\n').length > 50) {
        console.log('  ... (truncated, use forge sync --interactive for full diff)');
      }
    }

    console.log('');
    console.log(`${component} skin:`);
    console.log(`  (no upstream — user-owned, never synced)`);
    console.log('');
  });
