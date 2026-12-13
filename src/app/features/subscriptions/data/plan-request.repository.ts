import { Observable } from 'rxjs';
import { PagedResult } from '../../../core/models/paged-result';
import { PlanRequest } from '../models/plan-request';
import { PlanRequestQuery } from '../models/plan-request-query';

export abstract class PlanRequestRepository {
  abstract getRequests(query: PlanRequestQuery): Observable<PagedResult<PlanRequest>>;
  /** The server moves the store to the asked plan and tells the merchant. */
  abstract approveRequest(id: string): Observable<void>;
  /** `notes` reaches the merchant in the rejection notice. */
  abstract rejectRequest(id: string, notes: string): Observable<void>;
}
