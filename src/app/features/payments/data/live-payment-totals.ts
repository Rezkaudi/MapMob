import { Money } from '../../../shared/money/money';
import { toCurrencyCode } from '../../../shared/money/to-currency-code';
import { LivePaymentCurrencyTotal } from './live-payment-currency-total';

export function toMoneyTotals(totals: readonly LivePaymentCurrencyTotal[]): readonly Money[] {
  return totals.map((total) => ({
    amount: Number(total.amount),
    currency: toCurrencyCode(total.currency_code),
  }));
}
