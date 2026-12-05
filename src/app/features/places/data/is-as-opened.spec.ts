import { isAsOpened } from './is-as-opened';

const OPENED = {
  id: '3',
  name: 'بانادول',
  englishName: '',
  price: 12,
  currency: 'SYP' as const,
  imageUrl: '',
  isAvailable: true,
  orderUrl: '',
};

describe('isAsOpened', () => {
  it('is true for a product the admin did not touch', () => {
    expect(isAsOpened({ ...OPENED, imageFile: null }, [OPENED])).toBe(true);
  });

  it('is false when a field changed, a picture was picked, or the product is new', () => {
    expect(isAsOpened({ ...OPENED, price: 13, imageFile: null }, [OPENED])).toBe(false);
    expect(isAsOpened({ ...OPENED, imageFile: new File(['x'], 'p.jpg') }, [OPENED])).toBe(false);
    expect(isAsOpened({ ...OPENED, imageFile: null }, [])).toBe(false);
  });
});
