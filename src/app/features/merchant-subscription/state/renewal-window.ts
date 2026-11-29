import { countCalendarDays } from '../../../shared/formatting/calendar-day';
import { MerchantSubscriptionOverview } from '../models/merchant-subscription-overview';
import { SubscriptionRecord } from '../models/subscription-record';

const RENEWAL_WINDOW_DAYS = 7;

/** A period can be renewed in its last week, and any time after it ran out. */
export function isRenewalDue(record: SubscriptionRecord, today: string): boolean {
  if (record.status === 'expired') {
    return true;
  }
  const daysLeft = countCalendarDays(today, record.endsOn) - 1;
  return daysLeft <= RENEWAL_WINDOW_DAYS;
}

/** A paid plan offers "تجديد الاشتراك" once its renewal is due; the free plan never does. */
export function isRenewalOffered(overview: MerchantSubscriptionOverview, today: string): boolean {
  const currentPlan = overview.plans.find((plan) => plan.id === overview.current.plan.id);
  return currentPlan?.tier !== 'free' && isRenewalDue(overview.current, today);
}
