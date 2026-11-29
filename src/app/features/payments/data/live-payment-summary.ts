import { LivePaymentCurrencyTotal } from './live-payment-currency-total';

export interface LivePaymentSummary {
  readonly totals: readonly LivePaymentCurrencyTotal[];
  readonly total_count: number;
  readonly paid_count: number;
  readonly pending_count: number;
}
