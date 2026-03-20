import { describe, it, expect } from 'vitest';
import { renderTemplate } from '../template.js';
describe('template rendering', () => {
    it('renders blueprint template without unresolved placeholders', () => {
        const result = renderTemplate('button.blueprint.ts.hbs', {
            engineVersion: '0.1.0',
            blueprintSchemaVersion: '1.0.0',
        });
        expect(result).not.toContain('{{');
        expect(result).not.toContain('}}');
        expect(result).toContain("selector: 'ui-button'");
        expect(result).toContain('ButtonEngine');
        expect(result).toContain('BUTTON_STYLING_CONTRACT');
    });
    it('renders skin template without ButtonEngine reference', () => {
        const result = renderTemplate('button.skin.ts.hbs', {
            engineVersion: '0.1.0',
            blueprintSchemaVersion: '1.0.0',
        });
        expect(result).not.toContain('{{');
        expect(result).toContain('BUTTON_STYLING_CONTRACT');
        expect(result).not.toMatch(/import.*ButtonEngine/);
        expect(result).not.toMatch(/inject\(ButtonEngine\)/);
    });
    it('injects engine version into blueprint header', () => {
        const result = renderTemplate('button.blueprint.ts.hbs', {
            engineVersion: '1.2.3',
            blueprintSchemaVersion: '2.0.0',
        });
        expect(result).toContain('1.2.3');
        expect(result).toContain('2.0.0');
    });
    it('skin template includes all variants including brand', () => {
        const result = renderTemplate('button.skin.ts.hbs', {
            engineVersion: '0.1.0',
            blueprintSchemaVersion: '1.0.0',
        });
        expect(result).toContain('solid');
        expect(result).toContain('outline');
        expect(result).toContain('ghost');
        expect(result).toContain('brand');
    });
});
//# sourceMappingURL=template.test.js.map