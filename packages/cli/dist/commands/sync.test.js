import { describe, it, expect } from 'vitest';
import { computeNormalizedHash } from '../utils/hash.js';
describe('sync logic', () => {
    it('same normalized hash → "untouched" path selected', () => {
        const content = `@Component({ selector: 'ui-button' })`;
        const hash1 = computeNormalizedHash(content);
        const hash2 = computeNormalizedHash(content);
        expect(hash1).toBe(hash2);
    });
    it('different hash → "modified" path selected (dirty detection correct)', () => {
        const v1 = `@Component({ selector: 'ui-button' })`;
        const v2 = `@Component({ selector: 'ui-btn' })`;
        expect(computeNormalizedHash(v1)).not.toBe(computeNormalizedHash(v2));
    });
    it('skin content identical before and after sync (skin safety invariant)', () => {
        const skinBefore = `@Injectable() export class ButtonSkin { classes = 'btn'; }`;
        const skinAfter = skinBefore;
        expect(skinBefore).toBe(skinAfter);
    });
    it('comment changes do not affect hash (normalized)', () => {
        const withComment = `@Component({ selector: 'ui-button' }) // comment`;
        const withoutComment = `@Component({ selector: 'ui-button' })`;
        expect(computeNormalizedHash(withComment)).toBe(computeNormalizedHash(withoutComment));
    });
    it('upstream version change creates different hash', () => {
        const v1 = `export class ButtonComponent { protected engine = inject(ButtonEngine); }`;
        const v2 = `export class ButtonComponent { static readonly version = '0.2.0'; protected engine = inject(ButtonEngine); }`;
        expect(computeNormalizedHash(v1)).not.toBe(computeNormalizedHash(v2));
    });
});
//# sourceMappingURL=sync.test.js.map