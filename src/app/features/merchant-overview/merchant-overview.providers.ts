import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { MerchantOverviewHttpRepository } from './data/merchant-overview-http.repository';
import { MerchantOverviewRepository } from './data/merchant-overview.repository';

export function provideMerchantOverviewFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: MerchantOverviewRepository, useClass: MerchantOverviewHttpRepository },
  ]);
}
