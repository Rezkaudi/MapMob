import { formatMoneyTotals } from './format-money-totals';

describe('formatMoneyTotals', () => {
  it('writes each currency apart, isolated so the right-to-left line keeps its order', () => {
    expect(
      formatMoneyTotals([
        { amount: 300, currency: 'SYP' },
        { amount: 7, currency: 'USD' },
      ]),
    ).toBe('⁨300 ل.س⁩ · ⁨7 $⁩');
  });

  it('writes zero when there is no amount', () => {
    expect(formatMoneyTotals([])).toBe('0');
    expect(formatMoneyTotals(undefined)).toBe('0');
  });
});
