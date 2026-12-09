import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { API_BASE_URL } from '../../../core/config/api-base-url';
import { LiveEnvelope } from '../../../core/http/live-envelope';
import { AdminAccess } from '../models/admin-access';
import { AdminAccessRepository } from './admin-access.repository';
import { LiveAdminMe } from './live-admin-me';

@Injectable()
export class AdminAccessHttpRepository implements AdminAccessRepository {
  private readonly httpClient = inject(HttpClient);
  private readonly meUrl = `${inject(API_BASE_URL)}/admin/auth/me`;

  getAdminAccess(): Observable<AdminAccess> {
    return this.httpClient
      .get<LiveEnvelope<LiveAdminMe>>(this.meUrl)
      .pipe(map(({ data }) => toAdminAccess(data)));
  }
}

function toAdminAccess(live: LiveAdminMe): AdminAccess {
  return { isFullAccess: live.role?.isFullAccess ?? false, permissions: live.permissions ?? [] };
}
