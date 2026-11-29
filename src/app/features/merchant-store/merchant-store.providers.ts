import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { StoreProfileHttpRepository } from './data/store-profile-http.repository';
import { StoreProfileRepository } from './data/store-profile.repository';

export function provideMerchantStoreFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: StoreProfileRepository, useClass: StoreProfileHttpRepository },
  ]);
}
