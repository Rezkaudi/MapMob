import { LIVE_GOLD_PLAN } from '../../../shared/testing/live-plan-fixture';
import { toLivePlaceStatus, toPlace, toPlaceStatus } from './live-place-mapping';

const LIVE_SILVER_PLAN = { ...LIVE_GOLD_PLAN, id: 3, slug: 'silver', price: 50000 };
const PLANS = [LIVE_GOLD_PLAN, LIVE_SILVER_PLAN];

const LIVE_ROW = {
  id: '4',
  code: 'PL-0004',
  name: 'happy store',
  publicUrl: 'https://api.test/store/happy_store',
  logoUrl: 'https://api.test/logo.jpg',
  category: { id: '1', name: 'مطاعم' },
  governorate: { id: '1', name: 'دمشق' },
  rating: 4.2,
  reviewCount: 3,
  status: 'inactive',
  planTier: 'free',
  createdAt: '2026-10-03T19:59:36Z',
};

describe('live place mapping', () => {
  it('turns a server row into a table row', () => {
    expect(toPlace(LIVE_ROW, PLANS)).toEqual({
      id: '4',
      code: 'PL-0004',
      name: 'happy store',
      publicUrl: 'https://api.test/store/happy_store',
      logoUrl: 'https://api.test/logo.jpg',
      category: 'مطاعم',
      city: 'دمشق',
      rating: 4.2,
      status: 'suspended',
      plan: { slug: 'free', name: 'مجانية', tone: 'free' },
      joinedAt: '2026-10-03T19:59:36Z',
    });
  });

  it('reads a paid row by the plan the server sends, as it sends no planTier then', () => {
    const paidRow = {
      ...LIVE_ROW,
      planTier: undefined,
      plan: { id: '1', name: 'الباقة الذهبية', slug: 'golden-plan' },
    };

    expect(toPlace(paidRow, PLANS).plan).toEqual({
      slug: 'golden-plan',
      name: 'الباقة الذهبية',
      tone: 'premium',
    });
  });

  it('shows the server plan name when the plan is not in the plan list', () => {
    const paidRow = { ...LIVE_ROW, planTier: undefined, plan: { id: '9', name: 'كاش', slug: 'cash' } };

    expect(toPlace(paidRow, PLANS).plan.name).toBe('كاش');
  });

  it('reads the server word "inactive" as suspended and sends it back the same way', () => {
    expect(toPlaceStatus('inactive')).toBe('suspended');
    expect(toPlaceStatus('suspended')).toBe('suspended');
    expect(toPlaceStatus('pending')).toBe('pending');
    expect(toLivePlaceStatus('suspended')).toBe('inactive');
    expect(toLivePlaceStatus('active')).toBe('active');
  });
});
