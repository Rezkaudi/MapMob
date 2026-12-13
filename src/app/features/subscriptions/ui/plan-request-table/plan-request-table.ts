import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { LatinDigitDatePipe } from '../../../../shared/pipes/latin-digit-date.pipe';
import { TableEmpty } from '../../../../shared/ui/table-empty/table-empty';
import { TableSkeleton } from '../../../../shared/ui/table-skeleton/table-skeleton';
import { PLAN_REQUEST_KIND_LABEL } from '../../models/plan-request-labels';
import { PlanRequest } from '../../models/plan-request';
import { PlanRequestStatusPill } from '../plan-request-status-pill/plan-request-status-pill';

const COLUMN_COUNT = 6;
const DEFAULT_ROW_COUNT = 5;

@Component({
  selector: 'app-plan-request-table',
  imports: [LatinDigitDatePipe, PlanRequestStatusPill, TableEmpty, TableSkeleton],
  templateUrl: './plan-request-table.html',
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlanRequestTable {
  readonly entries = input.required<readonly PlanRequest[]>();
  readonly isLoading = input<boolean>(false);
  readonly hasNoResults = input<boolean>(false);
  readonly emptyMessage = input<string>('');
  readonly rowCount = input<number>(DEFAULT_ROW_COUNT);
  readonly isBusy = input<boolean>(false);

  readonly approve = output<PlanRequest>();
  readonly reject = output<PlanRequest>();

  protected readonly kindLabels = PLAN_REQUEST_KIND_LABEL;
  protected readonly columnCount = COLUMN_COUNT;
}
