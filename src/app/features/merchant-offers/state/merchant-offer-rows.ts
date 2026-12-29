import { formatLatinDigitDate } from '../../../shared/formatting/latin-digit-date';
import { MerchantOffer } from '../models/merchant-offer';
import { MerchantOfferRow } from '../models/merchant-offer-row';
import { describeOfferScopeInTable } from './offer-scope-text';

export function toMerchantOfferRow(offer: MerchantOffer): MerchantOfferRow {
  return {
    offer,
    initial: offer.title.trim().charAt(0),
    scopeText: describeOfferScopeInTable(offer),
    startsText: formatLatinDigitDate(offer.startsOn),
    endsText: formatLatinDigitDate(offer.endsOn),
  };
}
