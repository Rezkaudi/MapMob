import {
  setTranslatedField,
  setTranslatedFieldOrArabic,
} from '../../../shared/data/set-translated-field';
import { OfferSavedStatus } from '../../../shared/models/offer-saved-status';
import { OfferDraft } from '../models/offer-draft';
import { LIVE_ACTIVE_OFFER_STATUS, LIVE_PAUSED_OFFER_STATUS } from './live-offer-status';

const LIVE_STATUS: Record<OfferSavedStatus, string> = {
  active: LIVE_ACTIVE_OFFER_STATUS,
  paused: LIVE_PAUSED_OFFER_STATUS,
};
// An empty product makes the offer cover everything the store sells.
const EVERY_PRODUCT = '';

export type OfferSaveMode = 'create' | 'update';

/**
 * Multipart, so the picture travels with the fields. A new offer needs both languages, so empty
 * English repeats the Arabic; an update leaves it out, as the server sends no English back.
 */
export function toOfferFormData(draft: OfferDraft, mode: OfferSaveMode): FormData {
  const setText = mode === 'create' ? setTranslatedFieldOrArabic : setTranslatedField;
  const data = new FormData();
  data.set('store_id', draft.placeId);
  // The server keeps one product per offer, so only the first picked item is saved.
  data.set(
    'product_id',
    draft.scope === 'selectedItems' ? (draft.itemIds[0] ?? EVERY_PRODUCT) : EVERY_PRODUCT,
  );
  setText(data, 'title', draft.title, draft.englishTitle);
  setText(data, 'description', draft.description, draft.englishDescription);
  data.set('discount_percentage', String(draft.discountPercent));
  data.set('starts_at', draft.startsOn);
  data.set('ends_at', draft.endsOn);
  data.set('status', LIVE_STATUS[draft.status]);
  if (draft.image) {
    data.set('image', draft.image);
  }
  return data;
}
