import { toCurrencyChartSeries } from './to-currency-chart-series';

describe('toCurrencyChartSeries', () => {
  it('draws one line per currency, named in Arabic, with labels for the period', () => {
    const lines = toCurrencyChartSeries(
      {
        name: 'الإيرادات',
        points: [
          {
            periodStart: '2026-11-01',
            values: [
              { currency: 'SYP', value: 700 },
              { currency: 'USD', value: 100 },
            ],
          },
          {
            periodStart: '2026-12-01',
            values: [
              { currency: 'SYP', value: 300 },
              { currency: 'USD', value: 7 },
            ],
          },
        ],
      },
      'monthly',
    );

    expect(lines.map((line) => line.name)).toEqual(['ليرة سورية', 'دولار']);
    expect(lines[0].points.map((point) => point.value)).toEqual([700, 300]);
    expect(lines[1].points.map((point) => point.value)).toEqual([100, 7]);
    expect(lines[1].points.map((point) => point.label)).toEqual(
      lines[0].points.map((point) => point.label),
    );
  });

  it('puts zero on a point that has no amount for a currency', () => {
    const lines = toCurrencyChartSeries(
      {
        name: 'الإيرادات',
        points: [
          { periodStart: '2026-11-01', values: [{ currency: 'USD', value: 5 }] },
          { periodStart: '2026-12-01', values: [{ currency: 'SYP', value: 300 }] },
        ],
      },
      'monthly',
    );

    expect(lines.map((line) => line.points.map((point) => point.value))).toEqual([
      [5, 0],
      [0, 300],
    ]);
  });

  it('gives no line when the server sends no points', () => {
    expect(toCurrencyChartSeries({ name: 'الإيرادات', points: [] }, 'monthly')).toEqual([]);
  });
});
