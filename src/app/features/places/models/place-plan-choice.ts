import { PackageMediaLimit } from './package-media-limit';
import { PlacePlan } from './place-plan';

/** How much a plan lets a place hold; `Infinity` has no cap. */
export interface PlacePlanLimits extends PackageMediaLimit {
  readonly products: number;
}

/** A plan the place form can pick, with the caps it puts on the form. */
export interface PlacePlanChoice extends PlacePlan {
  readonly limits: PlacePlanLimits;
}

/** The free plan is not one of the server's plans; the design states its caps. */
export const FREE_PLAN_LIMITS: PlacePlanLimits = { products: 3, images: 3, videos: 1 };
