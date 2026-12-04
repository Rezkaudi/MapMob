import { EditedPlaceProduct } from '../models/edited-place-product';
import { isUnchangedProduct } from './is-unchanged-product';
import { LiveProductRow } from './live-product-row';

const PRODUCT: EditedPlaceProduct = {
  id: '77',
  name: 'maza',
  englishName: '',
  price: 250,
  currency: 'SYP',
  imageUrl: '',
  isAvailable: true,
  orderUrl: '',
  imageFile: null,
};
const ROW: LiveProductRow = {
  id: 77,
  store_id: 205,
  name: 'maza',
  price: '250.00',
  currency_code: 'SYP',
  status: 'active',
};

describe('isUnchangedProduct', () => {
  it('is unchanged when the form holds what the server has', () => {
    expect(isUnchangedProduct(PRODUCT, ROW)).toBe(true);
  });

  it('is changed when the name, price, currency or availability differ', () => {
    expect(isUnchangedProduct({ ...PRODUCT, name: 'مازا' }, ROW)).toBe(false);
    expect(isUnchangedProduct({ ...PRODUCT, price: 300 }, ROW)).toBe(false);
    expect(isUnchangedProduct({ ...PRODUCT, currency: 'USD' }, ROW)).toBe(false);
    expect(isUnchangedProduct({ ...PRODUCT, isAvailable: false }, ROW)).toBe(false);
  });

  it('is unchanged when the English name is the one the server keeps', () => {
    const named = { ...ROW, translations: { name: { ar: 'maza', en: 'Maza' } } };

    expect(isUnchangedProduct({ ...PRODUCT, englishName: 'Maza' }, named)).toBe(true);
    expect(isUnchangedProduct({ ...PRODUCT, englishName: 'Mezze' }, named)).toBe(false);
  });

  it('is changed when the order link differs from the saved one', () => {
    const linked = { ...ROW, orderUrl: 'https://example.com/order' };

    expect(isUnchangedProduct({ ...PRODUCT, orderUrl: 'https://example.com/order' }, linked)).toBe(
      true,
    );
    expect(isUnchangedProduct({ ...PRODUCT, orderUrl: 'https://example.com/new' }, linked)).toBe(
      false,
    );
    expect(isUnchangedProduct(PRODUCT, linked)).toBe(false);
    expect(isUnchangedProduct(PRODUCT, { ...ROW, orderUrl: null })).toBe(true);
  });

  it('is changed when an English name was typed or a new picture picked', () => {
    expect(isUnchangedProduct({ ...PRODUCT, englishName: 'Maza' }, ROW)).toBe(false);
    const picture = new File(['x'], 'a.png', { type: 'image/png' });
    expect(isUnchangedProduct({ ...PRODUCT, imageFile: picture }, ROW)).toBe(false);
  });
});
