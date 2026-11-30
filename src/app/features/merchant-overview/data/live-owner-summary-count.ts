/** A number over the last 30 days, with its change against the 30 days before. */
export interface LiveOwnerSummaryCount {
  readonly value: number;
  readonly changePercent: number;
}
