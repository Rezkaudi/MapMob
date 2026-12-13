import { LiveOwnerPlan } from './live-owner-plan';
import { LiveOwnerPlanRequest } from './live-owner-plan-request';
import { LiveOwnerSubscription } from './live-owner-subscription';
import { LiveOwnerUsageCount } from './live-owner-usage-count';

/** GET /owner/subscription */
export interface LiveOwnerSubscriptionOverview {
  readonly current: LiveOwnerSubscription | null;
  readonly history: readonly LiveOwnerSubscription[];
  readonly availablePlans: readonly LiveOwnerPlan[];
  readonly usage: {
    readonly productsAndServices: LiveOwnerUsageCount;
    /** `limit` adds pictures and videos together; the picture cap sits in `imageQuota`. */
    readonly media: LiveOwnerUsageCount & { readonly imageQuota?: LiveOwnerUsageCount };
    readonly offers: LiveOwnerUsageCount;
    readonly ads: LiveOwnerUsageCount;
    readonly stories: LiveOwnerUsageCount;
  };
  readonly requests: readonly LiveOwnerPlanRequest[];
}
