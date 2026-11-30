import { LiveOwnerSummaryCount } from './live-owner-summary-count';

/** GET /owner/overview/summary */
export interface LiveOwnerSummary {
  readonly place: { readonly id: string; readonly name: string };
  readonly views: LiveOwnerSummaryCount;
  readonly searchAppearances: LiveOwnerSummaryCount | null;
  readonly favorites: number;
  readonly rating: { readonly average: number; readonly reviewCount: number };
}
