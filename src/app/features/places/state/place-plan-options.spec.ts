import { FREE_PLACE_PLAN } from '../models/place-plan';
import { PlacePlanChoice } from '../models/place-plan-choice';
import { findPlanChoice, listPlanChoices } from './place-plan-options';

const FREE: PlacePlanChoice = { ...FREE_PLACE_PLAN, limits: { products: 3, images: 3, videos: 1 } };
const CASH: PlacePlanChoice = {
  slug: 'كاش',
  name: 'كاش',
  tone: 'basic',
  limits: { products: 0, images: 5, videos: 2 },
};
const OLD = { slug: 'old', name: 'قديمة', tone: 'basic' as const };
const UNLIMITED = Number.POSITIVE_INFINITY;

describe('listPlanChoices', () => {
  it('offers the plans as they are when the place has one of them', () => {
    expect(listPlanChoices([FREE, CASH], CASH)).toEqual([FREE, CASH]);
    expect(listPlanChoices([FREE, CASH], null)).toEqual([FREE, CASH]);
  });

  it('keeps a stopped or unread plan the place still has, with no caps', () => {
    expect(listPlanChoices([FREE, CASH], OLD)).toEqual([
      FREE,
      CASH,
      { ...OLD, limits: { products: UNLIMITED, images: UNLIMITED, videos: UNLIMITED } },
    ]);
  });

  it('still offers free when the plans could not be read', () => {
    expect(listPlanChoices([], null).map((plan) => plan.slug)).toEqual(['free']);
  });
});

describe('findPlanChoice', () => {
  it('finds the picked plan, and falls back to free for a slug it does not know', () => {
    expect(findPlanChoice([FREE, CASH], 'كاش')).toBe(CASH);
    expect(findPlanChoice([FREE, CASH], 'gone').slug).toBe('free');
  });
});
