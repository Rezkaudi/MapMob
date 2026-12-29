import { UsageCount } from './usage-count';

/** The "استخدام الباقة" cards. */
export interface PlanUsage {
  readonly products: UsageCount;
  readonly galleryImages: UsageCount;
  /** Null when the server sends no count for videos alone. */
  readonly videos: UsageCount | null;
  readonly activeOffers: UsageCount;
  readonly adsThisMonth: UsageCount;
  readonly activeStories: UsageCount;
}
