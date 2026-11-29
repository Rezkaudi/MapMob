import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { MerchantStoriesHttpRepository } from './data/merchant-stories-http.repository';
import { MerchantStoriesRepository } from './data/merchant-stories.repository';

export function provideMerchantStoriesFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: MerchantStoriesRepository, useClass: MerchantStoriesHttpRepository },
  ]);
}
