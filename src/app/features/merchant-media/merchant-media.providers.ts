import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { MerchantMediaHttpRepository } from './data/merchant-media-http.repository';
import { MerchantMediaRepository } from './data/merchant-media.repository';

export function provideMerchantMediaFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: MerchantMediaRepository, useClass: MerchantMediaHttpRepository },
  ]);
}
