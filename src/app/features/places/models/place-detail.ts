import { DeliveryLink } from '../../../shared/models/delivery-link';
import { PlaceActivity } from './place-activity';
import { PlaceContact } from './place-contact';
import { PlaceLocation } from './place-location';
import { PlaceOffer } from './place-offer';
import { PlaceOwner } from './place-owner';
import { PlaceProduct } from './place-product';
import { PlaceSocialAccount } from './place-social-account';
import { PlaceStatus } from './place-status';
import { PlaceSubscription } from './place-subscription';
import { PlaceVideo } from './place-video';
import { WorkingHoursRow } from './working-hours-row';

export interface PlaceDetail {
  readonly id: string;
  readonly code: string;
  readonly name: string;
  /** Empty when the server keeps no English name. */
  readonly englishName: string;
  /** The place's public page on MapMob; the QR card encodes it. */
  readonly publicUrl: string;
  readonly status: PlaceStatus;
  readonly description: string;
  readonly englishDescription: string;
  readonly mainCategory: string;
  readonly subCategory: string;
  readonly images: readonly string[];
  readonly owner: PlaceOwner;
  readonly subscription: PlaceSubscription;
  readonly activity: PlaceActivity;
  readonly contact: PlaceContact;
  /** The cards of the "وسائل التواصل" section, in the order the place shows them. */
  readonly socialAccounts: readonly PlaceSocialAccount[];
  readonly location: PlaceLocation;
  /** Only the open days. */
  readonly workingHours: readonly WorkingHoursRow[];
  /** The server holds a week for this place, even if every day in it is closed. */
  readonly hasSavedHours: boolean;
  readonly products: readonly PlaceProduct[];
  readonly offers: readonly PlaceOffer[];
  readonly videos: readonly PlaceVideo[];
  /** Every active ordering app, switched on or off, so the form can list them all. */
  readonly deliveryLinks: readonly DeliveryLink[];
  readonly isOpenNow: boolean;
}
