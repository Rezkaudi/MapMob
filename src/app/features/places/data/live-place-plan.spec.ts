import { LIVE_GOLD_PLAN } from '../../../shared/testing/live-plan-fixture';
import { toPlacePlan, toPlacePlanChoices } from './live-place-plan';

const LIVE_CASH_PLAN = {
  ...LIVE_GOLD_PLAN,
  id: 42,
  name: 'كاش',
  slug: 'كاش',
  price: 100,
  max_products: 0,
  max_images: 5,
  max_videos: 2,
};
const LIVE_SAVER_PLAN = {
  ...LIVE_GOLD_PLAN,
  id: 30,
  name: 'باقات توفيريه',
  slug: 'باقات-توفيريه',
  price: 100,
  max_products: 9999,
};
const LIVE_STOPPED_PLAN = {
  ...LIVE_GOLD_PLAN,
  id: 7,
  name: 'قديمة',
  slug: 'old',
  is_active: false,
};
const PLANS = [LIVE_GOLD_PLAN, LIVE_CASH_PLAN, LIVE_SAVER_PLAN, LIVE_STOPPED_PLAN];

describe('toPlacePlan', () => {
  it('names a place with no plan, or the free one, as free', () => {
    expect(toPlacePlan(null, PLANS)).toEqual({ slug: 'free', name: 'مجانية', tone: 'free' });
    expect(toPlacePlan('free', PLANS)).toEqual({ slug: 'free', name: 'مجانية', tone: 'free' });
  });

  it('keeps each plan by its own slug and name, even two plans of the same price', () => {
    expect(toPlacePlan('كاش', PLANS)).toEqual({ slug: 'كاش', name: 'كاش', tone: 'basic' });
    expect(toPlacePlan('باقات-توفيريه', PLANS)).toEqual({
      slug: 'باقات-توفيريه',
      name: 'باقات توفيريه',
      tone: 'basic',
    });
    expect(toPlacePlan('golden-plan', PLANS).tone).toBe('premium');
  });

  it('shows the name the server gave when the plans cannot be read', () => {
    expect(toPlacePlan('كاش', [], 'كاش')).toEqual({ slug: 'كاش', name: 'كاش', tone: 'basic' });
    expect(toPlacePlan('golden-plan', [])).toEqual({
      slug: 'golden-plan',
      name: 'golden-plan',
      tone: 'basic',
    });
  });
});

describe('toPlacePlanChoices', () => {
  it('offers free first, then every active plan from the cheapest, with its own limits', () => {
    const choices = toPlacePlanChoices(PLANS);

    expect(choices.map((choice) => choice.name)).toEqual([
      'مجانية',
      'كاش',
      'باقات توفيريه',
      'الباقة الذهبية',
    ]);
    expect(choices[1].limits).toEqual({ products: 0, images: 5, videos: 2 });
    expect(choices[2].limits.products).toBe(Number.POSITIVE_INFINITY);
  });

  it('gives the free plan the limits the server keeps for it', () => {
    const freePlan = {
      ...LIVE_GOLD_PLAN,
      id: 44,
      name: 'Free',
      slug: 'free',
      price: 0,
      max_products: 5,
      max_images: 3,
      max_videos: 0,
    };

    const [free] = toPlacePlanChoices([...PLANS, freePlan]);

    expect(free.name).toBe('مجانية');
    expect(free.limits).toEqual({ products: 5, images: 3, videos: 0 });
  });

  it('gives the free plan the limits the design states when the server has none', () => {
    expect(toPlacePlanChoices([])[0]).toEqual({
      slug: 'free',
      name: 'مجانية',
      tone: 'free',
      limits: { products: 3, images: 3, videos: 1 },
    });
  });
});
