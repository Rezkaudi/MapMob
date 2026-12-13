import { PlaceSaveRequest } from '../models/place-save-request';
import { PlaceSavedParts } from '../models/place-saved-parts';
import { buildPlaceSaveRequest } from '../testing/place-save-request-fixture';
import { findPlaceChanges, hasAnyPlaceChange } from './find-place-changes';

const PRODUCT = {
  id: '3',
  name: 'بانادول',
  englishName: '',
  price: 12,
  currency: 'SYP' as const,
  imageUrl: '',
  isAvailable: true,
  orderUrl: '',
};
const SAVED_IMAGE = {
  id: 'https://api.test/m/1.jpg',
  name: '1.jpg',
  sizeInBytes: 0,
  file: null,
  previewUrl: 'https://api.test/m/1.jpg',
};

function unchangedEdit(overrides: Partial<PlaceSaveRequest> = {}): PlaceSaveRequest {
  const base = buildPlaceSaveRequest({
    images: [SAVED_IMAGE],
    products: [{ ...PRODUCT, imageFile: null }],
  });
  const saved: PlaceSavedParts = {
    value: base.value,
    week: base.week,
    images: base.images,
    videos: base.videos,
    products: [PRODUCT],
  };
  return { ...base, saved, ...overrides };
}

const NOTHING_CHANGED = {
  store: false,
  week: false,
  media: false,
  products: false,
  deliveryLinks: false,
};

describe('findPlaceChanges', () => {
  it('sends every part of a new place', () => {
    expect(findPlaceChanges(buildPlaceSaveRequest())).toEqual({
      store: true,
      week: true,
      media: true,
      products: true,
      deliveryLinks: true,
    });
  });

  it('finds nothing to send when the edit changed nothing', () => {
    const request = unchangedEdit();

    expect(findPlaceChanges(request)).toEqual(NOTHING_CHANGED);
    expect(hasAnyPlaceChange(findPlaceChanges(request))).toBe(false);
  });

  it('sends the store when one of its fields changed', () => {
    const request = unchangedEdit();
    const changes = findPlaceChanges({ ...request, value: { ...request.value, name: 'جديد' } });

    expect(changes).toEqual({ ...NOTHING_CHANGED, store: true });
  });

  it('sends the store when a new merchant password is typed', () => {
    const request = unchangedEdit();
    const changes = findPlaceChanges({
      ...request,
      value: { ...request.value, ownerPassword: 'Fresh-Pass9' },
    });

    expect(changes.store).toBe(true);
  });

  it('sends only the ordering links when a link changed', () => {
    const request = unchangedEdit();
    const changes = findPlaceChanges({
      ...request,
      value: {
        ...request.value,
        deliveryLinks: [{ platformId: '3', isEnabled: true, storeUrl: 'https://t.com/a' }],
      },
    });

    expect(changes).toEqual({ ...NOTHING_CHANGED, deliveryLinks: true });
  });

  it('sends only the week when a day changed', () => {
    const request = unchangedEdit();
    const week = request.week.map((day, index) => (index === 0 ? { ...day, isOpen: true } : day));

    expect(findPlaceChanges({ ...request, week })).toEqual({ ...NOTHING_CHANGED, week: true });
  });

  it('sends the week when the server keeps no hours yet', () => {
    const request = unchangedEdit();
    const saved = { ...request.saved!, week: null };

    expect(findPlaceChanges({ ...request, saved }).week).toBe(true);
  });

  it('sends the media when a picture is removed or a new one is picked', () => {
    const request = unchangedEdit();
    const picked = {
      ...SAVED_IMAGE,
      id: 'n',
      file: new File(['x'], 'a.jpg'),
      previewUrl: 'blob:a',
    };

    expect(findPlaceChanges({ ...request, images: [] }).media).toBe(true);
    expect(findPlaceChanges({ ...request, images: [SAVED_IMAGE, picked] }).media).toBe(true);
    expect(findPlaceChanges({ ...request, videos: [picked] })).toEqual({
      ...NOTHING_CHANGED,
      media: true,
    });
  });

  it('sends the products when one is changed, added, removed or given a new picture', () => {
    const request = unchangedEdit();
    const product = request.products[0];

    expect(findPlaceChanges({ ...request, products: [{ ...product, price: 13 }] })).toEqual({
      ...NOTHING_CHANGED,
      products: true,
    });
    expect(findPlaceChanges({ ...request, products: [] }).products).toBe(true);
    expect(
      findPlaceChanges({ ...request, products: [product, { ...product, id: 'new' }] }).products,
    ).toBe(true);
    expect(
      findPlaceChanges({
        ...request,
        products: [{ ...product, imageFile: new File(['x'], 'p.jpg') }],
      }).products,
    ).toBe(true);
  });
});
