export interface LiveOfferSummary {
  readonly total: number;
  readonly active: number;
  readonly scheduled: number;
  readonly paused: number;
  readonly expired: number;
}
