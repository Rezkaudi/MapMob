import { LiveDeliveryPlatform } from '../../../shared/data/live-delivery-platform';
import { LiveStoreDeliveryLink } from '../../../shared/data/live-store-delivery-link';
import { isActiveStatus, toActivationStatus } from '../../../shared/data/live-activation';
import { NamedReference } from '../../../shared/models/named-reference';
import { DeliveryCompanyDetail } from '../models/delivery-company-detail';
import { DeliveryPlatformDraft } from '../models/delivery-platform-draft';
import { DeliveryPlatformEntry } from '../models/delivery-platform-entry';
import { DeliveryPlatformSummary } from '../models/delivery-platform-summary';
import { LinkedStore } from '../models/linked-store';
import { LiveDeliveryPlatformSummary } from './live-delivery-platform-summary';
import { LiveLinkedStore } from './live-linked-store';

const NO_SORT_ORDER = 0;
const MISSING_REFERENCE: NamedReference = { id: '', name: '—' };

function companyIdOf(live: LiveDeliveryPlatform): string | null {
  const id = live.store_id ?? live.store?.id ?? null;
  return id === null ? null : String(id);
}

/** A platform linked to its company is named and pictured as that company. */
export function toDeliveryPlatformEntry(live: LiveDeliveryPlatform): DeliveryPlatformEntry {
  return {
    id: String(live.id),
    name: live.store?.name ?? live.name,
    latinName: live.name,
    logoUrl: live.store?.logo ?? live.logo,
    websiteUrl: live.website_url ?? '',
    companyId: companyIdOf(live),
    linkedStoreCount: null,
    referralCount: null,
    status: toActivationStatus(live.is_active),
    sortOrder: live.sort_order ?? NO_SORT_ORDER,
    createdAt: live.created_at,
  };
}

export function toDeliveryPlatformSummary(
  live: LiveDeliveryPlatformSummary,
): DeliveryPlatformSummary {
  return {
    referralCount: null,
    mostUsedPlatform: null,
    linkedStoreCount: null,
    activeCount: live.active,
    platformCount: live.total,
  };
}

function setSwitchAndPosition(form: FormData, draft: DeliveryPlatformDraft): void {
  form.set('is_active', isActiveStatus(draft.status) ? '1' : '0');
  form.set('sort_order', String(draft.sortOrder));
}

/** `store_id` links the company; its names, website and logo are copied until the server reads them from it. */
export function toNewDeliveryPlatformForm(
  draft: DeliveryPlatformDraft,
  company: DeliveryCompanyDetail,
  logo: File | null,
): FormData {
  const form = new FormData();
  form.set('store_id', company.id);
  form.set('name[ar]', company.name);
  form.set('name[en]', company.englishName);
  if (company.websiteUrl) {
    form.set('website_url', company.websiteUrl);
  }
  setSwitchAndPosition(form, draft);
  if (logo) {
    form.set('logo', logo);
  }
  return form;
}

/** Editing changes the switch and the position; the saved English name goes back as the server needs it. */
export function toEditedDeliveryPlatformForm(
  draft: DeliveryPlatformDraft,
  saved: DeliveryPlatformEntry,
): FormData {
  const form = new FormData();
  form.set('_method', 'PUT');
  if (saved.companyId) {
    form.set('store_id', saved.companyId);
  }
  form.set('name[en]', saved.latinName);
  if (saved.websiteUrl) {
    form.set('website_url', saved.websiteUrl);
  }
  setSwitchAndPosition(form, draft);
  return form;
}

export function toLinkedStore(store: LiveLinkedStore, link: LiveStoreDeliveryLink): LinkedStore {
  return {
    id: store.id,
    name: store.name,
    logoUrl: store.logoUrl ?? null,
    category: store.mainCategory ?? MISSING_REFERENCE,
    governorate: store.location?.governorate ?? MISSING_REFERENCE,
    area: store.location?.area ?? null,
    storeUrl: link.url,
    linkedAt: link.createdAt,
  };
}
