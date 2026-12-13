import { ListQuery } from '../../../shared/models/list-query';
import { SubscriptionStatus } from '../../../shared/models/subscription-status';

export interface SubscriptionQuery extends ListQuery {
  /** A plan slug. */
  readonly plan?: string;
  readonly status?: SubscriptionStatus;
  /** Keeps subscriptions that started inside this inclusive range, written `yyyy-mm-dd`. */
  readonly subscribedFrom?: string;
  readonly subscribedTo?: string;
}
