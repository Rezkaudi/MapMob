import { toPlanLimit } from '../../../shared/data/live-plan-limit';
import { toPlanTier } from '../../../shared/data/live-plan-tier';
import { MerchantPlan } from '../models/merchant-plan';
import { LiveOwnerPlan } from './live-owner-plan';
import { toBillingCycle, toCurrencyCode } from './to-subscription-record';

const MONTHS_IN_YEAR = 12;

/** Cheapest first, as the page lists them. */
export function toMerchantPlans(plans: readonly LiveOwnerPlan[]): MerchantPlan[] {
  return [...plans]
    .sort((first, second) => first.price - second.price)
    .map((plan) => toMerchantPlan(plan, plans));
}

function toMerchantPlan(plan: LiveOwnerPlan, allPlans: readonly LiveOwnerPlan[]): MerchantPlan {
  const isYearly = toBillingCycle(plan.billingCycle) === 'yearly';
  return {
    id: String(plan.id),
    name: plan.name,
    tier: toPlanTier(plan, allPlans),
    tagline: '',
    monthlyPrice: isYearly ? Math.round(plan.price / MONTHS_IN_YEAR) : plan.price,
    yearlyPrice: plan.yearlyPrice ?? (isYearly ? plan.price : null),
    currency: toCurrencyCode(plan.currencyCode),
    limits: {
      products: toPlanLimit(plan.maxProducts),
      adsPerMonth: toPlanLimit(plan.maxAds),
      activeOffers: toPlanLimit(plan.maxOffers),
      galleryImages: toPlanLimit(plan.maxImages),
      videos: toPlanLimit(plan.maxVideos),
    },
    features: plan.features ?? [],
  };
}
