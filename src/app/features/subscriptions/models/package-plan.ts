import { CurrencyCode } from '../../../shared/money/currency-code';
import { PackagePlanLimits } from './package-plan-limits';
import { PlanTier } from '../../../shared/models/plan-tier';

/** One subscription package, as the cards on the "باقات الاشتراك" tab show it. */
export interface PackagePlan {
  readonly id: string;
  readonly name: string;
  /** What the server filters records and places by. */
  readonly slug: string;
  readonly tier: PlanTier;
  readonly tagline: string;
  /** The pill beside the name: "VIP", "الأكثر مبيعاً", "نشطة". */
  readonly badge: string | null;
  readonly monthlyPrice: number;
  /** The yearly price after the discount, or `null` when the tier has no yearly plan. */
  readonly yearlyPrice: number | null;
  readonly currency: CurrencyCode;
  readonly subscriberCount: number;
  readonly limits: PackagePlanLimits;
  readonly features: readonly string[];
  readonly isActive: boolean;
}
