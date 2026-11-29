import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { SubscriptionHttpRepository } from './data/subscription-http.repository';
import { SubscriptionRepository } from './data/subscription.repository';

export function provideSubscriptionsFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: SubscriptionRepository, useClass: SubscriptionHttpRepository },
  ]);
}
