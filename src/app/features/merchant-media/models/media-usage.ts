import { PlanQuota } from '../../../shared/models/plan-quota';

/** One usage card of the media page. */
export interface MediaUsage {
  readonly title: string;
  readonly quota: PlanQuota;
}
