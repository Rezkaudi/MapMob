import { PlaceChanges } from '../models/place-changes';
import { PlaceSaveRequest } from '../models/place-save-request';
import { PlaceFormValue } from './place-form-group';

const EVERY_PART: PlaceChanges = {
  store: true,
  week: true,
  media: true,
  products: true,
  deliveryLinks: true,
};

// A picked file turns into `{}`, so it never matches the saved `null`.
function isSame(first: unknown, second: unknown): boolean {
  return JSON.stringify(first) === JSON.stringify(second);
}

function withoutDeliveryLinks(value: PlaceFormValue): Omit<PlaceFormValue, 'deliveryLinks'> {
  const { deliveryLinks: _deliveryLinks, ...storeFields } = value;
  return storeFields;
}

/** Compares the form with the place it opened, part by part; a new place sends every part. */
export function findPlaceChanges(request: PlaceSaveRequest): PlaceChanges {
  const saved = request.saved;
  if (!saved) {
    return EVERY_PART;
  }
  return {
    store: !isSame(withoutDeliveryLinks(request.value), withoutDeliveryLinks(saved.value)),
    week: saved.week === null || !isSame(request.week, saved.week),
    media: !isSame([request.images, request.videos], [saved.images, saved.videos]),
    products: !isSame(
      request.products,
      saved.products.map((product) => ({ ...product, imageFile: null })),
    ),
    deliveryLinks: !isSame(request.value.deliveryLinks, saved.value.deliveryLinks),
  };
}

export function hasAnyPlaceChange(changes: PlaceChanges): boolean {
  return Object.values(changes).some(Boolean);
}
