import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { MerchantAuthHttpRepository } from './data/merchant-auth-http.repository';
import { MerchantAuthRepository } from './data/merchant-auth.repository';

export function provideMerchantAuthFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: MerchantAuthRepository, useClass: MerchantAuthHttpRepository },
  ]);
}
