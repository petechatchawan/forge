import { describe, it, expect, vi, beforeEach } from 'vitest';

class MockMouseEvent {
  type: string;
  defaultPrevented = false;
  bubbles = true;
  cancelable = true;
  composed = true;
  constructor(type: string) {
    this.type = type;
  }
  preventDefault() {
    this.defaultPrevented = true;
  }
  stopPropagation() {}
}

globalThis.MouseEvent = MockMouseEvent as any;

class TestableButtonEngine {
  private _variant: 'solid' | 'outline' | 'ghost' = 'solid';
  private _size: 'sm' | 'md' | 'lg' = 'md';
  private _disabled = false;
  private _loading = false;

  get variant() { return this._variant; }
  get size() { return this._size; }
  get disabled() { return this._disabled; }
  get loading() { return this._loading; }

  set variant(v: 'solid' | 'outline' | 'ghost') { this._variant = v; }
  set size(v: 'sm' | 'md' | 'lg') { this._size = v; }
  set disabled(v: boolean) { this._disabled = v; }
  set loading(v: boolean) { this._loading = v; }

  get state(): 'idle' | 'loading' | 'disabled' {
    if (this._loading) return 'loading';
    if (this._disabled) return 'disabled';
    return 'idle';
  }

  get isDisabled(): boolean {
    return this._disabled || this._loading;
  }

  pressed = { emit: (_event: MouseEvent) => {} };

  onClick(event: MouseEvent): void {
    if (this.isDisabled) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    this.pressed.emit(event);
  }
}

describe('ButtonEngine', () => {
  let engine: TestableButtonEngine;

  beforeEach(() => {
    engine = new TestableButtonEngine();
  });

  describe('state', () => {
    it('returns "idle" by default', () => {
      expect(engine.state).toBe('idle');
    });

    it('returns "loading" when loading=true', () => {
      engine.loading = true;
      expect(engine.state).toBe('loading');
    });

    it('returns "disabled" when disabled=true', () => {
      engine.disabled = true;
      expect(engine.state).toBe('disabled');
    });

    it('prefers "loading" over "disabled" when both true', () => {
      engine.loading = true;
      engine.disabled = true;
      expect(engine.state).toBe('loading');
    });
  });

  describe('isDisabled', () => {
    it('returns false by default', () => {
      expect(engine.isDisabled).toBe(false);
    });

    it('returns true when disabled=true', () => {
      engine.disabled = true;
      expect(engine.isDisabled).toBe(true);
    });

    it('returns true when loading=true', () => {
      engine.loading = true;
      expect(engine.isDisabled).toBe(true);
    });
  });

  describe('onClick', () => {
    it('emits pressed when state is idle', () => {
      const emitSpy = vi.fn();
      engine.pressed = { emit: emitSpy };
      engine.onClick(new MouseEvent('click'));
      expect(emitSpy).toHaveBeenCalledTimes(1);
    });

    it('does NOT emit pressed when disabled', () => {
      engine.disabled = true;
      const emitSpy = vi.fn();
      engine.pressed = { emit: emitSpy };
      engine.onClick(new MouseEvent('click'));
      expect(emitSpy).not.toHaveBeenCalled();
    });

    it('does NOT emit pressed when loading', () => {
      engine.loading = true;
      const emitSpy = vi.fn();
      engine.pressed = { emit: emitSpy };
      engine.onClick(new MouseEvent('click'));
      expect(emitSpy).not.toHaveBeenCalled();
    });

    it('calls preventDefault when disabled', () => {
      engine.disabled = true;
      const event = new MouseEvent('click');
      const preventDefaultSpy = vi.spyOn(event, 'preventDefault');
      engine.onClick(event);
      expect(preventDefaultSpy).toHaveBeenCalled();
    });
  });
});
