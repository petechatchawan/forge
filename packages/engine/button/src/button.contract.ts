import { InjectionToken } from "@angular/core";
import { ButtonVariant, ButtonSize } from "./button.engine";

export interface ButtonStylingContract {
  variant: () => ButtonVariant;
  size: () => ButtonSize;
}

export const BUTTON_STYLING_CONTRACT =
  new InjectionToken<ButtonStylingContract>("ButtonStylingContract");
