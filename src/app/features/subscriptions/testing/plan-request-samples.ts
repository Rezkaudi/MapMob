import { PlanRequest } from '../models/plan-request';

export function buildPlanRequest(id: string, patch: Partial<PlanRequest> = {}): PlanRequest {
  return {
    id,
    storeId: '205',
    storeName: 'صيدلية غنى',
    planName: 'كاش',
    kind: 'upgrade',
    status: 'pending',
    requestedAt: '2026-12-13T12:00:22+03:00',
    ...patch,
  };
}
