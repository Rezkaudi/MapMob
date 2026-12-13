import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { PlanRequestHttpRepository } from './data/plan-request-http.repository';
import { PlanRequestRepository } from './data/plan-request.repository';
import { SubscriptionHttpRepository } from './data/subscription-http.repository';
import { SubscriptionRepository } from './data/subscription.repository';

export function provideSubscriptionsFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: SubscriptionRepository, useClass: SubscriptionHttpRepository },
    { provide: PlanRequestRepository, useClass: PlanRequestHttpRepository },
  ]);
}
