import { setTranslatedField } from '../../../shared/data/set-translated-field';
import { LIVE_ACTIVE, LIVE_INACTIVE } from '../../../shared/data/live-owner-status';
import { OfferDraftFields } from '../../../shared/models/offer-draft-fields';

const YES = '1';
const CLEARED_IMAGE = '';

/** Multipart, so the picture travels with the fields. English goes only when typed. */
export function toOwnerOfferFormData(draft: OfferDraftFields): FormData {
  const data = new FormData();
  setTranslatedField(data, 'title', draft.title, draft.englishTitle);
  if (draft.description) {
    setTranslatedField(data, 'description', draft.description, draft.englishDescription);
  }
  data.set('discountPercentage', String(draft.discountPercent));
  data.set('startsAt', draft.startsOn);
  data.set('endsAt', draft.endsOn);
  data.set('status', draft.status === 'active' ? LIVE_ACTIVE : LIVE_INACTIVE);
  if (draft.scope === 'selectedItems') {
    draft.itemIds.forEach((id) => data.append('productIds[]', id));
  }
  if (draft.image) {
    data.set('image', draft.image);
  }
  if (draft.isImageRemoved) {
    data.set('isImageRemoved', YES);
    // The server skips isImageRemoved on offers; only an empty image clears the picture.
    data.set('image', CLEARED_IMAGE);
  }
  return data;
}

/** POST with `_method=PUT`, as PHP reads no multipart body on a real PUT. */
export function toOwnerOfferUpdateFormData(draft: OfferDraftFields): FormData {
  const data = toOwnerOfferFormData(draft);
  data.set('_method', 'PUT');
  return data;
}
