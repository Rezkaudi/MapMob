import { isDeliveryCompanyCategory } from './delivery-company-category';

describe('isDeliveryCompanyCategory', () => {
  it('finds the category by an Arabic name about delivery, in any wording', () => {
    expect(
      isDeliveryCompanyCategory({
        id: 1,
        name: 'x',
        translations: { name: { ar: 'شركات توصيل' } },
      }),
    ).toBe(true);
    expect(isDeliveryCompanyCategory({ id: 2, name: 'شركة توصيل' })).toBe(true);
    expect(isDeliveryCompanyCategory({ id: 3, name: 'خدمات التوصيل' })).toBe(true);
  });

  it('finds it by an English name about delivery too, whatever the case', () => {
    expect(isDeliveryCompanyCategory({ id: 4, name: 'Delivery Companies' })).toBe(true);
    expect(
      isDeliveryCompanyCategory({ id: 5, name: 'x', translations: { name: { en: 'delivery' } } }),
    ).toBe(true);
  });

  it('leaves every other category out', () => {
    expect(isDeliveryCompanyCategory({ id: 6, name: 'مطاعم', translations: { name: [] } })).toBe(
      false,
    );
  });
});
