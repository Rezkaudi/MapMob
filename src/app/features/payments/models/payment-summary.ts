export interface PaymentSummary {
  readonly transactionCount: number;
  readonly todayTotal: number;
  readonly monthTotal: number;
  readonly cumulativeTotal: number;
}
