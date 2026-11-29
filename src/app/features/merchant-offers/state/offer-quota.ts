import { PlanQuota } from '../../../shared/models/plan-quota';
import { QuotaNouns } from '../../../shared/models/quota-nouns';
import { describePlanQuota } from '../../../shared/state/plan-quota';

const OFFER_QUOTA_NOUNS: QuotaNouns = {
  limitWords: { one: 'عرض', two: 'عرضين', few: 'عروض', many: 'عرضاً' },
  remainingWords: { one: 'عرض واحد', two: 'عرضان', few: 'عروض', many: 'عرضاً' },
  uncappedNotice: 'باقتك الحالية لا تحدّ عدد العروض النشطة.',
};

/** `usedCount` is the server's own count, as it alone decides when a new offer is refused. `limit` null = no cap. */
export function describeOfferQuota(usedCount: number, limit: number | null): PlanQuota {
  return describePlanQuota(usedCount, limit, OFFER_QUOTA_NOUNS);
}
