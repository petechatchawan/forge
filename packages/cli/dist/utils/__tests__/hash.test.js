import { describe, it, expect } from 'vitest';
import { computeNormalizedHash } from '../hash.js';
describe('computeNormalizedHash', () => {
    it('ค่าเหมือนเดิมหลัง Prettier reformat whitespace', () => {
        const original = `@Component({
  selector: 'ui-button',
})`;
        const prettified = `@Component({ selector: 'ui-button' })`;
        expect(computeNormalizedHash(original))
            .toBe(computeNormalizedHash(prettified));
    });
    it('ค่าเหมือนเดิมหลังเพิ่ม/ลบ comment', () => {
        const withComment = `// This is generated
@Component({})`;
        const withoutComment = `@Component({})`;
        expect(computeNormalizedHash(withComment))
            .toBe(computeNormalizedHash(withoutComment));
    });
    it('ค่าต่างเมื่อเปลี่ยน structure จริง', () => {
        const v1 = `@Component({ selector: 'ui-button' })`;
        const v2 = `@Component({ selector: 'ui-btn' })`;
        expect(computeNormalizedHash(v1))
            .not.toBe(computeNormalizedHash(v2));
    });
    it('import reorder ไม่เปลี่ยน hash', () => {
        const order1 = `import { A } from 'a';\nimport { B } from 'b';`;
        const order2 = `import { B } from 'b';\nimport { A } from 'a';`;
        expect(computeNormalizedHash(order1))
            .toBe(computeNormalizedHash(order2));
    });
});
//# sourceMappingURL=hash.test.js.map