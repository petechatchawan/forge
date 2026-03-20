export interface ForgeManifest {
    'forge-spec': '1.0';
    components: Record<string, ComponentEntry>;
}
export interface ComponentEntry {
    'engine-version': string;
    'blueprint-schema-version': string;
    'blueprint-hash': string;
    'blueprint-modified': boolean;
    'synced-at': string;
    'sync-model': 'normalized-text-v0.1';
    'output-dir': string;
}
//# sourceMappingURL=manifest.d.ts.map