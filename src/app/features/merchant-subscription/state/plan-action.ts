import { MerchantPlan } from '../models/merchant-plan';
import { MerchantSubscriptionOverview } from '../models/merchant-subscription-overview';
import { PlanAction } from '../models/plan-action';

// Plans are ranked by price: two paid plans can share a tier and still differ.
function currentMonthlyPrice(overview: MerchantSubscriptionOverview): number {
  const current = overview.plans.find((plan) => plan.id === overview.current.plan.id);
  return current?.monthlyPrice ?? 0;
}

/** The current plan never renews from its card: "تجديد الاشتراك" lives on the hero. */
const CURRENT_ACTION: PlanAction = {
  kind: 'current',
  label: 'باقتك الحالية النشطة',
  isDisabled: true,
};

export function choosePlanAction(
  plan: MerchantPlan,
  overview: MerchantSubscriptionOverview,
): PlanAction {
  if (overview.pendingRequest?.plan.id === plan.id) {
    return { kind: 'pending', label: 'طلبك قيد المراجعة', isDisabled: true };
  }
  if (plan.id === overview.current.plan.id) {
    return CURRENT_ACTION;
  }
  // One request at a time: the server refuses a second one with 409 anyway.
  const isDisabled = overview.pendingRequest !== null;
  return plan.monthlyPrice > currentMonthlyPrice(overview)
    ? { kind: 'upgrade', label: 'ترقية الباقة الآن', isDisabled }
    : { kind: 'downgrade', label: `اختيار ${plan.name}`, isDisabled };
}

/** The hero's "ترقية الباقة" goes to the next dearer plan; null on the dearest. */
export function findUpgradeTarget(overview: MerchantSubscriptionOverview): MerchantPlan | null {
  const currentPrice = currentMonthlyPrice(overview);
  const dearer = overview.plans
    .filter((plan) => plan.monthlyPrice > currentPrice)
    .sort((first, second) => first.monthlyPrice - second.monthlyPrice);
  return dearer[0] ?? null;
}
