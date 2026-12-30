import { LivePlan } from '../../../shared/data/live-plan';
import { toPlanLimit } from '../../../shared/data/live-plan-limit';
import { FREE_PLAN_SLUG } from '../../../shared/data/live-plan-slug';
import { toPlanTier } from '../../../shared/data/live-plan-tier';
import { PlanTier } from '../../../shared/models/plan-tier';
import { FREE_PLACE_PLAN, PlacePlan, PlacePlanTone } from '../models/place-plan';
import { FREE_PLAN_LIMITS, PlacePlanChoice, PlacePlanLimits } from '../models/place-plan-choice';

const UNKNOWN_PLAN_TONE: PlacePlanTone = 'basic';

const TONE_OF_TIER: Record<PlanTier, PlacePlanTone> = {
  free: 'free',
  basic: 'basic',
  featured: 'premium',
};

function isFree(slug: string | null): boolean {
  return !slug || slug === FREE_PLAN_SLUG;
}

function toPlan(plan: LivePlan, plans: readonly LivePlan[]): PlacePlan {
  return { slug: plan.slug, name: plan.name, tone: TONE_OF_TIER[toPlanTier(plan, plans)] };
}

/** `serverName` is the name the place page sends, for when the plans cannot be read. */
export function toPlacePlan(
  slug: string | null,
  plans: readonly LivePlan[],
  serverName?: string,
): PlacePlan {
  if (isFree(slug)) {
    return FREE_PLACE_PLAN;
  }
  const plan = plans.find((candidate) => candidate.slug === slug);
  if (plan) {
    return toPlan(plan, plans);
  }
  return { slug: slug ?? '', name: serverName || (slug ?? ''), tone: UNKNOWN_PLAN_TONE };
}

function toLimit(liveLimit: number | null | undefined): number {
  return toPlanLimit(liveLimit) ?? Number.POSITIVE_INFINITY;
}

function toLimits(plan: LivePlan): PlacePlanLimits {
  return {
    products: toLimit(plan.max_products),
    images: toLimit(plan.max_images),
    // Older plans cap pictures and videos together.
    videos: toLimit(plan.max_videos === undefined ? plan.max_images : plan.max_videos),
  };
}

function toChoice(plan: LivePlan, plans: readonly LivePlan[]): PlacePlanChoice {
  return { ...toPlan(plan, plans), limits: toLimits(plan) };
}

/** Free first, then the active plans from the cheapest. */
export function toPlacePlanChoices(plans: readonly LivePlan[]): readonly PlacePlanChoice[] {
  const freePlan = plans.find((plan) => plan.slug === FREE_PLAN_SLUG);
  const freeLimits = freePlan ? toLimits(freePlan) : FREE_PLAN_LIMITS;
  const paid = plans
    .filter((plan) => plan.is_active && !isFree(plan.slug))
    .sort((first, second) => first.price - second.price || first.sort_order - second.sort_order)
    .map((plan) => toChoice(plan, plans));
  return [{ ...FREE_PLACE_PLAN, limits: freeLimits }, ...paid];
}
