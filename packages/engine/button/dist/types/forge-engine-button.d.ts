import * as _angular_core from '@angular/core';
import { InjectionToken } from '@angular/core';

type ButtonVariant = "solid" | "outline" | "ghost" | "brand";
type ButtonSize = "sm" | "md" | "lg";
type ButtonState = "idle" | "loading" | "disabled";
declare class ButtonEngine {
    readonly variant: _angular_core.InputSignal<ButtonVariant>;
    readonly size: _angular_core.InputSignal<ButtonSize>;
    readonly disabled: _angular_core.InputSignal<boolean>;
    readonly loading: _angular_core.InputSignal<boolean>;
    readonly state: _angular_core.Signal<ButtonState>;
    readonly isDisabled: _angular_core.Signal<boolean>;
    readonly pressed: _angular_core.OutputEmitterRef<MouseEvent>;
    onClick(event: MouseEvent): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ButtonEngine, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<ButtonEngine, "[forgeButton]", never, { "variant": { "alias": "variant"; "required": false; "isSignal": true; }; "size": { "alias": "size"; "required": false; "isSignal": true; }; "disabled": { "alias": "disabled"; "required": false; "isSignal": true; }; "loading": { "alias": "loading"; "required": false; "isSignal": true; }; }, { "pressed": "pressed"; }, never, never, true, never>;
}

interface ButtonStylingContract {
    variant: () => ButtonVariant;
    size: () => ButtonSize;
}
declare const BUTTON_STYLING_CONTRACT: InjectionToken<ButtonStylingContract>;

export { BUTTON_STYLING_CONTRACT, ButtonEngine };
export type { ButtonSize, ButtonState, ButtonStylingContract, ButtonVariant };
