import { englishTextOf } from '../../../shared/data/english-text-of';
import { isActiveStatus, toActivationStatus } from '../../../shared/data/live-activation';
import { toNameSlug } from '../../../shared/data/name-slug';
import { Area } from '../models/area';
import { Governorate } from '../models/governorate';
import { RegionDraft } from '../models/region-draft';
import { RegionStatus } from '../models/region-status';
import { LiveCity } from './live-city';
import { LiveRegion } from './live-region';

export function toGovernorate(region: LiveRegion): Governorate {
  return {
    id: String(region.id),
    name: region.name.ar,
    englishName: englishTextOf(region.name),
    subAreaCount: region.cities_count ?? 0,
    placeCount: region.stores_count ?? 0,
    status: toActivationStatus(region.is_active),
    updatedAt: region.updated_at,
  };
}

export function toArea(city: LiveCity): Area {
  return {
    id: String(city.id),
    governorateId: String(city.region_id),
    name: city.name.ar || city.name.en,
    englishName: englishTextOf(city.name),
    subAreaCount: 0,
    placeCount: city.stores_count ?? 0,
    status: toActivationStatus(city.is_active),
    updatedAt: city.updated_at,
  };
}

// The server needs an English name, so an empty one repeats the Arabic.
export function toLiveRegionBody(draft: RegionDraft) {
  const name = { ar: draft.name, en: draft.englishName || draft.name };
  return { name, is_active: isActiveStatus(draft.status) };
}

// An area comes back without its English name, so an edit sends English only when typed.
export function toLiveAreaUpdateBody(draft: RegionDraft) {
  const name = draft.englishName ? { ar: draft.name, en: draft.englishName } : { ar: draft.name };
  return { name, is_active: isActiveStatus(draft.status) };
}

// The server fails without a slug on create, so the first save names one.
export function toLiveNewRegionBody(draft: RegionDraft) {
  const { name, is_active } = toLiveRegionBody(draft);
  return { name, slug: toNameSlug(draft.name), is_active };
}

export function toLiveStatusBody(status: RegionStatus) {
  return { is_active: isActiveStatus(status) };
}
