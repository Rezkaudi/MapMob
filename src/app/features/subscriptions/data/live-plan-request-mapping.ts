import { PlanRequest } from '../models/plan-request';
import { PlanRequestKind } from '../models/plan-request-kind';
import { LivePlanRequest } from './live-plan-request';

const REQUEST_KINDS: Record<LivePlanRequest['requestType'], PlanRequestKind> = {
  upgrade: 'upgrade',
  discount: 'downgrade',
  renewal: 'renewal',
};

export function toPlanRequest(live: LivePlanRequest): PlanRequest {
  return {
    id: String(live.id),
    storeId: String(live.store.id),
    storeName: live.store.name,
    planName: live.plan.name,
    kind: REQUEST_KINDS[live.requestType],
    status: live.status,
    requestedAt: live.createdAt,
  };
}
