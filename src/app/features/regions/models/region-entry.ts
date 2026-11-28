import { RegionStatus } from './region-status';

/** The row both tables draw: a governorate counts its areas, an area its neighbourhoods. */
export interface RegionEntry {
  readonly id: string;
  readonly name: string;
  /** Empty when the server keeps no English name of its own. */
  readonly englishName: string;
  readonly subAreaCount: number;
  readonly placeCount: number;
  readonly status: RegionStatus;
  readonly updatedAt: string;
}
