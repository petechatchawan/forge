import {
  computed,
  Directive,
  HostListener,
  input,
  output,
} from "@angular/core";

export type ButtonVariant = "solid" | "outline" | "ghost" | "brand";
export type ButtonSize = "sm" | "md" | "lg";
export type ButtonState = "idle" | "loading" | "disabled";

@Directive({
  selector: "[forgeButton]",
  standalone: true,
  host: {
    "[attr.aria-disabled]": "isDisabled()",
    "[attr.disabled]": "isDisabled() || null",
    "[attr.data-state]": "state()",
  },
})
export class ButtonEngine {
  readonly variant = input<ButtonVariant>("solid");
  readonly size = input<ButtonSize>("md");
  readonly disabled = input<boolean>(false);
  readonly loading = input<boolean>(false);

  readonly state = computed((): ButtonState => {
    if (this.loading()) return "loading";
    if (this.disabled()) return "disabled";
    return "idle";
  });

  readonly isDisabled = computed(() => this.disabled() || this.loading());

  readonly pressed = output<MouseEvent>();

  @HostListener("click", ["$event"])
  onClick(event: MouseEvent): void {
    if (this.isDisabled()) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    this.pressed.emit(event);
  }
}
