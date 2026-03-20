import { Injectable, computed, inject } from '@angular/core';
import { cva, type VariantProps } from 'class-variance-authority';
import { BUTTON_STYLING_CONTRACT } from '@forge/engine/button';

const buttonVariants = cva(
  [
    'relative',
    'inline-flex',
    'h-10',
    'items-center',
    'justify-center',
    'gap-2',
    'whitespace-nowrap',
    'rounded-3xl',
    'px-4',
    'text-sm',
    'font-medium',
    'outline-none',
    'select-none',
    'no-highlight',
    'origin-center',
    'transform-gpu',
    'transition-[transform,background-color,box-shadow]',
    'duration-200',
    '[transition-timing-function:var(--forge-ease-smooth)]',
    'cursor-[var(--forge-cursor-interactive)]',
    '[background-color:var(--forge-button-bg)]',
    '[color:var(--forge-button-fg)]',
    // focus-visible
    'focus-visible:outline-none',
    'focus-visible:ring-2',
    'focus-visible:ring-offset-2',
    'focus-visible:ring-offset-[color:var(--background)]',
    'focus-visible:ring-[color:var(--focus)]',
    // disabled state
    'disabled:opacity-50',
    'disabled:cursor-not-allowed',
    'disabled:pointer-events-none',
    'data-[state=disabled]:opacity-50',
    'data-[state=disabled]:cursor-not-allowed',
    'data-[state=disabled]:pointer-events-none',
    // active / pressed
    'active:scale-[0.97]',
    // loading state via data-state
    'data-[state=loading]:cursor-wait',
    'data-[state=loading]:opacity-80',
    'data-[state=loading]:pointer-events-none',
    'data-[state=loading]:[background-color:var(--forge-button-bg-pressed)]',
    // icon spacing (exclude spinner)
    '[&>svg:not([data-slot=spinner])]:pointer-events-none',
    '[&>svg:not([data-slot=spinner])]:-mx-0.5',
    '[&>svg:not([data-slot=spinner])]:my-0.5',
    '[&>svg:not([data-slot=spinner])]:h-5',
    '[&>svg:not([data-slot=spinner])]:w-5',
    'sm:[&>svg:not([data-slot=spinner])]:my-1',
    'sm:[&>svg:not([data-slot=spinner])]:h-4',
    'sm:[&>svg:not([data-slot=spinner])]:w-4',
    // full-width helper when needed
    'data-[full-width=true]:w-full',
  ].join(' '),
  {
    variants: {
      variant: {
        solid: [
          '[--forge-button-bg:var(--forge-color-accent)]',
          '[--forge-button-bg-hover:var(--forge-color-accent-hover)]',
          '[--forge-button-bg-pressed:var(--forge-color-accent-hover)]',
          '[--forge-button-fg:var(--forge-color-accent-foreground)]',
          'shadow-md',
          'hover:[background-color:var(--forge-button-bg-hover)]',
          'active:[background-color:var(--forge-button-bg-pressed)]',
        ].join(' '),
        outline: [
          '[--forge-button-bg:transparent]',
          '[--forge-button-bg-hover:var(--forge-color-default-hover)]',
          '[--forge-button-bg-pressed:var(--forge-color-default-hover)]',
          '[--forge-button-fg:var(--forge-color-default-foreground)]',
          'border',
          'border-[color:var(--border)]',
          'hover:[background-color:var(--forge-button-bg-hover)]',
          'active:[background-color:var(--forge-button-bg-pressed)]',
        ].join(' '),
        ghost: [
          '[--forge-button-bg:transparent]',
          '[--forge-button-bg-hover:var(--forge-color-default-hover)]',
          '[--forge-button-bg-pressed:var(--forge-color-default-hover)]',
          '[--forge-button-fg:var(--forge-color-accent)]',
          'hover:[background-color:var(--forge-button-bg-hover)]',
          'active:[background-color:var(--forge-button-bg-pressed)]',
        ].join(' '),
        brand: [
          '[--forge-button-bg:oklch(70%_0.18_285)]',
          '[--forge-button-bg-hover:oklch(66%_0.19_285)]',
          '[--forge-button-bg-pressed:oklch(62%_0.19_285)]',
          '[--forge-button-fg:var(--forge-color-accent-foreground)]',
          'bg-[linear-gradient(135deg,oklch(70%_0.18_285),oklch(70%_0.20_335))]',
          'shadow-lg',
          'hover:[background-image:linear-gradient(135deg,oklch(66%_0.18_285),oklch(66%_0.20_335))]',
          'active:[background-image:linear-gradient(135deg,oklch(62%_0.18_285),oklch(62%_0.20_335))]',
        ].join(' '),
      },
      size: {
        sm: 'h-9 px-3 text-xs',
        md: 'h-10 px-4 text-sm',
        lg: 'h-11 px-6 text-base',
      },
    },
    defaultVariants: {
      variant: 'solid',
      size: 'md',
    },
  },
);

export type ButtonVariants = VariantProps<typeof buttonVariants>;

@Injectable()
export class ButtonSkin {
  private readonly contract = inject(BUTTON_STYLING_CONTRACT);

  readonly classes = computed(() =>
    buttonVariants({
      variant: this.contract.variant() as ButtonVariants['variant'],
      size: this.contract.size() as ButtonVariants['size'],
    }),
  );
}
