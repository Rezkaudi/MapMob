import { toPlanLimit } from '../../../shared/data/live-plan-limit';
import { UsageCount } from '../models/usage-count';
import { LiveOwnerUsageCount } from './live-owner-usage-count';

export function toUsageCount({ used, limit }: LiveOwnerUsageCount): UsageCount {
  return { used, limit: toPlanLimit(limit) };
}
