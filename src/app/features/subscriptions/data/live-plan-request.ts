import { LiveReference } from '../../../core/http/live-reference';

export interface LivePlanRequest {
  readonly id: string;
  readonly store: LiveReference;
  /** `discount` is the server's word for a move to a cheaper plan. */
  readonly requestType: 'upgrade' | 'discount' | 'renewal';
  readonly plan: LiveReference;
  readonly status: 'pending' | 'approved' | 'rejected';
  readonly createdAt: string;
}

/** This route nests its rows one level deeper than the other lists. */
export interface LivePlanRequestPage {
  readonly data: { readonly data: readonly LivePlanRequest[] };
  readonly meta: { readonly total: number };
}
