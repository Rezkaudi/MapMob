import { EMPTY_PRODUCT_DRAFT } from '../../../shared/models/empty-product-draft';
import { ProductDraft } from '../../../shared/models/product-draft';
import { toNewProductFormData, toProductUpdateFormData } from './merchant-product-form-data';

const DRAFT: ProductDraft = {
  ...EMPTY_PRODUCT_DRAFT,
  name: 'سيروم',
  price: 350,
  currency: 'USD',
  isAvailable: false,
};

describe('toNewProductFormData', () => {
  it('sends the fields as the server names them, leaving out an empty order link and a missing picture', () => {
    const data = toNewProductFormData(DRAFT);

    expect(data.get('name[ar]')).toBe('سيروم');
    expect(data.get('price')).toBe('350');
    expect(data.get('currencyCode')).toBe('USD');
    expect(data.get('status')).toBe('inactive');
    expect(data.has('orderUrl')).toBe(false);
    expect(data.has('image')).toBe(false);
    expect(data.has('isImageRemoved')).toBe(false);
  });

  it('sends the English name when it is typed, and leaves it out when empty', () => {
    expect(toNewProductFormData({ ...DRAFT, englishName: 'Serum' }).get('name[en]')).toBe('Serum');
    expect(toNewProductFormData(DRAFT).has('name[en]')).toBe(false);
  });

  it('sends the order link and the picked picture when there are some', () => {
    const picture = new File(['x'], 'serum.png', { type: 'image/png' });
    const data = toNewProductFormData({
      ...DRAFT,
      orderUrl: 'https://shop.example.com/serum',
      imageUrl: 'blob:serum',
      imageFile: picture,
    });

    expect(data.get('orderUrl')).toBe('https://shop.example.com/serum');
    expect((data.get('image') as File).name).toBe('serum.png');
  });
});

describe('toProductUpdateFormData', () => {
  it('goes as a PUT through POST and asks to delete a picture the dialog cleared', () => {
    const data = toProductUpdateFormData(DRAFT);

    expect(data.get('_method')).toBe('PUT');
    expect(data.get('isImageRemoved')).toBe('1');
  });

  it('keeps the saved picture when the dialog still shows it', () => {
    const data = toProductUpdateFormData({ ...DRAFT, imageUrl: 'https://cdn.example.com/1.png' });

    expect(data.get('isImageRemoved')).toBe('0');
    expect(data.has('image')).toBe(false);
  });

  it('sends an empty order link, so the server clears a link the merchant deleted', () => {
    const data = toProductUpdateFormData({ ...DRAFT, orderUrl: '' });

    expect(data.get('orderUrl')).toBe('');
  });
});
