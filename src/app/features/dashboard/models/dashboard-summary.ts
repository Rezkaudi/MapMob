import { Money } from '../../../shared/money/money';

export interface DashboardSummary {
  readonly revenue: readonly Money[];
  readonly pendingPlaceCount: number;
  readonly placeCount: number;
  readonly newPlaceCount: number;
  readonly userCount: number;
  readonly newUserCount: number;
}
