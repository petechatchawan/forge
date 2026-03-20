import * as i0 from '@angular/core';
import { input, computed, output, HostListener, Directive, InjectionToken } from '@angular/core';

class ButtonEngine {
    variant = input("solid", ...(ngDevMode ? [{ debugName: "variant" }] : /* istanbul ignore next */ []));
    size = input("md", ...(ngDevMode ? [{ debugName: "size" }] : /* istanbul ignore next */ []));
    disabled = input(false, ...(ngDevMode ? [{ debugName: "disabled" }] : /* istanbul ignore next */ []));
    loading = input(false, ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    state = computed(() => {
        if (this.loading())
            return "loading";
        if (this.disabled())
            return "disabled";
        return "idle";
    }, ...(ngDevMode ? [{ debugName: "state" }] : /* istanbul ignore next */ []));
    isDisabled = computed(() => this.disabled() || this.loading(), ...(ngDevMode ? [{ debugName: "isDisabled" }] : /* istanbul ignore next */ []));
    pressed = output();
    onClick(event) {
        if (this.isDisabled()) {
            event.preventDefault();
            event.stopPropagation();
            return;
        }
        this.pressed.emit(event);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.4", ngImport: i0, type: ButtonEngine, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.4", type: ButtonEngine, isStandalone: true, selector: "[forgeButton]", inputs: { variant: { classPropertyName: "variant", publicName: "variant", isSignal: true, isRequired: false, transformFunction: null }, size: { classPropertyName: "size", publicName: "size", isSignal: true, isRequired: false, transformFunction: null }, disabled: { classPropertyName: "disabled", publicName: "disabled", isSignal: true, isRequired: false, transformFunction: null }, loading: { classPropertyName: "loading", publicName: "loading", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { pressed: "pressed" }, host: { listeners: { "click": "onClick($event)" }, properties: { "attr.aria-disabled": "isDisabled()", "attr.disabled": "isDisabled() || null", "attr.data-state": "state()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.4", ngImport: i0, type: ButtonEngine, decorators: [{
            type: Directive,
            args: [{
                    selector: "[forgeButton]",
                    standalone: true,
                    host: {
                        "[attr.aria-disabled]": "isDisabled()",
                        "[attr.disabled]": "isDisabled() || null",
                        "[attr.data-state]": "state()",
                    },
                }]
        }], propDecorators: { variant: [{ type: i0.Input, args: [{ isSignal: true, alias: "variant", required: false }] }], size: [{ type: i0.Input, args: [{ isSignal: true, alias: "size", required: false }] }], disabled: [{ type: i0.Input, args: [{ isSignal: true, alias: "disabled", required: false }] }], loading: [{ type: i0.Input, args: [{ isSignal: true, alias: "loading", required: false }] }], pressed: [{ type: i0.Output, args: ["pressed"] }], onClick: [{
                type: HostListener,
                args: ["click", ["$event"]]
            }] } });

const BUTTON_STYLING_CONTRACT = new InjectionToken("ButtonStylingContract");

/**
 * Generated bundle index. Do not edit.
 */

export { BUTTON_STYLING_CONTRACT, ButtonEngine };
//# sourceMappingURL=forge-engine-button.mjs.map
