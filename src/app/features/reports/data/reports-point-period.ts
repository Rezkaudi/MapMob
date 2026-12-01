import { ChartPeriod } from '../../../shared/models/chart-period';

/** A reports tab is a time window: the year holds a point per month, the others a point per day. */
export function toReportsPointPeriod(period: ChartPeriod): ChartPeriod {
  return period === 'yearly' ? 'monthly' : 'daily';
}
