import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { resolve, dirname } from 'path';
import { ForgeManifest } from '../types/manifest.js';

const FORGE_DIR = '.forge';
const MANIFEST_FILE = 'manifest.json';

function getManifestPath(projectRoot: string): string {
  return resolve(projectRoot, FORGE_DIR, MANIFEST_FILE);
}

export function readManifest(projectRoot: string): ForgeManifest | null {
  const manifestPath = getManifestPath(projectRoot);
  
  if (!existsSync(manifestPath)) {
    return null;
  }

  try {
    const content = readFileSync(manifestPath, 'utf-8');
    return JSON.parse(content) as ForgeManifest;
  } catch {
    return null;
  }
}

export function writeManifest(manifest: ForgeManifest, projectRoot: string): void {
  const manifestPath = getManifestPath(projectRoot);
  const dir = dirname(manifestPath);

  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
  }

  writeFileSync(manifestPath, JSON.stringify(manifest, null, 2), 'utf-8');
}

export function createDefaultManifest(): ForgeManifest {
  return {
    'forge-spec': '1.0',
    components: {},
  };
}
