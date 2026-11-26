import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map, switchMap } from 'rxjs';
import { API_BASE_URL } from '../../../core/config/api-base-url';
import { LiveEnvelope } from '../../../core/http/live-envelope';
import { AdminRole } from '../models/admin-role';
import { RoleDraft } from '../models/role-draft';
import { LiveRole } from './live-role';
import { toAdminRole, toLiveRoleBody } from './live-role-mapping';
import { isAppRoleName } from './live-settings-mapping';
import { RolesRepository } from './roles.repository';

interface LiveSavedRole {
  readonly id: number | string;
}

@Injectable()
export class RolesHttpRepository implements RolesRepository {
  private readonly httpClient = inject(HttpClient);
  private readonly rolesUrl = `${inject(API_BASE_URL)}/admin/roles`;

  getRoles(): Observable<readonly AdminRole[]> {
    return this.httpClient
      .get<LiveEnvelope<readonly LiveRole[]>>(this.rolesUrl)
      .pipe(
        map(({ data }) => data.filter((role) => !isAppRoleName(role.name)).map(toAdminRole)),
      );
  }

  addRole(draft: RoleDraft): Observable<AdminRole> {
    return this.httpClient
      .post<LiveEnvelope<LiveSavedRole>>(this.rolesUrl, toLiveRoleBody(draft))
      .pipe(switchMap(({ data }) => this.readRole(String(data.id))));
  }

  // PHP reads a body only on POST, so the save names its real method inside it.
  updateRole(id: string, draft: RoleDraft): Observable<AdminRole> {
    return this.httpClient
      .post<LiveEnvelope<LiveSavedRole>>(`${this.rolesUrl}/${id}`, {
        _method: 'PUT',
        ...toLiveRoleBody(draft),
      })
      .pipe(switchMap(() => this.readRole(id)));
  }

  deleteRole(id: string): Observable<void> {
    return this.httpClient.delete(`${this.rolesUrl}/${id}`).pipe(map(() => undefined));
  }

  // The save answer leaves out the admin count, so the role is read again.
  private readRole(id: string): Observable<AdminRole> {
    return this.httpClient
      .get<LiveEnvelope<LiveRole>>(`${this.rolesUrl}/${id}`)
      .pipe(map(({ data }) => toAdminRole(data)));
  }
}
