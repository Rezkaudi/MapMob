import { MerchantOverview } from '../models/merchant-overview';
import { MerchantSubscription } from '../models/merchant-subscription';
import { LiveOwnerCurrentSubscription } from './live-owner-current-subscription';
import { LiveOwnerOverviewParts } from './live-owner-overview-parts';
import { toMerchantActivity } from './to-merchant-activity';
import { toMerchantReview } from './to-merchant-review';

const DAY_LENGTH = 'yyyy-mm-dd'.length;

export function toMerchantOverview(parts: LiveOwnerOverviewParts): MerchantOverview {
  const { summary } = parts;
  return {
    placeName: summary.place.name,
    stats: {
      viewCount: summary.views.value,
      viewChangePercent: summary.views.changePercent,
      searchAppearanceCount: summary.searchAppearances?.value ?? 0,
      searchAppearanceChangePercent: summary.searchAppearances?.changePercent ?? 0,
      favoriteCount: summary.favorites,
      averageRating: summary.rating.average,
      reviewCount: summary.rating.reviewCount,
    },
    activities: parts.interactions.map(toMerchantActivity),
    latestReviews: parts.reviews.map(toMerchantReview),
    subscription: parts.subscription && toMerchantSubscription(parts.subscription),
  };
}

function toMerchantSubscription(current: LiveOwnerCurrentSubscription): MerchantSubscription {
  return {
    plan: { id: current.plan.id, name: current.plan.name },
    startsOn: current.startsAt.slice(0, DAY_LENGTH),
    endsOn: current.endsAt.slice(0, DAY_LENGTH),
    features: current.plan.features,
  };
}
