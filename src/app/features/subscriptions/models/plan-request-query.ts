import { PagedQuery } from '../../../core/models/paged-query';
import { PlanRequestStatus } from './plan-request-status';

export interface PlanRequestQuery extends PagedQuery {
  readonly status?: PlanRequestStatus;
}
