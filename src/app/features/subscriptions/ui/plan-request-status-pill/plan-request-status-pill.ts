import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { PLAN_REQUEST_STATUS_LABEL } from '../../models/plan-request-labels';
import { PlanRequestStatus } from '../../models/plan-request-status';

const STATUS_BACKGROUND: Record<PlanRequestStatus, string> = {
  pending: 'bg-accent',
  approved: 'bg-status-success',
  rejected: 'bg-status-error',
};

@Component({
  selector: 'app-plan-request-status-pill',
  template: `<span
    class="inline-flex items-center justify-center rounded-full px-3 py-1 text-[12px]/[18px] whitespace-nowrap text-white"
    [class]="background()"
    >{{ label() }}</span
  >`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlanRequestStatusPill {
  readonly status = input.required<PlanRequestStatus>();

  protected readonly label = computed(() => PLAN_REQUEST_STATUS_LABEL[this.status()]);
  protected readonly background = computed(() => STATUS_BACKGROUND[this.status()]);
}
