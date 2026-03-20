import { createHash } from 'crypto';
export function normalizeContent(content) {
    let normalized = content
        .replace(/\/\/.*$/gm, '')
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/'([^']*)'/g, '"$1"')
        .replace(/`[^`]*`/g, '``')
        .replace(/\s+/g, ' ');
    normalized = normalized
        .replace(/,\s*}/g, '}')
        .replace(/,\s*]/g, ']')
        .replace(/,\s*\)/g, ')')
        .replace(/\[\s*/g, '[')
        .replace(/\s*\]/g, ']')
        .replace(/\(\s*/g, '(')
        .replace(/\s+\)/g, ')')
        .replace(/{\s*/g, '{')
        .replace(/\s*}/g, '}')
        .replace(/{\s+}/g, '{}')
        .replace(/\[\s+\]/g, '[]')
        .replace(/\(\s+\)/g, '()')
        .replace(/,\s*/g, ',')
        .replace(/:\s*/g, ':');
    const statements = normalized
        .split(';')
        .map(s => s.trim())
        .filter(s => s.length > 0);
    const importStatements = statements.filter(s => s.startsWith('import'));
    const otherStatements = statements.filter(s => !s.startsWith('import'));
    importStatements.sort((a, b) => a.localeCompare(b));
    return [...importStatements, ...otherStatements].join('; ') + ';';
}
export function computeNormalizedHash(content) {
    const normalized = normalizeContent(content);
    return 'sha256-normalized:' + createHash('sha256').update(normalized).digest('hex');
}
//# sourceMappingURL=hash.js.map