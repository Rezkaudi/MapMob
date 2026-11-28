import { FavoritePlace } from '../models/favorite-place';
import { UserActivity } from '../models/user-activity';
import { UserActivityStats } from '../models/user-activity-stats';
import { UserActivityType } from '../models/user-activity-type';
import { UserDetail } from '../models/user-detail';
import { UserReview } from '../models/user-review';
import { LiveUserDetail } from './live-user-detail';
import { toAppUser } from './live-user-mapping';

const NO_ACTIVITY_STATS: UserActivityStats = {
  searchCount: 0,
  viewedPlaceCount: 0,
  favoritePlaceCount: 0,
  reviewCount: 0,
};
const KNOWN_ACTIVITY_TYPES: readonly string[] = [
  'search',
  'favorite',
  'review',
  'share',
] satisfies readonly UserActivityType[];
// The server sends no category or area for favourites and reviews.
const UNKNOWN_TEXT = '';

export function toUserDetail(user: LiveUserDetail): UserDetail {
  const account = toAppUser(user);
  return {
    user: user.governorate ? { ...account, governorateName: user.governorate.name } : account,
    stats: toStats(user.stats),
    activities: toActivities(user.recentActivity ?? []),
    favoritePlaces: (user.favoritePlaces ?? []).map(toFavoritePlace),
    reviews: (user.reviews ?? []).map(toUserReview),
  };
}

function toStats(stats: LiveUserDetail['stats']): UserActivityStats {
  if (!stats) {
    return NO_ACTIVITY_STATS;
  }
  return {
    searchCount: stats.searchCount,
    viewedPlaceCount: stats.viewedPlaceCount,
    favoritePlaceCount: stats.favoriteCount,
    reviewCount: stats.reviewCount,
  };
}

function toActivities(activities: NonNullable<LiveUserDetail['recentActivity']>): UserActivity[] {
  return activities
    .filter((activity) => KNOWN_ACTIVITY_TYPES.includes(activity.type))
    .map((activity) => ({
      id: `${activity.type}-${activity.createdAt}`,
      type: activity.type as UserActivityType,
      description: activity.text ?? UNKNOWN_TEXT,
      occurredAt: activity.createdAt,
    }));
}

function toFavoritePlace(
  place: NonNullable<LiveUserDetail['favoritePlaces']>[number],
): FavoritePlace {
  return {
    id: String(place.id),
    placeName: place.name,
    placeKind: 'other',
    categoryName: UNKNOWN_TEXT,
    governorateName: UNKNOWN_TEXT,
    savedAt: place.favoritedAt,
  };
}

function toUserReview(review: NonNullable<LiveUserDetail['reviews']>[number]): UserReview {
  return {
    id: String(review.id),
    placeName: review.place?.name ?? UNKNOWN_TEXT,
    categoryName: UNKNOWN_TEXT,
    locationName: UNKNOWN_TEXT,
    rating: review.rating,
    comment: review.comment ?? UNKNOWN_TEXT,
    reviewedAt: review.createdAt,
  };
}
