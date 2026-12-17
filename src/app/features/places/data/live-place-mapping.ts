import { LivePlan } from '../../../shared/data/live-plan';
import { Place } from '../models/place';
import { PlaceStatus } from '../models/place-status';
import { LivePlaceRow } from './live-place-row';
import { toPlacePlan } from './live-place-plan';

// The server rejects "suspended" when saving and keeps a suspended place as "inactive".
const LIVE_SUSPENDED = 'inactive';

export function toPlaceStatus(liveStatus: string): PlaceStatus {
  if (liveStatus === 'active' || liveStatus === 'pending') {
    return liveStatus;
  }
  return 'suspended';
}

export function toLivePlaceStatus(status: PlaceStatus): string {
  return status === 'suspended' ? LIVE_SUSPENDED : status;
}

export function toPlace(row: LivePlaceRow, plans: readonly LivePlan[]): Place {
  return {
    id: row.id,
    code: row.code,
    name: row.name,
    publicUrl: row.publicUrl ?? '',
    logoUrl: row.logoUrl ?? '',
    category: row.category?.name ?? '',
    city: row.governorate?.name ?? '',
    rating: row.rating,
    status: toPlaceStatus(row.status),
    plan: toPlacePlan(row.plan?.slug ?? row.planTier ?? null, plans, row.plan?.name),
    joinedAt: row.createdAt,
  };
}
