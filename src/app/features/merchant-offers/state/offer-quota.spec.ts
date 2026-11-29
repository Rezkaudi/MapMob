import { describeOfferQuota } from './offer-quota';

describe('describeOfferQuota', () => {
  it('shows the count the server holds against the plan, in offers', () => {
    expect(describeOfferQuota(3, 5)).toEqual(
      expect.objectContaining({
        usedCount: 3,
        limitText: '/ 5 عروض',
        remainingChipText: 'متبقي لك عرضان',
        notice: 'متبقي لك عرضان ضمن باقتك الحالية قبل الوصول للحد المتاح.',
      }),
    );
  });

  it('says live offers are not capped on a plan with no limit', () => {
    expect(describeOfferQuota(0, null).notice).toBe('باقتك الحالية لا تحدّ عدد العروض النشطة.');
  });
});
