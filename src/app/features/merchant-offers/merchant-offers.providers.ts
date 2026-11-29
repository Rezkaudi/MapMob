import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { MerchantOfferHttpRepository } from './data/merchant-offer-http.repository';
import { MerchantOfferRepository } from './data/merchant-offer.repository';

export function provideMerchantOffersFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: MerchantOfferRepository, useClass: MerchantOfferHttpRepository },
  ]);
}
