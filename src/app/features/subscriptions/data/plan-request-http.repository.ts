import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { API_BASE_URL } from '../../../core/config/api-base-url';
import { withPageNumber } from '../../../core/http/live-page-number-params';
import { PagedResult } from '../../../core/models/paged-result';
import { PlanRequest } from '../models/plan-request';
import { PlanRequestQuery } from '../models/plan-request-query';
import { LivePlanRequestPage } from './live-plan-request';
import { toPlanRequest } from './live-plan-request-mapping';
import { PlanRequestRepository } from './plan-request.repository';

@Injectable()
export class PlanRequestHttpRepository implements PlanRequestRepository {
  private readonly httpClient = inject(HttpClient);
  private readonly requestsUrl = `${inject(API_BASE_URL)}/admin/subscription-requests`;

  getRequests(query: PlanRequestQuery): Observable<PagedResult<PlanRequest>> {
    const filter = query.status ? new HttpParams().set('status', query.status) : new HttpParams();
    return this.httpClient
      .get<LivePlanRequestPage>(this.requestsUrl, { params: withPageNumber(filter, query) })
      .pipe(
        map((page) => ({
          items: page.data.data.map(toPlanRequest),
          totalCount: page.meta.total,
        })),
      );
  }

  approveRequest(id: string): Observable<void> {
    return this.decide(id, 'approve', {});
  }

  rejectRequest(id: string, notes: string): Observable<void> {
    return this.decide(id, 'reject', notes ? { notes } : {});
  }

  private decide(
    id: string,
    decision: 'approve' | 'reject',
    body: Record<string, string>,
  ): Observable<void> {
    return this.httpClient
      .post(`${this.requestsUrl}/${id}/${decision}`, body)
      .pipe(map(() => undefined));
  }
}
