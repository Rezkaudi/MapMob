import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { MerchantSubscriptionHttpRepository } from './data/merchant-subscription-http.repository';
import { MerchantSubscriptionRepository } from './data/merchant-subscription.repository';

export function provideMerchantSubscriptionFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: MerchantSubscriptionRepository, useClass: MerchantSubscriptionHttpRepository },
  ]);
}
