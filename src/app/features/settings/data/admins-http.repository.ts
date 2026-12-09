import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { ActivationStatus } from '../../../shared/models/activation-status';
import { API_BASE_URL } from '../../../core/config/api-base-url';
import { LiveEnvelope } from '../../../core/http/live-envelope';
import { AdminInvitation } from '../models/admin-invitation';
import { DashboardAdmin } from '../models/dashboard-admin';
import { AdminsRepository } from './admins.repository';
import { isAppRoleName, toDashboardAdmin } from './live-settings-mapping';
import { LiveTeamMember } from './live-team-member';

@Injectable()
export class AdminsHttpRepository implements AdminsRepository {
  private readonly httpClient = inject(HttpClient);
  private readonly adminsUrl = `${inject(API_BASE_URL)}/admin/settings/admins`;

  getAdmins(): Observable<readonly DashboardAdmin[]> {
    return this.httpClient
      .get<readonly LiveTeamMember[]>(this.adminsUrl)
      .pipe(
        map((members) =>
          members.filter((member) => !isAppRoleName(member.roleName)).map(toDashboardAdmin),
        ),
      );
  }

  inviteAdmin(invitation: AdminInvitation): Observable<DashboardAdmin> {
    return this.httpClient
      .post<LiveEnvelope<LiveTeamMember>>(this.adminsUrl, {
        ...invitation,
        // The server refuses the password without a matching confirmation.
        password_confirmation: invitation.password,
      })
      .pipe(map(({ data }) => toDashboardAdmin(data)));
  }

  changeAdminStatus(id: string, status: ActivationStatus): Observable<DashboardAdmin> {
    return this.httpClient
      .patch<LiveEnvelope<LiveTeamMember>>(`${this.adminsUrl}/${id}/status`, { status })
      .pipe(map(({ data }) => toDashboardAdmin(data)));
  }

  deleteAdmin(id: string): Observable<void> {
    return this.httpClient.delete(`${this.adminsUrl}/${id}`).pipe(map(() => undefined));
  }
}
