import { LiveReference } from '../../../core/http/live-reference';

/** `/admin/deliveryplatforms/summary`. */
export interface LiveDeliveryPlatformSummary {
  readonly total: number;
  readonly active: number;
  readonly inactive: number;
  readonly clickCount?: number;
  readonly linkedStoreCount?: number;
  /** null until any app user has been sent to a platform. */
  readonly topPlatform?: LiveReference | null;
}
