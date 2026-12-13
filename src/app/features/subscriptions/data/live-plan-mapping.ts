import { toCurrencyCode } from '../../../shared/money/to-currency-code';
import { PackagePlan } from '../models/package-plan';
import { PlanDraft } from '../models/plan-draft';
import { LivePlan } from '../../../shared/data/live-plan';
import { LIVE_UNLIMITED_LIMIT, toPlanLimit } from '../../../shared/data/live-plan-limit';
import { toPlanTier } from '../../../shared/data/live-plan-tier';

function toLiveLimit(limit: number | null): number {
  return limit ?? LIVE_UNLIMITED_LIMIT;
}

const NO_SUBSCRIBERS = 0;

export function toPackagePlan(plan: LivePlan, allPlans: readonly LivePlan[]): PackagePlan {
  return {
    id: String(plan.id),
    name: plan.name,
    slug: plan.slug,
    tier: toPlanTier(plan, allPlans),
    tagline: '',
    badge: null,
    monthlyPrice: plan.price,
    yearlyPrice: plan.yearly_price ?? null,
    currency: toCurrencyCode(plan.currency_code),
    subscriberCount: plan.subscriberCount ?? NO_SUBSCRIBERS,
    limits: {
      adsPerMonth: toPlanLimit(plan.max_ads),
      activeOffers: toPlanLimit(plan.max_offers),
      galleryImages: toPlanLimit(plan.max_images),
      videos: toPlanLimit(plan.max_videos),
      activeStories: toPlanLimit(plan.limit_active_stories),
      products: toPlanLimit(plan.max_products),
    },
    features: plan.features ?? [],
    isActive: plan.is_active,
  };
}

export function toLivePlanBody(draft: PlanDraft): Record<string, unknown> {
  return {
    name: draft.name,
    is_active: draft.isActive,
    price: draft.monthlyPrice,
    ...(draft.yearlyPrice === null ? {} : { yearly_price: draft.yearlyPrice }),
    currency_code: draft.currency,
    max_ads: toLiveLimit(draft.limits.adsPerMonth),
    max_offers: toLiveLimit(draft.limits.activeOffers),
    max_images: toLiveLimit(draft.limits.galleryImages),
    max_videos: toLiveLimit(draft.limits.videos),
    max_products: toLiveLimit(draft.limits.products),
    limit_active_stories: toLiveLimit(draft.limits.activeStories),
    features: draft.features,
  };
}
