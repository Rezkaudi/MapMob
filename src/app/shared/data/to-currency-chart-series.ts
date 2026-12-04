import { chartPointLabel } from '../formatting/chart-point-label';
import { CurrencyCode } from '../money/currency-code';
import { CURRENCY_NAMES } from '../money/currency-names';
import { toCurrencyCode } from '../money/to-currency-code';
import { ChartPeriod } from '../models/chart-period';
import { ChartSeries } from '../models/chart-series';
import { LiveCurrencyChartSeries } from './live-currency-chart-series';

const NO_AMOUNT = 0;

function currenciesOf(series: LiveCurrencyChartSeries): readonly CurrencyCode[] {
  const codes = series.points.flatMap((point) =>
    point.values.map((amount) => toCurrencyCode(amount.currency)),
  );
  return [...new Set(codes)];
}

export function toCurrencyChartSeries(
  series: LiveCurrencyChartSeries,
  period: ChartPeriod,
): readonly ChartSeries[] {
  return currenciesOf(series).map((currency) => ({
    name: CURRENCY_NAMES[currency],
    points: series.points.map((point) => ({
      label: chartPointLabel(point.periodStart, period),
      value:
        point.values.find((amount) => toCurrencyCode(amount.currency) === currency)?.value ??
        NO_AMOUNT,
    })),
  }));
}
