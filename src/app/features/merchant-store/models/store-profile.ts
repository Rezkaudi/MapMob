import { NamedReference } from '../../../shared/models/named-reference';
import { StoreContact } from './store-contact';
import { DeliveryLink } from '../../../shared/models/delivery-link';
import { StoreLocation } from './store-location';
import { StoreWorkingDay } from './store-working-day';

/** The merchant's own place, as the "بيانات المتجر" page shows it. */
export interface StoreProfile {
  readonly name: string;
  /** Empty when the server keeps no English name. */
  readonly englishName: string;
  /** The place's public page on MapMob; the QR card encodes it. */
  readonly publicUrl: string;
  readonly description: string | null;
  readonly englishDescription: string | null;
  readonly coverImageUrl: string | null;
  readonly mainCategory: NamedReference;
  readonly subCategory: NamedReference | null;
  readonly contact: StoreContact;
  readonly location: StoreLocation;
  readonly isOpen24Hours: boolean;
  readonly workingHours: readonly StoreWorkingDay[];
  /** One row per platform the admins list, in their order. */
  readonly deliveryLinks: readonly DeliveryLink[];
}
