import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Spinner Component - HeroUI-style Loading Spinner
 *
 * คอมโพเนนต์ spinner สำหรับแสดงสถานะ loading คล้ายกับ HeroUI
 * รองรับ 3 ขนาด: sm, md, lg
 *
 * @example
 * // Basic usage
 * <forge-spinner />
 *
 * // With size
 * <forge-spinner size="lg" />
 */

@Component({
  selector: 'forge-spinner',
  standalone: true,
  imports: [CommonModule],
  template: `
    <svg
      [class]="spinnerClasses()"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      [attr.data-slot]="'spinner'"
    >
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
      <path
        class="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  `,
  styles: [
    `
      :host {
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
    `,
  ],
  host: {
    class: 'inline-flex',
    role: 'status',
    '[attr.aria-label]': '"Loading"',
  },
})
export class SpinnerComponent {
  /**
   * Spinner size
   * - sm: 16px (w-4 h-4)
   * - md: 20px (w-5 h-5)
   * - lg: 24px (w-6 h-6)
   */
  readonly size = input<'sm' | 'md' | 'lg'>('md');

  readonly spinnerClasses = (): string => {
    const sizeClasses = {
      sm: 'w-4 h-4',
      md: 'w-5 h-5',
      lg: 'w-6 h-6',
    };

    return [
      'inline-block',
      'text-current',
      'fill-current',
      'animate-spin',
      sizeClasses[this.size()],
    ].join(' ');
  };
}
