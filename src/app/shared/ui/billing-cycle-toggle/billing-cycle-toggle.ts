import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { BillingCycle } from '../../models/billing-cycle';

@Component({
  selector: 'app-billing-cycle-toggle',
  templateUrl: './billing-cycle-toggle.html',
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BillingCycleToggle {
  readonly value = input.required<BillingCycle>();
  /** Admin says "خصم 20%"; the merchant page works its own out. Null draws no badge. */
  readonly savingLabel = input<string | null>('خصم 20%');
  readonly valueChange = output<BillingCycle>();
}
