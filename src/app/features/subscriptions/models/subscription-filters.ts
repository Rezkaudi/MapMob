import { DateRange } from '../../../shared/models/date-range';
import { SubscriptionStatus } from '../../../shared/models/subscription-status';

/** What the "تصفية الاشتراكات" popover can narrow the table by. */
export interface SubscriptionFilters {
  /** A plan slug. */
  readonly plan: string | null;
  readonly status: SubscriptionStatus | null;
  readonly subscribedRange: DateRange;
}

export const NO_SUBSCRIPTION_FILTERS: SubscriptionFilters = {
  plan: null,
  status: null,
  subscribedRange: { from: null, to: null },
};
