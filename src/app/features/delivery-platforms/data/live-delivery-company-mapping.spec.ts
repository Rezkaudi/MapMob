import { toDeliveryCompany, toDeliveryCompanyDetail } from './live-delivery-company-mapping';

describe('toDeliveryCompany', () => {
  it('keeps the id, name and logo of a place in the delivery category', () => {
    expect(
      toDeliveryCompany({ id: '12', name: 'شركة مكوك', logoUrl: 'https://api.test/makkouk.png' }),
    ).toEqual({ id: '12', name: 'شركة مكوك', logoUrl: 'https://api.test/makkouk.png' });
  });
});

describe('toDeliveryCompanyDetail', () => {
  it('takes both names, the logo and the website from the place page', () => {
    expect(
      toDeliveryCompanyDetail({
        id: '12',
        name: 'makkouk',
        translations: { name: { ar: 'شركة مكوك', en: 'Makkouk' } },
        logoUrl: 'https://api.test/makkouk.png',
        contact: { website: 'https://makkouk.com' },
      }),
    ).toEqual({
      id: '12',
      name: 'شركة مكوك',
      englishName: 'Makkouk',
      logoUrl: 'https://api.test/makkouk.png',
      websiteUrl: 'https://makkouk.com',
    });
  });

  it('uses the one name for both languages when the place keeps only one', () => {
    const detail = toDeliveryCompanyDetail({ id: '12', name: 'makkouk', translations: null });

    expect([detail.name, detail.englishName, detail.logoUrl, detail.websiteUrl]).toEqual([
      'makkouk',
      'makkouk',
      null,
      null,
    ]);
  });
});
