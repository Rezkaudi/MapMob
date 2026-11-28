import { UsageCount } from './usage-count';

/** The five "استخدام الباقة" cards. */
export interface PlanUsage {
  readonly products: UsageCount;
  readonly galleryImages: UsageCount;
  readonly activeOffers: UsageCount;
  readonly adsThisMonth: UsageCount;
  readonly activeStories: UsageCount;
}
