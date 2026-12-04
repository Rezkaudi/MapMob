import { createPlaceDetail } from '../testing/place-detail-fixture';
import { withProductEnglishNames } from './with-product-english-names';

describe('withProductEnglishNames', () => {
  it('takes the English name from the product rows, since the place page sends none', () => {
    const detail = createPlaceDetail();
    const unnamed = {
      ...detail,
      products: detail.products.map((product) => ({ ...product, englishName: '' })),
    };

    const named = withProductEnglishNames(unnamed, [
      {
        id: 'product-1',
        store_id: '1',
        translations: { name: { ar: 'سيروم تحت العين', en: 'Under-eye serum' } },
      },
    ]);

    expect(named.products.map((product) => product.englishName)).toEqual(['Under-eye serum', '']);
  });

  it('keeps an English name the place page already has', () => {
    const detail = createPlaceDetail();

    const named = withProductEnglishNames(detail, [
      { id: 'product-1', store_id: '1', translations: null },
    ]);

    expect(named.products[0].englishName).toBe('Under-eye serum');
  });
});
