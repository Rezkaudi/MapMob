import { toMerchantProduct } from './to-merchant-product';
import { LiveOwnerProduct } from './live-owner-product';

const LIVE_PRODUCT = {
  id: '9',
  name: { ar: 'قميص', en: 'Shirt' },
  price: 100,
  currencyCode: 'SYP',
  imageUrl: null,
  status: 'active',
  updatedAt: '2026-11-03T10:00:00Z',
} as unknown as LiveOwnerProduct;

describe('toMerchantProduct', () => {
  it('reads the Arabic and English names', () => {
    const product = toMerchantProduct(LIVE_PRODUCT);

    expect(product.name).toBe('قميص');
    expect(product.englishName).toBe('Shirt');
  });

  it('reads a currency the server wrote in small letters or as its sign', () => {
    const currencies = ['syp', 'ل.س', 'usd'].map(
      (currencyCode) => toMerchantProduct({ ...LIVE_PRODUCT, currencyCode }).currency,
    );

    expect(currencies).toEqual(['SYP', 'SYP', 'USD']);
  });

  it('reads the order link the server keeps, and null when there is none', () => {
    expect(toMerchantProduct({ ...LIVE_PRODUCT, orderUrl: 'https://shop.example.com/1' }).orderUrl).toBe(
      'https://shop.example.com/1',
    );
    expect(toMerchantProduct({ ...LIVE_PRODUCT, orderUrl: null }).orderUrl).toBeNull();
  });
});
