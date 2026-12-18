import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { PillStatus } from '../../models/pill-status';

const STATUS_BACKGROUND: Record<PillStatus, string> = {
  active: 'bg-status-success',
  suspended: 'bg-closed',
  deleted: 'bg-text-secondary',
};

@Component({
  selector: 'app-status-pill',
  templateUrl: './status-pill.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StatusPill {
  readonly status = input.required<PillStatus>();
  /** Each feature words the status its own way, e.g. "معطلة" for a region, "معطل" for a category. */
  readonly label = input.required<string>();

  protected readonly background = computed(() => STATUS_BACKGROUND[this.status()]);
}
