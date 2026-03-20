import { Command } from 'commander';
import { writeFileSync, existsSync, readFileSync } from 'fs';
import { resolve } from 'path';
import { computeNormalizedHash } from '../utils/hash.js';
import { readManifest, writeManifest } from '../utils/manifest.js';
import { renderTemplate } from '../utils/template.js';
export const syncCommand = new Command('sync')
    .argument('<component>', 'Component name (e.g. button)')
    .option('--interactive', 'Interactive 3-way merge (not yet implemented)')
    .option('--dry-run', 'Show what would be synced without making changes')
    .description('Sync blueprint with latest upstream version')
    .action(async (component, options) => {
    const projectRoot = process.cwd();
    if (options.interactive) {
        console.error('✗ --interactive is not yet implemented in Sprint 1');
        console.error('');
        console.error('  Coming in Sprint 2: 3-way merge TUI for resolving conflicts');
        process.exit(1);
    }
    const manifest = readManifest(projectRoot);
    if (!manifest?.components[component]) {
        console.error(`✗ "${component}" not found in manifest`);
        console.error(`  Run: forge add ${component}`);
        process.exit(1);
    }
    const entry = manifest.components[component];
    const blueprintPath = resolve(projectRoot, entry['output-dir'], component, `${component}.blueprint.ts`);
    if (!existsSync(blueprintPath)) {
        console.error(`✗ Blueprint file not found: ${blueprintPath}`);
        console.error(`  Run: forge add ${component}`);
        process.exit(1);
    }
    const currentContent = readFileSync(blueprintPath, 'utf-8');
    const currentHash = computeNormalizedHash(currentContent);
    const manifestHash = entry['blueprint-hash'];
    if (currentHash !== manifestHash) {
        console.error('✗ Cannot auto-sync: blueprint has local modifications');
        console.error('');
        console.error(`  Local changes detected in: ${component}.blueprint.ts`);
        console.error('');
        console.error('  Options:');
        console.error(`    forge sync ${component} --interactive    (coming in Sprint 2)`);
        console.error(`    forge diff ${component}                  See what changed upstream`);
        console.error(`    forge add ${component} --force           Overwrite (loses your changes)`);
        console.error('');
        console.error('  Tip: Run "forge diff" first to understand the changes.');
        process.exit(1);
    }
    const upstreamContent = renderTemplate(`${component}.blueprint.ts.hbs`, {
        engineVersion: entry['engine-version'],
        blueprintSchemaVersion: entry['blueprint-schema-version'],
    });
    const upstreamHash = computeNormalizedHash(upstreamContent);
    if (upstreamHash === manifestHash) {
        console.log(`✓ ${component} blueprint already up to date`);
        console.log('');
        console.log('  Nothing to sync.');
        return;
    }
    if (options.dryRun) {
        console.log(`[dry-run] Would sync ${component} blueprint`);
        console.log(`[dry-run] Blueprint: ${entry['output-dir']}/${component}/${component}.blueprint.ts`);
        console.log('[dry-run] Skin: (not touched - user-owned)');
        return;
    }
    writeFileSync(blueprintPath, upstreamContent, 'utf-8');
    const newHash = computeNormalizedHash(upstreamContent);
    entry['blueprint-hash'] = newHash;
    entry['synced-at'] = new Date().toISOString();
    writeManifest(manifest, projectRoot);
    console.log(`✓ ${component} blueprint synced successfully`);
    console.log('');
    console.log('  Updates applied:');
    console.log('    blueprint: updated');
    console.log('    skin:      unchanged (user-owned)');
    console.log('');
    console.log(`  Run: forge diff ${component}   — check for more upstream changes`);
});
//# sourceMappingURL=sync.js.map