import { describe, it, expect } from 'vitest';
import { computeNormalizedHash } from '../utils/hash.js';
describe('hash normalization (Gate G1)', () => {
    it('same content → same hash', () => {
        const content = `import { Component } from '@angular/core';
@Component({ selector: 'ui-button' })`;
        expect(computeNormalizedHash(content)).toBe(computeNormalizedHash(content));
    });
    it('prettier-formatted single quotes → double quotes → same hash', () => {
        const original = `import { Component } from '@angular/core';`;
        const prettified = `import { Component } from "@angular/core";`;
        expect(computeNormalizedHash(original)).toBe(computeNormalizedHash(prettified));
    });
    it('prettier multi-line → single line → same hash', () => {
        const original = `@Component({
  selector: 'ui-button',
  standalone: true
})`;
        const prettified = `@Component({ selector: 'ui-button', standalone: true })`;
        expect(computeNormalizedHash(original)).toBe(computeNormalizedHash(prettified));
    });
    it('prettier arrays with/without trailing comma → same hash', () => {
        const noTrailing = `@Component({ inputs: ['a', 'b'] })`;
        const withTrailing = `@Component({ inputs: ['a', 'b',] })`;
        expect(computeNormalizedHash(noTrailing)).toBe(computeNormalizedHash(withTrailing));
    });
    it('prettier object spacing variations → same hash', () => {
        const tight = `@Component({selector:'ui-button',standalone:true})`;
        const spaced = `@Component({ selector: 'ui-button', standalone: true })`;
        const multiline = `@Component({
  selector: 'ui-button',
  standalone: true
})`;
        const h1 = computeNormalizedHash(tight);
        expect(computeNormalizedHash(spaced)).toBe(h1);
        expect(computeNormalizedHash(multiline)).toBe(h1);
    });
    it('structural change → different hash', () => {
        const v1 = `@Component({ selector: 'ui-button' })`;
        const v2 = `@Component({ selector: 'ui-btn' })`;
        expect(computeNormalizedHash(v1)).not.toBe(computeNormalizedHash(v2));
    });
    it('import order different → same hash (sorted)', () => {
        const order1 = `import { A } from 'x';import { B } from 'y';`;
        const order2 = `import { B } from 'y';import { A } from 'x';`;
        expect(computeNormalizedHash(order1)).toBe(computeNormalizedHash(order2));
    });
});
//# sourceMappingURL=diff.test.js.map