import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { OwnerNotificationsHttpRepository } from './data/owner-notifications-http.repository';
import { OwnerNotificationsRepository } from './data/owner-notifications.repository';

export function provideMerchantNotificationsFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: OwnerNotificationsRepository, useClass: OwnerNotificationsHttpRepository },
  ]);
}
