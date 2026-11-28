import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { LatinDigitDatePipe } from '../../../../shared/pipes/latin-digit-date.pipe';
import { RowActionsMenu } from '../../../../shared/ui/row-actions-menu/row-actions-menu';
import { StatusPill } from '../../../../shared/ui/status-pill/status-pill';
import { TableSkeleton } from '../../../../shared/ui/table-skeleton/table-skeleton';
import { DashboardAdmin } from '../../models/dashboard-admin';
import { ACTIVATION_STATUS_LABELS } from '../../state/payment-method-labels';

/** Column widths measured from the design, right to left. */
const COLUMN_WIDTHS = ['124px', '180px', '110px', '125px', '138px', '100px'];
const PLACEHOLDER_ROW_COUNT = 4;

@Component({
  selector: 'app-admin-table',
  imports: [LatinDigitDatePipe, RowActionsMenu, StatusPill, TableSkeleton],
  templateUrl: './admin-table.html',
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdminTable {
  readonly admins = input.required<readonly DashboardAdmin[]>();
  readonly isLoading = input<boolean>(false);
  readonly statusChange = output<DashboardAdmin>();
  readonly remove = output<DashboardAdmin>();

  protected readonly columnWidths = COLUMN_WIDTHS;
  protected readonly placeholderRowCount = PLACEHOLDER_ROW_COUNT;
  protected readonly statusLabels = ACTIVATION_STATUS_LABELS;
}
