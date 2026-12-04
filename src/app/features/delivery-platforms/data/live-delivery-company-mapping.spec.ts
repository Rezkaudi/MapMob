import { toDeliveryCompany } from './live-delivery-company-mapping';

describe('toDeliveryCompany', () => {
  it('keeps the id, name and logo of a place in the delivery category', () => {
    expect(
      toDeliveryCompany({ id: '12', name: 'شركة مكوك', logoUrl: 'https://api.test/makkouk.png' }),
    ).toEqual({ id: '12', name: 'شركة مكوك', logoUrl: 'https://api.test/makkouk.png' });
  });
});
