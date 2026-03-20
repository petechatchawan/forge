// @forge-generated
// @forge-version: 0.1.0
// @forge-schema: 1.0.0
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { BUTTON_STYLING_CONTRACT, ButtonEngine } from '@forge/engine/button';
import { ButtonSkin } from './button.skin';
import { SpinnerComponent } from './spinner.component';

@Component({
  selector: 'ui-button',
  standalone: true,
  imports: [SpinnerComponent],
  hostDirectives: [
    {
      directive: ButtonEngine,
      inputs: ['variant', 'size', 'disabled', 'loading'],
      outputs: ['pressed'],
    },
  ],
  providers: [
    ButtonSkin,
    {
      provide: BUTTON_STYLING_CONTRACT,
      useExisting: ButtonEngine,
    },
  ],
  template: `
    @if (engine.loading()) {
      <forge-spinner class="animate-spin mr-2">⏳</forge-spinner>
    }
    <ng-content />
  `,
  host: {
    '[class]': 'skin.classes()',
    '[attr.data-state]': 'engine.state()',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonComponent {
  protected engine = inject(ButtonEngine);
  protected skin = inject(ButtonSkin);
}
