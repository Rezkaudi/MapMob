import { Observable } from 'rxjs';
import { ActivationStatus } from '../../../shared/models/activation-status';
import { AdminInvitation } from '../models/admin-invitation';
import { DashboardAdmin } from '../models/dashboard-admin';

export abstract class AdminsRepository {
  abstract getAdmins(): Observable<readonly DashboardAdmin[]>;
  /** Creates the admin; the server emails the link that activates the account. */
  abstract inviteAdmin(invitation: AdminInvitation): Observable<DashboardAdmin>;
  abstract changeAdminStatus(id: string, status: ActivationStatus): Observable<DashboardAdmin>;
  abstract deleteAdmin(id: string): Observable<void>;
}
