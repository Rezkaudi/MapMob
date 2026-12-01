import { chartPointLabel } from '../../../shared/formatting/chart-point-label';
import { ChartPeriod } from '../../../shared/models/chart-period';
import { PeakViewDay, StorePerformance } from '../models/store-performance';
import { LiveOwnerPerformance } from './live-owner-performance';

export const EMPTY_STORE_PERFORMANCE: StorePerformance = {
  points: [],
  dailyAverageViewCount: 0,
  peakDay: null,
};

function findPeakDay(performance: LiveOwnerPerformance): PeakViewDay | null {
  const top = performance.points.find((point) => point.periodStart === performance.topDay);
  return top?.views ? { on: top.periodStart, viewCount: top.views } : null;
}

export function toStorePerformance(
  performance: LiveOwnerPerformance,
  period: ChartPeriod,
): StorePerformance {
  return {
    points: performance.points.map((point) => ({
      label: chartPointLabel(point.periodStart, period),
      value: point.views,
    })),
    dailyAverageViewCount: performance.averageViews,
    peakDay: findPeakDay(performance),
  };
}
