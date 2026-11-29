import { formatMoney } from '../../../shared/money/format-money';
import { Money } from '../../../shared/money/money';
import { PaymentSummary } from '../models/payment-summary';

const ICON = 'payments';
const NO_AMOUNT = '0';
const CURRENCY_SEPARATOR = ' · ';
// First-strong isolate marks keep "700 ل.س" and "988 $" from mixing when both sit in one RTL line.
const ISOLATE_START = '\u2068';
const ISOLATE_END = '\u2069';

export interface PaymentStatCard {
  readonly label: string;
  readonly value: string;
  readonly icon: string;
}

function formatTotals(totals: readonly Money[] | undefined): string {
  if (!totals?.length) {
    return NO_AMOUNT;
  }
  return totals
    .map(({ amount, currency }) => `${ISOLATE_START}${formatMoney(amount, currency)}${ISOLATE_END}`)
    .join(CURRENCY_SEPARATOR);
}

/** RTL puts the first card on the right; the design leads with the running total there. */
export function buildPaymentStatCards(summary: PaymentSummary | null): readonly PaymentStatCard[] {
  return [
    {
      label: 'إجمالي المدفعوعات التراكمية',
      value: formatTotals(summary?.cumulativeTotals),
      icon: ICON,
    },
    { label: 'مدفوعات هذا الشهر', value: formatTotals(summary?.monthTotals), icon: ICON },
    { label: 'مدفوعات هذا اليوم', value: formatTotals(summary?.todayTotals), icon: ICON },
    { label: 'عدد عمليات الدفع', value: `${summary?.transactionCount ?? 0}`, icon: ICON },
  ];
}
