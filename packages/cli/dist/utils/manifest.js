import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { resolve, dirname } from 'path';
const FORGE_DIR = '.forge';
const MANIFEST_FILE = 'manifest.json';
function getManifestPath(projectRoot) {
    return resolve(projectRoot, FORGE_DIR, MANIFEST_FILE);
}
export function readManifest(projectRoot) {
    const manifestPath = getManifestPath(projectRoot);
    if (!existsSync(manifestPath)) {
        return null;
    }
    try {
        const content = readFileSync(manifestPath, 'utf-8');
        return JSON.parse(content);
    }
    catch {
        return null;
    }
}
export function writeManifest(manifest, projectRoot) {
    const manifestPath = getManifestPath(projectRoot);
    const dir = dirname(manifestPath);
    if (!existsSync(dir)) {
        mkdirSync(dir, { recursive: true });
    }
    writeFileSync(manifestPath, JSON.stringify(manifest, null, 2), 'utf-8');
}
export function createDefaultManifest() {
    return {
        'forge-spec': '1.0',
        components: {},
    };
}
//# sourceMappingURL=manifest.js.map