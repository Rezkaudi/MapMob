import { ChartSeries } from '../../../shared/models/chart-series';
import { buildRevenueChartOptions, buildRevenueTooltip } from './revenue-chart-options';

const REVENUE: readonly ChartSeries[] = [
  {
    name: 'ليرة سورية',
    points: [
      { label: 'Jun', value: 10900 },
      { label: 'Jul', value: 48200 },
    ],
  },
  {
    name: 'دولار',
    points: [
      { label: 'Jun', value: 5 },
      { label: 'Jul', value: 7 },
    ],
  },
];

describe('buildRevenueChartOptions', () => {
  const options = buildRevenueChartOptions(REVENUE);

  it('draws one smooth wave per currency, the first one blue, with a legend', () => {
    expect(options.series).toEqual([
      { name: 'ليرة سورية', data: [10900, 48200] },
      { name: 'دولار', data: [5, 7] },
    ]);
    expect(options.stroke.curve).toBe('smooth');
    expect(options.colors[0]).toBe('#0583ec');
    expect(options.colors.length).toBe(2);
    expect(options.legend).toMatchObject({ show: true });
  });

  it('shows no value axis, only dashed month rules', () => {
    expect(options.yaxis).toMatchObject({ show: false });
    expect(options.grid).toMatchObject({
      strokeDashArray: 4,
      xaxis: { lines: { show: true } },
      yaxis: { lines: { show: false } },
    });
  });

  it('leaves a quarter of headroom above the highest point, so the wave floats as drawn', () => {
    expect(options.yaxis).toMatchObject({ min: 0, max: (48200 * 4) / 3 });
  });

  it('writes the months in Lato 14px, as the design does', () => {
    expect(options.xaxis.categories).toEqual(['Jun', 'Jul']);
    expect(options.xaxis.labels?.style).toMatchObject({ fontFamily: 'Lato', fontSize: '14px' });
  });

  it('draws nothing before the data arrives', () => {
    expect(buildRevenueChartOptions([]).series).toEqual([]);
  });
});

describe('buildRevenueTooltip', () => {
  it('shows the point label over the amount and its currency', () => {
    const html = buildRevenueTooltip('Jul', 48200, 'ليرة سورية');

    expect(html).toContain('Jul');
    expect(html).toContain('48,200');
    expect(html).toContain('ليرة سورية');
  });

  it('never lets a label inject markup', () => {
    expect(buildRevenueTooltip('<img src=x>', 1, '<b>')).not.toContain('<img');
    expect(buildRevenueTooltip('Jul', 1, '<b>')).not.toContain('<b>');
  });
});
