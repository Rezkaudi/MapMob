import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { OfferHttpRepository } from './data/offer-http.repository';
import { OfferRepository } from './data/offer.repository';

export function provideOffersFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: OfferRepository, useClass: OfferHttpRepository },
  ]);
}
