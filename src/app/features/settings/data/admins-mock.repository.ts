import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ActivationStatus } from '../../../shared/models/activation-status';
import { AdminInvitation } from '../models/admin-invitation';
import { DashboardAdmin } from '../models/dashboard-admin';
import { AdminsRepository } from './admins.repository';
import { SettingsMockDatabaseLoader } from './settings-mock-database-loader';

@Injectable()
export class AdminsMockRepository implements AdminsRepository {
  private readonly loader = inject(SettingsMockDatabaseLoader);

  getAdmins(): Observable<readonly DashboardAdmin[]> {
    return this.loader.request((database) => database.team.admins());
  }

  inviteAdmin(invitation: AdminInvitation): Observable<DashboardAdmin> {
    return this.loader.request((database) => database.team.inviteAdmin(invitation));
  }

  changeAdminStatus(id: string, status: ActivationStatus): Observable<DashboardAdmin> {
    return this.loader.request((database) => database.team.changeAdminStatus(id, status));
  }

  deleteAdmin(id: string): Observable<void> {
    return this.loader.request((database) => database.team.deleteAdmin(id));
  }
}
