import { DeliveryPlatformStatus } from './delivery-platform-status';

/** A platform is a delivery company picked from the places, with its switch and position. */
export interface DeliveryPlatformDraft {
  /** `null` only for a platform added before platforms came from companies. */
  readonly companyId: string | null;
  readonly status: DeliveryPlatformStatus;
  readonly sortOrder: number;
}
