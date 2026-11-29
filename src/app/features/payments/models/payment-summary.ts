import { Money } from '../../../shared/money/money';

/** The server keeps one total per currency, so each card carries a list. */
export interface PaymentSummary {
  readonly transactionCount: number;
  readonly todayTotals: readonly Money[];
  readonly monthTotals: readonly Money[];
  readonly cumulativeTotals: readonly Money[];
}
