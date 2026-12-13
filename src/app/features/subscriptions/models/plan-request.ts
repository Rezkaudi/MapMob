import { PlanRequestKind } from './plan-request-kind';
import { PlanRequestStatus } from './plan-request-status';

/** A merchant asking to move its store to another plan. */
export interface PlanRequest {
  readonly id: string;
  readonly storeId: string;
  readonly storeName: string;
  readonly planName: string;
  readonly kind: PlanRequestKind;
  readonly status: PlanRequestStatus;
  readonly requestedAt: string;
}
