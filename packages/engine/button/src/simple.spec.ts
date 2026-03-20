import { describe, it, expect } from 'vitest';

describe('ButtonEngine', () => {
  it('imports ButtonEngine', async () => {
    const { ButtonEngine } = await import('./button.engine');
    expect(ButtonEngine).toBeDefined();
  });
});
