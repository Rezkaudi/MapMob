import { RegionStatus } from './region-status';

export interface RegionDraft {
  readonly name: string;
  /** Empty when no English name is typed. */
  readonly englishName: string;
  readonly status: RegionStatus;
}
