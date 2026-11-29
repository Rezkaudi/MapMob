import { PaymentSummary } from '../models/payment-summary';
import { buildPaymentStatCards } from './payment-stat-cards';

const SUMMARY: PaymentSummary = {
  transactionCount: 400,
  cumulativeTotals: [
    { amount: 1200, currency: 'USD' },
    { amount: 70000, currency: 'SYP' },
  ],
  monthTotals: [{ amount: 200, currency: 'USD' }],
  todayTotals: [],
};

describe('buildPaymentStatCards', () => {
  it('builds the four cards right to left as the design draws them, one amount per currency', () => {
    expect(buildPaymentStatCards(SUMMARY)).toEqual([
      {
        label: 'إجمالي المدفعوعات التراكمية',
        value: '\u20681,200 $\u2069 · \u206870,000 ل.س\u2069',
        icon: 'payments',
      },
      { label: 'مدفوعات هذا الشهر', value: '\u2068200 $\u2069', icon: 'payments' },
      { label: 'مدفوعات هذا اليوم', value: '0', icon: 'payments' },
      { label: 'عدد عمليات الدفع', value: '400', icon: 'payments' },
    ]);
  });

  it('keeps each amount in its own text direction, so two currencies do not mix in RTL', () => {
    const [cumulative] = buildPaymentStatCards(SUMMARY);
    expect(cumulative.value.split(' · ')).toEqual([
      '\u20681,200 $\u2069',
      '\u206870,000 ل.س\u2069',
    ]);
  });

  it('shows zeros before the summary has loaded', () => {
    expect(buildPaymentStatCards(null).map((card) => card.value)).toEqual(['0', '0', '0', '0']);
  });
});
