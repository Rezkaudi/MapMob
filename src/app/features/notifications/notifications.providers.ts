import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { NotificationHttpRepository } from './data/notification-http.repository';
import { NotificationRepository } from './data/notification.repository';

export function provideNotificationsFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: NotificationRepository, useClass: NotificationHttpRepository },
  ]);
}
