import { BASIC_PLAN, FEATURED_PLAN, FREE_PLAN } from '../testing/merchant-subscription-fixture';
import { yearlySavingLabel } from './yearly-saving-label';

describe('yearlySavingLabel', () => {
  it('works out the saving when every paid plan saves the same', () => {
    expect(yearlySavingLabel([FREE_PLAN, BASIC_PLAN, FEATURED_PLAN])).toBe('وفر 20%');
  });

  it('says "up to" when the plans save different shares', () => {
    const cheaperYear = { ...FEATURED_PLAN, yearlyPrice: 2520000 };

    expect(yearlySavingLabel([BASIC_PLAN, cheaperYear])).toBe('وفر حتى 30%');
  });

  it('says "up to" when only some paid plans have a yearly price', () => {
    expect(yearlySavingLabel([BASIC_PLAN, { ...FEATURED_PLAN, yearlyPrice: null }])).toBe(
      'وفر حتى 20%',
    );
  });

  it('promises nothing when no plan is cheaper by the year', () => {
    const noYear = { ...BASIC_PLAN, yearlyPrice: null };
    const sameYear = { ...FEATURED_PLAN, yearlyPrice: FEATURED_PLAN.monthlyPrice * 12 };

    expect(yearlySavingLabel([FREE_PLAN, noYear, sameYear])).toBeNull();
  });
});
