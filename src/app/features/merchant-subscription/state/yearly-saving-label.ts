import { MerchantPlan } from '../models/merchant-plan';

const MONTHS_IN_YEAR = 12;
const FULL_PERCENT = 100;

/** Rounded down, so the page never promises more than the plan saves. */
function savingPercentOf({ monthlyPrice, yearlyPrice }: MerchantPlan): number {
  const twelveMonths = monthlyPrice * MONTHS_IN_YEAR;
  return yearlyPrice === null
    ? 0
    : Math.floor(((twelveMonths - yearlyPrice) * FULL_PERCENT) / twelveMonths);
}

/** The badge on "سنوياً": what a year saves against twelve months; null when it saves nothing. */
export function yearlySavingLabel(plans: readonly MerchantPlan[]): string | null {
  const savings = plans.filter((plan) => plan.monthlyPrice > 0).map(savingPercentOf);
  const highest = Math.max(0, ...savings);
  if (highest === 0) {
    return null;
  }
  return savings.every((saving) => saving === highest) ? `وفر ${highest}%` : `وفر حتى ${highest}%`;
}
