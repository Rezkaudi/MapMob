export interface LiveOwnerPerformancePoint {
  /** yyyy-mm-dd: the day the week, month or year starts. */
  readonly periodStart: string;
  readonly views: number;
}

/** GET /owner/overview/performance */
export interface LiveOwnerPerformance {
  readonly points: readonly LiveOwnerPerformancePoint[];
  readonly averageViews: number;
  /** The `periodStart` of the point with the most views. */
  readonly topDay: string | null;
}
