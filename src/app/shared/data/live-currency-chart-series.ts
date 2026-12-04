/** A money chart as the live server sends it: each point holds one amount per currency. */
export interface LiveCurrencyChartSeries {
  readonly name: string;
  readonly points: readonly {
    readonly periodStart: string;
    readonly values: readonly { readonly currency: string; readonly value: number }[];
  }[];
}
