import { HttpParams } from '@angular/common/http';
import { toLiveFilterParams } from '../../../core/http/live-filter-params';
import { PlaceQuery } from '../models/place-query';
import { PlaceSort } from '../models/place-sort';
import { toLivePlaceStatus } from './live-place-mapping';

// The server refuses "newest" by name; "latest" is its word for it.
const LIVE_SORT: Record<PlaceSort, string> = {
  newest: 'latest',
  oldest: 'oldest',
  name: 'name_asc',
  rating: 'rating_desc',
};

/** The filters the list and the export share. */
export function toPlaceFilterParams(query: PlaceQuery): HttpParams {
  return toLiveFilterParams({
    search: query.search,
    status: query.status ? toLivePlaceStatus(query.status) : undefined,
    category_id: query.category,
    plan_tier: query.plan,
    sort_by: query.sort ? LIVE_SORT[query.sort] : null,
  });
}

export function toPlaceQueryParams(query: PlaceQuery): HttpParams {
  return toPlaceFilterParams(query)
    .set('page', query.pageIndex + 1)
    .set('per_page', query.pageSize);
}
