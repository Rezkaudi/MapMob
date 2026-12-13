import { SAMPLE_PLANS } from '../testing/plan-samples';
import { toPlanFilterChoices } from './plan-filter-choices';

describe('toPlanFilterChoices', () => {
  it('offers "الكل" and then every plan by its own name, sent as its slug', () => {
    const [, basic, featured] = SAMPLE_PLANS;
    const cash = { ...basic, id: '42', slug: 'كاش', name: 'كاش' };

    expect(toPlanFilterChoices([basic, cash, featured])).toEqual([
      { value: null, label: 'الكل' },
      { value: basic.slug, label: basic.name },
      { value: 'كاش', label: 'كاش' },
      { value: featured.slug, label: featured.name },
    ]);
  });

  it('leaves out the free plan, as it has no subscription records', () => {
    const [free] = SAMPLE_PLANS;

    expect(toPlanFilterChoices([free])).toEqual([{ value: null, label: 'الكل' }]);
  });
});
