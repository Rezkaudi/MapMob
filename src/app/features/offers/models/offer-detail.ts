import { Offer } from './offer';
import { OfferPlace } from './offer-place';
import { OfferScope } from '../../../shared/models/offer-scope';

export interface OfferDetail {
  readonly offer: Offer;
  readonly description: string;
  /** Empty when the server keeps no English text. */
  readonly englishTitle: string;
  readonly englishDescription: string;
  readonly place: OfferPlace;
  readonly discountPercent: number;
  readonly scope: OfferScope;
  readonly itemIds: readonly string[];
  readonly imageUrl: string | null;
}
