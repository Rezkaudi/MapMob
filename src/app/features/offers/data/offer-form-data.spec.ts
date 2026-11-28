import { buildOfferDraft } from '../testing/offer-fixture';
import { toOfferFormData } from './offer-form-data';

describe('toOfferFormData', () => {
  it('sends a new offer under the server names, the Arabic words standing in for empty English', () => {
    const image = new File(['x'], 'offer.png', { type: 'image/png' });
    const data = toOfferFormData(
      buildOfferDraft({ placeId: '4', itemIds: ['9'], image, description: 'خصم كبير' }),
      'create',
    );

    expect(Object.fromEntries([...data.entries()].filter(([name]) => name !== 'image'))).toEqual({
      store_id: '4',
      product_id: '9',
      'title[ar]': 'خصم 30% على جميع المنتجات',
      'title[en]': 'خصم 30% على جميع المنتجات',
      'description[ar]': 'خصم كبير',
      'description[en]': 'خصم كبير',
      discount_percentage: '30',
      starts_at: '2026-09-01',
      ends_at: '2026-09-30',
      status: 'active',
    });
    expect((data.get('image') as File).name).toBe('offer.png');
  });

  it('sends the English title the admin typed', () => {
    const data = toOfferFormData(buildOfferDraft({ englishTitle: '30% off' }), 'create');

    expect(data.get('title[en]')).toBe('30% off');
  });

  it('leaves English out of an update when it is empty, so the saved English stays', () => {
    const data = toOfferFormData(buildOfferDraft({ description: 'خصم كبير' }), 'update');

    expect(data.get('title[ar]')).toBe('خصم 30% على جميع المنتجات');
    expect(data.has('title[en]')).toBe(false);
    expect(data.has('description[en]')).toBe(false);
  });

  it('sends the first picked item only, since the server keeps one product per offer', () => {
    const data = toOfferFormData(buildOfferDraft({ itemIds: ['9', '12'] }), 'create');

    expect(data.getAll('product_id')).toEqual(['9']);
  });

  it('sends an empty product when the offer covers everything, and no picture when none was picked', () => {
    const data = toOfferFormData(buildOfferDraft({ scope: 'allItems', itemIds: ['9'] }), 'create');

    expect(data.get('product_id')).toBe('');
    expect(data.has('image')).toBe(false);
  });

  it('saves a paused offer under the status the server keeps', () => {
    expect(toOfferFormData(buildOfferDraft({ status: 'paused' }), 'create').get('status')).toBe(
      'inactive',
    );
  });
});
