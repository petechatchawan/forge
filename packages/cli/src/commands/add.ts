import { Command } from 'commander';
import {
  writeFileSync,
  existsSync,
  mkdirSync,
} from 'fs';
import { resolve, join } from 'path';
import { computeNormalizedHash } from '../utils/hash.js';
import { readManifest, writeManifest } from '../utils/manifest.js';
import { renderTemplate } from '../utils/template.js';
import type { ComponentEntry, ForgeManifest } from '../types/manifest.js';

const ENGINE_VERSION = '0.1.0';
const BLUEPRINT_SCHEMA_VERSION = '1.0.0';

export const addCommand = new Command('add')
  .argument('<component>', 'Component name (e.g. button)')
  .option('--force', 'Overwrite existing blueprint (skin is NEVER overwritten)')
  .option(
    '--dir <path>',
    'Output directory relative to project root',
    'src/components/ui'
  )
  .description('Add a component blueprint + skin to your project')
  .action(async (component: string, options: { force?: boolean; dir: string }) => {
    const projectRoot = process.cwd();
    const componentDir = resolve(projectRoot, options.dir, component);
    const blueprintPath = join(componentDir, `${component}.blueprint.ts`);
    const skinPath = join(componentDir, `${component}.skin.ts`);

    if (!isSupportedComponent(component)) {
      console.error(`✗ Unknown component: "${component}"`);
      console.error(`  Supported: button`);
      process.exit(1);
    }

    if (existsSync(blueprintPath) && !options.force) {
      console.error(`✗ ${component}.blueprint.ts already exists`);
      console.error('');
      console.error(`  To overwrite blueprint (skin will NOT be touched):`);
      console.error(`    forge add ${component} --force`);
      process.exit(1);
    }

    const ctx = {
      engineVersion: ENGINE_VERSION,
      blueprintSchemaVersion: BLUEPRINT_SCHEMA_VERSION,
    };

    const blueprintContent = renderTemplate(`${component}.blueprint.ts.hbs`, ctx);
    const skinContent = renderTemplate(`${component}.skin.ts.hbs`, ctx);

    mkdirSync(componentDir, { recursive: true });

    writeFileSync(blueprintPath, blueprintContent, 'utf-8');
    console.log(`  ✓ ${options.dir}/${component}/${component}.blueprint.ts`);

    if (!existsSync(skinPath)) {
      writeFileSync(skinPath, skinContent, 'utf-8');
      console.log(`  ✓ ${options.dir}/${component}/${component}.skin.ts`);
    } else {
      console.log(`  ~ ${options.dir}/${component}/${component}.skin.ts (kept — user-owned)`);
    }

    const existingManifest = readManifest(projectRoot);
    const manifest: ForgeManifest = existingManifest ?? {
      'forge-spec': '1.0',
      components: {},
    };

    const blueprintHash = computeNormalizedHash(blueprintContent);

    const entry: ComponentEntry = {
      'engine-version': ENGINE_VERSION,
      'blueprint-schema-version': BLUEPRINT_SCHEMA_VERSION,
      'blueprint-hash': blueprintHash,
      'blueprint-modified': false,
      'synced-at': new Date().toISOString(),
      'sync-model': 'normalized-text-v0.1',
      'output-dir': options.dir,
    };

    manifest.components[component] = entry;
    writeManifest(manifest, projectRoot);
    console.log(`  ✓ .forge/manifest.json`);

    console.log('');
    console.log(`✓ forge add ${component} complete`);
    console.log('');
    console.log('  Next steps:');
    console.log(`    Import ButtonComponent in your module/component`);
    console.log(`    Run: forge diff ${component}   — check for upstream changes`);
  });

function isSupportedComponent(name: string): boolean {
  return ['button'].includes(name);
}
