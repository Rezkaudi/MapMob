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
    /** `limit` adds pictures and videos together; each kind has its own cap beside it. */
    readonly media: LiveOwnerUsageCount & {
      readonly imageQuota?: LiveOwnerUsageCount;
      readonly videoQuota?: LiveOwnerUsageCount;
    };
    readonly offers: LiveOwnerUsageCount;
    readonly ads: LiveOwnerUsageCount;
    readonly stories: LiveOwnerUsageCount;
  };
  readonly requests: readonly LiveOwnerPlanRequest[];
}
