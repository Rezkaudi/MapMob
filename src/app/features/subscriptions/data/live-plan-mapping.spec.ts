import { LIVE_GOLD_PLAN } from '../../../shared/testing/live-plan-fixture';
import { LivePlan } from '../../../shared/data/live-plan';
import { toLivePlanBody, toPackagePlan } from './live-plan-mapping';

const LIVE_FREE_PLAN: LivePlan = { ...LIVE_GOLD_PLAN, id: 2, slug: 'free', price: 0 };
const LIVE_SILVER_PLAN: LivePlan = { ...LIVE_GOLD_PLAN, id: 3, slug: 'silver', price: 50000 };
const ALL_PLANS = [LIVE_GOLD_PLAN, LIVE_FREE_PLAN, LIVE_SILVER_PLAN];

describe('live plan mapping', () => {
  it('reads a plan as a card, with the subscriber count the server gives', () => {
    expect(toPackagePlan({ ...LIVE_GOLD_PLAN, subscriberCount: 4 }, ALL_PLANS)).toEqual({
      id: '1',
      name: 'الباقة الذهبية',
      slug: 'golden-plan',
      tier: 'featured',
      tagline: '',
      badge: null,
      monthlyPrice: 150000,
      yearlyPrice: null,
      currency: 'SYP',
      subscriberCount: 4,
      limits: {
        adsPerMonth: 10,
        activeOffers: 5,
        galleryImages: 20,
        videos: null,
        activeStories: 20,
        products: 100,
      },
      features: ['دعم فني'],
      isActive: true,
    });
  });

  it('reads an unknown currency as the Syrian pound and no features as an empty list', () => {
    const plan = toPackagePlan(
      { ...LIVE_GOLD_PLAN, currency_code: 'EUR', features: null },
      ALL_PLANS,
    );

    expect(plan.currency).toBe('SYP');
    expect(plan.features).toEqual([]);
  });

  it('reads the video cap and the yearly price the server now keeps', () => {
    const plan = toPackagePlan(
      { ...LIVE_GOLD_PLAN, max_videos: 4, yearly_price: 1500000 },
      ALL_PLANS,
    );

    expect(plan.limits.videos).toBe(4);
    expect(plan.yearlyPrice).toBe(1500000);
  });

  it('reads a plan without a subscriber count as none', () => {
    expect(toPackagePlan(LIVE_GOLD_PLAN, ALL_PLANS).subscriberCount).toBe(0);
  });

  it('reads the unlimited marker as no limit', () => {
    const plan = toPackagePlan({ ...LIVE_GOLD_PLAN, max_ads: 9999 }, [LIVE_GOLD_PLAN]);

    expect(plan.limits.adsPerMonth).toBeNull();
  });

  it('reads a plan with no stories cap as no limit', () => {
    const plan = toPackagePlan({ ...LIVE_GOLD_PLAN, limit_active_stories: null }, ALL_PLANS);

    expect(plan.limits.activeStories).toBeNull();
  });

  it('writes a draft in the server field names', () => {
    expect(
      toLivePlanBody({
        name: 'فضية',
        isActive: false,
        monthlyPrice: 900,
        yearlyPrice: 9000,
        currency: 'USD',
        limits: {
          adsPerMonth: 1,
          activeOffers: null,
          galleryImages: 3,
          videos: 2,
          activeStories: 4,
          products: null,
        },
        features: ['أ'],
      }),
    ).toEqual({
      name: 'فضية',
      is_active: false,
      price: 900,
      yearly_price: 9000,
      currency_code: 'USD',
      max_ads: 1,
      max_offers: 9999,
      max_images: 3,
      max_videos: 2,
      max_products: 9999,
      limit_active_stories: 4,
      features: ['أ'],
    });
  });

  it('sends an unlimited stories cap as the unlimited number, since the server refuses null', () => {
    const body = toLivePlanBody({
      name: 'فضية',
      isActive: true,
      monthlyPrice: 900,
      yearlyPrice: null,
      currency: 'SYP',
      limits: {
        adsPerMonth: 1,
        activeOffers: 1,
        galleryImages: 1,
        videos: 1,
        activeStories: null,
        products: null,
      },
      features: [],
    });

    expect(body['limit_active_stories']).toBe(9999);
  });

  it('leaves the yearly price out when the plan has none', () => {
    const body = toLivePlanBody({
      name: 'شهرية',
      isActive: true,
      monthlyPrice: 100,
      yearlyPrice: null,
      currency: 'SYP',
      limits: {
        adsPerMonth: null,
        activeOffers: null,
        galleryImages: null,
        videos: null,
        activeStories: null,
        products: 20,
      },
      features: [],
    });

    expect(body).not.toHaveProperty('yearly_price');
    expect(body['max_products']).toBe(20);
  });
});
