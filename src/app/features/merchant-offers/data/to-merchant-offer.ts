import { englishTextOf } from '../../../shared/data/english-text-of';
import { arabicTextOf } from '../../../shared/data/arabic-text-of';
import { LIVE_ACTIVE } from '../../../shared/data/live-owner-status';
import { toIsoDay } from '../../../shared/formatting/iso-day';
import { CampaignStatus } from '../../../shared/models/campaign-status';
import { resolveRunningStatus } from '../../../shared/state/campaign-running-status';
import { MerchantOffer } from '../models/merchant-offer';
import { LiveOwnerOffer } from './live-owner-offer';

/** `today` is a calendar day written `yyyy-mm-dd`. */
export function toMerchantOffer(offer: LiveOwnerOffer, today: string): MerchantOffer {
  const itemIds = itemIdsOf(offer);
  const startsOn = toIsoDay(offer.startsAt);
  const endsOn = toIsoDay(offer.endsAt);
  return {
    id: String(offer.id),
    title: titleOf(offer.title),
    englishTitle: englishTitleOf(offer),
    description: offer.description || null,
    englishDescription: englishTextOf(offer.translations?.['description']) || null,
    discountPercent: offer.discountPercentage ?? 0,
    scope: itemIds.length === 0 ? 'allItems' : 'selectedItems',
    itemIds,
    startsOn,
    endsOn,
    status: statusOf(offer.status, startsOn, endsOn, today),
    imageUrl: offer.imageUrl,
    createdAt: offer.createdAt,
  };
}

// Older rows carry one productId only, so it stands in when the list is missing.
function itemIdsOf(offer: LiveOwnerOffer): readonly string[] {
  if (offer.scope.productIds?.length) {
    return offer.scope.productIds.map(String);
  }
  const productId = offer.scope.productId ?? offer.productId;
  return productId === null ? [] : [String(productId)];
}

function englishTitleOf(offer: LiveOwnerOffer): string {
  return typeof offer.title === 'string'
    ? englishTextOf(offer.translations?.['title'])
    : englishTextOf(offer.title);
}

function titleOf(title: LiveOwnerOffer['title']): string {
  return typeof title === 'string' ? title : (arabicTextOf(title) ?? '');
}

function statusOf(status: string, startsOn: string, endsOn: string, today: string): CampaignStatus {
  if (status !== LIVE_ACTIVE) {
    return 'paused';
  }
  return resolveRunningStatus({ startsOn, endsOn }, today);
}
