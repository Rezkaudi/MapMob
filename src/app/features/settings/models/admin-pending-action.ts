import { ConfirmAction } from '../../../shared/models/confirm-action';
import { DashboardAdmin } from './dashboard-admin';

/** The row-menu action waiting for the admin to confirm it. */
export interface AdminPendingAction {
  readonly admin: DashboardAdmin;
  readonly action: ConfirmAction;
}
